/**
 * Moving-Bed Smoldering Pyrolysis & Thermal Chromatography.
 * Models longitudinal temperature gradients and combustion front propagation.
 */
export interface ThermalProfileParams {
    emberTempCelsius?: number;
    ambientTempCelsius?: number;
    thermalDecayLengthMm?: number;
    rodLengthMm?: number;
    isPuffing?: boolean;
}
export interface LongitudinalSlice {
    distanceFromEmberMm: number;
    tempCelsius: number;
    zone: 'combustion' | 'pyrolysis' | 'distillation' | 'condensation';
}
export interface ThermalProfileResult {
    emberTempCelsius: number;
    ambientTempCelsius: number;
    decayLengthMm: number;
    slices: LongitudinalSlice[];
    pyrolysisZoneLengthMm: number;
    distillationZoneLengthMm: number;
}
export declare function calculateThermalProfile(params?: ThermalProfileParams): ThermalProfileResult;
//# sourceMappingURL=thermal.d.ts.map