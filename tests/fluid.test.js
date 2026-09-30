import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateErgunPressureDrop,
  calculateDeanVortices,
  simulateFilterCooling,
  compareFilterGeometries
} from '../dist/fluid/index.js';

test('Fluid Dynamics: Ergun Equation Pressure Drop', () => {
  const result = calculateErgunPressureDrop({
    bedLengthMm: 45.0,
    bedDiameterMm: 8.5,
    voidFraction: 0.42,
    particleDiameterMm: 1.1,
    flowRateMlPerSec: 25.0,
  });

  assert.ok(result.pressureDropPa > 200, 'Pressure drop should be greater than 200 Pa for typical draw');
  assert.ok(result.pressureDropPa < 800, 'Pressure drop should be less than 800 Pa to remain inhalable');
  assert.ok(result.superficialVelocityMps > 0.3 && result.superficialVelocityMps < 0.6, 'Superficial velocity in range');
  assert.equal(result.flowRegime, 'transitional', 'Particle Reynolds number indicates transitional regime');
});

test('Fluid Dynamics: Dean Vortices in Helical Flutes', () => {
  const straight = calculateDeanVortices({
    channelHydraulicDiameterMm: 3.5,
    helixRadiusMm: 0,
    helicalPitchMm: 0,
    totalLengthMm: 20.0,
    flowRateMlPerSec: 25.0,
  });
  assert.equal(straight.deanNumber, 0, 'Straight filter must have Dean number 0');
  assert.equal(straight.deanVortexEstablished, false, 'No Dean vortices in straight tube');

  const fusilli = calculateDeanVortices({
    channelHydraulicDiameterMm: 1.8,
    helixRadiusMm: 3.5,
    helicalPitchMm: 12.0,
    totalLengthMm: 22.0,
    flowRateMlPerSec: 25.0,
  });
  assert.ok(fusilli.deanNumber > 100, 'Helical pasta flutes should establish significant Dean number (>100)');
  assert.equal(fusilli.deanVortexEstablished, true, 'Dean vortex pair should be established');
  assert.ok(fusilli.effectivePathLengthMm > 22.0, 'Effective path length must exceed physical length');
  assert.ok(fusilli.particulateFiltrationEfficiency2_5um > 0.20, 'Centrifugal impaction should filter tar droplets');
});

test('Fluid Dynamics: Filter Thermal Dissipation Comparison', () => {
  const comp = compareFilterGeometries({ flowRateMlPerSec: 25.0, inletTempCelsius: 85.0 });

  assert.ok(comp.paper.exitTempCelsius > comp.glass.exitTempCelsius, 'Paper cools less than glass');
  assert.ok(comp.glass.exitTempCelsius > comp.fusilli.exitTempCelsius, 'Glass cools less than helical semolina');
  assert.ok(comp.fusilli.exitTempCelsius < 45.0, 'Fusilli should reduce smoke to near-body temperature');
  assert.ok(comp.fusilli.wettedSurfaceAreaMm2 > comp.paper.wettedSurfaceAreaMm2 * 2, 'Fusilli wetted surface area > 2x paper');
});
