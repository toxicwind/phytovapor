/**
 * Clausius-Clapeyron Volatilization Kinetics & In-Situ Decarboxylation.
 */
export interface VolatileAnalyteProperties {
    id: string;
    name: string;
    category: 'cannabinoid' | 'monoterpene' | 'sesquiterpene' | 'vsc_thiol' | 'resin_ester';
    boilingPointCelsius: number;
    enthalpyVapKjPerMol: number;
    decarbTempCelsius?: number;
}
export declare const KNOWN_ANALYTES: Record<string, VolatileAnalyteProperties>;
export declare function calculateVolatilizationFraction(analyte: VolatileAnalyteProperties, localTempCelsius: number, residenceTimeSec?: number): number;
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
export declare function simulatePuffDistillation(composition: Record<string, number>, // mg in unburned rod
meanDistillationTempCelsius?: number, isEmberPeakPuff?: boolean): Record<string, DistillationPuffResult>;
//# sourceMappingURL=distillation.d.ts.map