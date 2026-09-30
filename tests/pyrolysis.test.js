import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateThermalProfile,
  simulatePuffDistillation,
  simulateAerosolDistribution,
  KNOWN_ANALYTES
} from '../dist/pyrolysis/index.js';

test('Pyrolysis: Thermal Profile & Combustion Zones', () => {
  const profile = calculateThermalProfile({
    emberTempCelsius: 820.0,
    ambientTempCelsius: 22.0,
    rodLengthMm: 50.0,
    isPuffing: true,
  });

  assert.equal(profile.emberTempCelsius, 820.0);
  assert.ok(profile.pyrolysisZoneLengthMm > 1.0 && profile.pyrolysisZoneLengthMm < 15.0, 'Pyrolysis zone thickness bounded');
  assert.ok(profile.distillationZoneLengthMm > 2.0 && profile.distillationZoneLengthMm < 25.0, 'Distillation zone thickness bounded');

  // Ember slice
  const emberSlice = profile.slices[0];
  assert.equal(emberSlice.zone, 'combustion');
  assert.equal(emberSlice.tempCelsius, 820.0);

  // Far rod slice
  const farSlice = profile.slices[profile.slices.length - 1];
  assert.equal(farSlice.zone, 'condensation');
  assert.ok(farSlice.tempCelsius < 30.0, 'Far rod must be close to ambient');
});

test('Pyrolysis: Distillation & Volatilization Fractions', () => {
  const comp = {
    thca: 500.0,
    myrcene: 25.0,
    caryophyllene: 15.0,
    dms: 0.05,
    incensole: 0.02,
  };

  const results = simulatePuffDistillation(comp, 195.0);

  // DMS has very low boiling point (37.3°C) -> high volatilization fraction
  assert.ok(results.dms.volatilizationFraction > 0.85, 'DMS should volatilize near completely at 195°C');

  // Myrcene (b.p. 167°C) vs Caryophyllene (b.p. 262°C)
  assert.ok(results.myrcene.volatilizationFraction > results.caryophyllene.volatilizationFraction, 'Monoterpenes volatilize faster than sesquiterpenes');

  // THCA decarboxylation
  assert.ok(results.thca.decarboxylationEfficiency !== undefined, 'THCA must report decarboxylation efficiency');
  assert.ok(results.thca.decarboxylationEfficiency > 0.80, 'THCA decarboxylates efficiently at 195°C');
});

test('Pyrolysis: Aerosol Droplet Nucleation & Size Distribution', () => {
  const aerosol = simulateAerosolDistribution({
    mmadMicrons: 0.54,
    geometricStdDev: 1.52,
    totalAerosolMassMg: 8.5,
  });

  assert.equal(aerosol.mmadMicrons, 0.54);
  assert.ok(aerosol.totalParticulateCountEstimate > 1e7, 'Total droplet count should be in the millions');
  assert.ok(aerosol.overallAlveolarDepositionPercentage > 45.0, 'Submicron aerosol must exhibit high alveolar deposition (>45%)');
  assert.equal(aerosol.sizeDistributionBuckets.length, 7, '7 size buckets generated');
});
