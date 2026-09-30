/**
 * Convective and Conductive Thermal Dissipation through Filter Crutches.
 * Compares Straight Paper vs Borosilicate Glass vs Helical Durum Semolina (Fusilli).
 */

import { calculateGasProperties } from './ergun.js';
import { calculateDeanVortices } from './dean.js';

export type FilterMaterial = 'straight_paper' | 'borosilicate_glass' | 'fusilli_semolina';

export interface CoolingSimulationParams {
  filterType: FilterMaterial;
  inletTempCelsius?: number;       // Vapor temperature entering filter (typically 75 - 90 °C)
  ambientTempCelsius?: number;     // Ambient boundary temperature (typically 20 - 24 °C)
  flowRateMlPerSec?: number;       // Inhalation flow rate (mL/s)
  filterLengthMm?: number;         // Filter length (mm)
  outerDiameterMm?: number;        // Filter outer diameter (mm)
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

const KGAS_AIR = 0.028; // Air thermal conductivity (W/(m·K))
const CP_GAS = 1005.0;  // Specific heat of aerosol gas (J/(kg·K))

export function simulateFilterCooling(params: CoolingSimulationParams): CoolingSimulationResult {
  const Tin = params.inletTempCelsius ?? 85.0;
  const Tamb = params.ambientTempCelsius ?? 22.0;
  const Q_ml = params.flowRateMlPerSec ?? 25.0;
  const L_mm = params.filterLengthMm ?? (params.filterType === 'fusilli_semolina' ? 22.0 : 15.0);
  const D_mm = params.outerDiameterMm ?? (params.filterType === 'fusilli_semolina' ? 8.5 : 7.0);

  const L = L_mm / 1000;
  const D = D_mm / 1000;
  const Q = Q_ml * 1e-6;

  const { mu, rho } = calculateGasProperties((Tin + Tamb) / 2);
  const massFlowRate = rho * Q;

  let Dh = 0.0035;
  let As = 0;
  let De = 0;
  let thermalMassJPerK = 0;

  if (params.filterType === 'straight_paper') {
    Dh = 0.0032;
    As = Math.PI * Dh * L;
    De = 0;
    thermalMassJPerK = 0.15 * 1.34;
  } else if (params.filterType === 'borosilicate_glass') {
    Dh = 0.0038;
    As = Math.PI * Dh * L * 1.25;
    De = 0;
    thermalMassJPerK = 1.2 * 0.83;
  } else if (params.filterType === 'fusilli_semolina') {
    Dh = 0.0018;
    const Rc = 0.0035;
    const pitch = 0.012;
    const deanRes = calculateDeanVortices({
      channelHydraulicDiameterMm: Dh * 1000,
      helixRadiusMm: Rc * 1000,
      helicalPitchMm: pitch * 1000,
      totalLengthMm: L_mm,
      flowRateMlPerSec: Q_ml,
      gasTempCelsius: (Tin + Tamb) / 2,
    });
    De = deanRes.deanNumber;
    As = Math.PI * D * L * 2.8;
    thermalMassJPerK = 1.1 * 1.82;
  }

  let Nu = 3.66;
  if (De > 30) {
    Nu = 3.66 * (1 + 0.045 * Math.pow(De, 0.72));
  }

  const h = (Nu * KGAS_AIR) / Dh;
  const NTU = (h * As) / (massFlowRate * CP_GAS);

  const Texit = Tamb + (Tin - Tamb) * Math.exp(-NTU);
  const deltaT = Tin - Texit;
  const coolingEff = (deltaT / (Tin - Tamb)) * 100;

  return {
    filterType: params.filterType,
    inletTempCelsius: Math.round(Tin * 10) / 10,
    exitTempCelsius: Math.round(Texit * 10) / 10,
    tempReductionCelsius: Math.round(deltaT * 10) / 10,
    wettedSurfaceAreaMm2: Math.round(As * 1e6),
    heatTransferCoefficientWPerM2K: Math.round(h * 10) / 10,
    coolingEfficiencyPercentage: Math.round(coolingEff * 10) / 10,
    deanNumber: Math.round(De * 10) / 10,
    thermalMassCapacityJoulesPerK: Math.round(thermalMassJPerK * 100) / 100,
  };
}

export function compareFilterGeometries(params: Omit<CoolingSimulationParams, 'filterType'>): {
  paper: CoolingSimulationResult;
  glass: CoolingSimulationResult;
  fusilli: CoolingSimulationResult;
} {
  const paper = simulateFilterCooling({ ...params, filterType: 'straight_paper' });
  const glass = simulateFilterCooling({ ...params, filterType: 'borosilicate_glass' });
  const fusilli = simulateFilterCooling({ ...params, filterType: 'fusilli_semolina' });
  return { paper, glass, fusilli };
}
