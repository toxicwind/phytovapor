/**
 * Aerosol Droplet Nucleation & Log-Normal Particle Size Distribution.
 * Calculates MMAD and pulmonary alveolar deposition fractions.
 */
export interface AerosolDistributionParams {
    mmadMicrons?: number;
    geometricStdDev?: number;
    totalAerosolMassMg?: number;
}
export interface AerosolSizeBucket {
    sizeRangeMicrons: string;
    diameterMidpointMicrons: number;
    massFraction: number;
    massMg: number;
    alveolarDepositionFraction: number;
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
export declare function simulateAerosolDistribution(params?: AerosolDistributionParams): AerosolDistributionResult;
//# sourceMappingURL=aerosol.d.ts.map