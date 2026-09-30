/**
 * Aerosol Droplet Nucleation & Log-Normal Particle Size Distribution.
 * Calculates MMAD and pulmonary alveolar deposition fractions.
 */

export interface AerosolDistributionParams {
  mmadMicrons?: number;         // Mass Median Aerodynamic Diameter (typically 0.45 - 0.65 µm for cannabis smoke)
  geometricStdDev?: number;     // Geometric Standard Deviation GSD (typically 1.45 - 1.65)
  totalAerosolMassMg?: number;  // Total condensed particulate mass per puff (mg)
}

export interface AerosolSizeBucket {
  sizeRangeMicrons: string;
  diameterMidpointMicrons: number;
  massFraction: number;
  massMg: number;
  alveolarDepositionFraction: number; // Deep lung absorption efficiency
  tracheobronchialDepositionFraction: number;
}

export interface AerosolDistributionResult {
  mmadMicrons: number;
  geometricStdDev: number;
  totalMassMg: number;
  totalParticulateCountEstimate: number;
  overallAlveolarDepositionPercentage: number;
  overallUpperAirwayLossPercentage: number;
  sizeDistributionBuckets: AerosolSizeBucket[];
}

export function simulateAerosolDistribution(params: AerosolDistributionParams = {}): AerosolDistributionResult {
  const mmad = params.mmadMicrons ?? 0.54;
  const gsd = params.geometricStdDev ?? 1.52;
  const totalMass = params.totalAerosolMassMg ?? 8.5; // mg per standard 35 mL puff

  // Log-normal discretization across 7 aerodynamic diameter ranges
  const bins = [
    { min: 0.05, max: 0.2 },
    { min: 0.2, max: 0.4 },
    { min: 0.4, max: 0.7 },
    { min: 0.7, max: 1.2 },
    { min: 1.2, max: 2.5 },
    { min: 2.5, max: 5.0 },
    { min: 5.0, max: 10.0 },
  ];

  const buckets: AerosolSizeBucket[] = [];
  let totalAlveolarMass = 0;
  let totalUpperLossMass = 0;

  for (const b of bins) {
    const dMid = (b.min + b.max) / 2;
    // Standard normal log-transformed z-score
    const z = (Math.log(dMid) - Math.log(mmad)) / Math.log(gsd);
    // Probability density function of log-normal distribution
    const pdf = (1 / (dMid * Math.log(gsd) * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow(z, 2));
    const deltaD = b.max - b.min;
    const massFrac = pdf * deltaD;

    // Human respiratory tract deposition model (ICRP derived approximation)
    let alvEff = 0.0;
    let tbEff = 0.0;
    if (dMid <= 0.1) {
      alvEff = 0.35;
      tbEff = 0.10;
    } else if (dMid <= 1.0) {
      // Optimal alveolar diffusion window for 0.3 - 0.8 µm particles
      alvEff = 0.65;
      tbEff = 0.08;
    } else if (dMid <= 2.5) {
      alvEff = 0.40;
      tbEff = 0.25;
    } else {
      alvEff = 0.10;
      tbEff = 0.60;
    }

    buckets.push({
      sizeRangeMicrons: `${b.min} - ${b.max} µm`,
      diameterMidpointMicrons: Math.round(dMid * 100) / 100,
      massFraction: Math.round(massFrac * 1000) / 1000,
      massMg: Math.round(totalMass * massFrac * 1000) / 1000,
      alveolarDepositionFraction: alvEff,
      tracheobronchialDepositionFraction: tbEff,
    });
  }

  // Normalize mass fractions to sum to 1.0
  const sumFrac = buckets.reduce((acc, b) => acc + b.massFraction, 0);
  if (sumFrac > 0) {
    for (const b of buckets) {
      b.massFraction = Math.round((b.massFraction / sumFrac) * 1000) / 1000;
      b.massMg = Math.round(totalMass * b.massFraction * 1000) / 1000;
    }
  }

  // Deposition computed from normalized bucket masses
  for (const b of buckets) {
    totalAlveolarMass += b.massMg * b.alveolarDepositionFraction;
    totalUpperLossMass += b.massMg * b.tracheobronchialDepositionFraction;
  }

  // Estimate total droplet count assuming density ~ 1.0 g/cm³
  const meanDropletVolumeCm3 = (4 / 3) * Math.PI * Math.pow((mmad * 1e-4) / 2, 3);
  const totalVolumeCm3 = totalMass * 1e-3 / 1.0;
  const dropletCount = Math.round(totalVolumeCm3 / meanDropletVolumeCm3);

  return {
    mmadMicrons: mmad,
    geometricStdDev: gsd,
    totalMassMg: totalMass,
    totalParticulateCountEstimate: dropletCount,
    overallAlveolarDepositionPercentage: Math.round((totalAlveolarMass / totalMass) * 100 * 10) / 10,
    overallUpperAirwayLossPercentage: Math.round((totalUpperLossMass / totalMass) * 100 * 10) / 10,
    sizeDistributionBuckets: buckets,
  };
}
