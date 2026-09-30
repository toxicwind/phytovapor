/**
 * Odor Activity Value (OAV) Calculation Engine.
 * OAV = Concentration / Olfactory Detection Threshold.
 */

import { VOLATILE_REGISTRY, VolatileCompound } from './database.js';

export interface AnalyteOAVResult {
  id: string;
  name: string;
  category: string;
  concentrationPpb: number;
  odorThresholdPpb: number;
  oav: number;
  logOav: number;
  isSensoryActive: boolean; // OAV >= 1.0 means human olfactory detection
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

export function calculateOAVs(concentrationsPpb: Record<string, number>): CultivarOAVAnalysis {
  const results: AnalyteOAVResult[] = [];

  for (const [id, concPpb] of Object.entries(concentrationsPpb)) {
    const compound = VOLATILE_REGISTRY[id] ?? {
      id,
      name: id,
      chemicalFormula: 'Unknown',
      casNumber: 'N/A',
      category: 'monoterpenoid',
      odorThresholdPpb: 10.0,
      odorThresholdUgM3: 50.0,
      primarySensoryDescriptors: ['herbal'],
      sensoryWeights: { marine_saline: 0, skunk_gas: 0, church_incense: 0, tropical_citrus: 0, earth_wood: 1 },
    };

    const oav = concPpb / compound.odorThresholdPpb;
    const logOav = oav > 0 ? Math.log10(oav) : 0;

    results.push({
      id,
      name: compound.name,
      category: compound.category,
      concentrationPpb: Math.round(concPpb * 1000) / 1000,
      odorThresholdPpb: compound.odorThresholdPpb,
      oav: Math.round(oav * 10) / 10,
      logOav: Math.round(logOav * 100) / 100,
      isSensoryActive: oav >= 1.0,
      primaryDescriptors: compound.primarySensoryDescriptors,
    });
  }

  // Sort descending by Odor Activity Value
  results.sort((a, b) => b.oav - a.oav);

  const active = results.filter((r) => r.isSensoryActive);
  const dominant = results[0] ?? {
    id: 'none',
    name: 'None',
    category: 'none',
    concentrationPpb: 0,
    odorThresholdPpb: 1,
    oav: 0,
    logOav: 0,
    isSensoryActive: false,
    primaryDescriptors: ['inert'],
  };

  const top3 = results.slice(0, 3);
  const summaryDescriptors = Array.from(new Set(top3.flatMap((t) => t.primaryDescriptors))).slice(0, 5);

  return {
    totalAnalyzedCompounds: results.length,
    activeOdorantsCount: active.length,
    compounds: results,
    dominantCompound: dominant,
    topOdorants: results.slice(0, 5),
    perceivedAromaSummary: summaryDescriptors.join(', '),
  };
}
