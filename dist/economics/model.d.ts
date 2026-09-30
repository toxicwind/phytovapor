/**
 * Phytochemical Processing & Finished Form-Factor Unit Economics.
 * Models value-add conversion of wholesale agricultural biomass into luxury packaged goods.
 */
export interface UnitEconomicsParams {
    wholesaleSpotPricePerPoundUsd?: number;
    retailPricePerUnitUsd?: number;
    unitFlowerGrams?: number;
    formFactor?: 'single_handroll' | 'multipack_5' | 'jarred_eighth';
    craftYieldPenaltyPct?: number;
    laborCostPerUnitUsd?: number;
    packagingHardwareCostUsd?: number;
    stateExciseTaxRatePct?: number;
}
export interface COGSBreakdown {
    biomassCostUsd: number;
    packagingHardwareUsd: number;
    directLaborUsd: number;
    testingAndComplianceUsd: number;
    totalCogsUsd: number;
}
export interface EconomicsResult {
    formFactor: string;
    unitFlowerGrams: number;
    wholesaleSpotPricePerPoundUsd: number;
    wholesaleCostPerGramUsd: number;
    effectiveBiomassCostPerGramUsd: number;
    retailPricePerUnitUsd: number;
    retailPricePerGramUsd: number;
    realizedRetailValuePerPoundUsd: number;
    valueAddMultiplier: number;
    cogs: COGSBreakdown;
    grossProfitPerUnitUsd: number;
    grossMarginPercentage: number;
    operatingMarginPercentageEstimate: number;
}
export declare function calculateUnitEconomics(params?: UnitEconomicsParams): EconomicsResult;
//# sourceMappingURL=model.d.ts.map