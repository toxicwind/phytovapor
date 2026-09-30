import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOAVs,
  computeSensoryRadar,
  CULTIVAR_PRESETS,
  VOLATILE_REGISTRY
} from '../dist/sensory/index.js';

test('Sensory: Odor Activity Value (OAV) Calculation', () => {
  const sampleConcs = {
    '321mbt': 5.0, // 5 ppb, threshold = 0.00005 ppb -> OAV = 100,000
    myrcene: 2000.0, // 2000 ppb, threshold = 13 ppb -> OAV = ~153.8
  };

  const oavResult = calculateOAVs(sampleConcs);
  assert.equal(oavResult.activeOdorantsCount, 2);
  assert.equal(oavResult.dominantCompound.id, '321mbt', '321MBT must dominate due to ultra-low threshold');
  assert.equal(oavResult.dominantCompound.oav, 100000);
});

test('Sensory: Cultivar Preset Differentiation (Marine vs Church Incense vs Candy)', () => {
  // 1. Garlic Banger (Green Dot Labs) -> Marine / Skunk dominant
  const gdlRadar = computeSensoryRadar(CULTIVAR_PRESETS.garlic_banger_gdl.concentrationsPpb);
  assert.ok(gdlRadar.marine_saline > 50, 'Garlic Banger must have strong marine/saline score (>50)');
  assert.ok(gdlRadar.skunk_gas > 70, 'Garlic Banger must have strong skunk/gas score (>70)');
  assert.ok(gdlRadar.church_incense < 40, 'Garlic Banger has low church incense (<40)');

  // 2. Hazel Nut Piff #8 (710 Labs) -> Church Incense prominent
  const piffRadar = computeSensoryRadar(CULTIVAR_PRESETS.hazelnut_piff_710.concentrationsPpb);
  assert.ok(piffRadar.church_incense > 50, 'Hazel Nut Piff must have prominent church incense score (>50)');
  assert.ok(piffRadar.church_incense > piffRadar.marine_saline * 5, 'Church incense must strongly exceed marine notes (>5x)');

  // 3. TMZ #16 (710 Labs) -> Tropical Citrus dominant
  const tmzRadar = computeSensoryRadar(CULTIVAR_PRESETS.tmz_candy_fumez.concentrationsPpb);
  assert.ok(tmzRadar.tropical_citrus > 70, 'TMZ #16 must have high tropical citrus score (>70)');
});
