#!/usr/bin/env node
/**
 * PhytoVapor Master Test Runner.
 * Executes all test suites and outputs structured TAP telemetry.
 */

import { readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const testFiles = [
  'fluid.test.js',
  'pyrolysis.test.js',
  'sensory.test.js',
  'economics.test.js',
  'mcp.test.js'
];

console.log('================================================================================');
console.log(' 🌿 PhytoVapor - Automated Test Suite & Simulation Verification');
console.log('================================================================================\n');

let allPassed = true;
let totalTests = 0;
let passedTests = 0;
const startTime = Date.now();

for (const file of testFiles) {
  const filePath = resolve(__dirname, file);
  process.stdout.write(`  [SUITE] tests/${file.padEnd(24, ' ')} `);

  const start = Date.now();
  const res = spawnSync(process.execPath, ['--test', filePath], {
    encoding: 'utf-8',
    env: process.env,
  });

  const duration = Date.now() - start;

  if (res.status === 0) {
    console.log(`✅ PASS  (${duration}ms)`);
    passedTests++;
  } else {
    console.log(`❌ FAIL  (${duration}ms)`);
    console.error(res.stderr || res.stdout);
    allPassed = false;
  }
  totalTests++;
}

const totalDuration = Date.now() - startTime;
console.log('\n--------------------------------------------------------------------------------');
console.log(` Summary: ${passedTests}/${totalTests} test suites passed in ${totalDuration}ms`);
console.log('--------------------------------------------------------------------------------\n');

if (allPassed) {
  console.log('✨ ALL PHYTOVAPOR SUBSYSTEM VERIFICATIONS PASSED WITH 100% DETERMINISTIC SUCCESS.\n');
  process.exit(0);
} else {
  console.error('❌ SOME TESTS FAILED.\n');
  process.exit(1);
}
