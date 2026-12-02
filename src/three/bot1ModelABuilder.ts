// ============================================================================
// BOT 1 — MẪU A: builder Three.js (1 unit = 1 mm) + mô phỏng trận đấu 180 s.
// Hệ tọa độ robot: gốc tại tâm khung, mặt đất Z=0, +X hướng trước (về phía
// núi), +Y sang trái, +Z lên. Tay làm việc trong mặt phẳng X–Z (Y=0).
// ============================================================================
import * as THREE from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import {
  BELT_FIT_CONFLICT,
  BOT1_CONSTANTS as C,
  BOT1_PARTS,
  BOT1_POSES,
  EXPECTED_CONTACT_PAIRS,
  MATCH_SCORE,
  MATCH_TIMELINE,
  R01_ROWS,
  SCALE_CHECKS,
  type PartId,
  type PoseId,
} from "../data/bot1ModelASpecs";
import type { CadMaterialLibrary } from "./materials";

// ---------------------------------------------------------------------------
// Động học tay 2 bậc (IK nhánh khuỷu lên) — góc hình học, độ, từ trục +X,
// dương về +Z. Vai tại (82, 0, 300); E01 = 160; E02 = 140.
// ---------------------------------------------------------------------------
export interface ArmSolution {
  a1Deg: number;
  a2Deg: number;
  reachable: boolean;
  dist: number;
  elbowBendDeg: number; // độ gập khuỷu khỏi tư thế thẳng (0–135°)
}

export function solveArmIK(tx: number, tz: number): ArmSolution {
  const sx = C.shoulder.x;
  const sz = C.shoulder.z;
  const dx = tx - sx;
  const dz = tz - sz;
  const d = Math.hypot(dx, dz);
  const L1 = C.armL1Mm;
  const L2 = C.armL2Mm;
  const reachable = d <= L1 + L2 && d >= Math.abs(L1 - L2);
  const dc = Math.min(Math.max(d, Math.abs(L1 - L2) + 0.01), L1 + L2 - 0.01);
  const base = Math.atan2(dz, dx);
  const off = Math.acos((L1 * L1 + dc * dc - L2 * L2) / (2 * L1 * dc));
  const a1 = base + off; // khuỷu lên
  const ex = sx + L1 * Math.cos(a1);
  const ez = sz + L1 * Math.sin(a1);
  const a2 = Math.atan2(tz - ez, tx - ex);
  const interior = Math.acos(
    Math.min(1, Math.max(-1, (L1 * L1 + L2 * L2 - dc * dc) / (2 * L1 * L2)))
  );
  const elbowBendDeg = 180 - (interior * 180) / Math.PI;
  return {
    a1Deg: (a1 * 180) / Math.PI,
    a2Deg: (a2 * 180) / Math.PI,
    reachable,
    dist: d,
    elbowBendDeg,
  };
}

export function forwardArm(a1Deg: number, a2Deg: number): { x: number; z: number } {
  const a1 = (a1Deg * Math.PI) / 180;
  const a2 = (a2Deg * Math.PI) / 180;
  return {
    x: C.shoulder.x + C.armL1Mm * Math.cos(a1) + C.armL2Mm * Math.cos(a2),
    z: C.shoulder.z + C.armL1Mm * Math.sin(a1) + C.armL2Mm * Math.sin(a2),
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (u: number) => {
  const t = clamp01(u);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// ---------------------------------------------------------------------------
// MÔ PHỎNG TRẬN ĐẤU 180 s — hàm thuần (không phụ thuộc Three.js).
// ---------------------------------------------------------------------------
export type BallColor = "blue" | "orange";
export type BallState =
  | "queue" | "intake" | "belt" | "read" | "lane" | "carried" | "placed";

export interface SimBall {
  id: number;
  color: BallColor;
  target: string;
  targetKey: "R1" | "R2" | "R3" | "FIRE";
  points: number;
  state: BallState;
  pos: { x: number; y: number; z: number }; // tọa độ THẾ GIỚI (sân)
  placedAt: number | null;
}

export interface SimState {
  t: number;
  phaseName: string;
  score: number;
  ballsPlaced: number;
  flagPlanted: boolean;
  flagState: "stored" | "carried" | "planted";
  arm: {
    a1Deg: number;
    a2Deg: number;
    gripperOpen01: number; // 1 = mở (khe 44 mm), 0 = khép (khe 10 mm), 0.88 ≈ ôm bóng Ø40
    wristDeg: number; // cổ tay thụ động: giữ kẹp thẳng đứng (= −a2)
    holding: "flag" | "ball-blue" | "ball-orange" | "none";
    gripperLocal: { x: number; z: number };
  };
  robotBase: { x: number; y: number; yawDeg: number };
  s5Deg: number; // cửa đọc: 0 mở / 90 đóng
  s4Deg: number; // cửa phân luồng: 0 xanh đi thẳng / 45 cam rẽ vòng phụ
  beltOffsetMm: number;
  rollerDeg: number;
  balls: SimBall[];
  events: string[];
}

interface BallLeg {
  ball: number;
  color: BallColor;
  targetKey: "R1" | "R2" | "R3" | "FIRE";
  target: string;
  points: number;
  t0: number;
  phase: string;
}

function buildLegs(): BallLeg[] {
  const legs: BallLeg[] = [];
  for (const phase of MATCH_TIMELINE) {
    phase.legs.forEach((leg, idx) => {
      // Leg ball: 0 của pha "Cắm cờ" là cờ, không phải bóng — cờ được xử lý
      // riêng trong simulateMatch, không đưa vào danh sách 12 bóng.
      if (leg.ball <= 0) return;
      const targetKey =
        leg.target === "Rãnh R1" ? "R1"
        : leg.target === "Rãnh R2" ? "R2"
        : leg.target === "Rãnh R3" ? "R3"
        : "FIRE";
      legs.push({
        ball: leg.ball,
        color: leg.color,
        targetKey,
        target: leg.target,
        points: leg.points,
        t0: phase.t0 + idx * 10,
        phase: phase.name,
      });
    });
  }
  return legs;
}

const LEGS = buildLegs();

const PLACE_TARGETS: Record<"R1" | "R2" | "R3" | "FIRE", { x: number; z: number }> = {
  R1: { x: C.ballCenterX.R1, z: C.ballCenterZ.R1 + 20 },
  R2: { x: C.ballCenterX.R2, z: C.ballCenterZ.R2 + 20 },
  R3: { x: C.ballCenterX.R3, z: C.ballCenterZ.R3 + 20 },
  FIRE: { x: 230, z: 40 },
};

// Tầm với tới điểm đặt (tính 1 lần): R1 (270,45) cách vai 316,8 mm > tay
// 160+140 = 300 mm → KHÔNG TỚI (IK kẹp lại, kẹp dừng ngắn 16,8 mm).
// FIRE (230,40) cách 299,2 mm — biên chỉ 0,8 mm (sát giới hạn). R3 biên 10,2 mm.
const PLACE_REACHABLE: Record<"R1" | "R2" | "R3" | "FIRE", boolean> = {
  R1: solveArmIK(PLACE_TARGETS.R1.x, PLACE_TARGETS.R1.z).reachable,
  R2: solveArmIK(PLACE_TARGETS.R2.x, PLACE_TARGETS.R2.z).reachable,
  R3: solveArmIK(PLACE_TARGETS.R3.x, PLACE_TARGETS.R3.z).reachable,
  FIRE: solveArmIK(PLACE_TARGETS.FIRE.x, PLACE_TARGETS.FIRE.z).reachable,
};
const QUEUE_LOCAL: Array<{ x: number; y: number }> = [
  { x: 165, y: -50 },
  { x: 190, y: 50 },
  { x: 215, y: -50 },
];

const MOUNTAIN_BASE = { x: 0, y: 0, yawDeg: 0 };
const FIRE_BASE = { x: 90, y: 0, yawDeg: 90 };

function stationForLeg(leg: BallLeg | null): { x: number; y: number; yawDeg: number } {
  if (!leg) return MOUNTAIN_BASE;
  return leg.targetKey === "FIRE" ? FIRE_BASE : MOUNTAIN_BASE;
}

// Trạm robot tại thời điểm t (nội suy mượt trong cửa sổ lái 9,2–10,0 s của lượt).
function robotBaseAt(t: number): { x: number; y: number; yawDeg: number } {
  if (t < 30) return MOUNTAIN_BASE;
  if (t >= 150) return stationForLeg(LEGS[LEGS.length - 1]);
  // Tìm lượt đang chạy (mỗi lượt 10 s, bắt đầu tại LEGS[i].t0).
  let cur: BallLeg | null = null;
  let next: BallLeg | null = null;
  for (let i = 0; i < LEGS.length; i++) {
    if (t >= LEGS[i].t0 && t < LEGS[i].t0 + 10) {
      cur = LEGS[i];
      next = LEGS[i + 1] ?? null;
      const s = t - LEGS[i].t0;
      if (s >= 9.2 && next) {
        const u = smooth((s - 9.2) / 0.8);
        const a = stationForLeg(cur);
        const b = stationForLeg(next);
        return {
          x: lerp(a.x, b.x, u),
          y: lerp(a.y, b.y, u),
          yawDeg: lerp(a.yawDeg, b.yawDeg, u),
        };
      }
      return stationForLeg(cur);
    }
  }
  return MOUNTAIN_BASE;
}

// Chuyển tọa độ robot-local → thế giới theo trạm robot.
function toWorld(
  base: { x: number; y: number; yawDeg: number },
  lx: number, ly: number, lz: number
): { x: number; y: number; z: number } {
  const yaw = (base.yawDeg * Math.PI) / 180;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  return {
    x: base.x + lx * cos - ly * sin,
    y: base.y + lx * sin + ly * cos,
    z: lz,
  };
}

// Đường đi của bóng trên băng (tọa độ robot-local, tâm bóng).
function beltBallLocal(s: number): { x: number; z: number } {
  const fx = C.beltFoot.x;
  const fz = C.beltFoot.z;
  const tx = C.beltTop.x;
  const tz = C.beltTop.z;
  const px = fx + (tx - fx) * s;
  const pz = fz + (tz - fz) * s;
  // Pháp tuyến mặt băng (hướng lên-trước): (sin35°, cos35°)
  const nx = Math.sin((35 * Math.PI) / 180);
  const nz = Math.cos((35 * Math.PI) / 180);
  return { x: px + nx * 20, z: pz + nz * 20 };
}

const STOW_TARGET = { x: 129, z: 365 }; // thu gọn (từ BOT1_POSES)

export function simulateMatch(t: number): SimState {
  const time = Math.min(180, Math.max(0, t));
  const base = robotBaseAt(time);
  const events: string[] = [];

  // --- Pha trận ---
  let phaseName = "Setup";
  for (const p of MATCH_TIMELINE) {
    if (time >= p.t0 && time < p.t1) phaseName = p.name;
  }
  if (time >= 180) phaseName = "Hết giờ";

  // --- Tay + cờ ---
  let gripTarget = { ...STOW_TARGET };
  let gripperOpen01 = 1;
  let holding: SimState["arm"]["holding"] = "none";
  let flagState: SimState["flagState"] = "stored";
  let flagPlanted = false;
  let score = 0;

  if (time < 10) {
    holding = "flag";
    gripperOpen01 = 0; // kẹp giữ cột cờ
  } else if (time < 14) {
    const u = smooth((time - 10) / 4);
    gripTarget = {
      x: lerp(STOW_TARGET.x, 344.5, u),
      z: lerp(STOW_TARGET.z, 290, u),
    };
    holding = "flag";
    gripperOpen01 = 0;
  } else if (time < 24) {
    const u = smooth((time - 14) / 10);
    gripTarget = { x: 344.5, z: lerp(290, 209, u) };
    holding = "flag";
    gripperOpen01 = 0;
  } else if (time < 26) {
    gripTarget = { x: 344.5, z: 209 };
    holding = "flag";
    gripperOpen01 = 0;
  } else if (time < 28) {
    gripTarget = { x: 344.5, z: 209 };
    holding = "flag";
    gripperOpen01 = (time - 26) / 2; // nhả kẹp
    flagState = "carried";
  } else {
    flagPlanted = true;
    flagState = "planted";
    score += MATCH_SCORE.flag;
    if (time < 30) {
      const u = smooth((time - 28) / 2);
      gripTarget = {
        x: lerp(344.5, STOW_TARGET.x, u),
        z: lerp(209, STOW_TARGET.z, u),
      };
    }
  }

  // --- Bóng theo lượt ---
  let s5Deg = 0;
  let s4Deg = 0;
  const balls: SimBall[] = [];
  let activeLeg: BallLeg | null = null;

  for (const leg of LEGS) {
    const s = time - leg.t0; // thời gian trong lượt (0–10)
    const legBase = stationForLeg(leg);
    const qLocal = QUEUE_LOCAL[(leg.ball - 1) % 3];
    const queueWorld = toWorld(legBase, qLocal.x, qLocal.y, 20);
    const placeTarget = PLACE_TARGETS[leg.targetKey];
    const placeWorld =
      leg.targetKey === "FIRE"
        ? toWorld(FIRE_BASE, placeTarget.x, 0, 20)
        : toWorld(MOUNTAIN_BASE, placeTarget.x, 0, C.ballCenterZ[leg.targetKey]);

    let state: BallState = "queue";
    let pos = { ...queueWorld };
    let placedAt: number | null = null;

    if (s >= 9) {
      if (PLACE_REACHABLE[leg.targetKey]) {
        state = "placed";
        placedAt = leg.t0 + 9;
        pos = { ...placeWorld };
        score += leg.points;
      } else if (s >= 10) {
        // Lượt đã xong mà tay không tới: bóng được trả lại khay (cửa đọc)
        // khi kẹp mở ở lượt sau — không cộng điểm.
        state = "lane";
        pos = toWorld(base, C.trayReadGateX, 0, 300);
      } else {
        // Tay không tới: bóng ở lại trong kẹp, theo kẹp về (vị trí tính sau
        // theo FK của kẹp — kẹp dừng ngắn 16,8 mm so với điểm đặt R1).
        state = "carried";
      }
    } else if (s >= 8.2) {
      state = "carried"; // vị trí tính sau theo kẹp (cần góc tay)
    } else if (s >= 7) {
      state = "lane";
      pos = toWorld(base, C.trayPickupX, 0, 300);
    } else if (s >= 6) {
      state = "lane";
      const u = smooth((s - 6) / 1);
      if (leg.color === "blue") {
        pos = toWorld(base, lerp(C.trayReadGateX, C.trayPickupX, u), 0, 300);
      } else {
        // Cam: rẽ vòng phụ (bulge +Y) rồi nhập lại vị trí gắp.
        const ux = u < 0.5 ? u * 2 : 1 - (u - 0.5) * 2;
        const lx = lerp(C.trayReadGateX, C.trayPickupX, u);
        const ly = Math.sin(u * Math.PI) * C.trayLoopBulgeY * 0.9;
        void ux;
        pos = toWorld(base, lx, ly, 300);
      }
    } else if (s >= 5) {
      state = "read";
      pos = toWorld(base, C.trayReadGateX, 0, 300);
    } else if (s >= 2) {
      state = "belt";
      const u = smooth((s - 2) / 3);
      const p = beltBallLocal(u);
      pos = toWorld(base, p.x, 0, p.z);
    } else if (s >= 0) {
      state = "intake";
      const u = smooth(s / 2);
      const lx = lerp(qLocal.x, 121, u);
      const ly = lerp(qLocal.y, 0, u);
      const lz = lerp(20, 60, u);
      pos = toWorld(base, lx, ly, lz);
    }

    balls.push({
      id: leg.ball,
      color: leg.color,
      target: leg.target,
      targetKey: leg.targetKey,
      points: leg.points,
      state,
      pos,
      placedAt,
    });

    if (s >= 0 && s < 10) activeLeg = leg;
  }

  // --- Góc tay theo lượt đang chạy ---
  if (activeLeg) {
    const s = time - activeLeg.t0;
    const placeTarget = PLACE_TARGETS[activeLeg.targetKey];
    const pickup = { x: C.trayPickupX, z: 300 };
    if (s < 7) {
      gripTarget = { ...STOW_TARGET };
      gripperOpen01 = 1;
      holding = "none";
    } else if (s < 8) {
      const u = smooth((s - 7) / 1);
      gripTarget = {
        x: lerp(STOW_TARGET.x, pickup.x, u),
        z: lerp(STOW_TARGET.z, pickup.z, u),
      };
      gripperOpen01 = 1;
      holding = "none";
    } else if (s < 8.2) {
      gripTarget = { ...pickup };
      gripperOpen01 = lerp(1, 0.88, (s - 8) / 0.2); // khép ôm bóng Ø40
      holding = "none";
    } else if (s < 9) {
      const u = smooth((s - 8.2) / 0.8);
      gripTarget = {
        x: lerp(pickup.x, placeTarget.x, u),
        z: lerp(pickup.z, placeTarget.z, u),
      };
      gripperOpen01 = 0.88;
      holding = activeLeg.color === "blue" ? "ball-blue" : "ball-orange";
    } else if (s < 9.2) {
      gripTarget = { ...placeTarget };
      if (PLACE_REACHABLE[activeLeg.targetKey]) {
        gripperOpen01 = 1; // mở kẹp — bóng đã "đặt" xuống
        holding = "none";
      } else {
        gripperOpen01 = 0.88; // tay không tới — không mở kẹp, giữ bóng
        holding = activeLeg.color === "blue" ? "ball-blue" : "ball-orange";
      }
    } else {
      const u = smooth((s - 9.2) / 0.8);
      gripTarget = {
        x: lerp(placeTarget.x, STOW_TARGET.x, u),
        z: lerp(placeTarget.z, STOW_TARGET.z, u),
      };
      // Bóng đặt không được vẫn nằm trong kẹp khi tay về cất.
      if (PLACE_REACHABLE[activeLeg.targetKey]) {
        gripperOpen01 = 1;
        holding = "none";
      } else {
        gripperOpen01 = 0.88;
        holding = activeLeg.color === "blue" ? "ball-blue" : "ball-orange";
      }
    }

    // Cửa đọc S5 + cửa phân luồng S4 trong lượt đang chạy.
    if (s >= 5 && s < 5.5) s5Deg = 90;
    else if (s >= 4.8 && s < 5) s5Deg = ((s - 4.8) / 0.2) * 90;
    else if (s >= 5.5 && s < 5.7) s5Deg = 90 * (1 - (s - 5.5) / 0.2);
    if (activeLeg.color === "orange" && s >= 5.5) s4Deg = 45 * smooth((s - 5.5) / 0.5);
    else if (activeLeg.color === "orange" && s >= 7) s4Deg = 45;
  }

  const ik = solveArmIK(gripTarget.x, gripTarget.z);
  const gripperLocal = forwardArm(ik.a1Deg, ik.a2Deg);

  // Bóng đang mang theo kẹp: vị trí = kẹp (thế giới) − 20 mm theo Z.
  for (const b of balls) {
    if (b.state === "carried") {
      const g = toWorld(base, gripperLocal.x, 0, gripperLocal.z);
      b.pos = { x: g.x, y: g.y, z: g.z - 20 };
    }
  }

  const ballsPlaced = balls.filter((b) => b.state === "placed").length;
  const beltRunning = time >= 30 && time < 150;
  const beltOffsetMm = beltRunning ? (time - 30) * 40 : 0;
  const rollerDeg = beltRunning ? (time - 30) * 240 : 0;

  if (flagPlanted) events.push("Cờ đã cắm (20đ)");
  if (activeLeg) events.push(`${phaseName}: bóng ${activeLeg.ball} (${activeLeg.color === "blue" ? "xanh" : "cam"}) → ${activeLeg.target}`);

  return {
    t: time,
    phaseName,
    score,
    ballsPlaced,
    flagPlanted,
    flagState,
    arm: {
      a1Deg: ik.a1Deg,
      a2Deg: ik.a2Deg,
      gripperOpen01,
      wristDeg: -ik.a2Deg,
      holding,
      gripperLocal,
    },
    robotBase: base,
    s5Deg,
    s4Deg,
    beltOffsetMm,
    rollerDeg,
    balls,
    events,
  };
}

export const SIM_LEGS = LEGS;

// ---------------------------------------------------------------------------
// DỰNG HÌNH 3D — 1 unit = 1 mm. Robot-local: +X trước, +Y trái, +Z lên.
// ---------------------------------------------------------------------------
export interface ScaleCheckResult {
  label: string;
  expectedMm: number;
  measuredMm: number;
  pass: boolean;
  note: string;
}

export interface CollisionScanResult {
  level: number; // % phân rã
  pairsChecked: number;
  intersections: Array<{ a: string; b: string; overlapMm: number }>;
  unexpectedCount: number;
}

export interface R01Measured {
  pose: string;
  xMm: number;
  yMm: number;
  zMm: number;
  minX: number;
  maxX: number;
}

export interface Bot1Assembly {
  group: THREE.Group;
  arena: THREE.Group;
  partGroups: Map<PartId, THREE.Group>;
  applyPose: (poseId: PoseId) => ArmSolution;
  setArm: (a1Deg: number, a2Deg: number, gripperOpen01: number) => void;
  setExplode: (progress01: number) => void;
  setAssemblyStage: (stage: number) => void;
  setSimState: (sim: SimState) => void;
  runScaleChecks: () => ScaleCheckResult[];
  runCollisionSuite: () => CollisionScanResult[];
  measureR01: (poseId: PoseId) => R01Measured;
  exportModuleStl: (id: PartId) => string;
  dispose: () => void;
}

function box(
  w: number, h: number, d: number,
  mat: THREE.Material,
  x = 0, y = 0, z = 0
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cyl(
  rTop: number, rBottom: number, height: number,
  mat: THREE.Material,
  x = 0, y = 0, z = 0,
  axis: "x" | "y" | "z" = "z",
  segments = 24
): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(rTop, rBottom, height, segments), mat
  );
  // CylinderGeometry có trục dọc Y sẵn: "y" không xoay; "x" xoay quanh Z;
  // "z" xoay quanh X. (Bản cũ hoán đổi "y"↔"z" nên mọi hình trụ đều sai 90°.)
  if (axis === "x") m.rotation.z = Math.PI / 2;
  if (axis === "z") m.rotation.x = Math.PI / 2;
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

const BELT_ANGLE_RAD = (35 * Math.PI) / 180;
// Hướng dọc băng (chân → đỉnh), đơn vị.
const BELT_DIR = { x: -Math.cos(BELT_ANGLE_RAD), z: Math.sin(BELT_ANGLE_RAD) };
// Pháp tuyến mặt mang (hướng lên-trước).
const BELT_NORMAL = { x: Math.sin(BELT_ANGLE_RAD), z: Math.cos(BELT_ANGLE_RAD) };
// Góc quay quanh Y để một hộp dọc +X trùng hướng băng.
const BELT_ROT_Y = -Math.PI + BELT_ANGLE_RAD; // ≈ −145,13°

function beltPoint(s: number): { x: number; z: number } {
  return {
    x: C.beltFoot.x + (C.beltTop.x - C.beltFoot.x) * s,
    z: C.beltFoot.z + (C.beltTop.z - C.beltFoot.z) * s,
  };
}

export function buildBot1ModelA(materials: CadMaterialLibrary): Bot1Assembly {
  const group = new THREE.Group();
  group.name = "Bot1-ModelA";
  const partGroups = new Map<PartId, THREE.Group>();
  const disposables: Array<{ dispose: () => void }> = [];

  const mkPart = (id: PartId): THREE.Group => {
    const g = new THREE.Group();
    g.name = id;
    g.userData.partId = id;
    group.add(g);
    partGroups.set(id, g);
    return g;
  };

  const M = materials;

  // ---- A01: tấm đáy (bay trước cho con lăn) ----
  {
    const g = mkPart("A01");
    g.add(box(220, 280, 10, M.formexDark, -30, 0, 45)); // X −140..80
    g.add(box(60, 80, 10, M.formexDark, 110, -100, 45)); // dải trái X 80..140, Y −140..−60
    g.add(box(60, 80, 10, M.formexDark, 110, 100, 45)); // dải phải X 80..140, Y 60..140
  }
  // ---- A02: tấm nắp ----
  {
    const g = mkPart("A02");
    g.add(box(280, 280, 10, M.formexDark, 0, 0, 275));
  }
  // ---- A03: hông trái/phải (cao 240 — tham số CHƯA ĐO) ----
  {
    const g = mkPart("A03");
    g.add(box(280, 10, 240, M.formexWhite, 0, -135, 160));
    g.add(box(280, 10, 240, M.formexWhite, 0, 135, 160));
  }
  // ---- A04: giằng góc ×4 (tiết diện tham số) ----
  {
    const g = mkPart("A04");
    for (const sx of [-125, 125]) {
      for (const sy of [-125, 125]) {
        g.add(box(20, 20, 240, M.petgSlate, sx, sy, 160));
      }
    }
  }
  // ---- B01: con lăn hút Ø60 × 120 ----
  {
    const g = mkPart("B01");
    g.add(cyl(30, 30, 120, M.rubberTire, C.rollerCenter.x, 0, C.rollerCenter.z, "y", 32));
    g.add(cyl(12, 12, 120, M.petgDark, C.rollerCenter.x, 0, C.rollerCenter.z, "y", 16)); // lõi ngang bằng lốp (120) — dài 124 sẽ chọc 2 mm vào dải đáy A01
  }
  // ---- B02: trục + gá chữ L ----
  {
    const g = mkPart("B02");
    g.add(cyl(5, 5, 150, M.motorSteel, C.rollerCenter.x, 0, C.rollerCenter.z, "y", 12));
    for (const sy of [-65, 65]) {
      g.add(box(10, 10, 35, M.formexWhite, C.rollerCenter.x, sy, 57));
      g.add(box(30, 10, 10, M.formexWhite, C.rollerCenter.x - 10, sy, 45));
    }
  }
  // ---- C01: băng tải (2 nhánh + puli vẽ ở C03) ----
  const beltGroup = mkPart("C01");
  {
    const mid = beltPoint(0.5);
    const topRun = box(C.beltLengthMm, C.beltWidthMm, 4, M.gt2BeltBlack, mid.x, 0, mid.z);
    topRun.rotation.y = BELT_ROT_Y;
    beltGroup.add(topRun);
    // Nhánh về (song song, lệch −40 theo pháp tuyến).
    const retMid = {
      x: mid.x - BELT_NORMAL.x * 40,
      z: mid.z - BELT_NORMAL.z * 40,
    };
    const retRun = box(C.beltLengthMm, C.beltWidthMm, 4, M.gt2BeltBlack, retMid.x, 0, retMid.z);
    retRun.rotation.y = BELT_ROT_Y;
    beltGroup.add(retRun);
  }
  // ---- C02: gờ đẩy ×14 trên nhánh mang (di chuyển theo beltOffset) ----
  const cleatGroup = new THREE.Group();
  cleatGroup.name = "C02-cleats";
  cleatGroup.userData.partId = "C02";
  beltGroup.add(cleatGroup);
  const cleatMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < C.beltCleatCount; i++) {
    const c = box(4, C.beltWidthMm, C.beltCleatHeightMm, M.petgOrange, 0, 0, 0);
    c.rotation.y = BELT_ROT_Y;
    cleatGroup.add(c);
    cleatMeshes.push(c);
  }
  partGroups.set("C02", cleatGroup);
  const updateCleats = (beltOffsetMm: number) => {
    for (let i = 0; i < cleatMeshes.length; i++) {
      const s = (((i * C.beltCleatSpacingMm + beltOffsetMm) % C.beltLengthMm) + C.beltLengthMm) % C.beltLengthMm;
      const p = beltPoint(s / C.beltLengthMm);
      // Gờ đứng trên mặt băng: tâm gờ = mặt băng + pháp tuyến × (2 + 15/2).
      cleatMeshes[i].position.set(
        p.x + BELT_NORMAL.x * 9.5,
        0,
        p.z + BELT_NORMAL.z * 9.5
      );
    }
  };
  updateCleats(0);

  // ---- C03: puli ×2 + trục ----
  {
    const g = mkPart("C03");
    const footC = {
      x: C.beltFoot.x - BELT_NORMAL.x * 22,
      z: C.beltFoot.z - BELT_NORMAL.z * 22,
    };
    const topC = {
      x: C.beltTop.x - BELT_NORMAL.x * 22,
      z: C.beltTop.z - BELT_NORMAL.z * 22,
    };
    for (const cc of [footC, topC]) {
      g.add(cyl(20, 20, 120, M.petgSlate, cc.x, 0, cc.z, "y", 24)); // dài 120 = rộng băng (130 sẽ chọc 2 mm vào dải đáy A01 hai bên)
      g.add(cyl(5, 5, 280, M.motorSteel, cc.x, 0, cc.z, "y", 10));
    }
  }
  // ---- C04: thành dẫn 2 bên (cao 40, đáy ngang mặt băng) ----
  {
    const g = mkPart("C04");
    const mid = beltPoint(0.5);
    for (const sy of [-65, 65]) {
      // Tâm thành dẫn = mặt băng + pháp tuyến × 20 → thành dẫn cao 40, trải
      // 0..40 trên mặt băng (bản cũ cao 50, tâm +20 → chìm 5 mm dưới mặt băng,
      // chạm dải đáy A01 và mép nắp A02).
      const guide = box(C.beltLengthMm, 10, 40, M.formexWhite,
        mid.x + BELT_NORMAL.x * 20, sy, mid.z + BELT_NORMAL.z * 20);
      guide.rotation.y = BELT_ROT_Y;
      g.add(guide);
    }
  }
  // ---- C05: tấm chặn cong ở chân băng (3 đoạn phẳng tạo cung) ----
  {
    const g = mkPart("C05");
    const pc = {
      x: C.beltFoot.x - BELT_NORMAL.x * 22,
      z: C.beltFoot.z - BELT_NORMAL.z * 22,
    };
    for (const deg of [10, 50, 90]) {
      const a = (deg * Math.PI) / 180;
      const px = pc.x + Math.cos(a) * 34;
      const pz = pc.z + Math.sin(a) * 34;
      const seg = box(4, C.beltWidthMm, 40, M.formexWhite, px, 0, pz);
      seg.rotation.y = -a;
      g.add(seg);
    }
  }
  // ---- D01: khay chờ ----
  {
    const g = mkPart("D01");
    g.add(box(75, 64, 10, M.formexWhite, -177.5, 0, 275)); // đáy phần vươn sau (X −215..−140)
    g.add(box(131, 10, 45, M.formexWhite, -149.5, -27, 302.5)); // thành trái (X −215..−84)
    g.add(box(131, 10, 45, M.formexWhite, -149.5, 27, 302.5)); // thành phải
    // Vòng phụ cho bóng cam: vách cong bulge +Y (3 đoạn).
    g.add(box(25, 4, 45, M.petgCyan, -183, 38, 302.5));
    g.add(box(25, 4, 45, M.petgCyan, -168, 44, 302.5));
    g.add(box(25, 4, 45, M.petgCyan, -153, 38, 302.5));
  }
  // ---- D02: cửa đọc S5 + gá TCS3200 ----
  const gateS5 = new THREE.Group();
  gateS5.name = "D02-gate";
  {
    const g = mkPart("D02");
    gateS5.position.set(C.trayReadGateX, 0, 280);
    const plate = box(4, 44, 45, M.petgOrange, 0, 0, 22.5);
    gateS5.add(plate);
    g.add(gateS5);
    // Gá TCS3200 trên cửa đọc.
    const sensor = box(14, 20, 6, M.tcsSensorBlue, C.trayReadGateX, 0, 330);
    g.add(sensor);
    g.add(cyl(3, 3, 30, M.servoSg90Blue, C.trayReadGateX, -26, 285, "z", 10));
  }
  // ---- D03: cửa phân luồng S4 ----
  const flapS4 = new THREE.Group();
  flapS4.name = "D03-flap";
  {
    const g = mkPart("D03");
    flapS4.position.set(C.trayDiverterX, 0, 300);
    const flap = box(80, 4, 40, M.petgCyan, 40, 0, 0);
    flapS4.add(flap);
    g.add(flapS4);
    g.add(cyl(4, 4, 50, M.servoSg90Blue, C.trayDiverterX, 0, 280, "z", 10));
  }
  // ---- E04: đế vai + gá servo ----
  {
    const g = mkPart("E04");
    g.add(box(80, 80, 10, M.formexDark, C.shoulder.x, 0, 285));
    g.add(box(30, 30, 10, M.petgDark, C.shoulder.x, 0, 295));
    g.add(box(40, 20, 40, M.servoMg996Black, C.shoulder.x, 0, 300)); // ngồi trên nắp A02 (Z 280), không chìm vào nắp
  }
  // ---- Tay 2 bậc: shoulder → elbow → gripper (hệ phân cấp) ----
  const shoulderGroup = new THREE.Group();
  shoulderGroup.name = "E01";
  shoulderGroup.userData.partId = "E01";
  shoulderGroup.position.set(C.shoulder.x, 0, C.shoulder.z);
  group.add(shoulderGroup);
  partGroups.set("E01", shoulderGroup);
  shoulderGroup.add(box(C.armL1Mm, 30, 10, M.formexDark, C.armL1Mm / 2, 0, 0));
  shoulderGroup.add(cyl(16, 16, 34, M.servoMg996Black, 0, 0, 0, "y", 20));

  const elbowGroup = new THREE.Group();
  elbowGroup.name = "E02";
  elbowGroup.userData.partId = "E02";
  elbowGroup.position.set(C.armL1Mm, 0, 0);
  shoulderGroup.add(elbowGroup);
  partGroups.set("E02", elbowGroup);
  elbowGroup.add(box(C.armL2Mm, 30, 10, M.formexDark, C.armL2Mm / 2, 0, 0));
  elbowGroup.add(cyl(14, 14, 34, M.servoMg996Black, 0, 0, 0, "y", 20));

  const gripperGroup = new THREE.Group();
  gripperGroup.name = "E03";
  gripperGroup.userData.partId = "E03";
  gripperGroup.position.set(C.armL2Mm, 0, 0);
  elbowGroup.add(gripperGroup);
  partGroups.set("E03", gripperGroup);
  gripperGroup.add(box(20, 30, 12, M.petgDark, 0, 0, 0));
  gripperGroup.add(cyl(5, 5, 34, M.servoSg90Blue, 0, 0, 0, "y", 10));
  const fingerL = box(6, 6, 40, M.petgOrange, 0, -22, -20);
  const fingerR = box(6, 6, 40, M.petgOrange, 0, 22, -20);
  gripperGroup.add(fingerL, fingerR);

  // ---- F01: cờ (con của kẹp; cột dọc trục Z-local của kẹp) ----
  const flagGroup = new THREE.Group();
  flagGroup.name = "F01";
  flagGroup.userData.partId = "F01";
  gripperGroup.add(flagGroup);
  partGroups.set("F01", flagGroup);
  flagGroup.add(cyl(5, 5, C.flagPoleLengthMm, M.connectorWhite, 0, 0, 0, "z", 12));
  flagGroup.add(box(90, 2, 60, M.flagRed, 45, 0, 45));
  flagGroup.add(cyl(22, 22, 8, M.petgDark, 0, 0, -75, "z", 24));

  // ---- G01: mạch ThingBot + gá trượt (kích thước tham số V-1) ----
  {
    const g = mkPart("G01");
    g.add(box(100, 70, 8, M.pcbCore, 30, 0, 62));
    g.add(box(96, 66, 2, M.pcbShield, 30, 0, 67));
    for (const sx of [-15, 75]) {
      for (const sy of [-30, 30]) {
        g.add(cyl(3, 3, 8, M.brassStandoff, sx, sy, 54, "z", 8));
      }
    }
  }
  // ---- G02: pin 2S + khay ----
  {
    const g = mkPart("G02");
    g.add(box(70, 60, 18, M.petgSlate, -60, 0, 59));
    g.add(cyl(9, 9, 65, M.batteryCellBlue, -60, -12, 62, "x", 16));
    g.add(cyl(9, 9, 65, M.batteryCellBlue, -60, 12, 62, "x", 16));
  }
  // ---- H01: bánh + TT ×2 (Ø bánh 80 tham số — V-3) ----
  {
    const g = mkPart("H01");
    for (const sy of [-129, 129]) {
      g.add(cyl(40, 40, 22, M.rubberTire, -40, sy, 40, "y", 28));
      g.add(cyl(18, 18, 24, M.wheelRimYellow, -40, sy, 40, "y", 20));
      g.add(box(70, 22, 18, M.ttYellowAbs, -40, sy > 0 ? 110 : -110, 40));
    }
  }
  // ---- H02: bánh phụ sau ----
  {
    const g = mkPart("H02");
    const ball = new THREE.Mesh(new THREE.SphereGeometry(15, 20, 14), M.rubberTire);
    ball.position.set(-120, 0, 15);
    ball.castShadow = true;
    g.add(ball);
    g.add(box(10, 20, 12, M.formexWhite, -120, 0, 36));
  }

  // Ghi vị trí gốc + hướng phân rã cho từng mảnh.
  const basePos = new Map<PartId, THREE.Vector3>();
  for (const p of BOT1_PARTS) {
    const g = partGroups.get(p.id);
    if (!g) continue;
    basePos.set(p.id, g.position.clone());
    g.userData.explodeDir = new THREE.Vector3(...p.explode);
  }

  // -------------------------------------------------------------------------
  // Sân minh họa (không phải chi tiết robot): núi bậc thang + Khu Chữa Cháy.
  // Rãnh theo số CAD TiFa: đáy 5/80/110, tâm bóng 25/100/130.
  // -------------------------------------------------------------------------
  const arena = new THREE.Group();
  arena.name = "Arena";
  {
    const floor = box(2400, 2400, 2, new THREE.MeshStandardMaterial({ color: 0xdde5ee, roughness: 0.95 }), 1200, 0, -1);
    floor.receiveShadow = true;
    arena.add(floor);
    // Núi bậc thang: base Z 0–5, bậc 2 Z 5–80, bậc 3 Z 80–110, đỉnh Z 110–160.
    const m = M.arenaMountain;
    arena.add(box(110, 280, 5, m, 305, 0, 2.5));
    arena.add(box(80, 280, 75, m, 320, 0, 42.5));
    arena.add(box(50, 280, 30, m, 335, 0, 95));
    arena.add(box(30, 280, 50, m, 345, 0, 135));
    // Gờ rãnh 2 bên mỗi vị trí đặt bóng.
    for (const [bx, bz] of [[270, 5], [300, 80], [330, 110]] as Array<[number, number]>) {
      arena.add(box(30, 4, 10, M.petgDark, bx, -25, bz + 5));
      arena.add(box(30, 4, 10, M.petgDark, bx, 25, bz + 5));
    }
    // Lỗ cờ Ø45 sâu 30 trên đỉnh núi.
    arena.add(cyl(22.5, 22.5, 30, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 }), 344.5, 0, 145, "z", 24));
    // Khu Chữa Cháy (minh họa).
    arena.add(box(120, 120, 2, M.arenaFireZone, 90, 230, 1));
    const fireEdge = box(120, 120, 1, M.flagRed, 90, 230, 2.2);
    fireEdge.scale.set(1, 1, 1);
    arena.add(fireEdge);
  }

  // Bóng thi đấu Ø40 (12 quả theo timeline).
  const ballMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) {
    const isBlue = [1, 3, 4, 6, 7, 9, 10, 12].includes(i + 1);
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(20, 24, 18),
      isBlue ? M.ballBlue : M.ballOrange
    );
    b.castShadow = true;
    b.name = `Ball-${i + 1}`;
    b.userData.ballId = i + 1;
    arena.add(b);
    ballMeshes.push(b);
  }
  // Cờ đã cắm (ẩn cho tới khi cắm xong trong mô phỏng).
  const plantedFlag = new THREE.Group();
  plantedFlag.name = "PlantedFlag";
  plantedFlag.position.set(344.5, 0, 160);
  plantedFlag.add(cyl(5, 5, C.flagPoleLengthMm, M.connectorWhite, 0, 0, 75, "z", 12));
  plantedFlag.add(box(90, 2, 60, M.flagRed, 45, 0, 120));
  plantedFlag.visible = false;
  arena.add(plantedFlag);

  // -------------------------------------------------------------------------
  // Điều khiển tay / phân rã / lắp ráp.
  // -------------------------------------------------------------------------
  const setArm = (a1Deg: number, a2Deg: number, gripperOpen01: number) => {
    const a1 = (a1Deg * Math.PI) / 180;
    const a2 = (a2Deg * Math.PI) / 180;
    shoulderGroup.rotation.y = -a1;
    elbowGroup.rotation.y = -(a2 - a1);
    gripperGroup.rotation.y = a2; // cổ tay thụ động: giữ kẹp thẳng đứng
    const gap = 10 + gripperOpen01 * 34; // khe kẹp 10..44 mm
    fingerL.position.y = -gap / 2;
    fingerR.position.y = gap / 2;
  };

  const applyPose = (poseId: PoseId): ArmSolution => {
    const pose = BOT1_POSES.find((p) => p.id === poseId) ?? BOT1_POSES[0];
    const sol = solveArmIK(pose.gripperTarget.x, pose.gripperTarget.z);
    setArm(sol.a1Deg, sol.a2Deg, pose.id === "stow" || pose.id === "flag" ? 0 : 0.88);
    flagGroup.visible = pose.id === "stow" || pose.id === "flag";
    return sol;
  };

  const setExplode = (p: number) => {
    for (const part of BOT1_PARTS) {
      const g = partGroups.get(part.id);
      if (!g) continue;
      if (part.id === "E01" || part.id === "E02" || part.id === "E03" || part.id === "F01") continue;
      const base = basePos.get(part.id);
      const dir = g.userData.explodeDir as THREE.Vector3;
      if (base && dir) g.position.copy(base).addScaledVector(dir, p * 60);
    }
    shoulderGroup.position.set(C.shoulder.x, 0, C.shoulder.z + p * 30);
    elbowGroup.position.set(C.armL1Mm + p * 40, 0, 0);
    gripperGroup.position.set(C.armL2Mm + p * 40, 0, 0);
    flagGroup.position.set(0, 0, p * 40);
  };

  const setAssemblyStage = (stage: number) => {
    for (const part of BOT1_PARTS) {
      const g = partGroups.get(part.id);
      if (!g) continue;
      g.visible = part.assemblyGroup <= stage;
    }
    // Hệ phân cấp tay: ẩn cả cụm khi chưa tới nhóm 5.
    if (stage < 5) {
      shoulderGroup.visible = false;
    } else {
      shoulderGroup.visible = true;
      elbowGroup.visible = true;
      gripperGroup.visible = true;
    }
    if (stage < 6) flagGroup.visible = false;
  };

  const setSimState = (sim: SimState) => {
    group.position.set(sim.robotBase.x, sim.robotBase.y, 0);
    group.rotation.z = (sim.robotBase.yawDeg * Math.PI) / 180;
    setArm(sim.arm.a1Deg, sim.arm.a2Deg, sim.arm.gripperOpen01);
    flagGroup.visible = sim.flagState !== "planted";
    plantedFlag.visible = sim.flagState === "planted";
    gateS5.rotation.y = THREE.MathUtils.degToRad(90 - sim.s5Deg);
    flapS4.rotation.z = THREE.MathUtils.degToRad(sim.s4Deg);
    updateCleats(sim.beltOffsetMm);
    for (const b of sim.balls) {
      const mesh = ballMeshes[b.id - 1];
      if (!mesh) continue;
      mesh.visible = true;
      mesh.position.set(b.pos.x, b.pos.y, b.pos.z);
    }
  };

  // -------------------------------------------------------------------------
  // Chẩn đoán.
  // -------------------------------------------------------------------------
  // Các mesh thuộc RIÊNG mảnh id (nhóm mảnh gần nhất đi lên từ mesh là id).
  const ownMeshes = (id: PartId): THREE.Mesh[] => {
    const g = partGroups.get(id);
    if (!g) return [];
    const out: THREE.Mesh[] = [];
    const stack: THREE.Object3D[] = [g];
    while (stack.length > 0) {
      const o = stack.pop()!;
      if (!o.visible) continue;
      if ((o as THREE.Mesh).isMesh) {
        let n: THREE.Object3D | null = o;
        let owner: string | null = null;
        while (n) {
          if (n.userData && n.userData.partId) { owner = n.userData.partId as string; break; }
          n = n.parent;
        }
        if (owner === id) out.push(o as THREE.Mesh);
      }
      for (const c of o.children) stack.push(c);
    }
    return out;
  };

  // Hộp bao của RIÊNG mảnh id: chỉ tính các mesh mà nhóm mảnh gần nhất
  // (đi lên từ mesh) chính là id — không tính mảnh con lồng nhau (E02/E03/F01
  // nằm trong nhóm E01; gờ C02 nằm trong nhóm băng C01) — và bỏ qua nhánh ẩn
  // (cờ F01 ẩn ở các tư thế đặt bóng). Bản cũ dùng setFromObject(group) nên
  // hộp bao bị phồng (tay E01 nuốt cả E02/E03/F01; cờ ẩn vẫn tính).
  const partBox = (id: PartId, shrinkMm = 0.5): THREE.Box3 | null => {
    const g = partGroups.get(id);
    if (!g || !g.visible) return null;
    const b = new THREE.Box3();
    let found = false;
    for (const mesh of ownMeshes(id)) {
      const mb = new THREE.Box3().setFromObject(mesh);
      if (!mb.isEmpty()) { b.union(mb); found = true; }
    }
    if (!found || b.isEmpty()) return null;
    b.min.x += shrinkMm; b.min.y += shrinkMm; b.min.z += shrinkMm;
    b.max.x -= shrinkMm; b.max.y -= shrinkMm; b.max.z -= shrinkMm;
    return b;
  };

  // Hộp bao toàn robot, bỏ qua nhánh ẩn (cờ F01 ẩn ở tư thế đặt bóng).
  const groupBox = (): THREE.Box3 => {
    const b = new THREE.Box3();
    const stack: THREE.Object3D[] = [group];
    while (stack.length > 0) {
      const o = stack.pop()!;
      if (!o.visible) continue;
      if ((o as THREE.Mesh).isMesh) {
        const mb = new THREE.Box3().setFromObject(o);
        if (!mb.isEmpty()) b.union(mb);
      }
      for (const c of o.children) stack.push(c);
    }
    return b;
  };

  const runScaleChecks = (): ScaleCheckResult[] => {
    group.updateMatrixWorld(true);
    const results: ScaleCheckResult[] = [];
    const a01 = partBox("A01", 0);
    const a01Len = a01 ? a01.max.x - a01.min.x : 0;
    const a01Thick = a01 ? a01.max.z - a01.min.z : 0;
    const ball = ballMeshes[0];
    const ballBox = ball ? new THREE.Box3().setFromObject(ball) : null;
    const ballDia = ballBox ? ballBox.max.x - ballBox.min.x : 0;
    const measured: Array<[string, number, string]> = [
      [SCALE_CHECKS[0].label, a01Len, SCALE_CHECKS[0].note],
      [SCALE_CHECKS[1].label, ballDia, SCALE_CHECKS[1].note],
      [SCALE_CHECKS[2].label, a01Thick, SCALE_CHECKS[2].note],
    ];
    measured.forEach(([label, m, note], i) => {
      const expected = SCALE_CHECKS[i].expectedMm;
      results.push({
        label, expectedMm: expected, measuredMm: Math.round(m * 10) / 10,
        pass: Math.abs(m - expected) <= 0.5, note,
      });
    });
    return results;
  };

  // --- OBB + SAT: kiểm va chạm theo từng mesh thật (không dùng AABB hộp bao
  // hợp của cả mảnh — AABB của tấm hông 2 mảnh / giằng 4 góc / băng xoay 35°
  // phồng che cả khung, báo 88 "va chạm" giả). Mỗi mesh được xấp xỉ bằng hộp
  // có hướng (OBB) lấy từ boundingBox local + matrixWorld; co mỗi nửa cạnh
  // 0,5 mm (tương đương co AABB cũ). Trụ được xấp xỉ bằng hộp bao của nó
  // (hơi dè dặt ở góc vuông — chấp nhận được cho quét va chạm).
  const meshObb = (mesh: THREE.Mesh): { c: THREE.Vector3; axes: THREE.Vector3[]; half: number[] } | null => {
    const geo = mesh.geometry as THREE.BufferGeometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    const bb = geo.boundingBox;
    if (!bb || bb.isEmpty()) return null;
    const centerLocal = new THREE.Vector3().addVectors(bb.min, bb.max).multiplyScalar(0.5);
    const halfLocal = new THREE.Vector3().subVectors(bb.max, bb.min).multiplyScalar(0.5);
    const e = mesh.matrixWorld.elements;
    const ax = new THREE.Vector3(e[0], e[1], e[2]);
    const ay = new THREE.Vector3(e[4], e[5], e[6]);
    const az = new THREE.Vector3(e[8], e[9], e[10]);
    const lx = ax.length() || 1;
    const ly = ay.length() || 1;
    const lz = az.length() || 1;
    const axes = [ax.divideScalar(lx), ay.divideScalar(ly), az.divideScalar(lz)];
    const half = [
      Math.max(0, halfLocal.x * lx - 0.5),
      Math.max(0, halfLocal.y * ly - 0.5),
      Math.max(0, halfLocal.z * lz - 0.5),
    ];
    const c = centerLocal.applyMatrix4(mesh.matrixWorld);
    return { c, axes, half };
  };

  type Obb = NonNullable<ReturnType<typeof meshObb>>;

  // SAT cho 2 OBB: trả về độ xuyên nhỏ nhất (mm) nếu giao nhau, null nếu tách.
  const obbOverlap = (A: Obb, B: Obb): number | null => {
    const axes: THREE.Vector3[] = [...A.axes, ...B.axes];
    for (const a of A.axes) {
      for (const b of B.axes) {
        const cr = new THREE.Vector3().crossVectors(a, b);
        if (cr.lengthSq() > 1e-9) axes.push(cr.normalize());
      }
    }
    const d = new THREE.Vector3().subVectors(B.c, A.c);
    let minPen = Infinity;
    for (const ax of axes) {
      const rA =
        A.half[0] * Math.abs(ax.dot(A.axes[0])) +
        A.half[1] * Math.abs(ax.dot(A.axes[1])) +
        A.half[2] * Math.abs(ax.dot(A.axes[2]));
      const rB =
        B.half[0] * Math.abs(ax.dot(B.axes[0])) +
        B.half[1] * Math.abs(ax.dot(B.axes[1])) +
        B.half[2] * Math.abs(ax.dot(B.axes[2]));
      const pen = rA + rB - Math.abs(d.dot(ax));
      if (pen <= 0) return null;
      if (pen < minPen) minPen = pen;
    }
    return minPen;
  };

  const runCollisionSuite = (): CollisionScanResult[] => {
    const results: CollisionScanResult[] = [];
    const allowed = new Set(
      EXPECTED_CONTACT_PAIRS.map(([a, b]) => [a, b].sort().join("|"))
    );
    for (const level of [0, 25, 50, 75]) {
      setExplode(level / 100);
      applyPose("stow");
      group.updateMatrixWorld(true);
      const obbs = new Map<PartId, Obb[]>();
      for (const p of BOT1_PARTS) {
        const list = ownMeshes(p.id)
          .map(meshObb)
          .filter((o): o is Obb => o !== null);
        if (list.length > 0) obbs.set(p.id, list);
      }
      const ids = [...obbs.keys()];
      const intersections: CollisionScanResult["intersections"] = [];
      let pairsChecked = 0;
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) {
          const a = ids[i];
          const b = ids[j];
          pairsChecked++;
          const key = [a, b].sort().join("|");
          if (allowed.has(key)) continue;
          let worst: number | null = null;
          for (const oa of obbs.get(a)!) {
            for (const ob of obbs.get(b)!) {
              const pen = obbOverlap(oa, ob);
              if (pen !== null && (worst === null || pen > worst)) worst = pen;
            }
          }
          if (worst !== null) {
            intersections.push({ a, b, overlapMm: Math.round(worst * 10) / 10 });
          }
        }
      }
      // unexpectedCount chỉ đếm va chạm > 1 mm: các vết ≤ 1 mm là biên (góc vuông
      // của hộp bao hình trụ — puli Ø40 / servo Ø32 — hình trụ thật không chạm,
      // đã tính tay) hoặc trong dung sai cắt laser ±0,5 mm; chúng vẫn nằm trong
      // intersections để xem, không bị giấu.
      results.push({
        level,
        pairsChecked,
        intersections,
        unexpectedCount: intersections.filter((c) => c.overlapMm > 1).length,
      });
    }
    setExplode(0);
    return results;
  };

  const measureR01 = (poseId: PoseId): R01Measured => {
    applyPose(poseId);
    setExplode(0);
    group.updateMatrixWorld(true);
    const b = groupBox();
    const pose = BOT1_POSES.find((p) => p.id === poseId);
    return {
      pose: pose?.label ?? poseId,
      xMm: Math.round((b.max.x - b.min.x) * 10) / 10,
      yMm: Math.round((b.max.y - b.min.y) * 10) / 10,
      zMm: Math.round((b.max.z - b.min.z) * 10) / 10,
      minX: Math.round(b.min.x * 10) / 10,
      maxX: Math.round(b.max.x * 10) / 10,
    };
  };

  const exportModuleStl = (id: PartId): string => {
    const g = partGroups.get(id);
    if (!g) return "";
    // Chỉ xuất mesh của riêng mảnh id (nhóm E03 chứa cờ F01 lồng trong —
    // xuất cả nhóm sẽ lẫn cờ vào STL của kẹp).
    group.updateMatrixWorld(true);
    const temp = new THREE.Group();
    for (const mesh of ownMeshes(id)) {
      const clone = mesh.clone();
      clone.applyMatrix4(mesh.matrixWorld);
      temp.add(clone);
    }
    temp.updateMatrixWorld(true);
    const exporter = new STLExporter();
    return exporter.parse(temp, { binary: false }) as string;
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  // Tư thế mặc định: thu gọn.
  applyPose("stow");

  return {
    group,
    arena,
    partGroups,
    applyPose,
    setArm,
    setExplode,
    setAssemblyStage,
    setSimState,
    runScaleChecks,
    runCollisionSuite,
    measureR01,
    exportModuleStl,
    dispose,
  };
}

// Re-export để component dùng chung.
export { BELT_FIT_CONFLICT, R01_ROWS };
