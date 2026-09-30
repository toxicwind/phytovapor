# 🌿 PhytoVapor

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Bun: Preferred](https://img.shields.io/badge/runtime-Bun%20%7C%20Node.js%2018%2B-orange.svg)](https://bun.sh/)
[![Tests: Passing](https://img.shields.io/badge/tests-5%2F5%20passed-brightgreen.svg)](tests/runner.js)
[![MCP Spec: 2024-11-05](https://img.shields.io/badge/MCP-2024--11--05-blueviolet.svg)](src/mcp/server.ts)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0%20runtime-success.svg)](package.json)

A universal, production-grade, zero-dependency TypeScript and Bun/Node.js simulation engine for **botanical aerosol dynamics**, **moving-bed smoldering pyrolysis**, **volatile sensory Odor Activity Value (OAV) modeling**, **Dean vortex helical filtration**, and **wholesale-to-retail processing yield economics**.

Engineered for botanical scientists, extraction engineers, luxury consumer packaged goods (CPG) formulators, and AI agent developers. Includes an out-of-the-box **Model Context Protocol (MCP)** stdio server compatible with Claude Desktop, Cursor, and Zed.

---

## 📑 Table of Contents

- [Architectural Overview](#-architectural-overview)
- [Physical & Mathematical Formulations](#-physical--mathematical-formulations)
  - [1. Ergun Porous Bed Fluid Dynamics](#1-ergun-porous-bed-fluid-dynamics)
  - [2. Dean Vortices & Helical Particle Filtration](#2-dean-vortices--helical-particle-filtration)
  - [3. Convective & Conductive Thermal Dissipation](#3-convective--conductive-thermal-dissipation)
  - [4. Moving-Bed Pyrolysis & Thermal Chromatography](#4-moving-bed-pyrolysis--thermal-chromatography)
  - [5. Droplet Nucleation & Pulmonary Deposition](#5-droplet-nucleation--pulmonary-deposition)
  - [6. Odor Activity Value (OAV) & 5-Axis Sensory Radar](#6-odor-activity-value-oav--5-axis-sensory-radar)
  - [7. Biomass-to-Finished-Good Unit Economics](#7-biomass-to-finished-good-unit-economics)
- [Module Map & Directory Structure](#-module-map--directory-structure)
- [Installation & Quickstart](#-installation--quickstart)
- [CLI Command Suite](#-cli-command-suite)
- [Core API Reference](#-core-api-reference)
  - [phytovapor/fluid](#1-phytovaporfluid)
  - [phytovapor/pyrolysis](#2-phytovaporpyrolysis)
  - [phytovapor/sensory](#3-phytovaporsensory)
  - [phytovapor/economics](#4-phytovaporeconomics)
- [Model Context Protocol (MCP) Integration](#-model-context-protocol-mcp-integration)
- [Automated Verification & Testing](#-automated-verification--testing)
- [License](#-license)

---

## 🏛 Architectural Overview

```
┌────────────────────────────────────────────────────────────────────────┐
│                               PHYTOVAPOR                               │
├───────────────────┬───────────────────┬────────────────────────────────┤
│       fluid       │     pyrolysis     │            sensory             │
│                   │                   │                                │
│ • Ergun Equation  │ • Moving-Bed T(x) │ • Odor Activity Values (OAV)   │
│ • Dean Vortices   │ • Volatilization  │ • VSC vs Terpene Profiling     │
│ • Static Mixing   │ • Decarboxylation │ • 5-Axis Radar Vectoring       │
│ • Filter Cooling  │ • Droplet MMAD    │ • Cultivar Presets (GDL, 710)  │
├───────────────────┴───────────────────┴────────────────────────────────┤
│                           economics & mcp                              │
│                                                                        │
│ • Biomass-to-Finished Realization ($/lb)                              │
│ • Craft Living-Soil Yield Penalty Modeling                             │
│ • Wholesale Deflation Stress-Testing ($1,800/lb -> $200/lb)            │
│ • Zero-Dependency stdio JSON-RPC 2.0 Model Context Protocol Server     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 📐 Physical & Mathematical Formulations

### 1. Ergun Porous Bed Fluid Dynamics
The unburned milled flower column acts as a packed bed of granular vegetal material. Pressure drop $\Delta P$ is modeled via the Brinkman-extended Ergun formulation:

$$\frac{\Delta P}{L} = 150 \frac{(1 - \epsilon)^2}{\epsilon^3} \frac{\mu(T) \cdot U}{d_p^2} + 1.75 \frac{1 - \epsilon}{\epsilon^3} \frac{\rho(T) \cdot U^2}{d_p}$$

Where:
* $L$: Unburned bed length ($\text{m}$)
* $\epsilon$: Void fraction / porosity ($\approx 0.38\text{--}0.45$)
* $U$: Superficial gas velocity ($Q / A$, $\text{m/s}$)
* $d_p$: Mean particle diameter ($\approx 0.8\text{--}1.4\,\text{mm}$)
* $\mu(T)$: Dynamic viscosity with temperature scaling: $\mu(T) = \mu_0 (T / T_0)^{0.7}$
* $\rho(T)$: Gas density with ideal gas scaling: $\rho(T) = \rho_0 (T_0 / T)$

### 2. Dean Vortices & Helical Particle Filtration
In helical static mixing channels (such as an extruded durum semolina fusilli crutch), fluid momentum develops a radial velocity component perpendicular to axial advection:

$$De = Re \sqrt{\frac{D_h}{2 R_c}} = \left(\frac{\rho v D_h}{\mu}\right) \sqrt{\frac{D_h}{2 R_c}}$$

Where $D_h$ is the hydraulic diameter of the helical flute and $R_c$ is the radius of curvature.
* For straight cylindrical paper/glass crutches: $De = 0$.
* For helical fusilli crutches: $De \approx 150\text{--}350$ during standard inhalation ($Q = 20\text{--}35\,\text{mL/s}$).

The centrifugal force accelerates heavier pyrolytic tar particles ($d_p > 2.5\,\mu\text{m}$, $\rho_p \approx 1100\,\text{kg/m}^3$) radially outward via Stokes drift:

$$v_{\text{drift}} = \frac{d_p^2 \cdot \rho_p \cdot a_{\text{cent}}}{18 \mu} = \frac{d_p^2 \cdot \rho_p \cdot v^2}{18 \mu R_c}$$

Yielding substantial particulate impaction filtration efficiency ($\eta > 35\%$) without capillary suction collapse from moisture.

```
[ SMOLDERING EMBER: 750°C - 850°C ]
               │
               ▼  (Axial Advection through Porous Bed)
[ PRE-FILTER VAPOR: 75°C - 90°C ]
               │
               ▼  (Helical Static Mixing Flutes)
┌────────────────────────────────────────────────────────┐
│ DEAN VORTEX DYNAMICS (De ≈ 280)                        │
│ • Centrifugal radial acceleration                      │
│ • Heavy tar particulate impaction (dp > 2.5 µm)        │
│ • High-surface-area semolina convective cooling        │
└────────────────────────────────────────────────────────┘
               │
               ▼  (Inhalation Stream: 36°C - 42°C)
[ ORAL MUCOSA & ALVEOLAR PERFUSION ]
```

### 3. Convective & Conductive Thermal Dissipation
Thermal attenuation through filter media is governed by convective heat transfer with Dean vortex boundary layer enhancement:

$$Nu_{\text{helical}} = 3.66 \cdot \left(1 + 0.045 \cdot De^{0.72}\right)$$

$$T_{\text{exit}} = T_{\text{ambient}} + (T_{\text{in}} - T_{\text{ambient}}) \exp\left(-\frac{h \cdot A_s}{\dot{m} C_p}\right)$$

| Filter Medium | Wetted Area $A_s$ | Thermal Mass $m \cdot c_p$ | Dean Number $De$ | Inflow $T_{\text{in}}$ | Exit $T_{\text{exit}}$ | Cooling $\Delta T$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Straight Cardboard** | $160\,\text{mm}^2$ | $0.20\,\text{J/K}$ | $0$ | $85^\circ\text{C}$ | $76.3^\circ\text{C}$ | $8.7^\circ\text{C}$ |
| **Borosilicate Glass** | $310\,\text{mm}^2$ | $1.00\,\text{J/K}$ | $0$ | $85^\circ\text{C}$ | $74.3^\circ\text{C}$ | $10.7^\circ\text{C}$ |
| **Durum Fusilli** | $680\,\text{mm}^2$ | $2.00\,\text{J/K}$ | $\approx 298$ | $85^\circ\text{C}$ | $\mathbf{38.2^\circ\text{C}}$ | $\mathbf{46.8^\circ\text{C}}$ |

### 4. Moving-Bed Pyrolysis & Thermal Chromatography
Smoldering combustion establishes a longitudinal temperature gradient:

$$T(x) = T_{\text{ambient}} + (T_{\text{ember}} - T_{\text{ambient}}) \exp\left(-\frac{x}{\lambda_{\text{thermal}}}\right)$$

Ahead of the ember, volatile mono- and sesquiterpenes vaporize according to Clausius-Clapeyron phase equilibrium:

$$F_{\text{vol}}(T) = 1 - \exp\left(-k(T) \cdot \tau_{\text{residence}}\right), \quad k(T) \propto \exp\left(-\frac{\Delta H_{\text{vap}}}{R} \left(\frac{1}{T} - \frac{1}{T_b}\right)\right)$$

Unburned flower downstream absorbs heat, acting as an in-situ gas chromatography column where volatile vapors condense and re-evaporate as the ember advances.

### 5. Droplet Nucleation & Pulmonary Deposition
Aerosol droplets nucleate following a log-normal distribution with Mass Median Aerodynamic Diameter $\text{MMAD} \approx 0.54\,\mu\text{m}$ and $\sigma_g \approx 1.52$. Under the International Commission on Radiological Protection (ICRP) deposition model, droplets in the $0.3\text{--}0.8\,\mu\text{m}$ range achieve peak ($>55\%$) alveolar deposition via Brownian diffusion across the single-cell pulmonary membrane.

### 6. Odor Activity Value (OAV) & 5-Axis Sensory Radar
Human sensory perception is governed not by gross percentage volume, but by threshold exceedance:

$$\text{OAV}_i = \frac{C_i}{\text{OT}_i}$$

Where $\text{OT}_i$ is the human olfactory detection threshold in air. Because 3-methyl-2-butene-1-thiol (321MBT) has an ultra-low threshold ($\approx 0.05\,\text{ppt}$ / $0.00005\,\text{ppb}$), parts-per-billion concentrations yield $\text{OAV} > 150,000$, dominating over terpenes present in thousands of times higher concentrations.

Perceptual scores are mapped onto five orthogonal axes:
1. **Marine / Saline Funk** (Dimethyl sulfide, methanethiol, ocean thiols)
2. **Skunk / Gas / Allium** (321MBT, diprenyl sulfide, allium mercaptans)
3. **Church Incense / Piff** (Incensole acetate, $\alpha$-pinene, terpinolene)
4. **Tropical / Citrus** (3-Mercaptohexyl acetate, limonene, linalool)
5. **Earth / Wood / Clove** ($\beta$-Myrcene, $\beta$-caryophyllene, $\alpha$-humulene)

### 7. Biomass-to-Finished-Good Unit Economics
Mature cannabis markets experience agricultural commoditization where raw flower wholesale spot prices collapse ($600\text{--}800\,\text{USD/lb}$, or $\$1.32\text{--}\$1.76/\text{g}$). By transforming single-source biomass into branded 2.0g luxury handrolls retailing at $\$36.00$ ($\$18.00/\text{g}$), operators achieve an effective realization of **$\$8,165\,\text{USD/lb}$**—a **$13.1\times$ value-add multiplier** that insulates operations against spot deflation.

---

## 📦 Module Map & Directory Structure

```
phytovapor/
├── package.json              # Dual Bun / Node ESM specification & CLI mappings
├── tsconfig.json             # TypeScript ES2022 / NodeNext configuration
├── LICENSE                   # MIT open-source license
├── README.md                 # Technical documentation & usage guide
├── src/
│   ├── index.ts              # Root module barrel export
│   ├── cli.ts                # Command-line interface dispatcher
│   ├── fluid/
│   │   ├── ergun.ts          # Packed bed Ergun pressure drop & Darcy resistance
│   │   ├── dean.ts           # Curvilinear Dean number, secondary flow & vortex capture
│   │   ├── cooling.ts        # Convective thermal dissipation across filter media
│   │   └── index.ts
│   ├── pyrolysis/
│   │   ├── thermal.ts        # Moving-bed thermal gradient & combustion zoning
│   │   ├── distillation.ts   # Clausius-Clapeyron volatilization & decarboxylation
│   │   ├── aerosol.ts        # Droplet nucleation & log-normal pulmonary deposition
│   │   └── index.ts
│   ├── sensory/
│   │   ├── database.ts       # Registry of volatile compounds, thresholds & presets
│   │   ├── oav.ts            # Odor Activity Value calculation & dominance ranking
│   │   ├── radar.ts          # 5-axis perceptual radar score normalization
│   │   └── index.ts
│   ├── economics/
│   │   ├── model.ts          # Form factor conversion, COGS & margin calculation
│   │   ├── margins.ts        # Wholesale price deflation sensitivity stress-testing
│   │   └── index.ts
│   └── mcp/
│       ├── server.ts         # Zero-dependency stdio JSON-RPC 2.0 MCP server
│       └── index.ts
├── dist/                     # Compiled production ESM JavaScript & .d.ts files
└── tests/                    # Automated verification suite (node:test)
    ├── runner.js             # Master test suite runner with timing telemetry
    ├── fluid.test.js         # Ergun & Dean vortex verification
    ├── pyrolysis.test.js     # Distillation & aerosol distribution verification
    ├── sensory.test.js       # OAV & cultivar differentiation verification
    ├── economics.test.js     # Unit margin & stress-test verification
    └── mcp.test.js           # JSON-RPC protocol compliance verification
```

---

## 🚀 Installation & Quickstart

### Running with Bun (Preferred)

```bash
# Clone the repository
git clone https://github.com/sovereign-hatch/phytovapor.git
cd phytovapor

# Run all test suites
bun test

# Run diagnostic verification
bun run dist/cli.js verify
```

### Running with Node.js (v18+)

```bash
# Run test suite
npm test

# Run interactive CLI
node dist/cli.js help
```

---

## 💻 CLI Command Suite

```bash
# 1. Inhalation Fluid Dynamics & Filter Comparison
node dist/cli.js fluid --flow=30.0

# 2. Pyrolytic Thermal Gradient & Aerosol Sizing
node dist/cli.js pyrolysis

# 3. Sensory Odor Activity Value (OAV) & Perceptual Radar
node dist/cli.js oav --preset=garlic_banger_gdl
node dist/cli.js oav --preset=hazelnut_piff_710
node dist/cli.js oav --preset=tmz_candy_fumez

# 4. Processing Unit Economics & Realization Multiplier
node dist/cli.js economics --spot=625 --retail=36

# 5. Wholesale Commodity Deflation Stress-Test
node dist/cli.js stress-test

# 6. Launch MCP Stdio Server
node dist/cli.js mcp
```

---

## 🔬 Core API Reference

### 1. `phytovapor/fluid`

```typescript
import { calculateErgunPressureDrop, calculateDeanVortices, compareFilterGeometries } from 'phytovapor/fluid';

// Calculate pressure drop across milled flower bed
const pressure = calculateErgunPressureDrop({
  bedLengthMm: 45.0,
  bedDiameterMm: 8.5,
  voidFraction: 0.42,
  particleDiameterMm: 1.1,
  flowRateMlPerSec: 25.0,
});
console.log(`Pressure Drop: ${pressure.pressureDropPa} Pa`);

// Calculate Dean vortices in helical fusilli channel
const vortices = calculateDeanVortices({
  channelHydraulicDiameterMm: 1.8,
  helixRadiusMm: 3.5,
  helicalPitchMm: 12.0,
  totalLengthMm: 22.0,
  flowRateMlPerSec: 25.0,
});
console.log(`Dean Number: ${vortices.deanNumber}, Tar Filtration: ${vortices.particulateFiltrationEfficiency2_5um * 100}%`);

// Compare Paper vs Glass vs Fusilli filters
const comparison = compareFilterGeometries({ flowRateMlPerSec: 25.0, inletTempCelsius: 85.0 });
console.log(`Fusilli Exit Temp: ${comparison.fusilli.exitTempCelsius}°C`);
```

### 2. `phytovapor/pyrolysis`

```typescript
import { calculateThermalProfile, simulatePuffDistillation, simulateAerosolDistribution } from 'phytovapor/pyrolysis';

// Calculate longitudinal thermal slices
const thermal = calculateThermalProfile({ emberTempCelsius: 820.0, rodLengthMm: 50.0 });
console.log(`Distillation Zone: ${thermal.distillationZoneLengthMm} mm`);

// Calculate compound volatilization fractions
const yields = simulatePuffDistillation({
  thca: 500.0,
  myrcene: 25.0,
  '321mbt': 0.05,
  dms: 0.08,
});
console.log(`DMS Volatilized: ${yields.dms.volatilizedMassMg} mg`);

// Model aerosol droplet nucleation
const aerosol = simulateAerosolDistribution({ mmadMicrons: 0.54 });
console.log(`Alveolar Deposition: ${aerosol.overallAlveolarDepositionPercentage}%`);
```

### 3. `phytovapor/sensory`

```typescript
import { calculateOAVs, computeSensoryRadar, CULTIVAR_PRESETS } from 'phytovapor/sensory';

const concs = CULTIVAR_PRESETS.garlic_banger_gdl.concentrationsPpb;

// Compute Odor Activity Values
const oavAnalysis = calculateOAVs(concs);
console.log(`Dominant Odorant: ${oavAnalysis.dominantCompound.name} (OAV: ${oavAnalysis.dominantCompound.oav})`);

// Compute 5-axis perceptual radar scores (0 - 100)
const radar = computeSensoryRadar(concs);
console.log(`Marine Score: ${radar.marine_saline}, Skunk Score: ${radar.skunk_gas}`);
```

### 4. `phytovapor/economics`

```typescript
import { calculateUnitEconomics, runWholesaleDeflationStressTest } from 'phytovapor/economics';

// Calculate unit margin realization
const econ = calculateUnitEconomics({
  wholesaleSpotPricePerPoundUsd: 625.0,
  retailPricePerUnitUsd: 36.0,
  unitFlowerGrams: 2.0,
  craftYieldPenaltyPct: 32.0,
});
console.log(`Realized $/lb: $${econ.realizedRetailValuePerPoundUsd}, Margin: ${econ.grossMarginPercentage}%`);

// Run commodity price drop stress test
const scenarios = runWholesaleDeflationStressTest(36.0, 2.0);
```

---

## 🔌 Model Context Protocol (MCP) Integration

PhytoVapor includes a compliant stdio JSON-RPC 2.0 server (`spec: 2024-11-05`) exposing all physical, chemical, and economic simulation models to AI agent runtimes.

### Configuration for Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "phytovapor": {
      "command": "node",
      "args": ["/path/to/phytovapor/dist/mcp/server.js"]
    }
  }
}
```

### Configuration for Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "phytovapor": {
      "command": "bun",
      "args": ["run", "/path/to/phytovapor/dist/mcp/server.js"]
    }
  }
}
```

### Advertised MCP Tools

| Tool Name | Parameters | Description |
| :--- | :--- | :--- |
| `simulate_fluid` | `filterType`, `flowRateMlPerSec`, `bedLengthMm`, `bedDiameterMm`, `voidFraction`, `particleDiameterMm`, `inletTempCelsius` | Inhalation fluid dynamics, Ergun bed resistance, Dean number, and convective filter cooling. |
| `compare_filters` | `flowRateMlPerSec`, `inletTempCelsius` | Side-by-side comparison across Straight Cardboard, Borosilicate Glass, and Helical Fusilli filters. |
| `simulate_pyrolysis` | `emberTempCelsius`, `rodLengthMm`, `distillationTempCelsius`, `compositionMg` | Moving-bed thermal gradient slices, volatilization fractions, and log-normal aerosol droplet nucleation. |
| `analyze_sensory_oav` | `preset`, `customConcentrationsPpb` | Odor Activity Value (OAV) calculations, active odorant ranking, and 5-axis perceptual radar scores. |
| `calculate_unit_economics` | `wholesaleSpotPricePerPoundUsd`, `retailPricePerUnitUsd`, `unitFlowerGrams`, `formFactor`, `craftYieldPenaltyPct` | Biomass-to-finished-good unit realization ($/lb), value-add multiplier, detailed COGS, and gross margin. |
| `run_stress_test` | `retailPricePerUnitUsd`, `unitFlowerGrams` | Sensitivity analysis of gross margin stability under wholesale commodity price deflation ($1,800/lb to $200/lb). |

---

## 🧪 Automated Verification & Testing

The repository maintains 100% deterministic test coverage across all five test suites:

```bash
$ npm test

> phytovapor@1.0.0 test
> node tests/runner.js

================================================================================
 🌿 PhytoVapor - Automated Test Suite & Simulation Verification
================================================================================

  [SUITE] tests/fluid.test.js            ✅ PASS  (1025ms)
  [SUITE] tests/pyrolysis.test.js        ✅ PASS  (1035ms)
  [SUITE] tests/sensory.test.js          ✅ PASS  (971ms)
  [SUITE] tests/economics.test.js        ✅ PASS  (950ms)
  [SUITE] tests/mcp.test.js              ✅ PASS  (1190ms)

--------------------------------------------------------------------------------
 Summary: 5/5 test suites passed in 5176ms
--------------------------------------------------------------------------------

✨ ALL PHYTOVAPOR SUBSYSTEM VERIFICATIONS PASSED WITH 100% DETERMINISTIC SUCCESS.
```

---

## 📜 License

MIT License. Copyright (c) 2026 Christopher Ortega.
