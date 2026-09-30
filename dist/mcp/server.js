#!/usr/bin/env node
/**
 * Zero-Dependency Model Context Protocol (MCP) stdio Server for PhytoVapor.
 * Implements MCP specification (2024-11-05) via JSON-RPC 2.0 over stdin/stdout.
 */
import * as readline from 'node:readline';
import { calculateErgunPressureDrop, simulateFilterCooling, compareFilterGeometries } from '../fluid/index.js';
import { calculateThermalProfile, simulatePuffDistillation, simulateAerosolDistribution } from '../pyrolysis/index.js';
import { calculateOAVs, computeSensoryRadar, CULTIVAR_PRESETS } from '../sensory/index.js';
import { calculateUnitEconomics, runWholesaleDeflationStressTest } from '../economics/index.js';
export const SERVER_NAME = 'phytovapor-mcp';
export const SERVER_VERSION = '1.0.0';
export const PROTOCOL_VERSION = '2024-11-05';
export const TOOLS = [
    {
        name: 'simulate_fluid',
        description: 'Simulates inhalation fluid dynamics, Ergun bed pressure drop, Dean vortex formation, and thermal cooling through filter crutches (Paper, Glass, Fusilli).',
        inputSchema: {
            type: 'object',
            properties: {
                filterType: {
                    type: 'string',
                    enum: ['straight_paper', 'borosilicate_glass', 'fusilli_semolina'],
                    description: 'Crutch filter material and geometry',
                    default: 'fusilli_semolina',
                },
                flowRateMlPerSec: { type: 'number', description: 'Inhalation volumetric flow rate (mL/s)', default: 25.0 },
                bedLengthMm: { type: 'number', description: 'Unburned flower column length (mm)', default: 45.0 },
                bedDiameterMm: { type: 'number', description: 'Flower bed diameter (mm)', default: 8.5 },
                voidFraction: { type: 'number', description: 'Bed porosity (0.35 - 0.50)', default: 0.42 },
                particleDiameterMm: { type: 'number', description: 'Mean milled particle diameter (mm)', default: 1.1 },
                inletTempCelsius: { type: 'number', description: 'Smoke temperature entering filter (°C)', default: 85.0 },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'compare_filters',
        description: 'Executes side-by-side comparative fluid & cooling simulations across Straight Cardboard, Borosilicate Glass, and Helical Durum Semolina (Fusilli) filters.',
        inputSchema: {
            type: 'object',
            properties: {
                flowRateMlPerSec: { type: 'number', description: 'Flow rate (mL/s)', default: 25.0 },
                inletTempCelsius: { type: 'number', description: 'Inlet smoke temperature (°C)', default: 85.0 },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'simulate_pyrolysis',
        description: 'Models moving-bed smoldering thermal gradients, cannabinoid/terpene distillation fractions, and aerosol droplet nucleation (MMAD log-normal distribution).',
        inputSchema: {
            type: 'object',
            properties: {
                emberTempCelsius: { type: 'number', description: 'Peak ember temperature (°C)', default: 820.0 },
                rodLengthMm: { type: 'number', description: 'Column length (mm)', default: 50.0 },
                distillationTempCelsius: { type: 'number', description: 'Mean vaporization zone temperature (°C)', default: 195.0 },
                compositionMg: {
                    type: 'object',
                    description: 'Input compound masses in milligrams (e.g. {"thca": 500, "myrcene": 30, "321mbt": 0.02})',
                    additionalProperties: { type: 'number' },
                },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'analyze_sensory_oav',
        description: 'Computes Odor Activity Values (OAV = Concentration / Odor Threshold), ranks sensory-active odorants, and outputs a 5-axis perceptual radar vector (Marine/Saline, Skunk/Gas, Church Incense, Tropical Citrus, Earth/Wood).',
        inputSchema: {
            type: 'object',
            properties: {
                preset: {
                    type: 'string',
                    enum: ['garlic_banger_gdl', 'hazelnut_piff_710', 'tmz_candy_fumez'],
                    description: 'Curated cultivar preset name',
                },
                customConcentrationsPpb: {
                    type: 'object',
                    description: 'Custom volatile concentrations in parts-per-billion (ppb)',
                    additionalProperties: { type: 'number' },
                },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'calculate_unit_economics',
        description: 'Calculates biomass-to-finished-good unit economics: wholesale commodity floor ($/lb) vs luxury finished realization, value-add multiplier, detailed COGS, and gross margins.',
        inputSchema: {
            type: 'object',
            properties: {
                wholesaleSpotPricePerPoundUsd: { type: 'number', description: 'Wholesale spot price per pound ($/lb)', default: 625.0 },
                retailPricePerUnitUsd: { type: 'number', description: 'Finished consumer retail price ($)', default: 36.0 },
                unitFlowerGrams: { type: 'number', description: 'Flower mass per unit (g)', default: 2.0 },
                formFactor: { type: 'string', enum: ['single_handroll', 'multipack_5', 'jarred_eighth'], default: 'single_handroll' },
                craftYieldPenaltyPct: { type: 'number', description: 'Living-soil craft yield loss percentage', default: 32.0 },
            },
            additionalProperties: false,
        },
    },
    {
        name: 'run_stress_test',
        description: 'Runs wholesale market deflation stress-test across five spot price regimes ($1,800/lb to $200/lb) to evaluate finished product margin insulation.',
        inputSchema: {
            type: 'object',
            properties: {
                retailPricePerUnitUsd: { type: 'number', description: 'Retail price per unit ($)', default: 36.0 },
                unitFlowerGrams: { type: 'number', description: 'Grams per unit (g)', default: 2.0 },
            },
            additionalProperties: false,
        },
    },
];
export function handleToolExecution(name, args) {
    try {
        if (name === 'simulate_fluid') {
            const filterType = (args.filterType ?? 'fusilli_semolina');
            const pressureResult = calculateErgunPressureDrop({
                bedLengthMm: args.bedLengthMm ?? 45.0,
                bedDiameterMm: args.bedDiameterMm ?? 8.5,
                voidFraction: args.voidFraction ?? 0.42,
                particleDiameterMm: args.particleDiameterMm ?? 1.1,
                flowRateMlPerSec: args.flowRateMlPerSec ?? 25.0,
            });
            const coolingResult = simulateFilterCooling({
                filterType,
                flowRateMlPerSec: args.flowRateMlPerSec ?? 25.0,
                inletTempCelsius: args.inletTempCelsius ?? 85.0,
            });
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            flowRateMlPerSec: args.flowRateMlPerSec ?? 25.0,
                            bedPressureDrop: pressureResult,
                            filterThermalDynamics: coolingResult,
                        }, null, 2),
                    },
                ],
            };
        }
        else if (name === 'compare_filters') {
            const comparison = compareFilterGeometries({
                flowRateMlPerSec: args.flowRateMlPerSec ?? 25.0,
                inletTempCelsius: args.inletTempCelsius ?? 85.0,
            });
            return { content: [{ type: 'text', text: JSON.stringify(comparison, null, 2) }] };
        }
        else if (name === 'simulate_pyrolysis') {
            const thermal = calculateThermalProfile({
                emberTempCelsius: args.emberTempCelsius ?? 820.0,
                rodLengthMm: args.rodLengthMm ?? 50.0,
            });
            const defaultComp = {
                thca: 520.0,
                myrcene: 28.0,
                limonene: 22.0,
                pinene: 18.0,
                caryophyllene: 16.0,
                '321mbt': 0.04,
                dms: 0.08,
                incensole: 0.02,
            };
            const distillation = simulatePuffDistillation(args.compositionMg ?? defaultComp, args.distillationTempCelsius ?? 195.0);
            const aerosol = simulateAerosolDistribution({});
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            thermalGradient: {
                                emberTempCelsius: thermal.emberTempCelsius,
                                pyrolysisZoneMm: thermal.pyrolysisZoneLengthMm,
                                distillationZoneMm: thermal.distillationZoneLengthMm,
                            },
                            volatilizationYields: distillation,
                            aerosolPhysics: aerosol,
                        }, null, 2),
                    },
                ],
            };
        }
        else if (name === 'analyze_sensory_oav') {
            let concs = {};
            let presetMeta = null;
            if (args.preset && CULTIVAR_PRESETS[args.preset]) {
                presetMeta = CULTIVAR_PRESETS[args.preset];
                concs = presetMeta.concentrationsPpb;
            }
            else if (args.customConcentrationsPpb) {
                concs = args.customConcentrationsPpb;
            }
            else {
                presetMeta = CULTIVAR_PRESETS.garlic_banger_gdl;
                concs = presetMeta.concentrationsPpb;
            }
            const oav = calculateOAVs(concs);
            const radar = computeSensoryRadar(concs);
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            cultivar: presetMeta ? presetMeta.name : 'Custom Matrix',
                            breeder: presetMeta ? presetMeta.breederOrBrand : 'Custom',
                            description: presetMeta ? presetMeta.description : 'Custom analyte concentrations',
                            sensoryRadarScores: radar,
                            dominantAromaGroup: radar.dominantAxis,
                            topSensoryActiveOdorants: oav.topOdorants,
                            aromaDescriptors: oav.perceivedAromaSummary,
                        }, null, 2),
                    },
                ],
            };
        }
        else if (name === 'calculate_unit_economics') {
            const econ = calculateUnitEconomics(args);
            return { content: [{ type: 'text', text: JSON.stringify(econ, null, 2) }] };
        }
        else if (name === 'run_stress_test') {
            const stress = runWholesaleDeflationStressTest(args.retailPricePerUnitUsd, args.unitFlowerGrams);
            return { content: [{ type: 'text', text: JSON.stringify(stress, null, 2) }] };
        }
        else {
            return { content: [{ type: 'text', text: `Error: unknown tool '${name}'` }], isError: true };
        }
    }
    catch (err) {
        return { content: [{ type: 'text', text: `Simulation Error: ${err?.message ?? err}` }], isError: true };
    }
}
export function processRpcMessage(rawLine) {
    const line = rawLine.trim();
    if (!line)
        return null;
    let req;
    try {
        req = JSON.parse(line);
    }
    catch (err) {
        return JSON.stringify({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32700, message: `Parse error: ${err?.message}` },
        });
    }
    if (typeof req !== 'object' || req === null) {
        return JSON.stringify({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32600, message: 'Invalid Request: expected JSON object' },
        });
    }
    const { id, method, params } = req;
    // Handle notifications (no id)
    if (id === undefined || id === null) {
        return null;
    }
    if (method === 'initialize') {
        return JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
                protocolVersion: PROTOCOL_VERSION,
                capabilities: { tools: { listChanged: false } },
                serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
            },
        });
    }
    else if (method === 'ping') {
        return JSON.stringify({ jsonrpc: '2.0', id, result: {} });
    }
    else if (method === 'tools/list') {
        return JSON.stringify({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    }
    else if (method === 'tools/call') {
        const toolName = params?.name ?? '';
        const toolArgs = params?.arguments ?? {};
        const callResult = handleToolExecution(toolName, toolArgs);
        return JSON.stringify({ jsonrpc: '2.0', id, result: callResult });
    }
    else {
        return JSON.stringify({
            jsonrpc: '2.0',
            id,
            error: { code: -32601, message: `Method '${method}' not found` },
        });
    }
}
export function startMcpServer() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        terminal: false,
    });
    rl.on('line', (line) => {
        const resp = processRpcMessage(line);
        if (resp !== null) {
            process.stdout.write(resp + '\n');
        }
    });
}
// Auto-start if executed directly via CLI
if (import.meta.url === `file://${process.argv[1]}`) {
    startMcpServer();
}
//# sourceMappingURL=server.js.map