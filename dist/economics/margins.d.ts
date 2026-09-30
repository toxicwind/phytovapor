/**
 * Sensitivity & Market Deflation Margin Stress-Testing.
 */
import { EconomicsResult } from './model.js';
export interface StressTestScenario {
    wholesaleSpotPriceUsd: number;
    scenarioName: string;
    result: EconomicsResult;
}
export declare function runWholesaleDeflationStressTest(retailPricePerUnitUsd?: number, flowerWeightGrams?: number): StressTestScenario[];
//# sourceMappingURL=margins.d.ts.map