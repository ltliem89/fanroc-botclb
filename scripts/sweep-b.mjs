#!/usr/bin/env node
/**
 * QUÉT MÁNG B — tìm độ dài đoạn B cho roll test ĐẠT (Lệnh 07 §12: B ~103,7 mm là
 * số GẦN ĐÚNG, chốt số chính xác sau roll test lại).
 *
 * Bối cảnh: roll test ở B=103,7 cho 9/10 danh nghĩa + 43/50 Monte Carlo, toàn bộ
 * hỏng là CẤN MÉP (hở mép 0..−0,1 mm). Script này quét B từ 90→130 mm (bước 2,5),
 * mỗi B chạy danh nghĩa (không nhiễu) + 10 lần seed 20261202 + 50 MC seed 20261206
 * (cùng hạt giống với scripts/chute-roll-test.mjs), ghi số lần vào cốc + hở mép
 * nhỏ nhất. KHÔNG tự ý chốt số — kết quả quét là bằng chứng để chọn B có biên
 * tốt nhất, ghi vào báo cáo.
 */
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bundlePath = join(root, '.tmp-chute-physics-sweep.mjs');
execSync(
  `${join(root, 'node_modules', '.bin', 'esbuild')} ${join(root, 'src', 'three', 'chutePhysics.ts')} --bundle --format=esm --outfile=${bundlePath} --log-level=error`,
  { stdio: 'inherit' }
);
const { simulateChuteRoll } = await import(bundlePath);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function geoForB(bMm) {
  return {
    segmentAMm: 81.9,
    segmentASlopeDeg: 12.5,
    segmentBMm: bMm,
    segmentBSlopeDeg: 8,
    pivotA: { y: 80, z: 295 },
    hingeB: { y: 0, z: 277.3 },
  };
}

console.log('B(mm) | tip(Y,Z) | danh nghĩa | 10 lần | 50 MC | hở mép min (MC) | hở mép danh nghĩa');
for (let b = 104; b <= 111.001; b += 0.5) {
  const geo = geoForB(b);
  const tipY = -(b * Math.cos((8 * Math.PI) / 180));
  const tipZ = 277.3 - b * Math.sin((8 * Math.PI) / 180);
  const nom = simulateChuteRoll({ geometry: geo });
  const rand = mulberry32(20261202);
  let p10 = 0;
  let minRim10 = Infinity;
  for (let i = 0; i < 10; i++) {
    const r = simulateChuteRoll({
      geometry: geo,
      initialSpeedMps: rand() * 0.05,
      lateralOffsetMm: (rand() * 2 - 1) * 10,
      restitution: 0.25 + rand() * 0.1,
      floorFrictionDecelMmS2: 800 + rand() * 400,
    });
    if (r.outcome === 'in-cup') p10++;
    if (r.rimClearanceMm < minRim10) minRim10 = r.rimClearanceMm;
  }
  const randMC = mulberry32(20261206);
  let p50 = 0;
  let minRim50 = Infinity;
  for (let i = 0; i < 50; i++) {
    const r = simulateChuteRoll({
      geometry: geo,
      initialSpeedMps: randMC() * 0.05,
      lateralOffsetMm: (randMC() * 2 - 1) * 10,
      restitution: 0.25 + randMC() * 0.1,
      floorFrictionDecelMmS2: 800 + randMC() * 400,
    });
    if (r.outcome === 'in-cup') p50++;
    if (r.rimClearanceMm < minRim50) minRim50 = r.rimClearanceMm;
  }
  const flag = p10 === 10 && p50 === 50 ? '  <-- ĐẠT' : '';
  console.log(
    `${b.toFixed(1).padStart(6)} | (${tipY.toFixed(1)}, ${tipZ.toFixed(1)}) | ${nom.outcome === 'in-cup' ? 'VÀO ✓' : 'HỎNG ✗'} | ${p10}/10 | ${p50}/50 | ${minRim50.toFixed(1).padStart(5)} mm | ${nom.rimClearanceMm.toFixed(1)} mm${flag}`
  );
}
