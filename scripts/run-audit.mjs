#!/usr/bin/env node
/**
 * CHẠY AUDIT TS HEADLESS — Bot 2 · Lệnh 07.
 *
 * Gọi buildRobotAssembly().runCollisionAndScaleAudit() trong node (không cần
 * trình duyệt): bundle src/three/buildRobot.ts bằng esbuild, stub document
 * cho createDimensionBadgeSprite (canvas), tự tạo RobotMaterialLibrary bằng
 * MeshStandardMaterial trơn (không cần texture — audit chỉ đọc hình học).
 * In tóm tắt JSON ra stdout + ghi scripts/audit-result.json.
 * Dùng để lấy số quét tháp (violation bands), số vi phạm đường chuyển,
 * và các cặp xuyên tư thế mở/trung gian (kể cả cốc×cột qua rãnh đĩa).
 */
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import * as THREE from 'three';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Stub document tối thiểu cho canvas 2D (chỉ dùng để vẽ badge kích thước).
const ctxStub = new Proxy({}, { get: (_t, k) => (k === 'canvas' ? {} : () => {}), set: () => true });
globalThis.document = {
  createElement: (tag) => {
    if (tag !== 'canvas') throw new Error('stub chỉ hỗ trợ canvas: ' + tag);
    return { width: 0, height: 0, getContext: () => ctxStub };
  },
};

const bundlePath = join(root, '.tmp-audit-bundle.mjs');
execSync(
  `${join(root, 'node_modules', '.bin', 'esbuild')} ${join(root, 'src', 'three', 'buildRobot.ts')} --bundle --format=esm --outfile=${bundlePath} --log-level=error`,
  { stdio: 'inherit' }
);
const { buildRobotAssembly } = await import(bundlePath);

const stdKeys = ['formex', 'formexEdge', 'petg', 'foamDark', 'beltRubber', 'pvcWhite', 'chromeSteel', 'brass', 'ttYellow', 'motorCan', 'motorCap', 'tireRubber', 'wheelRim', 'servoBlue', 'servoHorn', 'servoHeavy', 'pcbBoard', 'pcbChip', 'pcbTerminal', 'blackPlastic', 'batteryCase', 'batteryCellA', 'batteryCellB', 'switchRed', 'flagRed', 'ballOrange', 'ballBlue', 'ledWhite', 'ledActive', 'arenaMountain', 'arenaTrench', 'arenaFireZone'];
const basicKeys = ['micaWire', 'contactShadow'];
const mats = { dispose: () => {} };
for (const k of stdKeys) mats[k] = new THREE.MeshStandardMaterial({ color: 0x888888 });
mats.mica = new THREE.MeshPhysicalMaterial({ color: 0x888888 });
for (const k of basicKeys) mats[k] = new THREE.MeshBasicMaterial({ color: 0x888888 });

const assembly = buildRobotAssembly(mats);
const report = assembly.runCollisionAndScaleAudit();

const summary = {
  scaleChecks: report.scaleChecks,
  levels: report.levels.map((l) => ({ explodePct: l.explodePct, pairsChecked: l.pairsChecked, overlappingPairs: l.overlappingPairs, pairs: l.pairs })),
  turretSweep: report.turretSweep,
  openPose: {
    pairsChecked: report.openPose.pairsChecked,
    overlappingPairs: report.openPose.overlappingPairs,
    pass: report.openPose.pass,
    pairs: report.openPose.pairs,
    intermediatePosesChecked: report.openPose.intermediatePosesChecked,
    intermediatePairsChecked: report.openPose.intermediatePairsChecked,
    intermediateOverlappingPairs: report.openPose.intermediateOverlappingPairs,
    intermediatePass: report.openPose.intermediatePass,
    intermediatePairs: report.openPose.intermediatePairs,
  },
};
console.log(JSON.stringify(summary, null, 2));
writeFileSync(join(root, 'scripts', 'audit-result.json'), JSON.stringify(summary, null, 2));
console.log('Đã ghi scripts/audit-result.json');
