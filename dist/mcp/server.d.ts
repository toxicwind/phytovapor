#!/usr/bin/env node
/**
 * Zero-Dependency Model Context Protocol (MCP) stdio Server for PhytoVapor.
 * Implements MCP specification (2024-11-05) via JSON-RPC 2.0 over stdin/stdout.
 */
export declare const SERVER_NAME = "phytovapor-mcp";
export declare const SERVER_VERSION = "1.0.0";
export declare const PROTOCOL_VERSION = "2024-11-05";
export declare const TOOLS: ({
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            filterType: {
                type: string;
                enum: string[];
                description: string;
                default: string;
            };
            flowRateMlPerSec: {
                type: string;
                description: string;
                default: number;
            };
            bedLengthMm: {
                type: string;
                description: string;
                default: number;
            };
            bedDiameterMm: {
                type: string;
                description: string;
                default: number;
            };
            voidFraction: {
                type: string;
                description: string;
                default: number;
            };
            particleDiameterMm: {
                type: string;
                description: string;
                default: number;
            };
            inletTempCelsius: {
                type: string;
                description: string;
                default: number;
            };
            emberTempCelsius?: undefined;
            rodLengthMm?: undefined;
            distillationTempCelsius?: undefined;
            compositionMg?: undefined;
            preset?: undefined;
            customConcentrationsPpb?: undefined;
            wholesaleSpotPricePerPoundUsd?: undefined;
            retailPricePerUnitUsd?: undefined;
            unitFlowerGrams?: undefined;
            formFactor?: undefined;
            craftYieldPenaltyPct?: undefined;
        };
        additionalProperties: boolean;
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            flowRateMlPerSec: {
                type: string;
                description: string;
                default: number;
            };
            inletTempCelsius: {
                type: string;
                description: string;
                default: number;
            };
            filterType?: undefined;
            bedLengthMm?: undefined;
            bedDiameterMm?: undefined;
            voidFraction?: undefined;
            particleDiameterMm?: undefined;
            emberTempCelsius?: undefined;
            rodLengthMm?: undefined;
            distillationTempCelsius?: undefined;
            compositionMg?: undefined;
            preset?: undefined;
            customConcentrationsPpb?: undefined;
            wholesaleSpotPricePerPoundUsd?: undefined;
            retailPricePerUnitUsd?: undefined;
            unitFlowerGrams?: undefined;
            formFactor?: undefined;
            craftYieldPenaltyPct?: undefined;
        };
        additionalProperties: boolean;
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            emberTempCelsius: {
                type: string;
                description: string;
                default: number;
            };
            rodLengthMm: {
                type: string;
                description: string;
                default: number;
            };
            distillationTempCelsius: {
                type: string;
                description: string;
                default: number;
            };
            compositionMg: {
                type: string;
                description: string;
                additionalProperties: {
                    type: string;
                };
            };
            filterType?: undefined;
            flowRateMlPerSec?: undefined;
            bedLengthMm?: undefined;
            bedDiameterMm?: undefined;
            voidFraction?: undefined;
            particleDiameterMm?: undefined;
            inletTempCelsius?: undefined;
            preset?: undefined;
            customConcentrationsPpb?: undefined;
            wholesaleSpotPricePerPoundUsd?: undefined;
            retailPricePerUnitUsd?: undefined;
            unitFlowerGrams?: undefined;
            formFactor?: undefined;
            craftYieldPenaltyPct?: undefined;
        };
        additionalProperties: boolean;
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            preset: {
                type: string;
                enum: string[];
                description: string;
            };
            customConcentrationsPpb: {
                type: string;
                description: string;
                additionalProperties: {
                    type: string;
                };
            };
            filterType?: undefined;
            flowRateMlPerSec?: undefined;
            bedLengthMm?: undefined;
            bedDiameterMm?: undefined;
            voidFraction?: undefined;
            particleDiameterMm?: undefined;
            inletTempCelsius?: undefined;
            emberTempCelsius?: undefined;
            rodLengthMm?: undefined;
            distillationTempCelsius?: undefined;
            compositionMg?: undefined;
            wholesaleSpotPricePerPoundUsd?: undefined;
            retailPricePerUnitUsd?: undefined;
            unitFlowerGrams?: undefined;
            formFactor?: undefined;
            craftYieldPenaltyPct?: undefined;
        };
        additionalProperties: boolean;
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            wholesaleSpotPricePerPoundUsd: {
                type: string;
                description: string;
                default: number;
            };
            retailPricePerUnitUsd: {
                type: string;
                description: string;
                default: number;
            };
            unitFlowerGrams: {
                type: string;
                description: string;
                default: number;
            };
            formFactor: {
                type: string;
                enum: string[];
                default: string;
            };
            craftYieldPenaltyPct: {
                type: string;
                description: string;
                default: number;
            };
            filterType?: undefined;
            flowRateMlPerSec?: undefined;
            bedLengthMm?: undefined;
            bedDiameterMm?: undefined;
            voidFraction?: undefined;
            particleDiameterMm?: undefined;
            inletTempCelsius?: undefined;
            emberTempCelsius?: undefined;
            rodLengthMm?: undefined;
            distillationTempCelsius?: undefined;
            compositionMg?: undefined;
            preset?: undefined;
            customConcentrationsPpb?: undefined;
        };
        additionalProperties: boolean;
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            retailPricePerUnitUsd: {
                type: string;
                description: string;
                default: number;
            };
            unitFlowerGrams: {
                type: string;
                description: string;
                default: number;
            };
            filterType?: undefined;
            flowRateMlPerSec?: undefined;
            bedLengthMm?: undefined;
            bedDiameterMm?: undefined;
            voidFraction?: undefined;
            particleDiameterMm?: undefined;
            inletTempCelsius?: undefined;
            emberTempCelsius?: undefined;
            rodLengthMm?: undefined;
            distillationTempCelsius?: undefined;
            compositionMg?: undefined;
            preset?: undefined;
            customConcentrationsPpb?: undefined;
            wholesaleSpotPricePerPoundUsd?: undefined;
            formFactor?: undefined;
            craftYieldPenaltyPct?: undefined;
        };
        additionalProperties: boolean;
    };
})[];
export declare function handleToolExecution(name: string, args: Record<string, any>): {
    content: Array<{
        type: string;
        text: string;
    }>;
    isError?: boolean;
};
export declare function processRpcMessage(rawLine: string): string | null;
export declare function startMcpServer(): void;
//# sourceMappingURL=server.d.ts.map