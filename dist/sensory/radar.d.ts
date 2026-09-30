/**
 * Normalized 5-Axis Perceptual Radar Vector.
 * Maps volatile concentrations into human sensory space (0 - 100 score).
 */
export interface SensoryRadarScores {
    marine_saline: number;
    skunk_gas: number;
    church_incense: number;
    tropical_citrus: number;
    earth_wood: number;
    dominantAxis: 'marine_saline' | 'skunk_gas' | 'church_incense' | 'tropical_citrus' | 'earth_wood';
}
export declare function computeSensoryRadar(concentrationsPpb: Record<string, number>): SensoryRadarScores;
//# sourceMappingURL=radar.d.ts.map