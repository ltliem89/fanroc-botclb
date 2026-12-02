#!/usr/bin/env node
/**
 * THỬ LĂN BÓNG TRÊN MÁNG B09 — Bot 2 · Lệnh 04 (bằng chứng chạy được, không khẳng định bằng code).
 *
 * Chạy:  node scripts/chute-roll-test.mjs
 *  - Bundle src/three/chutePhysics.ts bằng esbuild (đã có sẵn qua vite) ra file tạm,
 *    rồi import và chạy mô phỏng lăn vật lý thật (tích phân dt=0,5 ms, trọng lực,
 *    lăn đặc, va chạm thành/mép/đáy cốc).
 *  - 10 lần thử với nhiễu ngẫu nhiên có seed cố định (tốc độ ban đầu 0–0,05 m/s,
 *    lệch ngang ±3 mm, hệ số nảy 0,25–0,35, ma sát đáy 800–1200 mm/s²).
 *  - Đối chứng hình học CŨ (B 227,6 mm @28,5°): mô phỏng phải HỎNG — chứng tỏ bài
 *    thử có khả năng phát hiện lỗi handoff (không phải lúc nào cũng "đạt").
 *  - Ghi kết quả ra scripts/chute-roll-test-result.json + in bảng ra stdout.
 *  - Exit 0 chỉ khi 10/10 vào cốc, 0 kẹt, 0 rơi VÀ đối chứng cũ HỎNG.
 */
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bundlePath = join(root, '.tmp-chute-physics-test.mjs');
execSync(
  `${join(root, 'node_modules', '.bin', 'esbuild')} ${join(root, 'src', 'three', 'chutePhysics.ts')} --bundle --format=esm --outfile=${bundlePath} --log-level=error`,
  { stdio: 'inherit' }
);
const { simulateChuteRoll, OLD_CHUTE_GEOMETRY } = await import(bundlePath);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fmt = (n, d = 1) => (n === null || n === undefined ? '—' : n.toFixed(d));
const outcomeVi = {
  'in-cup': 'VÀO CỐC ✓',
  'hit-outer-wall': 'ĐẬP MẶT NGOÀI THÀNH ✗',
  'rim-clip': 'CẤN MÉP ✗',
  missed: 'RƠI SÀN ✗',
  stuck: 'KẸT ✗',
};

function runTrial(label, opts) {
  const r = simulateChuteRoll(opts);
  return {
    label,
    outcome: r.outcome,
    outcomeVi: outcomeVi[r.outcome],
    tipSpeedMps: +r.tipSpeedMps.toFixed(3),
    rimClearanceMm: +r.rimClearanceMm.toFixed(1),
    rimCrossOffsetMm: r.rimCrossOffsetMm === null ? null : +r.rimCrossOffsetMm.toFixed(1),
    landingOffsetMm: r.landingOffsetMm === null ? null : +r.landingOffsetMm.toFixed(1),
    settleTimeSec: r.settleTimeSec === null ? null : +r.settleTimeSec.toFixed(3),
    samples: r.samples.length,
    events: r.events,
  };
}

console.log('=== THỬ LĂN BÓNG — MÁNG B09 LỆNH 04 (B 123,2 mm @8°, đầu máng Y=-122, Z=260,2) ===');
console.log('Bóng Ø40, lăn đặc (5/7·g·sinθ), dt=0,5 ms, cốc chờ (140,-188,5,200) mép Z=217.');
console.log('');

// 0. Trường hợp danh nghĩa (không nhiễu)
const nominal = runTrial('danh nghĩa (không nhiễu)', {});
console.log(`[danh nghĩa] ${nominal.outcomeVi} | v đầu máng ${nominal.tipSpeedMps} m/s | hở mép ${nominal.rimClearanceMm} mm | qua mép lệch tâm ${fmt(nominal.rimCrossOffsetMm)} mm | chạm đáy lệch tâm ${fmt(nominal.landingOffsetMm)} mm | nằm yên sau ${fmt(nominal.settleTimeSec, 3)} s`);
console.log('  sự kiện: ' + nominal.events.join(' | '));
console.log('');

// 1. 10 lần thử có nhiễu (seed cố định 20261202 — chạy lại cho cùng kết quả)
const rand = mulberry32(20261202);
const trials = [];
let passed = 0;
for (let i = 1; i <= 10; i++) {
  const opts = {
    initialSpeedMps: rand() * 0.05,
    lateralOffsetMm: (rand() * 2 - 1) * 3,
    restitution: 0.25 + rand() * 0.1,
    floorFrictionDecelMmS2: 800 + rand() * 400,
  };
  const tr = runTrial(`lần ${i}`, opts);
  tr.jitter = {
    v0Mps: +opts.initialSpeedMps.toFixed(3),
    lateralMm: +opts.lateralOffsetMm.toFixed(1),
    restitution: +opts.restitution.toFixed(2),
    frictionMmS2: Math.round(opts.floorFrictionDecelMmS2),
  };
  trials.push(tr);
  if (tr.outcome === 'in-cup') passed++;
  console.log(
    `[lần ${String(i).padStart(2)}] ${tr.outcomeVi} | v0=${tr.jitter.v0Mps} m/s, lệch ngang ${tr.jitter.lateralMm} mm, nảy ${tr.jitter.restitution}, ma sát ${tr.jitter.frictionMmS2} | ` +
    `hở mép ${tr.rimClearanceMm} mm | qua mép lệch ${fmt(tr.rimCrossOffsetMm)} mm | chạm đáy lệch ${fmt(tr.landingOffsetMm)} mm | nằm yên ${fmt(tr.settleTimeSec, 3)} s`
  );
}
console.log('');
console.log(`KẾT QUẢ: ${passed}/10 vào cốc, ${10 - passed} hỏng (kẹt/rơi/cấn mép/đập thành).`);

// 2. Đối chứng hình học cũ (B 227,6 mm @28,5°, đầu máng Y=-200, Z=168,7)
const control = runTrial('đối chứng hình học CŨ', { geometry: OLD_CHUTE_GEOMETRY });
console.log('');
console.log(`[ĐỐI CHỨNG CŨ] ${control.outcomeVi} | v đầu máng ${control.tipSpeedMps} m/s | hở mép ${control.rimClearanceMm} mm | qua mép lệch ${fmt(control.rimCrossOffsetMm)} mm`);
console.log('  sự kiện: ' + control.events.join(' | '));
const controlFails = control.outcome !== 'in-cup';
console.log(`Đối chứng cũ HỎNG như kỳ vọng: ${controlFails ? 'ĐÚNG ✓ (bài thử phát hiện được lỗi handoff)' : 'SAI ✗ (bài thử không phân biệt được cũ/mới!)'}`);

const ok = nominal.outcome === 'in-cup' && passed === 10 && controlFails;
console.log('');
console.log(ok
  ? 'VERDICT: ĐẠT — 10/10 vào cốc, 0 kẹt, 0 rơi; đối chứng cũ hỏng (P0-1 đã sửa).'
  : 'VERDICT: CHƯA ĐẠT — xem chi tiết từng lần thử ở trên.');

writeFileSync(
  join(root, 'scripts', 'chute-roll-test-result.json'),
  JSON.stringify({ date: new Date().toISOString(), nominal, trials, passed, control, controlFails, verdict: ok ? 'DAT' : 'CHUA_DAT' }, null, 2)
);
console.log('Đã ghi scripts/chute-roll-test-result.json');
process.exit(ok ? 0 : 1);
