/**
 * Phytochemical Processing & Finished Form-Factor Unit Economics.
 * Models value-add conversion of wholesale agricultural biomass into luxury packaged goods.
 */
const GRAMS_PER_POUND = 453.592;
export function calculateUnitEconomics(params = {}) {
    const spotPerLb = params.wholesaleSpotPricePerPoundUsd ?? 625.0; // Current Colorado AMR baseline
    const retailPrice = params.retailPricePerUnitUsd ?? 36.0;
    const flowerGrams = params.unitFlowerGrams ?? (params.formFactor === 'multipack_5' ? 3.75 : 2.0);
    const yieldPenalty = params.craftYieldPenaltyPct ?? 32.0;
    const baseWholesalePerGram = spotPerLb / GRAMS_PER_POUND;
    // Craft penalty increases effective input cost per gram due to reduced harvest density
    const effectiveBiomassCostPerGram = baseWholesalePerGram * (1 + yieldPenalty / 100);
    let hardwareCost = params.packagingHardwareCostUsd ?? 4.25; // Case, fusilli crutch, tube
    let laborCost = params.laborCostPerUnitUsd ?? 3.50; // Hand-rolled artisan labor
    const testingCost = 0.65; // Compliance batch testing amortized
    if (params.formFactor === 'multipack_5') {
        hardwareCost = params.packagingHardwareCostUsd ?? 5.50;
        laborCost = params.laborCostPerUnitUsd ?? 5.00;
    }
    else if (params.formFactor === 'jarred_eighth') {
        hardwareCost = params.packagingHardwareCostUsd ?? 2.80;
        laborCost = params.laborCostPerUnitUsd ?? 1.50;
    }
    const biomassCogs = effectiveBiomassCostPerGram * flowerGrams;
    const totalCogs = biomassCogs + hardwareCost + laborCost + testingCost;
    const retailPricePerGram = retailPrice / flowerGrams;
    const realizedPerPound = retailPricePerGram * GRAMS_PER_POUND;
    const valueAddMultiplier = realizedPerPound / spotPerLb;
    const grossProfit = retailPrice - totalCogs;
    const grossMarginPct = (grossProfit / retailPrice) * 100;
    // Approximate operator operating margin after 280E federal tax handicap and distribution
    const opMarginPct = grossMarginPct * 0.58;
    return {
        formFactor: params.formFactor ?? 'single_handroll',
        unitFlowerGrams: flowerGrams,
        wholesaleSpotPricePerPoundUsd: Math.round(spotPerLb * 100) / 100,
        wholesaleCostPerGramUsd: Math.round(baseWholesalePerGram * 100) / 100,
        effectiveBiomassCostPerGramUsd: Math.round(effectiveBiomassCostPerGram * 100) / 100,
        retailPricePerUnitUsd: Math.round(retailPrice * 100) / 100,
        retailPricePerGramUsd: Math.round(retailPricePerGram * 100) / 100,
        realizedRetailValuePerPoundUsd: Math.round(realizedPerPound),
        valueAddMultiplier: Math.round(valueAddMultiplier * 10) / 10,
        cogs: {
            biomassCostUsd: Math.round(biomassCogs * 100) / 100,
            packagingHardwareUsd: Math.round(hardwareCost * 100) / 100,
            directLaborUsd: Math.round(laborCost * 100) / 100,
            testingAndComplianceUsd: Math.round(testingCost * 100) / 100,
            totalCogsUsd: Math.round(totalCogs * 100) / 100,
        },
        grossProfitPerUnitUsd: Math.round(grossProfit * 100) / 100,
        grossMarginPercentage: Math.round(grossMarginPct * 10) / 10,
        operatingMarginPercentageEstimate: Math.round(opMarginPct * 10) / 10,
    };
}
//# sourceMappingURL=model.js.map