/**
 * Normalized 5-Axis Perceptual Radar Vector.
 * Maps volatile concentrations into human sensory space (0 - 100 score).
 */

import { VOLATILE_REGISTRY } from './database.js';
import { calculateOAVs } from './oav.js';

export interface SensoryRadarScores {
  marine_saline: number;    // Dimethyl sulfide / ocean brine
  skunk_gas: number;         // 321MBT / prenylthiol / allium
  church_incense: number;    // Incensole acetate / frankincense / haze
  tropical_citrus: number;   // 3MHA / limonene / passionfruit
  earth_wood: number;        // Myrcene / caryophyllene / humulene
  dominantAxis: 'marine_saline' | 'skunk_gas' | 'church_incense' | 'tropical_citrus' | 'earth_wood';
}

export function computeSensoryRadar(concentrationsPpb: Record<string, number>): SensoryRadarScores {
  const oavAnalysis = calculateOAVs(concentrationsPpb);

  const rawScores = {
    marine_saline: 0,
    skunk_gas: 0,
    church_incense: 0,
    tropical_citrus: 0,
    earth_wood: 0,
  };

  for (const item of oavAnalysis.compounds) {
    if (!item.isSensoryActive) continue;
    const compound = VOLATILE_REGISTRY[item.id];
    if (!compound) continue;

    // Perceived intensity scales logarithmically with OAV (Stevens' power law / Fechner's law)
    const perceivedPotency = Math.log10(item.oav + 1);

    rawScores.marine_saline += perceivedPotency * compound.sensoryWeights.marine_saline;
    rawScores.skunk_gas += perceivedPotency * compound.sensoryWeights.skunk_gas;
    rawScores.church_incense += perceivedPotency * compound.sensoryWeights.church_incense;
    rawScores.tropical_citrus += perceivedPotency * compound.sensoryWeights.tropical_citrus;
    rawScores.earth_wood += perceivedPotency * compound.sensoryWeights.earth_wood;
  }

  // Normalize to 0 - 100 relative to the strongest sensory channel
  const maxScore = Math.max(
    rawScores.marine_saline,
    rawScores.skunk_gas,
    rawScores.church_incense,
    rawScores.tropical_citrus,
    rawScores.earth_wood,
    1.0
  );

  const norm = (val: number) => Math.min(100, Math.round((val / maxScore) * 100));

  const scores = {
    marine_saline: norm(rawScores.marine_saline),
    skunk_gas: norm(rawScores.skunk_gas),
    church_incense: norm(rawScores.church_incense),
    tropical_citrus: norm(rawScores.tropical_citrus),
    earth_wood: norm(rawScores.earth_wood),
  };

  let domAxis: 'marine_saline' | 'skunk_gas' | 'church_incense' | 'tropical_citrus' | 'earth_wood' = 'earth_wood';
  let highest = -1;
  for (const [k, v] of Object.entries(scores)) {
    if (v > highest) {
      highest = v;
      domAxis = k as any;
    }
  }

  return {
    ...scores,
    dominantAxis: domAxis,
  };
}
