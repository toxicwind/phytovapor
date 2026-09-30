/**
 * Helical Dean Vortex & Secondary Flow Dynamics.
 * Models fluid mechanics through twisted pasta flutes (fusilli) vs straight crutches.
 */

import { calculateGasProperties } from './ergun.js';

export interface DeanVortexParams {
  channelHydraulicDiameterMm: number; // Dh of the individual flute channel (mm)
  helixRadiusMm: number;              // Radius of curvature Rc (mm)
  helicalPitchMm: number;             // Axial length per 360 degree revolution (mm)
  totalLengthMm: number;              // Total crutch length (mm)
  flowRateMlPerSec?: number;          // Volumetric inhalation flow rate (mL/s)
  gasTempCelsius?: number;            // Gas temperature entering filter (°C)
  numFlutes?: number;                 // Number of helical spiral channels (fusilli typically 2 or 3)
}

export interface DeanVortexResult {
  reynoldsNumber: number;
  deanNumber: number;
  deanVortexEstablished: boolean;     // De > 36 triggers dual counter-rotating vortex pair
  secondaryVelocityMps: number;       // Radial / swirl velocity component (m/s)
  centrifugalForceG: number;          // Apparent g-force impinging aerosol droplets onto wall
  effectivePathLengthMm: number;      // Actual helical streamline path length vs axial length
  particulateFiltrationEfficiency2_5um: number; // Centrifugal impaction capture for >2.5µm droplets
}

export function calculateDeanVortices(params: DeanVortexParams): DeanVortexResult {
  const Dh = params.channelHydraulicDiameterMm / 1000; // m
  const Rc = params.helixRadiusMm / 1000;             // m
  const pitch = params.helicalPitchMm / 1000;         // m
  const L = params.totalLengthMm / 1000;              // m
  const numFlutes = params.numFlutes ?? 2;
  const Q = ((params.flowRateMlPerSec ?? 25.0) * 1e-6) / numFlutes; // Flow per flute (m³/s)
  const gasTemp = params.gasTempCelsius ?? 60.0;

  const { mu, rho } = calculateGasProperties(gasTemp);

  const fluteArea = Math.PI * Math.pow(Dh / 2, 2);
  const axialVelocity = Q / fluteArea; // m/s

  const Re = (rho * axialVelocity * Dh) / mu;
  const De = Rc > 0 ? Re * Math.sqrt(Dh / (2 * Rc)) : 0;

  let vSec = 0;
  if (De > 30) {
    vSec = 0.14 * axialVelocity * (De / Math.sqrt(1 + 0.012 * Math.pow(De, 2)));
  }

  const centAccel = Rc > 0 ? Math.pow(axialVelocity, 2) / (Rc * 9.80665) : 0;
  const pitchAngleFactor = pitch > 0 ? Math.sqrt(1 + Math.pow((2 * Math.PI * Rc) / pitch, 2)) : 1.0;
  const Leff = L * pitchAngleFactor;

  const dp_tar = 2.5e-6; // 2.5 µm particle
  const rho_tar = 1100;  // 1100 kg/m³
  const a_cent = Rc > 0 ? Math.pow(axialVelocity, 2) / Rc : 0;
  const v_drift = (Math.pow(dp_tar, 2) * rho_tar * a_cent) / (18 * mu);

  let filtEff = 0;
  if (axialVelocity > 0 && Dh > 0) {
    filtEff = 1 - Math.exp(-(v_drift * Leff) / (Dh * axialVelocity));
  }
  filtEff = Math.max(0, Math.min(1.0, filtEff));

  return {
    reynoldsNumber: Math.round(Re * 10) / 10,
    deanNumber: Math.round(De * 10) / 10,
    deanVortexEstablished: De > 36.0,
    secondaryVelocityMps: Math.round(vSec * 1000) / 1000,
    centrifugalForceG: Math.round(centAccel * 100) / 100,
    effectivePathLengthMm: Math.round(Leff * 1000 * 10) / 10,
    particulateFiltrationEfficiency2_5um: Math.round(filtEff * 1000) / 1000,
  };
}
