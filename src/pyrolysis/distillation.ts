/**
 * Clausius-Clapeyron Volatilization Kinetics & In-Situ Decarboxylation.
 */

export interface VolatileAnalyteProperties {
  id: string;
  name: string;
  category: 'cannabinoid' | 'monoterpene' | 'sesquiterpene' | 'vsc_thiol' | 'resin_ester';
  boilingPointCelsius: number;
  enthalpyVapKjPerMol: number;
  decarbTempCelsius?: number; // Threshold for thermal neutral conversion
}

export const KNOWN_ANALYTES: Record<string, VolatileAnalyteProperties> = {
  thca: { id: 'thca', name: 'Delta-9-THCA', category: 'cannabinoid', boilingPointCelsius: 220.0, enthalpyVapKjPerMol: 85.0, decarbTempCelsius: 105.0 },
  thc: { id: 'thc', name: 'Delta-9-THC', category: 'cannabinoid', boilingPointCelsius: 157.0, enthalpyVapKjPerMol: 68.0 },
  myrcene: { id: 'myrcene', name: 'beta-Myrcene', category: 'monoterpene', boilingPointCelsius: 167.0, enthalpyVapKjPerMol: 38.5 },
  limonene: { id: 'limonene', name: 'd-Limonene', category: 'monoterpene', boilingPointCelsius: 176.0, enthalpyVapKjPerMol: 39.5 },
  pinene: { id: 'pinene', name: 'alpha-Pinene', category: 'monoterpene', boilingPointCelsius: 156.0, enthalpyVapKjPerMol: 37.2 },
  caryophyllene: { id: 'caryophyllene', name: 'beta-Caryophyllene', category: 'sesquiterpene', boilingPointCelsius: 262.0, enthalpyVapKjPerMol: 53.0 },
  humulene: { id: 'humulene', name: 'alpha-Humulene', category: 'sesquiterpene', boilingPointCelsius: 258.0, enthalpyVapKjPerMol: 52.0 },
  '321mbt': { id: '321mbt', name: '3-Methyl-2-butene-1-thiol (321MBT)', category: 'vsc_thiol', boilingPointCelsius: 125.0, enthalpyVapKjPerMol: 34.0 },
  dms: { id: 'dms', name: 'Dimethyl sulfide (DMS)', category: 'vsc_thiol', boilingPointCelsius: 37.3, enthalpyVapKjPerMol: 28.0 },
  incensole: { id: 'incensole', name: 'Incensole Acetate', category: 'resin_ester', boilingPointCelsius: 345.0, enthalpyVapKjPerMol: 78.0 },
};

const R_GAS = 8.314; // J/(mol·K)

export function calculateVolatilizationFraction(
  analyte: VolatileAnalyteProperties,
  localTempCelsius: number,
  residenceTimeSec: number = 0.8
): number {
  const T = localTempCelsius + 273.15;
  const Tb = analyte.boilingPointCelsius + 273.15;
  const dH = analyte.enthalpyVapKjPerMol * 1000; // J/mol

  if (localTempCelsius < 40.0) return 0.001;

  // Clausius-Clapeyron derived vapor pressure scaling
  const exponent = (-dH / R_GAS) * (1 / T - 1 / Tb);
  const rateConstant = Math.exp(Math.min(25.0, Math.max(-25.0, exponent)));
  const frac = 1 - Math.exp(-rateConstant * residenceTimeSec);
  return Math.min(1.0, Math.max(0.0, frac));
}

export interface DistillationPuffResult {
  analyteId: string;
  name: string;
  category: string;
  initialMassMg: number;
  volatilizedMassMg: number;
  volatilizationFraction: number;
  pyrolyzedLossMassMg: number;
  retainedInBedMassMg: number;
  decarboxylationEfficiency?: number;
}

export function simulatePuffDistillation(
  composition: Record<string, number>, // mg in unburned rod
  meanDistillationTempCelsius: number = 195.0,
  isEmberPeakPuff: boolean = true
): Record<string, DistillationPuffResult> {
  const results: Record<string, DistillationPuffResult> = {};

  for (const [id, massMg] of Object.entries(composition)) {
    const prop = KNOWN_ANALYTES[id] ?? {
      id,
      name: id,
      category: 'monoterpene',
      boilingPointCelsius: 180.0,
      enthalpyVapKjPerMol: 45.0,
    };

    let volFrac = calculateVolatilizationFraction(prop, meanDistillationTempCelsius);

    // Pyrolytic combustion degradation loss fraction (higher near ember boundary)
    let pyrolyticLossFrac = 0.0;
    if (isEmberPeakPuff && meanDistillationTempCelsius > 180.0) {
      pyrolyticLossFrac = prop.category === 'monoterpene' ? 0.12 : 0.06;
    }

    let decarbEff: number | undefined = undefined;
    if (prop.decarbTempCelsius && meanDistillationTempCelsius >= prop.decarbTempCelsius) {
      // Rapid decarboxylation kinetics
      decarbEff = Math.min(0.98, 0.70 + (meanDistillationTempCelsius - prop.decarbTempCelsius) * 0.003);
    }

    const netVolatilized = massMg * volFrac * (1 - pyrolyticLossFrac);
    const pyrolyzed = massMg * volFrac * pyrolyticLossFrac;
    const retained = massMg - (netVolatilized + pyrolyzed);

    results[id] = {
      analyteId: id,
      name: prop.name,
      category: prop.category,
      initialMassMg: Math.round(massMg * 1000) / 1000,
      volatilizedMassMg: Math.round(netVolatilized * 1000) / 1000,
      volatilizationFraction: Math.round((netVolatilized / massMg) * 1000) / 1000,
      pyrolyzedLossMassMg: Math.round(pyrolyzed * 1000) / 1000,
      retainedInBedMassMg: Math.round(Math.max(0, retained) * 1000) / 1000,
      decarboxylationEfficiency: decarbEff ? Math.round(decarbEff * 1000) / 1000 : undefined,
    };
  }

  return results;
}
