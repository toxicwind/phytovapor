import test from 'node:test';
import assert from 'node:assert/strict';
import { processRpcMessage, TOOLS, SERVER_NAME, PROTOCOL_VERSION } from '../dist/mcp/index.js';

test('MCP: Protocol Handshake (initialize & ping)', () => {
  const initReq = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} });
  const initResp = JSON.parse(processRpcMessage(initReq));
  assert.equal(initResp.id, 1);
  assert.equal(initResp.result.serverInfo.name, SERVER_NAME);
  assert.equal(initResp.result.protocolVersion, PROTOCOL_VERSION);

  const pingReq = JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping', params: {} });
  const pingResp = JSON.parse(processRpcMessage(pingReq));
  assert.equal(pingResp.id, 2);
  assert.deepEqual(pingResp.result, {});
});

test('MCP: Tools Enumeration', () => {
  const listReq = JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'tools/list', params: {} });
  const listResp = JSON.parse(processRpcMessage(listReq));
  assert.equal(listResp.id, 3);
  assert.equal(listResp.result.tools.length, 6);

  const toolNames = listResp.result.tools.map((t) => t.name);
  assert.ok(toolNames.includes('simulate_fluid'));
  assert.ok(toolNames.includes('compare_filters'));
  assert.ok(toolNames.includes('simulate_pyrolysis'));
  assert.ok(toolNames.includes('analyze_sensory_oav'));
  assert.ok(toolNames.includes('calculate_unit_economics'));
  assert.ok(toolNames.includes('run_stress_test'));
});

test('MCP: Tool Calls Execution', () => {
  // 1. simulate_fluid
  const callFluid = JSON.stringify({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: { name: 'simulate_fluid', arguments: { filterType: 'fusilli_semolina', flowRateMlPerSec: 25.0 } },
  });
  const fluidResp = JSON.parse(processRpcMessage(callFluid));
  assert.equal(fluidResp.id, 4);
  assert.ok(fluidResp.result.content[0].text.includes('bedPressureDrop'));
  assert.ok(fluidResp.result.content[0].text.includes('filterThermalDynamics'));

  // 2. analyze_sensory_oav
  const callOav = JSON.stringify({
    jsonrpc: '2.0',
    id: 5,
    method: 'tools/call',
    params: { name: 'analyze_sensory_oav', arguments: { preset: 'garlic_banger_gdl' } },
  });
  const oavResp = JSON.parse(processRpcMessage(callOav));
  assert.equal(oavResp.id, 5);
  assert.ok(oavResp.result.content[0].text.includes('Garlic Banger'));
  assert.ok(oavResp.result.content[0].text.includes('sensoryRadarScores'));

  // 3. calculate_unit_economics
  const callEcon = JSON.stringify({
    jsonrpc: '2.0',
    id: 6,
    method: 'tools/call',
    params: { name: 'calculate_unit_economics', arguments: { retailPricePerUnitUsd: 36.0, unitFlowerGrams: 2.0 } },
  });
  const econResp = JSON.parse(processRpcMessage(callEcon));
  assert.equal(econResp.id, 6);
  assert.ok(econResp.result.content[0].text.includes('realizedRetailValuePerPoundUsd'));
});

test('MCP: Error Handling (unknown method & parse error)', () => {
  const badMethod = JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'invalid/method', params: {} });
  const badResp = JSON.parse(processRpcMessage(badMethod));
  assert.equal(badResp.id, 7);
  assert.equal(badResp.error.code, -32601);

  const parseErr = processRpcMessage('not valid json {');
  const parseResp = JSON.parse(parseErr);
  assert.equal(parseResp.error.code, -32700);
});
