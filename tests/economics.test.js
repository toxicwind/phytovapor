import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateUnitEconomics,
  runWholesaleDeflationStressTest
} from '../dist/economics/index.js';

test('Economics: Biomass to Finished Form Factor Conversion', () => {
  const econ = calculateUnitEconomics({
    wholesaleSpotPricePerPoundUsd: 625.0,
    retailPricePerUnitUsd: 36.0,
    unitFlowerGrams: 2.0,
    craftYieldPenaltyPct: 32.0,
  });

  assert.equal(econ.wholesaleSpotPricePerPoundUsd, 625.0);
  assert.equal(econ.retailPricePerGramUsd, 18.0);
  assert.equal(econ.realizedRetailValuePerPoundUsd, 8165);
  assert.ok(econ.valueAddMultiplier > 10.0, 'Value add multiplier must be > 10x over commodity spot');
  assert.ok(econ.grossMarginPercentage > 60.0, 'Gross margin should exceed 60%');
  assert.ok(econ.cogs.totalCogsUsd > 10.0 && econ.cogs.totalCogsUsd < 16.0, 'COGS per unit in expected range');
});

test('Economics: Wholesale Deflation Stress Testing', () => {
  const scenarios = runWholesaleDeflationStressTest(36.0, 2.0);
  assert.equal(scenarios.length, 5);

  const bull = scenarios[0]; // $1,800/lb
  const floor = scenarios[4]; // $200/lb

  assert.ok(bull.result.cogs.biomassCostUsd > floor.result.cogs.biomassCostUsd, 'Biomass COGS drops with wholesale spot');
  assert.ok(floor.result.grossMarginPercentage > bull.result.grossMarginPercentage, 'Margins expand under commodity deflation');
});
