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
  odorThresholdPpb: number; // In air (parts per billion)
  odorThresholdUgM3: number;
  primarySensoryDescriptors: string[];
  sensoryWeights: {
    marine_saline: number;    // Dimethyl sulfide / ocean brine
    skunk_gas: number;         // 321MBT / prenylthiol / allium
    church_incense: number;    // Incensole acetate / frankincense / haze
    tropical_citrus: number;   // 3MHA / limonene / passionfruit
    earth_wood: number;        // Myrcene / caryophyllene / humulene
  };
}

export const VOLATILE_REGISTRY: Record<string, VolatileCompound> = {
  '321mbt': {
    id: '321mbt',
    name: '3-Methyl-2-butene-1-thiol (Prenylthiol)',
    chemicalFormula: 'C5H10S',
    casNumber: '5287-45-6',
    category: 'vsc_thiol',
    odorThresholdPpb: 0.00005, // 0.05 ppt = 0.00005 ppb
    odorThresholdUgM3: 0.0002,
    primarySensoryDescriptors: ['skunk', 'gas', 'sulfurous', 'pungent weed', 'rubber'],
    sensoryWeights: { marine_saline: 0.15, skunk_gas: 1.0, church_incense: 0.0, tropical_citrus: 0.0, earth_wood: 0.1 },
  },
  dms: {
    id: 'dms',
    name: 'Dimethyl sulfide',
    chemicalFormula: 'C2H6S',
    casNumber: '75-18-3',
    category: 'vsc_thiol',
    odorThresholdPpb: 0.02,
    odorThresholdUgM3: 0.05,
    primarySensoryDescriptors: ['oceanic', 'sea brine', 'low-tide kelp', 'cooked cabbage', 'marine funk'],
    sensoryWeights: { marine_saline: 1.0, skunk_gas: 0.3, church_incense: 0.0, tropical_citrus: 0.0, earth_wood: 0.05 },
  },
  methanethiol: {
    id: 'methanethiol',
    name: 'Methanethiol (Methyl mercaptan)',
    chemicalFormula: 'CH4S',
    casNumber: '74-93-1',
    category: 'vsc_thiol',
    odorThresholdPpb: 0.07,
    odorThresholdUgM3: 0.14,
    primarySensoryDescriptors: ['rotten marsh', 'garlic', 'decomposing seaweed', 'sulfur'],
    sensoryWeights: { marine_saline: 0.85, skunk_gas: 0.6, church_incense: 0.0, tropical_citrus: 0.0, earth_wood: 0.0 },
  },
  '3mha': {
    id: '3mha',
    name: '3-Mercaptohexyl acetate',
    chemicalFormula: 'C8H16O2S',
    casNumber: '136954-20-6',
    category: 'vsc_thiol',
    odorThresholdPpb: 0.004,
    odorThresholdUgM3: 0.03,
    primarySensoryDescriptors: ['tropical passionfruit', 'guava', 'catty blackcurrant', 'grapefruit'],
    sensoryWeights: { marine_saline: 0.0, skunk_gas: 0.25, church_incense: 0.0, tropical_citrus: 1.0, earth_wood: 0.0 },
  },
  incensole: {
    id: 'incensole',
    name: 'Incensole Acetate',
    chemicalFormula: 'C22H36O3',
    casNumber: '34701-53-6',
    category: 'resinous_sacral',
    odorThresholdPpb: 0.45,
    odorThresholdUgM3: 6.4,
    primarySensoryDescriptors: ['church incense', 'frankincense', 'warm balsamic resin', 'sacral amber'],
    sensoryWeights: { marine_saline: 0.0, skunk_gas: 0.0, church_incense: 1.0, tropical_citrus: 0.0, earth_wood: 0.3 },
  },
  pinene: {
    id: 'pinene',
    name: 'alpha-Pinene',
    chemicalFormula: 'C10H16',
    casNumber: '80-56-8',
    category: 'monoterpenoid',
    odorThresholdPpb: 6.0,
    odorThresholdUgM3: 33.5,
    primarySensoryDescriptors: ['sharp pine', 'fresh forest', 'resinous balsam', 'coniferous'],
    sensoryWeights: { marine_saline: 0.0, skunk_gas: 0.05, church_incense: 0.55, tropical_citrus: 0.1, earth_wood: 0.8 },
  },
  terpinolene: {
    id: 'terpinolene',
    name: 'Terpinolene',
    chemicalFormula: 'C10H16',
    casNumber: '586-62-9',
    category: 'monoterpenoid',
    odorThresholdPpb: 20.0,
    odorThresholdUgM3: 111.0,
    primarySensoryDescriptors: ['herbal haze', 'woody pine', 'floral citrus', 'classic piff'],
    sensoryWeights: { marine_saline: 0.0, skunk_gas: 0.1, church_incense: 0.65, tropical_citrus: 0.35, earth_wood: 0.5 },
  },
  myrcene: {
    id: 'myrcene',
    name: 'beta-Myrcene',
    chemicalFormula: 'C10H16',
    casNumber: '123-35-3',
    category: 'monoterpenoid',
    odorThresholdPpb: 13.0,
    odorThresholdUgM3: 72.0,
    primarySensoryDescriptors: ['earthy', 'musky', 'clove', 'ripe mango', 'herbal'],
    sensoryWeights: { marine_saline: 0.05, skunk_gas: 0.15, church_incense: 0.0, tropical_citrus: 0.2, earth_wood: 0.95 },
  },
  limonene: {
    id: 'limonene',
    name: 'd-Limonene',
    chemicalFormula: 'C10H16',
    casNumber: '5989-27-5',
    category: 'monoterpenoid',
    odorThresholdPpb: 10.0,
    odorThresholdUgM3: 56.0,
    primarySensoryDescriptors: ['orange citrus', 'bright lemon zest', 'clean sweet'],
    sensoryWeights: { marine_saline: 0.0, skunk_gas: 0.0, church_incense: 0.0, tropical_citrus: 1.0, earth_wood: 0.1 },
  },
  caryophyllene: {
    id: 'caryophyllene',
    name: 'beta-Caryophyllene',
    chemicalFormula: 'C15H24',
    casNumber: '87-44-5',
    category: 'sesquiterpenoid',
    odorThresholdPpb: 64.0,
    odorThresholdUgM3: 535.0,
    primarySensoryDescriptors: ['black pepper', 'spicy woody', 'warm clove', 'dry timber'],
    sensoryWeights: { marine_saline: 0.0, skunk_gas: 0.1, church_incense: 0.3, tropical_citrus: 0.0, earth_wood: 1.0 },
  },
  humulene: {
    id: 'humulene',
    name: 'alpha-Humulene',
    chemicalFormula: 'C15H24',
    casNumber: '6753-98-6',
    category: 'sesquiterpenoid',
    odorThresholdPpb: 120.0,
    odorThresholdUgM3: 1000.0,
    primarySensoryDescriptors: ['hoppy', 'earthy woody', 'subtle spice', 'undergrowth'],
    sensoryWeights: { marine_saline: 0.2, skunk_gas: 0.05, church_incense: 0.2, tropical_citrus: 0.0, earth_wood: 0.9 },
  },
};

export interface CultivarProfilePreset {
  name: string;
  breederOrBrand: string;
  description: string;
  concentrationsPpb: Record<string, number>;
}

export const CULTIVAR_PRESETS: Record<string, CultivarProfilePreset> = {
  garlic_banger_gdl: {
    name: 'Garlic Banger',
    breederOrBrand: 'Green Dot Labs',
    description: 'Heavy savory marine kelp, allium, and diesel funk driven by elevated DMS and 321MBT with humulene.',
    concentrationsPpb: {
      '321mbt': 8.5,
      dms: 14.2,
      methanethiol: 2.1,
      myrcene: 4500.0,
      caryophyllene: 3200.0,
      humulene: 1800.0,
      limonene: 1200.0,
      pinene: 450.0,
    },
  },
  hazelnut_piff_710: {
    name: 'Hazel Nut Piff #8',
    breederOrBrand: '710 Labs',
    description: 'Bespoke Dominican/NYC uptown haze with consecrated church incense, sandalwood, and coniferous pine.',
    concentrationsPpb: {
      incensole: 4.8,
      pinene: 3800.0,
      terpinolene: 2900.0,
      caryophyllene: 2100.0,
      myrcene: 1100.0,
      '321mbt': 0.15,
      dms: 0.01,
      limonene: 650.0,
    },
  },
  tmz_candy_fumez: {
    name: 'TMZ #16 (Z x C. Fumez)',
    breederOrBrand: '710 Labs',
    description: 'Intense tropical confectionary notes layered with sweet guava, exotic citrus, and passionfruit thiols.',
    concentrationsPpb: {
      '3mha': 0.65,
      limonene: 6200.0,
      myrcene: 2400.0,
      caryophyllene: 1400.0,
      '321mbt': 0.8,
      pinene: 320.0,
      dms: 0.02,
    },
  },
};
