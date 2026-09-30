/**
 * Botanical Volatile & Odor Threshold Database.
 * Contains olfactory detection thresholds and 5-axis perceptual weights.
 */
export interface VolatileCompound {
    id: string;
    name: string;
    chemicalFormula: string;
    casNumber: string;
    category: 'vsc_thiol' | 'monoterpenoid' | 'sesquiterpenoid' | 'resinous_sacral';
    odorThresholdPpb: number;
    odorThresholdUgM3: number;
    primarySensoryDescriptors: string[];
    sensoryWeights: {
        marine_saline: number;
        skunk_gas: number;
        church_incense: number;
        tropical_citrus: number;
        earth_wood: number;
    };
}
export declare const VOLATILE_REGISTRY: Record<string, VolatileCompound>;
export interface CultivarProfilePreset {
    name: string;
    breederOrBrand: string;
    description: string;
    concentrationsPpb: Record<string, number>;
}
export declare const CULTIVAR_PRESETS: Record<string, CultivarProfilePreset>;
//# sourceMappingURL=database.d.ts.map