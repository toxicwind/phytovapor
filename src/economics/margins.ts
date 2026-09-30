/**
 * Sensitivity & Market Deflation Margin Stress-Testing.
 */

import { calculateUnitEconomics, EconomicsResult } from './model.js';

export interface StressTestScenario {
  wholesaleSpotPriceUsd: number;
  scenarioName: string;
  result: EconomicsResult;
}

export function runWholesaleDeflationStressTest(
  retailPricePerUnitUsd: number = 36.0,
  flowerWeightGrams: number = 2.0
): StressTestScenario[] {
  const spotPriceScenarios = [
    { price: 1800.0, name: 'Historical Bull Market ($1,800/lb)' },
    { price: 1000.0, name: 'Mature Market Normal ($1,000/lb)' },
    { price: 625.0,  name: 'Current Colorado Commodity Spot ($625/lb)' },
    { price: 350.0,  name: 'Severe Agricultural Surplus ($350/lb)' },
    { price: 200.0,  name: 'Extracted Biomass Floor ($200/lb)' },
  ];

  return spotPriceScenarios.map((sc) => ({
    wholesaleSpotPriceUsd: sc.price,
    scenarioName: sc.name,
    result: calculateUnitEconomics({
      wholesaleSpotPricePerPoundUsd: sc.price,
      retailPricePerUnitUsd,
      unitFlowerGrams: flowerWeightGrams,
    }),
  }));
}
