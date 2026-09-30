/**
 * Packed-bed fluid dynamics and aerodynamic resistance.
 * Implements the Brinkman-extended Ergun equation for porous flow through milled botanical flower.
 */

export interface PackedBedGasProperties {
  mu: number; // Dynamic viscosity (Pa·s)
  rho: number; // Density (kg/m³)
  tempKelvin: number;
}

export interface ErgunPressureDropParams {
  bedLengthMm: number;        // Column length (mm)
  bedDiameterMm: number;      // Column outer diameter (mm)
  voidFraction: number;       // Bed porosity (typically 0.38 - 0.45)
  particleDiameterMm: number; // Milled flower mean particle size (mm)
  flowRateMlPerSec?: number;  // Inhalation volumetric flow rate (typically 15 - 35 mL/s)
  gasTempCelsius?: number;    // Mean gas temperature through bed (typically 80 - 150 °C)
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

const T0 = 293.15; // 20°C in K
const MU0 = 1.81e-5; // Dynamic viscosity of air at 20°C (Pa·s)
const RHO0 = 1.204;  // Density of air at 20°C (kg/m³)

export function calculateGasProperties(tempCelsius: number): PackedBedGasProperties {
  const T = tempCelsius + 273.15;
  const mu = MU0 * Math.pow(T / T0, 0.7);
  const rho = RHO0 * (T0 / T);
  return { mu, rho, tempKelvin: T };
}

export function calculateErgunPressureDrop(params: ErgunPressureDropParams): ErgunPressureDropResult {
  const L = params.bedLengthMm / 1000;
  const D = params.bedDiameterMm / 1000;
  const eps = params.voidFraction;
  const dp = params.particleDiameterMm / 1000;
  const Q = (params.flowRateMlPerSec ?? 25.0) * 1e-6; // m³/s
  const gasTemp = params.gasTempCelsius ?? 120.0;

  const { mu, rho } = calculateGasProperties(gasTemp);

  const crossSectionArea = Math.PI * Math.pow(D / 2, 2);
  const U = Q / crossSectionArea;
  const v = U / eps;

  const Rep = (rho * U * dp) / (mu * (1 - eps));

  const viscousTerm = 150 * (Math.pow(1 - eps, 2) / Math.pow(eps, 3)) * ((mu * U) / Math.pow(dp, 2));
  const inertialTerm = 1.75 * ((1 - eps) / Math.pow(eps, 3)) * ((rho * Math.pow(U, 2)) / dp);

  const dP_per_L = viscousTerm + inertialTerm;
  const pressureDropPa = dP_per_L * L;

  let flowRegime: 'laminar' | 'transitional' | 'turbulent' = 'laminar';
  if (Rep > 100) {
    flowRegime = 'turbulent';
  } else if (Rep > 10) {
    flowRegime = 'transitional';
  }

  return {
    pressureDropPa: Math.round(pressureDropPa * 100) / 100,
    pressureDropMbar: Math.round((pressureDropPa / 100) * 100) / 100,
    pressureDropMmH2O: Math.round((pressureDropPa / 9.80665) * 10) / 10,
    superficialVelocityMps: Math.round(U * 1000) / 1000,
    interstitialVelocityMps: Math.round(v * 1000) / 1000,
    particleReynoldsNumber: Math.round(Rep * 100) / 100,
    flowRegime,
    flowRateMlPerSec: params.flowRateMlPerSec ?? 25.0,
  };
}
