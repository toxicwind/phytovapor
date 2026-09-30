/**
 * Helical Dean Vortex & Secondary Flow Dynamics.
 * Models fluid mechanics through twisted pasta flutes (fusilli) vs straight crutches.
 */
export interface DeanVortexParams {
    channelHydraulicDiameterMm: number;
    helixRadiusMm: number;
    helicalPitchMm: number;
    totalLengthMm: number;
    flowRateMlPerSec?: number;
    gasTempCelsius?: number;
    numFlutes?: number;
}
export interface DeanVortexResult {
    reynoldsNumber: number;
    deanNumber: number;
    deanVortexEstablished: boolean;
    secondaryVelocityMps: number;
    centrifugalForceG: number;
    effectivePathLengthMm: number;
    particulateFiltrationEfficiency2_5um: number;
}
export declare function calculateDeanVortices(params: DeanVortexParams): DeanVortexResult;
//# sourceMappingURL=dean.d.ts.map