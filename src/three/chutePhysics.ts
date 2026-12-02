/**
 * MÔ PHỎNG LĂN BÓNG TRÊN MÁNG B09 — Bot 2 "ThingBot 02" · Mẫu B (Lệnh 07)
 * ==========================================================================
 * Toán thuần (không import three.js) để chạy được cả trong app (vite) lẫn trong
 * script kiểm chứng bằng node (scripts/chute-roll-test.mjs — bundle bằng esbuild).
 * Tọa độ spec: X 0–280, Y 0–280 (0 = mặt trước, âm = ngoài mặt trước), Z = cao độ.
 * Bóng Ø40 (r = 20 mm), lăn đặc không trượt trên máng nghiêng:
 *   gia tốc lăn a = (5/7)·g·sinθ (θ = 12,5° → a ≈ 1517 mm/s²),
 *   vận tốc tại đầu máng v = √(10/7·g·Δh) với Δh = độ rơi của tâm bóng.
 * Sau đầu máng: bay tự do (trọng lực), va chạm thành cốc / mép cốc / đáy trong cốc.
 *
 * Hình học máng (Lệnh 07, xem CHUTE trong thingbotSpecs.ts):
 *   A: 81,9 mm @12,5° từ mép khay (Y=80, Z=295) tới bản lề (Y=0, Z=277,3);
 *   B: 107,0 mm @8° (gập nhẹ 4,5° so với A tại bản lề) tới đầu máng
 *   (Y=−106,0, Z=262,4). B=107,0 mm CHỐT SAU QUÉT ROLL TEST (Lệnh 07 §12):
 *   ~103,7 mm nghiên cứu TRƯỢT (9/10 + 43/50, toàn bộ CẤN MÉP); cửa sổ ĐẠT
 *   [105,5; 109,0] mm, B=107,0 ở giữa, MC hở mép nhỏ nhất +0,3 mm — BIÊN MỎNG,
 *   bench lăn thật M-1/M-2 là quyết định cuối (xem scripts/sweep-b.mjs).
 * Cốc chờ: tâm (140,−169,2,207), Ø60, mép Z=224, đáy trong Z=192,5 (tâm bóng nghỉ
 * Z=212,5), đáy ngoài Z=189,5. Đầu máng kết thúc trước thành gần cốc 33,2 mm và cao
 * hơn mép cốc 38,4 mm — bóng bay qua mép vào trong, thành xa cốc giữ bóng lại.
 * Rơi từ đầu máng xuống tâm bóng nghỉ: 262,4 − 212,5 = 49,9 mm ≈ 50 mm.
 * (Lệnh 08 §5: điểm chờ CỐ ĐỊNH (Y −169,2, Z 207,0) — không đổi khi hạ trục Z=315;
 * chỉ elev WAIT đổi −19,8° → −19,26°, tầm với 327,41 mm, biên 1,09 mm.)
 */
import { CHUTE } from '../data/thingbotSpecs';

export const BALL_RADIUS_MM = 20;
const G_MM_S2 = 9810; // mm/s²
const CUP_X = 140;
const CUP_Y0 = -169.2; // Lệnh 07 §2 — điểm chờ mới (cũ −188,5)
const CUP_Z0 = 207; // Điểm chờ CỐ ĐỊNH (Lệnh 08 §5): tâm cốc Z=207,0 — không đổi khi hạ trục Z=315 (cũ hơn 200 ở Lệnh 06); elev WAIT −19,8° → −19,26°
const CUP_WALL_R = 30;

export interface ChuteGeometry {
  segmentAMm: number;
  segmentASlopeDeg: number;
  segmentBMm: number;
  segmentBSlopeDeg: number;
  pivotA: { y: number; z: number };
  hingeB: { y: number; z: number };
}

export interface ChuteRollOptions {
  /** Hình học máng — mặc định lấy từ CHUTE (thingbotSpecs.ts). Truyền hình học cũ
   *  (B 227,6 mm @28,5°) để chạy đối chứng: thiết kế cũ phải HỎNG. */
  geometry?: ChuteGeometry;
  /** Vị trí cốc chờ (Y, Z tâm cốc) — mặc định (140,−169,2,207) (điểm chờ cố định, Lệnh 08 §5).
   *  Truyền lệch để thử độ nhạy với sai số lắp ráp / góc tay (cốc cao/thấp ±1 mm,
   *  lệch Y ±2 mm). */
  cupY?: number;
  cupZ?: number;
  /** Vận tốc ban đầu của bóng tại mép khay (m/s) — mặc định 0 (đứng yên trong khay). */
  initialSpeedMps?: number;
  /** Lệch ngang X so với đường giữa máng (mm) — mặc định 0. */
  lateralOffsetMm?: number;
  /** Hệ số nảy khi va thành/đáy cốc — mặc định 0,3. */
  restitution?: number;
  /** Giảm tốc lăn trên đáy trong cốc (mm/s²) — mặc định 1000. */
  floorFrictionDecelMmS2?: number;
  /** Bước tích phân (s) — mặc định 0,0005. */
  dtSec?: number;
  /** Thời gian tối đa (s) — mặc định 2. */
  maxTimeSec?: number;
}

export interface ChuteRollSample {
  t: number;
  x: number;
  y: number;
  z: number;
  mode: 'roll' | 'fly' | 'settle';
}

export type ChuteRollOutcome =
  | 'in-cup' // vào cốc, nằm yên — ĐẠT
  | 'hit-outer-wall' // đập vào mặt NGOÀI thành cốc — HỎNG (lỗi P0-1 cũ)
  | 'rim-clip' // cấn mép cốc lúc qua — HỎNG
  | 'missed' // rơi xuống sàn ngoài cốc — HỎNG
  | 'stuck'; // không tới được đầu máng / không nằm yên — HỎNG

export interface ChuteRollResult {
  outcome: ChuteRollOutcome;
  samples: ChuteRollSample[];
  settleTimeSec: number | null;
  /** Khoảng cách nhỏ nhất (tâm bóng → vòng mép) − bán kính bóng trong lúc bay.
   *  ≥0: không chạm mép; <0: cấn mép. Thiết kế Lệnh 04: ≈ +7,0 mm. */
  rimClearanceMm: number;
  /** |Y − Y_cốc| lúc tâm bóng qua mặt phẳng mép Z=224 (CUP_RIM_Z = 207+17) (null nếu không qua). */
  rimCrossOffsetMm: number | null;
  /** |Y − Y_cốc| lúc chạm đáy trong cốc lần đầu (null nếu không chạm). */
  landingOffsetMm: number | null;
  /** Vận tốc bóng tại đầu máng (m/s). */
  tipSpeedMps: number;
  /** Nhật ký sự kiện va chạm (để chẩn đoán). */
  events: string[];
}

function makePathFns(geo: ChuteGeometry) {
  const slopeAt = (s: number): number =>
    s <= geo.segmentAMm ? geo.segmentASlopeDeg : geo.segmentBSlopeDeg;
  /** Điểm trên mặt máng tại quãng lăn s (mm) tính từ mép khay — trả về (Y, Z). */
  const surfacePoint = (s: number): [number, number] => {
    const a = geo.segmentAMm;
    if (s <= a) {
      const th = (geo.segmentASlopeDeg * Math.PI) / 180;
      return [geo.pivotA.y - s * Math.cos(th), geo.pivotA.z - s * Math.sin(th)];
    }
    const s2 = s - a;
    const th = (geo.segmentBSlopeDeg * Math.PI) / 180;
    return [geo.hingeB.y - s2 * Math.cos(th), geo.hingeB.z - s2 * Math.sin(th)];
  };
  /** Pháp tuyến mặt máng tại quãng lăn s — hướng lên/khỏi mặt (thành phần Y, Z). */
  const surfaceNormal = (s: number): [number, number] => {
    const th = (slopeAt(s) * Math.PI) / 180;
    return [Math.sin(th), Math.cos(th)];
  };
  return { slopeAt, surfacePoint, surfaceNormal };
}

export function simulateChuteRoll(opts: ChuteRollOptions = {}): ChuteRollResult {
  const dt = opts.dtSec ?? 0.0005;
  const maxT = opts.maxTimeSec ?? 2;
  const restitution = opts.restitution ?? 0.3;
  const friction = opts.floorFrictionDecelMmS2 ?? 1000;
  const x0 = 140 + (opts.lateralOffsetMm ?? 0);
  const geo: ChuteGeometry = opts.geometry ?? {
    segmentAMm: CHUTE.segmentAMm,
    segmentASlopeDeg: CHUTE.segmentASlopeDeg,
    segmentBMm: CHUTE.segmentBMm,
    segmentBSlopeDeg: CHUTE.segmentBSlopeDeg,
    pivotA: { y: CHUTE.pivotA.y, z: CHUTE.pivotA.z },
    hingeB: { y: CHUTE.hingeB.y, z: CHUTE.hingeB.z },
  };
  const { slopeAt, surfacePoint, surfaceNormal } = makePathFns(geo);
  const totalLen = geo.segmentAMm + geo.segmentBMm;
  const CUP_Y = opts.cupY ?? CUP_Y0;
  const CUP_Z = opts.cupZ ?? CUP_Z0;
  const CUP_RIM_Z = CUP_Z + 17; // mép cốc = tâm + 17
  const CUP_REST_Z = CUP_Z + 5.5; // tâm bóng nghỉ = đáy trong (tâm −14,5) + 20
  /** Khoảng cách từ tâm bóng tới mặt trụ thành cốc (bán kính 30, Z tâm±17,5) + pháp
   * tuyến (từ điểm gần nhất trên thành tới tâm bóng). Dùng chung cho cả lúc lăn
   * (máng cũ xuyên qua cốc → bóng đập thành ngay trên máng, P0-2) và lúc bay. */
  const wallDistance = (qx: number, qy: number, qz: number) => {
    const dx = qx - CUP_X;
    const dy = qy - CUP_Y;
    const dh = Math.hypot(dx, dy);
    const cz = Math.min(CUP_RIM_Z, Math.max(CUP_Z - 17.5, qz));
    let dist: number;
    let nx = 0;
    let ny = 0;
    let nz = 0;
    if (dh < 1e-6) {
      dist = Math.hypot(CUP_WALL_R, qz - cz);
      nz = qz >= cz ? 1 : -1;
    } else {
      const wx = CUP_X + (CUP_WALL_R * dx) / dh;
      const wy = CUP_Y + (CUP_WALL_R * dy) / dh;
      const ex = qx - wx;
      const ey = qy - wy;
      const ez = qz - cz;
      dist = Math.hypot(ex, ey, ez);
      if (dist > 1e-9) {
        nx = ex / dist; ny = ey / dist; nz = ez / dist;
      }
    }
    return { dist, nx, ny, nz, dh, cz };
  };

  const samples: ChuteRollSample[] = [];
  const events: string[] = [];
  let rimClearanceMm = Infinity;
  let rimCrossOffsetMm: number | null = null;
  let landingOffsetMm: number | null = null;
  let outcome: ChuteRollOutcome | null = null;
  let settleTimeSec: number | null = null;
  let tipSpeedMps = 0;

  // Trạng thái lăn: quãng s (mm) + vận tốc dọc máng v (mm/s)
  let s = 0;
  let v = (opts.initialSpeedMps ?? 0) * 1000;
  // Trạng thái bay: tâm bóng (x, y, z) + vận tốc (vx, vy, vz) mm/s
  let px = x0;
  let py = 0;
  let pz = 0;
  let vx = 0;
  let vy = 0;
  let vz = 0;
  let mode: 'roll' | 'fly' | 'settle' = 'roll';
  let prevZ = 0;
  let quietTime = 0;
  let lastInnerLogT = -1;

  const pushSample = (t: number) => {
    samples.push({ t, x: px, y: py, z: pz, mode });
  };

  let t = 0;
  while (t <= maxT) {
    if (mode === 'roll') {
      const th = (slopeAt(s) * Math.PI) / 180;
      const a = (5 / 7) * G_MM_S2 * Math.sin(th);
      v += a * dt;
      s += v * dt;
      const [sy, sz] = surfacePoint(Math.min(s, totalLen));
      const [ny, nz] = surfaceNormal(Math.min(s, totalLen));
      px = x0;
      py = sy + BALL_RADIUS_MM * ny;
      pz = sz + BALL_RADIUS_MM * nz;
      pushSample(t);
      // Va thành cốc NGAY TRÊN MÁNG (hình học cũ: máng B xuyên qua cốc — P0-2):
      // bóng lăn tới đâu thì thành cốc chặn tới đó, không bao giờ tới được đầu máng.
      {
        const w = wallDistance(px, py, pz);
        if (w.dist < BALL_RADIUS_MM) {
          outcome = 'hit-outer-wall';
          events.push(
            `t=${t.toFixed(3)}s: ĐẬP MẶT NGOÀI THÀNH CỐC ngay trên máng (tâm bóng Y=${py.toFixed(1)}, Z=${pz.toFixed(1)}, kc tâm–thành ${w.dist.toFixed(1)} mm < 20) — bóng KẸT, không tới được đầu máng`
          );
          break;
        }
      }
      if (s >= totalLen) {
        tipSpeedMps = v / 1000;
        // Rời đầu máng: vận tốc dọc theo dốc B
        const thB = (geo.segmentBSlopeDeg * Math.PI) / 180;
        vy = -v * Math.cos(thB);
        vz = -v * Math.sin(thB);
        vx = 0;
        mode = 'fly';
        prevZ = pz;
        events.push(`t=${t.toFixed(3)}s: rời đầu máng v=${tipSpeedMps.toFixed(3)} m/s`);
      }
    } else {
      // Bay tự do / nằm trong cốc
      const prevPy = py;
      prevZ = pz;
      vz -= G_MM_S2 * dt;
      px += vx * dt;
      py += vy * dt;
      pz += vz * dt;

      // Khoảng cách tâm bóng -> vòng mép (tâm (140,−169,2,224), bán kính 30) — chỉ
      // tính trong lúc tiếp cận (trước khi qua mặt phẳng mép); sau đó bóng đã ở trong
      // cốc, thành trong là va chạm bình thường, không tính vào độ hở mép nữa.
      const dx = px - CUP_X;
      const dy = py - CUP_Y;
      const dh = Math.hypot(dx, dy);
      if (rimCrossOffsetMm === null) {
        let rimDist: number;
        if (dh < 1e-6) {
          rimDist = Math.hypot(CUP_WALL_R, pz - CUP_RIM_Z);
        } else {
          const qx = CUP_X + (CUP_WALL_R * dx) / dh;
          const qy = CUP_Y + (CUP_WALL_R * dy) / dh;
          rimDist = Math.hypot(px - qx, py - qy, pz - CUP_RIM_Z);
        }
        rimClearanceMm = Math.min(rimClearanceMm, rimDist - BALL_RADIUS_MM);
      }
      // Qua mặt phẳng mép lần đầu (đi xuống)
      if (rimCrossOffsetMm === null && prevZ >= CUP_RIM_Z && pz < CUP_RIM_Z) {
        const f = (prevZ - CUP_RIM_Z) / (prevZ - pz);
        const yCross = prevPy + (py - prevPy) * f;
        rimCrossOffsetMm = Math.abs(yCross - CUP_Y);
      }

      // Va thành cốc — MỘT kiểm tra thống nhất (xem wallDistance): khoảng cách từ tâm
      // bóng tới mặt trụ thành (bán kính 30, Z tâm±17,5).
      //   điểm gần nhất là mép trên (pz > mép) → cấn mép — HỎNG;
      //   dh > 30 (mặt ngoài thành) → đập mặt ngoài — HỎNG (lỗi P0-1 cũ);
      //   dh < 30 (mặt trong) → thành xa giữ bóng — bình thường, chỉ ghi nhật ký.
      {
        const w = wallDistance(px, py, pz);
        const wDist = w.dist;
        const wnx = w.nx;
        const wny = w.ny;
        const wnz = w.nz;
        const qz = w.cz;
        if (wDist < BALL_RADIUS_MM) {
          // Đẩy tâm bóng ra tới đúng khoảng cách 20 mm khỏi thành
          px += (BALL_RADIUS_MM - wDist) * wnx;
          py += (BALL_RADIUS_MM - wDist) * wny;
          pz += (BALL_RADIUS_MM - wDist) * wnz;
          const vn = vx * wnx + vy * wny + vz * wnz;
          const isRim = pz > CUP_RIM_Z + 0.5 || qz >= CUP_RIM_Z - 1e-9;
          if (vn < 0) {
            vx -= (1 + restitution) * vn * wnx;
            vy -= (1 + restitution) * vn * wny;
            vz -= (1 + restitution) * vn * wnz;
          }
          if (outcome === null) {
            if (isRim && dh > 10) {
              outcome = 'rim-clip';
              events.push(`t=${t.toFixed(3)}s: CẤN MÉP CỐC (kc tâm–thành ${wDist.toFixed(1)} mm < 20)`);
            } else if (dh > CUP_WALL_R) {
              outcome = 'hit-outer-wall';
              events.push(`t=${t.toFixed(3)}s: ĐẬP MẶT NGOÀI THÀNH CỐC (dh=${dh.toFixed(1)} mm, Z=${pz.toFixed(1)})`);
            }
          }
          if (dh <= CUP_WALL_R && !isRim && vn < 0 && t - lastInnerLogT > 0.1) {
            lastInnerLogT = t;
            events.push(`t=${t.toFixed(3)}s: chạm thành trong cốc (giữ bóng)`);
          }
        }
      }

      // Đáy trong cốc
      if (pz < CUP_REST_Z && dh <= 10.5) {
        if (landingOffsetMm === null) {
          landingOffsetMm = Math.abs(py - CUP_Y);
          events.push(`t=${t.toFixed(3)}s: chạm đáy trong cốc, lệch tâm ${landingOffsetMm.toFixed(1)} mm`);
        }
        pz = CUP_REST_Z;
        if (vz < 0) {
          vz = -vz * restitution;
          if (Math.abs(vz) < 50) vz = 0;
        }
        // Ma sát lăn trên đáy: giảm vận tốc ngang
        const vh = Math.hypot(vx, vy);
        if (vh > 0) {
          const dec = friction * dt;
          const nv = Math.max(0, vh - dec);
          vx *= nv / vh;
          vy *= nv / vh;
        }
        mode = 'settle';
      }

      // Rơi xuống sàn ngoài cốc
      if (pz < BALL_RADIUS_MM && dh > 10.5) {
        if (outcome === null) {
          outcome = 'missed';
          events.push(`t=${t.toFixed(3)}s: RƠI XUỐNG SÀN ngoài cốc tại Y=${py.toFixed(0)} mm`);
        }
        pz = BALL_RADIUS_MM;
        break;
      }

      pushSample(t);

      // Nằm yên trong cốc?
      if (mode === 'settle') {
        const speed = Math.hypot(vx, vy, vz);
        if (speed < 50 && Math.abs(pz - CUP_REST_Z) < 0.5 && dh <= 10.5) {
          quietTime += dt;
          if (quietTime >= 0.05) {
            settleTimeSec = t;
            if (outcome === null) outcome = 'in-cup';
            events.push(`t=${t.toFixed(3)}s: bóng NẰM YÊN trong cốc (lệch tâm ${dh.toFixed(1)} mm)`);
            break;
          }
        } else {
          quietTime = 0;
          if (pz > CUP_REST_Z + 0.5) mode = 'fly';
        }
      }
    }
    t += dt;
  }

  if (outcome === null) {
    outcome = mode === 'roll' ? 'stuck' : 'stuck';
    events.push(`hết thời gian ${maxT}s mà bóng chưa nằm yên (mode=${mode})`);
  }
  if (!isFinite(rimClearanceMm)) rimClearanceMm = 999;
  return {
    outcome,
    samples,
    settleTimeSec,
    rimClearanceMm,
    rimCrossOffsetMm,
    landingOffsetMm,
    tipSpeedMps,
    events,
  };
}

/** Lấy vị trí bóng tại thời điểm t (giây) trong quỹ đạo đã mô phỏng — nội suy tuyến tính. */
export function sampleChuteRoll(
  result: ChuteRollResult,
  tSec: number
): { x: number; y: number; z: number; mode: 'roll' | 'fly' | 'settle' } {
  const ss = result.samples;
  if (ss.length === 0) return { x: 140, y: 80, z: 315, mode: 'roll' };
  if (tSec <= ss[0].t) return { x: ss[0].x, y: ss[0].y, z: ss[0].z, mode: ss[0].mode };
  const last = ss[ss.length - 1];
  if (tSec >= last.t) return { x: last.x, y: last.y, z: last.z, mode: last.mode };
  let lo = 0;
  let hi = ss.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (ss[mid].t <= tSec) lo = mid;
    else hi = mid;
  }
  const a = ss[lo];
  const b = ss[hi];
  const f = (tSec - a.t) / (b.t - a.t || 1);
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    z: a.z + (b.z - a.z) * f,
    mode: b.mode,
  };
}

/** Hình học máng CŨ (Lệnh 03) — chỉ dùng làm đối chứng: mô phỏng phải HỎNG. */
export const OLD_CHUTE_GEOMETRY: ChuteGeometry = {
  segmentAMm: 81.9,
  segmentASlopeDeg: 12.5,
  segmentBMm: 227.6,
  segmentBSlopeDeg: 28.5,
  pivotA: { y: 80, z: 295 },
  hingeB: { y: 0, z: 277.3 },
};

/** Chuyển tọa độ spec (X, Y, Z) sang tọa độ three.js (x = X−140, y = Z, z = Y−140). */
export function specToThreePos(x: number, y: number, z: number): [number, number, number] {
  return [x - 140, z, y - 140];
}
