/**
 * Packed-bed fluid dynamics and aerodynamic resistance.
 * Implements the Brinkman-extended Ergun equation for porous flow through milled botanical flower.
 */
export interface PackedBedGasProperties {
    mu: number;
    rho: number;
    tempKelvin: number;
}
export interface ErgunPressureDropParams {
    bedLengthMm: number;
    bedDiameterMm: number;
    voidFraction: number;
    particleDiameterMm: number;
    flowRateMlPerSec?: number;
    gasTempCelsius?: number;
}
export interface ErgunPressureDropResult {
    pressureDropPa: number;
    pressureDropMbar: number;
    pressureDropMmH2O: number;
    superficialVelocityMps: number;
    interstitialVelocityMps: number;
    particleReynoldsNumber: number;
    flowRegime: 'laminar' | 'transitional' | 'turbulent';
    flowRateMlPerSec: number;
}
export declare function calculateGasProperties(tempCelsius: number): PackedBedGasProperties;
export declare function calculateErgunPressureDrop(params: ErgunPressureDropParams): ErgunPressureDropResult;
//# sourceMappingURL=ergun.d.ts.map