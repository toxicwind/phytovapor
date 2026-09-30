/**
 * Odor Activity Value (OAV) Calculation Engine.
 * OAV = Concentration / Olfactory Detection Threshold.
 */
export interface AnalyteOAVResult {
    id: string;
    name: string;
    category: string;
    concentrationPpb: number;
    odorThresholdPpb: number;
    oav: number;
    logOav: number;
    isSensoryActive: boolean;
    primaryDescriptors: string[];
}
export interface CultivarOAVAnalysis {
    totalAnalyzedCompounds: number;
    activeOdorantsCount: number;
    compounds: AnalyteOAVResult[];
    dominantCompound: AnalyteOAVResult;
    topOdorants: AnalyteOAVResult[];
    perceivedAromaSummary: string;
}
export declare function calculateOAVs(concentrationsPpb: Record<string, number>): CultivarOAVAnalysis;
//# sourceMappingURL=oav.d.ts.map