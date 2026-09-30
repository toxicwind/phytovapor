/**
 * Convective and Conductive Thermal Dissipation through Filter Crutches.
 * Compares Straight Paper vs Borosilicate Glass vs Helical Durum Semolina (Fusilli).
 */
export type FilterMaterial = 'straight_paper' | 'borosilicate_glass' | 'fusilli_semolina';
export interface CoolingSimulationParams {
    filterType: FilterMaterial;
    inletTempCelsius?: number;
    ambientTempCelsius?: number;
    flowRateMlPerSec?: number;
    filterLengthMm?: number;
    outerDiameterMm?: number;
}
export interface CoolingSimulationResult {
    filterType: FilterMaterial;
    inletTempCelsius: number;
    exitTempCelsius: number;
    tempReductionCelsius: number;
    wettedSurfaceAreaMm2: number;
    heatTransferCoefficientWPerM2K: number;
    coolingEfficiencyPercentage: number;
    deanNumber: number;
    thermalMassCapacityJoulesPerK: number;
}
export declare function simulateFilterCooling(params: CoolingSimulationParams): CoolingSimulationResult;
export declare function compareFilterGeometries(params: Omit<CoolingSimulationParams, 'filterType'>): {
    paper: CoolingSimulationResult;
    glass: CoolingSimulationResult;
    fusilli: CoolingSimulationResult;
};
//# sourceMappingURL=cooling.d.ts.map