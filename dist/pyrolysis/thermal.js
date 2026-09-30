/**
 * Moving-Bed Smoldering Pyrolysis & Thermal Chromatography.
 * Models longitudinal temperature gradients and combustion front propagation.
 */
export function calculateThermalProfile(params = {}) {
    const isPuffing = params.isPuffing ?? true;
    const T_ember = params.emberTempCelsius ?? (isPuffing ? 820.0 : 450.0);
    const T_amb = params.ambientTempCelsius ?? 22.0;
    // During puffing, forced convection broadens the downstream heating zone
    const lambda = params.thermalDecayLengthMm ?? (isPuffing ? 3.4 : 2.2);
    const rodLen = params.rodLengthMm ?? 50.0;
    const slices = [];
    const step = 1.0; // mm
    let pyrolysisStart = -1;
    let pyrolysisEnd = -1;
    let distillationStart = -1;
    let distillationEnd = -1;
    for (let x = 0; x <= rodLen; x += step) {
        const T = T_amb + (T_ember - T_amb) * Math.exp(-x / lambda);
        let zone = 'condensation';
        if (x === 0 || T >= 650.0) {
            zone = 'combustion';
        }
        else if (T >= 300.0) {
            zone = 'pyrolysis';
            if (pyrolysisStart < 0)
                pyrolysisStart = x;
            pyrolysisEnd = x;
        }
        else if (T >= 95.0) {
            zone = 'distillation';
            if (distillationStart < 0)
                distillationStart = x;
            distillationEnd = x;
        }
        else {
            zone = 'condensation';
        }
        slices.push({
            distanceFromEmberMm: x,
            tempCelsius: Math.round(T * 10) / 10,
            zone,
        });
    }
    const pyroLen = pyrolysisStart >= 0 ? pyrolysisEnd - pyrolysisStart + step : 0;
    const distLen = distillationStart >= 0 ? distillationEnd - distillationStart + step : 0;
    return {
        emberTempCelsius: T_ember,
        ambientTempCelsius: T_amb,
        decayLengthMm: lambda,
        slices,
        pyrolysisZoneLengthMm: Math.round(pyroLen * 10) / 10,
        distillationZoneLengthMm: Math.round(distLen * 10) / 10,
    };
}
//# sourceMappingURL=thermal.js.map