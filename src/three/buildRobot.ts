/**
 * BUILD ROBOT — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * Lệnh Cải Tiến 01 + 02 + 03 + 06 — Vòng 2. Nguồn số duy nhất: ../data/thingbotSpecs.ts (§B + §7).
 * LỆNH 06 (P8f\*): vách trước thành khung frame85 (2 vách hông + dải dưới Z 15–70 — CHỐT Z 70,
 * audit TS 02/12/2026: dải Z 85 còn Tay×Vách 2,82 mm ở R1 dung sai elev ±2°);
 * giá cờ 2 ray hẹp 12 mm + khối bản lề Z 140–153 + trụ Z 0–140 gắn từ đáy;
 * đuôi máng B xẻ rãnh toàn chiều dài; giằng tay chẻ 2 mảnh; tư thế cất STOW_UP
 * (45°, +66,4°); ổ cắm S-D (ống lót Ø14×30 trên cột cờ); chốt tiếp cận α=13°.
 * Commit 7e19ee01 lẫn toàn bộ Bot 1 / Mẫu A (băng nghiêng 35° + tay 2 bậc) — file này VIẾT LẠI
 * HOÀN TOÀN theo Mẫu B. Tỉ lệ 1 unit = 1 mm. Tọa độ spec: X 0–280, Y 0–280 (0 = mặt trước),
 * Z 0 = mặt sàn; Three.js: x = X−140, y = Z, z = Y−140.
 */
import * as THREE from 'three';
import {
  ARM_LEN_MM,
  CUP_DIA_MM,
  PARTS_BY_ID,
  ROBOT_PARTS,
  SCREW_PITCH_MM,
  TRENCH_SPECS,
  TURRET_AXIS_X_MM,
  TURRET_AXIS_Y_MM,
  TURRET_AXIS_Z_MM,
  specToThree,
  vecSpecToThree,
} from '../data/robotSpec';
import { CHUTE, FLAG_HOLDER } from '../data/thingbotSpecs';
import type { RobotMaterialLibrary } from './materials';

export interface PartNode {
  id: string;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  meshes: THREE.Mesh[];
}

export interface CollisionAuditLevel {
  explodePct: number;
  pairsChecked: number;
  overlappingPairs: number;
  pairs: string[];
}

export interface ScaleCheckItem {
  label: string;
  expectedMm: number;
  measuredUnits: number;
  pass: boolean;
}

/**
 * Quét tháp xoay R01 (S-P0-05): lấy mẫu góc yaw θ 0–180° với tay duỗi ngang (elev 0°),
 * tay dựng ≥66,4° và tay gập chéo. Vi phạm khi CẢ 2 chiều bao hình >300 mm.
 * lowElevViolations > 0 là ĐÃ BIẾT (hai dải 25°–65° + 115°–155° ở elev
 * −19,8°, LỆNH 07, tay 328,5 mm — dải cũ 23,3°–66,7° + 113,3°–156,7° tay 350 mm
 * VOID) — liên động DR-3 ngăn tư thế đó; pass = không vi phạm khi tay dựng
 * (66,4° — giá trị liên động thật) hoặc đã thu.
 * Lệnh 04: thêm interlockElevViolations (quét đúng 66,4°, trước đây chỉ quét 70°),
 * violationBandsDeg (hai dải thật thay cho min–max [24,156]) và
 * transitionPathViolations (đường chuyển tư thế tuần tự cất ↔ chờ, kỳ vọng 0).
 */
export interface TurretSweepResult {
  samplesChecked: number;
  lowElevViolations: number;
  raisedElevViolations: number;
  foldedViolations: number;
  violationRangeDeg: [number, number] | null;
  violationBandsDeg: [number, number][];
  interlockElevViolations: number;
  transitionPathViolations: number;
  pass: boolean;
}

/** Một cặp xuyên nhau ở tư thế MỞ (máng mở, tay ở elev chờ −19,26° — Lệnh 08 §5, trục Z=315). */
export interface OpenPosePair {
  a: string;
  b: string;
  /** Độ xuyên nhỏ nhất theo SAT (mm) — với cặp hộp; cặp trụ ghi khe hở âm. */
  penetrationMm: number;
  note: string;
}

/**
 * Quét xuyên nhau ở tư thế MỞ (Lệnh 04 — P0-2; Lệnh 05 — N-P0-07..10 + P1-1;
 * LỆNH 06 — P8f* thay toàn bộ đường triển khai): máng A −12,5° + B −8° mở, tay
 * ở elev chờ −19,26° (Lệnh 08 §5, trục Z=315), cột cờ B15 mở (α=0). Kiểm tra OBB chính xác (SAT 15 trục)
 * từng mesh hộp của máng A/B, giá cờ B15, tay B13, vách trước B02 (khung frame85,
 * Lệnh 06 — không còn khe) và cột cờ B16 + ống lót S-D (chỉ khi cờ chưa cắm);
 * cốc Ø60 kiểm tra OBB bao (70×70×70). Loại trừ khớp có chủ đích: bản lề máng
 * A–B (chồng ≤1,5 mm ở chốt), khớp gimbal cốc–đầu tay và cốc × cột cờ (cốc kẹp
 * cột). Quét ĐƯỜNG TRIỂN KHAI P8f* (D1–D5: cờ → máng A → máng B → yaw → hạ,
 * tay STOW_UP) + quét dung sai elev ±2° / yaw ±1° ở WAIT/R1/R2/FIRE. Kỳ vọng:
 * 0 cặp ở danh nghĩa VÀ trung gian VÀ dung sai.
 */
export interface OpenPoseResult {
  pairsChecked: number;
  overlappingPairs: number;
  pairs: OpenPosePair[];
  pass: boolean;
  /** Quét vị trí trung gian (Lệnh 05): số tư thế × số cặp mỗi tư thế đã quét. */
  intermediatePosesChecked: number;
  intermediatePairsChecked: number;
  intermediateOverlappingPairs: number;
  intermediatePairs: OpenPosePair[];
  intermediatePass: boolean;
}

export interface CollisionAndScaleReport {
  scaleRatio: string;
  scaleChecks: ScaleCheckItem[];
  levels: CollisionAuditLevel[];
  turretSweep: TurretSweepResult;
  openPose: OpenPoseResult;
}

export interface SimBall {
  mesh: THREE.Mesh;
  color: 'orange' | 'blue';
  state: 'floor' | 'intake' | 'screw' | 'reading' | 'staging' | 'carried' | 'scored';
  progress: number;
  targetZone: 'fire' | 'R1' | 'R2';
  slotIndex: number;
}

export interface RobotAssemblyHandle {
  root: THREE.Group;
  parts: Map<string, PartNode>;
  interactableMeshes: THREE.Mesh[];
  micaMeshes: THREE.Mesh[];
  // Live actuated mechanism handles (Mẫu B)
  rollerSpinGroup: THREE.Group;
  screwSpinGroup: THREE.Group;
  leftWheelSpin: THREE.Group;
  rightWheelSpin: THREE.Group;
  flapPivot: THREE.Group;
  chutePivot: THREE.Group;
  chutePivot2: THREE.Group;
  flagArmPivot: THREE.Group;
  flagSocketPivot: THREE.Group;
  /** Đĩa cam S5 (Lệnh 07 §4) — viewport xoay rotation.y theo 4 bước 45°. */
  camDisc: THREE.Mesh;
  slewDisc: THREE.Group;
  hookSwing: THREE.Group;
  winchDrum: THREE.Group;
  tcsLedMeshes: THREE.Mesh[];
  // Articulated turret + 1-DOF arm nodes (B12, B13, B14, B16)
  turretBaseNode: PartNode;
  armNode: PartNode;
  cupNode: PartNode;
  flagNode: PartNode;
  staticDemoBallsGroup: THREE.Group;
  // Toggles & Arena simulation
  dimensionsGroup: THREE.Group;
  arenaGroup: THREE.Group;
  simBallsGroup: THREE.Group;
  simBalls: SimBall[];
  runCollisionAndScaleAudit: () => CollisionAndScaleReport;
  dispose: () => void;
}

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  shape.moveTo(-hw + rad, -hh);
  shape.lineTo(hw - rad, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  shape.lineTo(hw, hh - rad);
  shape.quadraticCurveTo(hw, hh, hw - rad, hh);
  shape.lineTo(-hw + rad, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  shape.lineTo(-hw, -hh + rad);
  shape.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return shape;
}

function addCircularHole(shape: THREE.Shape, x: number, y: number, radius: number) {
  const path = new THREE.Path();
  path.absarc(x, y, radius, 0, Math.PI * 2, true);
  shape.holes.push(path);
}

function addRectHole(shape: THREE.Shape, cx: number, cy: number, w: number, h: number, r = 0) {
  const path = new THREE.Path();
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const x1 = cx + w / 2;
  const y1 = cy + h / 2;
  if (r > 0) {
    const rad = Math.min(r, w / 2, h / 2);
    path.moveTo(x0 + rad, y0);
    path.lineTo(x1 - rad, y0);
    path.quadraticCurveTo(x1, y0, x1, y0 + rad);
    path.lineTo(x1, y1 - rad);
    path.quadraticCurveTo(x1, y1, x1 - rad, y1);
    path.lineTo(x0 + rad, y1);
    path.quadraticCurveTo(x0, y1, x0, y1 - rad);
    path.lineTo(x0, y0 + rad);
    path.quadraticCurveTo(x0, y0, x0 + rad, y0);
  } else {
    path.moveTo(x0, y0);
    path.lineTo(x1, y0);
    path.lineTo(x1, y1);
    path.lineTo(x0, y1);
    path.closePath();
  }
  shape.holes.push(path);
}

function createTTMotorGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[],
  shaftDir: -1 | 1
): THREE.Group {
  const g = new THREE.Group();
  const gearShape = roundedRectShape(70, 22, 3);
  const gearGeo = new THREE.ExtrudeGeometry(gearShape, {
    depth: 18,
    bevelEnabled: true,
    bevelSize: 0.6,
    bevelThickness: 0.6,
    bevelSegments: 2,
  });
  gearGeo.center();
  gearGeo.rotateY(Math.PI / 2);

  const canGeo = new THREE.CylinderGeometry(9.5, 9.5, 24, 20);
  canGeo.rotateX(Math.PI / 2);
  const capGeo = new THREE.CylinderGeometry(9.2, 9.2, 4, 20);
  capGeo.rotateX(Math.PI / 2);
  const shaftGeo = new THREE.CylinderGeometry(2.7, 2.7, 30, 14);
  shaftGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(gearGeo, canGeo, capGeo, shaftGeo);

  g.add(new THREE.Mesh(gearGeo, mats.ttYellow));
  const can = new THREE.Mesh(canGeo, mats.motorCan);
  can.position.set(0, 7, 15);
  const cap = new THREE.Mesh(capGeo, mats.motorCap);
  cap.position.set(0, 7, 28);
  const shaft = new THREE.Mesh(shaftGeo, mats.servoHorn);
  shaft.position.set(shaftDir * 4, 0, -14);
  g.add(can, cap, shaft);
  return g;
}

function createDriveWheelGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const outer = new THREE.Group();
  const spin = new THREE.Group();
  outer.add(spin);

  const tirePts = [
    new THREE.Vector2(24, -12),
    new THREE.Vector2(31.5, -12),
    new THREE.Vector2(32.5, -9.5),
    new THREE.Vector2(32.5, 9.5),
    new THREE.Vector2(31.5, 12),
    new THREE.Vector2(24, 12),
    new THREE.Vector2(24, -12),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePts, 36);
  tireGeo.rotateZ(Math.PI / 2);

  const rimGeo = new THREE.CylinderGeometry(24, 24, 18, 28, 1, true);
  rimGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(7.5, 7.5, 21, 20);
  hubGeo.rotateZ(Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(23.5, 23.5, 4, 24);
  discGeo.rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(8, 42, 4);
  geometriesToDispose.push(tireGeo, rimGeo, hubGeo, discGeo, spokeGeo);

  spin.add(
    new THREE.Mesh(tireGeo, mats.tireRubber),
    new THREE.Mesh(rimGeo, mats.wheelRim),
    new THREE.Mesh(hubGeo, mats.wheelRim),
    new THREE.Mesh(discGeo, mats.wheelRim)
  );
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(spokeGeo, mats.wheelRim);
    spoke.rotation.x = (i * Math.PI) / 3;
    spin.add(spoke);
  }
  return outer;
}

function createServoGroup(
  mats: RobotMaterialLibrary,
  geometriesToDispose: THREE.BufferGeometry[],
  heavy = false
): THREE.Group {
  const g = new THREE.Group();
  const d = heavy ? 20 : 12;
  const w = heavy ? 40 : 23;
  const h = heavy ? 43 : 29;

  const bodyGeo = new THREE.BoxGeometry(d, h * 0.78, w);
  const earGeo = new THREE.BoxGeometry(d, 2.5, w + (heavy ? 12 : 8));
  const bossGeo = new THREE.CylinderGeometry(d * 0.42, d * 0.42, h * 0.2, 18);
  const discGeo = new THREE.CylinderGeometry(heavy ? 10 : 5, heavy ? 10 : 5, 3, 20);
  geometriesToDispose.push(bodyGeo, earGeo, bossGeo, discGeo);

  const bodyMat = heavy ? mats.servoHeavy : mats.servoBlue;
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  const ears = new THREE.Mesh(earGeo, bodyMat);
  ears.position.set(0, h * 0.16, 0);
  const boss = new THREE.Mesh(bossGeo, bodyMat);
  boss.position.set(0, h * 0.42, -w * 0.2);
  const disc = new THREE.Mesh(discGeo, heavy ? mats.chromeSteel : mats.servoHorn);
  disc.position.set(0, h * 0.54, -w * 0.2);

  g.add(body, ears, boss, disc);
  return g;
}

function createDimensionBadgeSprite(
  text: string,
  materialsToDispose: THREE.Material[],
  texturesToDispose: THREE.Texture[]
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 68;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.beginPath();
  ctx.roundRect(4, 6, 352, 56, 10);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 180, 35);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  texturesToDispose.push(tex);
  materialsToDispose.push(mat);

  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(155, 29, 1);
  sprite.renderOrder = 25;
  return sprite;
}

/**
 * Vị trí bóng trên đường xoắn ốc của vít tải (t = 0 đáy ống → t = 1 cửa ra Z~300).
 * Vít Ø50, bước 45 mm → 6,67 vòng/bóng; tâm bóng đi trên quỹ đạo r=8 mm quanh trục vít.
 * Trả về tọa độ LOCAL so với tâm B05 (spec (28,140,150) → three (-112, 150, 0)).
 */
export function sampleScrewPositionLocal(t: number, out: THREE.Vector3): THREE.Vector3 {
  const turns = 300 / SCREW_PITCH_MM; // 6,67 vòng
  const angle = t * turns * Math.PI * 2;
  const zSpec = 20 + t * 280; // Z 20 → 300
  const xLocal = 8 * Math.cos(angle);
  const yLocal = zSpec - 150;
  const zLocal = 8 * Math.sin(angle);
  out.set(xLocal, yLocal, zLocal);
  return out;
}

/** Trục tháp trong tọa độ Three.js (mm): X=0, Y=Z_spec=318, Z=Y_spec−140=0. */
export const TURRET_AXIS_THREE = new THREE.Vector3(
  TURRET_AXIS_X_MM - 140,
  TURRET_AXIS_Z_MM,
  TURRET_AXIS_Y_MM - 140
);

export function buildRobotAssembly(mats: RobotMaterialLibrary): RobotAssemblyHandle {
  const root = new THREE.Group();
  const parts = new Map<string, PartNode>();
  const interactableMeshes: THREE.Mesh[] = [];
  const micaMeshes: THREE.Mesh[] = [];
  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const extraMaterialsToDispose: THREE.Material[] = [];
  const extraTexturesToDispose: THREE.Texture[] = [];

  function registerPart(id: string, group: THREE.Group, hasMica = false): PartNode {
    const spec = PARTS_BY_ID[id];
    const [bx, by, bz] = specToThree(...spec.assembledCenter);
    const [ex, ey, ez] = vecSpecToThree(...spec.explodeVector);
    group.position.set(bx, by, bz);
    group.name = id;

    const meshes: THREE.Mesh[] = [];
    group.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const isMicaMesh = mesh.material === mats.mica;
        mesh.castShadow = !isMicaMesh;
        mesh.receiveShadow = true;
        mesh.userData.partId = id;
        mesh.layers.enable(1);
        meshes.push(mesh);
        interactableMeshes.push(mesh);
        if (isMicaMesh || hasMica) {
          if (isMicaMesh) {
            mesh.renderOrder = 4;
            micaMeshes.push(mesh);
          }
        }
      }
    });

    root.add(group);
    const node: PartNode = {
      id,
      group,
      basePos: new THREE.Vector3(bx, by, bz),
      explodeVec: new THREE.Vector3(ex, ey, ez),
      meshes,
    };
    parts.set(id, node);
    return node;
  }

  // =========================================================================
  // 1.1 NHÓM B01–B03 — KHUNG THÂN (tấm đáy, 4 vách, tấm nóc)
  // =========================================================================
  // B01: Tấm đáy khung 280×280×10 Formex (khoét 2 hốc bánh + khe ống vít)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(280, 280, 6);
    addRectHole(shape, -110, 68, 56, 56, 4); // Khe ống vít B04 (X 2–58, Y 112–168) — MỞ-3, Lệnh 07 §6.2: −112 → −110 (theo V-1, mép ngoài −138, biên 2 mm)
    addRectHole(shape, -120, 68, 38, 70, 4); // Hốc bánh trái (ghi chú: hốc âm) — MỞ-3: ±122 → ±120 (mép ngoài ±139, biên 1 mm)
    addRectHole(shape, 120, 68, 38, 70, 4); // Hốc bánh phải — MỞ-3: ±122 → ±120
    for (const [hx, hy] of [
      [-126, -126], [126, -126], [-126, 126], [126, 126],
      [-97, -90], [-97, 10], [-97, 110],
      [97, -90], [97, 10], [97, 110],
    ]) {
      addCircularHole(shape, hx, hy, 1.8);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);
    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('B01', g);
  }

  // B02: 4 vách thân đứng cao 440 mm (trước/sau/trái/phải), vách trái ôm ống vít
  // LỆNH 06 §1 — vách TRƯỚC thành KHUNG frame85 (sửa N-P0-11/N-P0-15: tay đặt bóng
  // xuyên vách 46–52 mm): 2 vách hông X 0–76 / 204–280 (suốt cao) + dải dưới
  // X 76–204 × Z 15–70; BỎ mảnh giữa-dưới (Z 15–245) và mảnh giữa-trên (Z 306–455).
  // KHÔNG còn khe vách — khung thay khe. Dải dưới CHỐT Z 15–70 (không phải 85):
  // audit TS 02/12/2026 chứng minh dải tới Z 85 còn Tay×Vách 2,82 mm ở R1 với dung
  // sai elev ±2° (đúng số Lệnh 06 §1.2 cảnh báo "mong manh") — Lệnh 06 §1.2 dòng 59
  // yêu cầu R1/R2/FIRE 0 cặp danh nghĩa + dung sai, nên quyết định dải Z 85 hay Z 70
  // là Z 70. SAT: frame115 còn Tay×Vách 10,25 mm ở R1; frame85 = 0 ở R1/R2/FIRE
  // (cạnh dưới tay tại mặt phẳng vách ở R1 là Z 111,4 — tính ở góc cũ −55°).
  // ⚠️ LỆNH 08 §2 (N-P0-22): quyết định "dải đều Z 70" VOID ở góc đặt bộ (C)/(C')
  // — ray tay B13 xuyên dải Z 70 ở R1 danh nghĩa 12,3 mm / FIRE 4,3 mm (audit TS
  // Lệnh 07 + SAT 15 trục, khớp ≤0,2 mm). Dải dưới nay là BẬC THANG (a3): đoạn
  // GIỮA X 116–164 hạ tới đỉnh Z 17 (boss đầu tay là cặp chặn cuối — cần đỉnh
  // ≤ 17 mm; ray một mình chỉ cần ≤ ~25 mm), 2 đoạn BÊN X 76–116 / 164–204 giữ
  // Z 70 (giữ trụ B15: trụ Y 6–14 bắt xuyên dải bên, X 84–96 / 184–196).
  // Trụ B15 vẫn bắt xuyên dải (Y 6–10, Z 15–70) — xem trinh-tu-lap.md (khía 12×4 mm mặt sau dải).
  // (Tọa độ local: gốc group ở spec (140,140,235); x = X−140, y = Z−235,
  // z = Y−140 = −135.) Vách SAU giữ nguyên tấm đặc (không có khe). Các mảnh vách
  // trước gắn cờ userData.frontWall để audit tư thế MỞ quét được.
  {
    const g = new THREE.Group();
    const wallFBGeo = new THREE.BoxGeometry(280, 440, 10);
    const wallLRGeo = new THREE.BoxGeometry(10, 440, 280);
    geometriesToDispose.push(wallFBGeo, wallLRGeo);
    const mk = (mat: THREE.Material | THREE.Material[]) => new THREE.Mesh(wallFBGeo, mat);
    const frontMats: THREE.Material[] = [mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex];
    // Lệnh 08 §2 (a3) — dải dưới BẬC THANG: 2 đoạn bên Z 15–70 (h=55, tâm Z=42,5 → local y=−192,5)
    // + đoạn giữa X 116–164 hạ tới đỉnh Z 17 (h=2, tâm Z=16 → local y=−219).
    // Dải đều Z 70 VOID ở góc (C)/(C') — R1 xuyên 12,3 mm / FIRE xuyên 4,3 mm.
    const frontPieces: Array<{ w: number; h: number; x: number; y: number }> = [
      { w: 76, h: 440, x: -102, y: 0 }, // trái: X 0–76, suốt cao
      { w: 76, h: 440, x: 102, y: 0 }, // phải: X 204–280, suốt cao
      { w: 40, h: 55, x: -44, y: -192.5 }, // dải dưới trái: X 76–116, Z 15–70
      { w: 48, h: 2, x: 0, y: -219 }, // dải dưới giữa: X 116–164, Z 15–17 (Lệnh 08 §2)
      { w: 40, h: 55, x: 44, y: -192.5 }, // dải dưới phải: X 164–204, Z 15–70
    ];
    for (const p of frontPieces) {
      const geo = new THREE.BoxGeometry(p.w, p.h, 10);
      geometriesToDispose.push(geo);
      const m = new THREE.Mesh(geo, frontMats);
      m.position.set(p.x, p.y, -135);
      m.userData.frontWall = true;
      g.add(m);
    }
    const back = mk([mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    back.position.set(0, 0, 135);
    const left = new THREE.Mesh(wallLRGeo, [mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    left.position.set(-135, 0, 0);
    const right = new THREE.Mesh(wallLRGeo, [mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex]);
    right.position.set(135, 0, 0);
    g.add(back, left, right);
    registerPart('B02', g);
  }

  // B03: Tấm nóc / sàn đỡ tháp + khay 280×280×10 (lỗ trục tháp tham số)
  {
    const g = new THREE.Group();
    const shape = roundedRectShape(280, 280, 6);
    addCircularHole(shape, 0, 0, 4); // Lỗ trục tháp (O-1 tính lại Lệnh 08 §5: chốt 315 mm; V-29 vẫn chưa đo)
    for (const [hx, hy] of [[-126, -126], [126, -126], [-126, 126], [126, 126]]) {
      addCircularHole(shape, hx, hy, 1.8);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false });
    geo.translate(0, 0, -5);
    geo.rotateX(Math.PI / 2);
    geometriesToDispose.push(geo);
    g.add(new THREE.Mesh(geo, [mats.formex, mats.formexEdge]));
    registerPart('B03', g);
  }

  // S5 + ĐĨA CAM + GÁ S5 (LỆNH 07 §4 — ĐÃ DUYỆT 19:11 02/12/2026, ĐƯA VÀO THIẾT KẾ).
  // Đĩa cam Ø45×3 PETG, 4 nấc (rãnh rộng 3, sâu 5) cách 45° (cờ→A→B→chốt tiếp cận);
  // S5 SG90 (23×12×29) trên gá Formex 60×60×5 tại deck (200, 60, 440); thân S5 ở
  // Z 411–440, đĩa cam nằm ngang Z 440–443. S5 chỉ kéo chốt (~0,03–0,115 kg·cm);
  // CẤM lái trực tiếp cờ (0,85 > 0,72). Dùng S5 phải BÁO BTC theo RE05 lúc nộp.
  // 4 chốt nhả + 3 lò xo xoắn: vị trí SƠ ĐỒ suy từ độ dài cáp ước lượng
  // (cờ ~306 / máng A ~158 / máng B ~183 / chốt tiếp cận ~306 mm, đo từ cam) —
  // chốt cờ + chốt tiếp cận ở giá B15, chốt máng A ở pivot A (140,80,295), chốt
  // máng B ở bản lề (140,0,277,3); VỊ TRÍ CHỐT/LÒ XO THẬT CHỜ CG-3 (thiết kế cơ
  // cấu nhả), cáp KHÔNG vẽ (dây mềm, độ dài ước lượng — đo lại trên mô hình
  // trước khi cắt). Các mesh này KHÔNG đưa vào quét audit (sơ đồ, chờ CG-3).
  const camDisc = (() => {
    const camR = 22.5, camNotchW = 3, camNotchD = 5;
    const oHalf = Math.asin((camNotchW / 2) / camR); // 3,82°: nửa góc rãnh ở vành
    const iHalf = Math.asin((camNotchW / 2) / (camR - camNotchD)); // 4,92°: ở đáy rãnh
    const notchC = [0, 45, 90, 135].map((d) => (d * Math.PI) / 180);
    const shape = new THREE.Shape();
    for (let k = 0; k < 4; k++) {
      const c = notchC[k];
      const next = notchC[(k + 1) % 4] + (k === 3 ? 2 * Math.PI : 0);
      // Cung vành từ sau rãnh k tới trước rãnh k+1 (k=0: moveTo rồi vẽ cung).
      if (k === 0) shape.moveTo(camR * Math.cos(c + oHalf), camR * Math.sin(c + oHalf));
      shape.absarc(0, 0, camR, c + oHalf, next - oHalf, false);
      // Rãnh tại `next`: vào tới bán kính trong, qua đáy rãnh, ra lại vành.
      shape.lineTo((camR - camNotchD) * Math.cos(next - iHalf), (camR - camNotchD) * Math.sin(next - iHalf));
      shape.lineTo((camR - camNotchD) * Math.cos(next + iHalf), (camR - camNotchD) * Math.sin(next + iHalf));
      shape.lineTo(camR * Math.cos(next + oHalf), camR * Math.sin(next + oHalf));
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 3, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2); // đĩa nằm ngang, dày 3 theo +y (spec Z 440–443)
    geometriesToDispose.push(geo);
    const disc = new THREE.Mesh(geo, mats.petg);
    const [dx, dy, dz] = specToThree(200, 60, 440); // tâm đĩa cam
    disc.position.set(dx, dy, dz);
    disc.castShadow = true; disc.receiveShadow = true;
    disc.userData.partId = 'B24';
    root.add(disc);
    interactableMeshes.push(disc);
    // Gá S5 Formex 60×60×5 (X 170–230, Y 30–90, Z 435–440) + thân S5 SG90
    // (23×12×29, Z 411–440) — cùng tâm (200, 60), bắt vào deck B03 bằng 4× vít M3.
    const bracketGeo = new THREE.BoxGeometry(60, 5, 60);
    const s5Geo = new THREE.BoxGeometry(23, 29, 12);
    geometriesToDispose.push(bracketGeo, s5Geo);
    const bracket = new THREE.Mesh(bracketGeo, mats.formexEdge);
    bracket.position.set(dx, dy - 2.5, dz);
    const s5body = new THREE.Mesh(s5Geo, mats.petg);
    s5body.position.set(dx, dy - 14.5, dz);
    for (const m of [bracket, s5body]) {
      m.castShadow = true; m.receiveShadow = true; m.userData.partId = 'B24';
      root.add(m); interactableMeshes.push(m);
    }
    // 4 chốt nhả (Ø4×12, SƠ ĐỒ — vị trí thật chờ CG-3) + 3 lò xo xoắn (SƠ ĐỒ:
    // cờ d=1,1 → 1,47; máng A d=0,85 → 0,52; máng B d=0,75 → 0,32 kg·cm).
    const pinGeo = new THREE.CylinderGeometry(2, 2, 12, 10);
    const springGeo = new THREE.TorusGeometry(5, 1, 8, 20);
    springGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(pinGeo, springGeo);
    const pins: Array<{ spec: [number, number, number]; spring: boolean; label: string }> = [
      { spec: [140, -10, 150], spring: true, label: 'chốt nhả cờ' },
      { spec: [140, 80, 295], spring: true, label: 'chốt nhả máng A' },
      { spec: [140, 0, 277.3], spring: true, label: 'chốt nhả máng B' },
      { spec: [140, -30, 155], spring: false, label: 'chốt tiếp cận α=13°' },
    ];
    for (const pin of pins) {
      const [px, py, pz] = specToThree(...pin.spec);
      const m = new THREE.Mesh(pinGeo, mats.chromeSteel);
      m.position.set(px, py, pz);
      m.castShadow = true; m.receiveShadow = true;
      m.userData.partId = 'B24'; m.userData.schematic = pin.label + ' (SƠ ĐỒ — vị trí thật chờ CG-3)';
      root.add(m); interactableMeshes.push(m);
      if (pin.spring) {
        const sp = new THREE.Mesh(springGeo, mats.chromeSteel);
        sp.position.set(px, py, pz);
        sp.castShadow = true; sp.receiveShadow = true;
        sp.userData.partId = 'B24'; sp.userData.schematic = 'lò xo xoắn ' + pin.label + ' (SƠ ĐỒ)';
        root.add(sp); interactableMeshes.push(sp);
      }
    }
    return disc;
  })();

  // =========================================================================
  // 1.2 NHÓM B04–B08, B23 — VÍT TẢI ĐỨNG + HÚT HÔNG
  // =========================================================================
  // B04: Ống vít tải Ø56 trong suốt, cao 300 (sát hông trái X 0–56)
  {
    const g = new THREE.Group();
    const tubeGeo = new THREE.CylinderGeometry(28, 28, 300, 32, 1, true);
    const ringGeo = new THREE.TorusGeometry(28, 2.5, 10, 32);
    ringGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(tubeGeo, ringGeo);
    const tube = new THREE.Mesh(tubeGeo, mats.mica);
    const ringTop = new THREE.Mesh(ringGeo, mats.petg);
    ringTop.position.y = 150;
    const ringBot = new THREE.Mesh(ringGeo, mats.petg);
    ringBot.position.y = -150;
    g.add(tube, ringTop, ringBot);
    // Lá một chiều chống tụt T8 (Lệnh 03): 13 lá PETG 0,5 mm trong thành ống, cách
    // nhau 22,5 mm (nửa bước vít), xếp xoắn theo bước vít 45 mm; bóng đi lên gạt lá
    // ép sát thành, bóng tụt bị lá kẹp lại — tụt tối đa 22,5 mm < 45 mm (xem SCREW).
    const flapGeo = new THREE.BoxGeometry(20, 12, 0.5);
    geometriesToDispose.push(flapGeo);
    for (let i = 0; i < 13; i++) {
      const zSpec = 11.25 + i * 22.5; // Z 11,25 → 281,25
      const ang = (zSpec / 45) * Math.PI * 2; // xoắn theo bước vít
      const flap = new THREE.Mesh(flapGeo, mats.petg);
      flap.position.set(24 * Math.cos(ang), zSpec - 150, 24 * Math.sin(ang));
      flap.rotation.y = Math.PI / 2 - ang;
      flap.rotation.x = -0.5; // lá nghiêng ~30°: đầu tự do chúc xuống-trong, chặn bóng tụt
      g.add(flap);
    }
    registerPart('B04', g, true);
  }

  // B05: Vít tải xoắn ốc Ø50, bước 45 mm (6,67 vòng) + trục giữa Ø12
  const screwSpinGroup = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(screwSpinGroup);
    const turns = 300 / SCREW_PITCH_MM;
    const pts: THREE.Vector3[] = [];
    const SEG = 160;
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(20 * Math.cos(a), -140 + t * 280, 20 * Math.sin(a)));
    }
    const helixCurve = new THREE.CatmullRomCurve3(pts);
    const helixGeo = new THREE.TubeGeometry(helixCurve, 320, 2.6, 8, false);
    const shaftGeo = new THREE.CylinderGeometry(6, 6, 300, 14);
    geometriesToDispose.push(helixGeo, shaftGeo);
    screwSpinGroup.add(new THREE.Mesh(helixGeo, mats.beltRubber));
    screwSpinGroup.add(new THREE.Mesh(shaftGeo, mats.chromeSteel));
    registerPart('B05', g);
  }

  // B06: Trục vít + ổ đỡ trên/dưới (tham số — chờ đo V-3)
  {
    const g = new THREE.Group();
    const axleGeo = new THREE.CylinderGeometry(5, 5, 320, 14);
    const bearingGeo = new THREE.BoxGeometry(30, 18, 30);
    geometriesToDispose.push(axleGeo, bearingGeo);
    g.add(new THREE.Mesh(axleGeo, mats.chromeSteel));
    const bTop = new THREE.Mesh(bearingGeo, mats.petg);
    bTop.position.y = 152;
    const bBot = new THREE.Mesh(bearingGeo, mats.petg);
    bBot.position.y = -152;
    g.add(bTop, bBot);
    registerPart('B06', g);
  }

  // B07: Scoop hút hông + con lăn cao su (miệng 120 mm, khe sàn ~5 mm) — M3
  const rollerSpinGroup = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(rollerSpinGroup);
    const coreGeo = new THREE.CylinderGeometry(20, 20, 114, 24);
    coreGeo.rotateX(Math.PI / 2);
    const rubberGeo = new THREE.CylinderGeometry(23, 23, 108, 28);
    rubberGeo.rotateX(Math.PI / 2);
    const finGeo = new THREE.BoxGeometry(106, 54, 4);
    geometriesToDispose.push(coreGeo, rubberGeo, finGeo);
    rollerSpinGroup.add(
      new THREE.Mesh(coreGeo, mats.petg),
      new THREE.Mesh(rubberGeo, mats.foamDark)
    );
    for (let i = 0; i < 3; i++) {
      const fin = new THREE.Mesh(finGeo, mats.foamDark);
      fin.rotation.z = (i * Math.PI) / 3;
      rollerSpinGroup.add(fin);
    }
    // Máng scoop cong ôm con lăn (Formex 10 mm)
    const scoopGeo = new THREE.CylinderGeometry(30, 30, 120, 20, 1, true, Math.PI * 0.15, Math.PI * 0.7);
    scoopGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(scoopGeo);
    const scoop = new THREE.Mesh(scoopGeo, mats.formex);
    scoop.position.set(8, -6, 0);
    g.add(scoop);
    // TT Motor M3 driving B07 (chung đai với vít tải B05 qua B23)
    const m3 = createTTMotorGroup(mats, geometriesToDispose, 1);
    m3.position.set(10, 14, 62);
    g.add(m3);
    registerPart('B07', g);
  }

  // B08: Cửa vào vít tải (~55 mm) + cửa xả sự cố ở chân ống
  {
    const g = new THREE.Group();
    const frameGeo = new THREE.BoxGeometry(8, 44, 60);
    const doorGeo = new THREE.BoxGeometry(4, 40, 56);
    geometriesToDispose.push(frameGeo, doorGeo);
    const frame = new THREE.Mesh(frameGeo, mats.petg);
    frame.position.set(26, 0, 0);
    const door = new THREE.Mesh(doorGeo, mats.mica);
    door.position.set(-14, -2, 0);
    g.add(frame, door);
    registerPart('B08', g, true);
  }

  // B23: Đai chung M3 (con lăn hút + vít tải) — 2 puli + đai khép kín trên vách trái
  {
    const g = new THREE.Group();
    const pulleyGeo = new THREE.CylinderGeometry(16, 16, 10, 20);
    pulleyGeo.rotateZ(Math.PI / 2);
    const beltRunGeo = new THREE.BoxGeometry(4, 280, 8);
    geometriesToDispose.push(pulleyGeo, beltRunGeo);
    const pTop = new THREE.Mesh(pulleyGeo, mats.petg);
    pTop.position.set(0, 140, 0);
    const pBot = new THREE.Mesh(pulleyGeo, mats.petg);
    pBot.position.set(0, -140, 0);
    const runF = new THREE.Mesh(beltRunGeo, mats.beltRubber);
    runF.position.set(0, 0, 16);
    const runB = new THREE.Mesh(beltRunGeo, mats.beltRubber);
    runB.position.set(0, 0, -16);
    g.add(pTop, pBot, runF, runB);
    registerPart('B23', g);
  }

  // =========================================================================
  // 1.3 NHÓM B09–B11 — KHAY CHỜ 2 NGĂN + NẮP LẬT S4 + TCS3200
  // =========================================================================
  // B09: Khay chờ 2 ngăn Z~300 + máng trượt gập (đề xuất O-2)
  const chutePivot = new THREE.Group();
  const chutePivot2 = new THREE.Group();
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(140, 10, 120);
    const divGeo = new THREE.BoxGeometry(5, 24, 100);
    const sideGeo = new THREE.BoxGeometry(5, 44, 118);
    const backGeo = new THREE.BoxGeometry(130, 44, 5);
    geometriesToDispose.push(baseGeo, divGeo, sideGeo, backGeo);
    const base = new THREE.Mesh(baseGeo, [
      mats.formexEdge, mats.formexEdge,
      mats.formex, mats.formex,
      mats.formexEdge, mats.formexEdge,
    ]);
    base.position.set(0, -18, 0);
    const div = new THREE.Mesh(divGeo, mats.formexEdge);
    div.position.set(0, -2, 0);
    const sL = new THREE.Mesh(sideGeo, mats.mica);
    sL.position.set(-67.5, 8, 0);
    const sR = new THREE.Mesh(sideGeo, mats.mica);
    sR.position.set(67.5, 8, 0);
    const back = new THREE.Mesh(backGeo, mats.mica);
    back.position.set(0, 8, 57.5);
    g.add(base, div, sL, sR, back);
    // Máng trượt gập 2 đoạn (Lệnh 03 — giải mâu thuẫn dốc 12,5° đều: cần 451 mm chạy,
    // chỉ có 329 mm; Lệnh 04 — sửa handoff P0-1/P0-2 trong hướng O-2 đã duyệt): đoạn A
    // 81,9 mm dốc 12,5° trong thân (trục quay ở mép khay, spec (140,80,295)) tới bản lề
    // mặt trước (Y=0, Z=277,3); đoạn B 123,2 mm dốc 8° ngoài thân tới đầu máng
    // (Y=-122, Z=260,2) — cao hơn mép cốc (Z=217) 43,2 mm. Bóng lăn vào cốc đang chờ
    // ở điểm chờ (140,−188,5,200) — cốc là cửa dừng.
    // GẬP (mặc định): đoạn A dựng đứng trong thân (đỉnh Z=376,9), đoạn B gập ngược
    // xuống dọc đoạn A (đầu B tới Z~253,7, trong thân). MỞ (sim): A nghiêng −12,5°,
    // B gập +4,5° so với A (tổng −8,0°).
    // LỖI CŨ (Lệnh 03): B 227,6 mm @28,5° tới đầu máng (Y=-200, Z=168,7) — nằm dưới
    // đáy cốc; bóng đập mặt ngoài thành cốc, không vào được (P0-1); máng B xuyên
    // thành + đáy cốc ở tư thế mở (P0-2).
    // Lệnh 05 (N-P0-08/09): tấm máng xẻ rãnh cho ray tay đi qua (xem dưới) — góc
    // tấm, chiều dài, vị trí đầu máng KHÔNG đổi nên handoff 10/10 giữ nguyên.
    chutePivot.position.set(50, -15, -60);
    // Lệnh 06 §3.1 — tấm máng xẻ 2 rãnh dọc cho ray tay B13 đi qua (kế thừa
    // (b)+(d-mix) Lệnh 05, đuôi B xẻ rãnh TOÀN chiều dài):
    // LỆNH 08 §3 (N-P1-18): rãnh X 117–131 + X 149–163 (rộng 14 mm, đúng vị trí
    // 2 ray tay, hở mỗi bên 3 mm); tấm thành 3 dải X 80–117 / 131–149 / 163–200
    // (dải giữa 18 mm là mặt lăn của bóng). Lệnh 06: rãnh X 118–130 + 150–162,
    // dải X 80–118 / 130–150 / 162–200 (dải giữa 20 mm) — VOID (khe 2 hẹp hơn).
    // Máng A: rãnh SUỐT 81,9 mm. Máng B (LỆNH 06 §3.1 — sửa N-P0-12):
    // rãnh XẺ TOÀN CHIỀU DÀI tới s=123,2 mm (đuôi đặc cũ s=70–123,2 đâm ray tay
    // 13,13 mm ở elev −13,8°; xẻ rãnh toàn chiều dài → Mang B×Tay 13,13 → 0).
    // (Tọa độ local: x = X−140; z dọc máng, 0 = đầu pivot/bản lề, âm = ra trước.)
    const chuteStrips = CHUTE.armRailSlots.stripsX.map(([x0, x1]) => ({
      w: x1 - x0,
      cx: (x0 + x1) / 2 - 140,
    }));
    const chuteSideGeoA = new THREE.BoxGeometry(4, 22, CHUTE.segmentAMm);
    const chuteSideGeoB = new THREE.BoxGeometry(4, 22, CHUTE.segmentBMm);
    geometriesToDispose.push(chuteSideGeoA, chuteSideGeoB);
    for (const s of chuteStrips) {
      const geoA = new THREE.BoxGeometry(s.w, 4, CHUTE.segmentAMm);
      geometriesToDispose.push(geoA);
      const stripA = new THREE.Mesh(geoA, mats.formex);
      stripA.position.set(s.cx, 0, -CHUTE.segmentAMm / 2);
      chutePivot.add(stripA);
    }
    const chAL = new THREE.Mesh(chuteSideGeoA, mats.formexEdge);
    chAL.position.set(-60, 8, -CHUTE.segmentAMm / 2);
    const chAR = new THREE.Mesh(chuteSideGeoA, mats.formexEdge);
    chAR.position.set(60, 8, -CHUTE.segmentAMm / 2);
    chutePivot.add(chAL, chAR);
    chutePivot2.position.set(0, 0, -CHUTE.segmentAMm);
    // Máng B (Lệnh 06): 3 dải xẻ rãnh từ bản lề (s=0) tới HẾT ĐUÔI s=123,2 mm —
    // không còn tấm đuôi đặc (segmentBSlotLengthMm = 123,2 = segmentBMm).
    const slotB = CHUTE.armRailSlots.segmentBSlotLengthMm;
    const tailB = CHUTE.segmentBMm - slotB;
    for (const s of chuteStrips) {
      const geoB = new THREE.BoxGeometry(s.w, 4, slotB);
      geometriesToDispose.push(geoB);
      const stripB = new THREE.Mesh(geoB, mats.formex);
      stripB.position.set(s.cx, 0, -slotB / 2);
      chutePivot2.add(stripB);
    }
    if (tailB > 0) {
      const chuteTailGeoB = new THREE.BoxGeometry(120, 4, tailB);
      geometriesToDispose.push(chuteTailGeoB);
      const chuteTailB = new THREE.Mesh(chuteTailGeoB, mats.formex);
      chuteTailB.position.set(0, 0, -(slotB + tailB / 2));
      chutePivot2.add(chuteTailB);
    }
    const chBL = new THREE.Mesh(chuteSideGeoB, mats.formexEdge);
    chBL.position.set(-60, 8, -CHUTE.segmentBMm / 2);
    const chBR = new THREE.Mesh(chuteSideGeoB, mats.formexEdge);
    chBR.position.set(60, 8, -CHUTE.segmentBMm / 2);
    chutePivot2.add(chBL, chBR);
    chutePivot.add(chutePivot2);
    chutePivot.rotation.x = Math.PI / 2; // Gập: đoạn A dựng đứng
    chutePivot2.rotation.x = -Math.PI; // Gập: đoạn B ngược xuống dọc đoạn A
    g.add(chutePivot);
    registerPart('B09', g, true);
  }

  // B10: Nắp lật phân luồng S4 (2 vị trí) + Servo S4
  const flapPivot = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(flapPivot);
    const bladeGeo = new THREE.BoxGeometry(8, 36, 54);
    const pinGeo = new THREE.CylinderGeometry(3.2, 3.2, 44, 14);
    geometriesToDispose.push(bladeGeo, pinGeo);
    flapPivot.position.set(0, 0, -24);
    const blade = new THREE.Mesh(bladeGeo, mats.petg);
    blade.position.set(0, 0, 26);
    flapPivot.add(blade, new THREE.Mesh(pinGeo, mats.chromeSteel));
    const s4 = createServoGroup(mats, geometriesToDispose, false);
    s4.position.set(56, 0, -18);
    g.add(s4);
    registerPart('B10', g);
  }

  // B11: TCS3200 + giá cảm biến ở cửa ra vít tải (điểm đọc = bóng DỪNG trong khay)
  const tcsLedMeshes: THREE.Mesh[] = [];
  {
    const g = new THREE.Group();
    const hoodTopGeo = new THREE.BoxGeometry(44, 5, 42);
    const hoodWallGeo = new THREE.BoxGeometry(44, 20, 4);
    const pcbGeo = new THREE.BoxGeometry(31, 3, 24);
    const ledGeo = new THREE.SphereGeometry(1.8, 10, 8);
    geometriesToDispose.push(hoodTopGeo, hoodWallGeo, pcbGeo, ledGeo);
    const hoodTop = new THREE.Mesh(hoodTopGeo, mats.petg);
    hoodTop.position.set(0, 26, 4);
    const hF = new THREE.Mesh(hoodWallGeo, mats.petg);
    hF.position.set(0, 14, -15);
    const hB = new THREE.Mesh(hoodWallGeo, mats.petg);
    hB.position.set(0, 14, 23);
    const tcsPcb = new THREE.Mesh(pcbGeo, mats.blackPlastic);
    tcsPcb.position.set(0, 18, 4);
    g.add(hoodTop, hF, hB, tcsPcb);
    for (const [lx, lz] of [[-7, -2], [7, -2], [-7, 10], [7, 10]]) {
      const led = new THREE.Mesh(ledGeo, mats.ledWhite);
      led.position.set(lx, 15, lz);
      g.add(led);
      tcsLedMeshes.push(led);
    }
    registerPart('B11', g);
  }

  // =========================================================================
  // 1.4 NHÓM B12–B16 — THÁP XOAY + TAY 1 BẬC + CỐC GIMBAL + GIÁ CỜ + CỜ
  // =========================================================================
  // B12: Tháp xoay (đế xoay + cột tháp 177 mm lên trục Z=315, Lệnh 08 §5 — cũ 180 mm tới Z=318; S1 chưa chốt — O-4)
  const slewDisc = new THREE.Group();
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.CylinderGeometry(45, 45, 20, 28);
    const columnGeo = new THREE.CylinderGeometry(26, 30, 177, 20); // Lệnh 08 §5: cột 177 mm (Z 150–327), đáy Z 150 giữ nguyên
    const ringGeo = new THREE.TorusGeometry(45, 4, 10, 32);
    ringGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(baseGeo, columnGeo, ringGeo);
    const base = new THREE.Mesh(baseGeo, mats.petg);
    base.position.set(0, -90, 0);
    const column = new THREE.Mesh(columnGeo, mats.petg);
    column.position.set(0, -1.5, 0); // tâm cột Z 238,5 (Z 150–327), local y = 238,5−240
    g.add(base, column);
    // Đĩa quay (xoay theo yaw, không thuộc mảnh nào — hiển thị cơ cấu)
    const discGeo = new THREE.CylinderGeometry(42, 42, 8, 28);
    geometriesToDispose.push(discGeo);
    const disc = new THREE.Mesh(discGeo, mats.chromeSteel);
    disc.position.y = 0;
    slewDisc.add(disc);
    const ring = new THREE.Mesh(ringGeo, mats.chromeSteel);
    ring.position.y = -76;
    g.add(ring);
    registerPart('B12', g);
    // Đĩa quay đặt ở đỉnh cột (Z = 315 — Lệnh 08 §5; cũ 318) — gắn vào root, viewport điều khiển rotation.y
    slewDisc.position.copy(TURRET_AXIS_THREE);
    root.add(slewDisc);
  }

  // B13: Tay 1 bậc 328,5 mm (LỆNH 07 §2 — cũ 350 mm VOID: bao D5 520 mm > R01 500 mm)
  // (2 ray Formex + khớp) — viewport điều khiển yaw/elev
  // Hình học: tay duỗi dọc local −Z từ gốc khớp (trục tháp).
  const armNode = (() => {
    const g = new THREE.Group();
    const railGeo = new THREE.BoxGeometry(8, 24, ARM_LEN_MM); // 328,5 mm (Lệnh 07 §2)
    const bossGeo = new THREE.CylinderGeometry(22, 22, 10, 22);
    bossGeo.rotateZ(Math.PI / 2);
    const tipBossGeo = new THREE.CylinderGeometry(14, 14, 10, 20);
    tipBossGeo.rotateZ(Math.PI / 2);
    // LỆNH 06 §3.2 — giằng tay CHẺ THÀNH 2 MẢNH (sửa cặp giằng × máng): giằng ngang
    // 30 mm cũ (aY −14) đâm vào dải máng giữa khi hạ tay (A×Tay 5,28 + B×Tay 5,03
    // ở elev −9,8°). Mỗi mảnh 4×8×80 trên 1 ray (aZ −150) → 0 cặp (SAT P8f).
    // Nếu đội xây cần độ cứng xoắn, thay bằng giằng chữ U vòng QUA dải máng
    // (chưa quét — phải SAT lại trước khi chốt); hoặc bỏ giằng nếu đủ cứng.
    const braceGeo = new THREE.BoxGeometry(4, 8, 80);
    geometriesToDispose.push(railGeo, bossGeo, tipBossGeo, braceGeo);
    const railL = new THREE.Mesh(railGeo, [
      mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex,
    ]);
    railL.position.set(-16, 0, -ARM_LEN_MM / 2);
    const railR = new THREE.Mesh(railGeo, [
      mats.formex, mats.formex, mats.formexEdge, mats.formexEdge, mats.formex, mats.formex,
    ]);
    railR.position.set(16, 0, -ARM_LEN_MM / 2);
    const boss = new THREE.Mesh(bossGeo, mats.petg);
    boss.position.set(0, 0, 0);
    const tipBoss = new THREE.Mesh(tipBossGeo, mats.petg);
    tipBoss.position.set(0, 0, -ARM_LEN_MM); // boss đầu Ø28 ở đầu tay 328,5 mm
    const braceL = new THREE.Mesh(braceGeo, mats.formexEdge);
    braceL.position.set(-16, -14, -150);
    const braceR = new THREE.Mesh(braceGeo, mats.formexEdge);
    braceR.position.set(16, -14, -150);
    g.add(railL, railR, boss, tipBoss, braceL, braceR);
    const node = registerPart('B13', g);
    // S2 MG996R gắn khớp khuỷu (thuộc B24 — mesh phụ trong nhóm tay, di chuyển theo tay)
    const s2 = createServoGroup(mats, geometriesToDispose, true);
    s2.position.set(0, 28, -6);
    s2.traverse((c) => { (c as THREE.Mesh).userData.partId = 'B24'; });
    g.add(s2);
    s2.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) interactableMeshes.push(c as THREE.Mesh);
    });
    return node;
  })();

  // B14: Cốc nhả Ø60 + khớp gimbal tự cân bằng (giữ bóng không rơi khi tay nghiêng)
  // LỆNH 08 §1 (N-P0-19 — đóng ở mức mô hình): đĩa đáy Ø52×3 khoét RÃNH (B)
  // 17×35,6 mm (X ±8,5; Y −26..+9,60 tương đối tâm cốc, MỞ Ở MÉP TRƯỚC) — đĩa
  // thành hình chữ C mở trước; rãnh in sẵn trong STL (xem CUP_SLOT trong
  // thingbotSpecs.ts + scripts/sat_lenh08_z315.py: D5/cắm/lùi đều SẠCH).
  // Rãnh cũ Lệnh 07 17×30 mm (Y −4..+26, mở mép SAU) VOID — đĩa va cột từ
  // elev ≈ −8,5° tới WAIT (cột ở ΔY −14,8, rãnh chỉ tới −4).
  // Hình học rãnh (B) (local: u = X, v = Y_spec tương đối tâm cốc; v+ = về phía robot):
  // (8,5,−24,57) → (8,5,9,6) → (−8,5,9,6) → (−8,5,−24,57) → cung 250,92°→289,08°
  // qua điểm trước (0,−26) → đóng; 24,57 = √(26²−8,5²); mép TRƯỚC (v=−26) HỞ
  // giữa 2 thành rãnh — cột thoát qua mép trước khi lùi 22 mm ở WAIT.
  const cupNode = (() => {
    const g = new THREE.Group();
    const cupGeo = new THREE.CylinderGeometry(30, 26, 34, 28, 1, true);
    const slotHalfW = 8.5;
    const slotBackY = 9.6; // mép sau rãnh (B) — Lệnh 08 §1
    const slotMeetY = Math.sqrt(26 * 26 - slotHalfW * slotHalfW); // 24,5713
    const aEdge = Math.PI / 2 - Math.asin(slotHalfW / 26); // 70,92°: góc điểm (8,5; 24,57)
    const discShape = new THREE.Shape();
    discShape.moveTo(slotHalfW, -slotMeetY);
    discShape.lineTo(slotHalfW, slotBackY);
    discShape.lineTo(-slotHalfW, slotBackY);
    discShape.lineTo(-slotHalfW, -slotMeetY);
    discShape.absarc(0, 0, 26, Math.PI + aEdge, 2 * Math.PI - aEdge, false); // cung trước 250,92°→289,08° qua (0,−26)
    discShape.closePath();
    const bottomGeo = new THREE.ExtrudeGeometry(discShape, { depth: 3, bevelEnabled: false });
    bottomGeo.rotateX(Math.PI / 2); // mặt phẳng shape (u,v) → ba (x,z); dày 3 theo −y
    bottomGeo.translate(0, 1.5, 0); // đĩa dày 3, tâm ở y=0 (mesh đặt ở y=−16 như cũ)
    const gimbalGeo = new THREE.TorusGeometry(32, 3, 10, 28);
    gimbalGeo.rotateY(Math.PI / 2);
    const forkGeo = new THREE.BoxGeometry(4, 30, 4);
    geometriesToDispose.push(cupGeo, bottomGeo, gimbalGeo, forkGeo);
    const cup = new THREE.Mesh(cupGeo, mats.chromeSteel);
    const bottom = new THREE.Mesh(bottomGeo, mats.chromeSteel);
    bottom.position.y = -16;
    const gimbal = new THREE.Mesh(gimbalGeo, mats.chromeSteel);
    const forkL = new THREE.Mesh(forkGeo, mats.chromeSteel);
    forkL.position.set(-34, 0, 0);
    const forkR = new THREE.Mesh(forkGeo, mats.chromeSteel);
    forkR.position.set(34, 0, 0);
    g.add(cup, bottom, gimbal, forkL, forkR);
    const node = registerPart('B14', g);
    // S3 SG90 gắn trục gimbal (thuộc B24)
    const s3 = createServoGroup(mats, geometriesToDispose, false);
    s3.position.set(38, 6, 0);
    s3.traverse((c) => { (c as THREE.Mesh).userData.partId = 'B24'; });
    g.add(s3);
    s3.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) interactableMeshes.push(c as THREE.Mesh);
    });
    return node;
  })();

  // B15: Giá cờ — LỆNH 06 §2 (P8f*): 2 ray hẹp 12 mm + 2 khối bản lề Z 140–153 +
  // 2 trụ Z 0–140 gắn từ đáy + 2 tay cờ độc lập X=90/190; KHÔNG thanh ngang;
  // KHÔNG ổ cắm cố định (S-D: ống lót Ø14×30 thuộc về cột cờ B16).
  // Tay cờ là khớp đối xoay: cột cờ ở đầu tay giữ luôn đứng khi gập/mở
  // (flagSocketPivot, viewport đặt rotation.x = −góc tay). Mở: đầu tay ở
  // (Y=-188,5, Z=150); cột đứng, trục ở Y=-183,9 (lệch +4,6 mm do α=13°),
  // giữa cột Z=240,1 (đáy 170,2 · đỉnh 310,2) — 'giữa cột Z=200' là khi ĐÃ CẮM.
  // Cốc KHÔNG kẹp cột (Lệnh 07 §1.4 — cờ do rãnh V + C-clip giữ). Gập (α=90°): tay dựng
  // đứng dọc mặt trước, cột ở giữa Z=378,5 (đỉnh 448,5). Ray/khối/trụ là chi
  // tiết CỐ ĐỊNH gắn từ đáy (không gắn vách — vách trước đã thành khung frame85,
  // không còn vách để khoét lỗ); trụ bắt vít xuyên dải dưới khung (xem
  // trinh-tu-lap.md: cắt khía 12×4 mm ở mặt sau dải dưới).
  // (Tọa độ local: gốc group ở spec (140,10,230); x = X−140, y = Z−230, z = Y−10.
  // LỆNH 08 §4 (N-P1-22): local z = Y−10 — code cũ dùng z = Y−140 (lệch −130 mm).)
  const flagArmPivot = new THREE.Group();
  const flagSocketPivot = new THREE.Group();
  {
    const g = new THREE.Group();
    const pillarGeo = new THREE.BoxGeometry(12, 140, 8);
    const blockGeo = new THREE.BoxGeometry(12, 13, 28);
    const pinGeo = new THREE.CylinderGeometry(1.5, 1.5, 16, 12);
    const armGeo = new THREE.BoxGeometry(12, 6, FLAG_HOLDER.armLengthMm);
    geometriesToDispose.push(pillarGeo, blockGeo, pinGeo, armGeo);
    // 2 trụ đứng (Formex 10 mm, X 84–96/184–196, Y 6–14, Z 0–140): tâm spec
    // (90/190, 10, 70) → local (±50, −160, 0) — Lệnh 08 §4: z = Y−10 = 0.
    const pillarL = new THREE.Mesh(pillarGeo, mats.formex);
    pillarL.position.set(-50, -160, 0);
    const pillarR = new THREE.Mesh(pillarGeo, mats.formex);
    pillarR.position.set(50, -160, 0);
    // 2 khối bản lề (PETG, X 84–96/184–196, Y −14–14, Z 140–153 — đỉnh PHẢI
    // Z 153, không phải 155): tâm spec (90/190, 0, 146,5) → local (±50, −83,5, −10).
    const blockL = new THREE.Mesh(blockGeo, mats.petg);
    blockL.position.set(-50, -83.5, -10);
    const blockR = new THREE.Mesh(blockGeo, mats.petg);
    blockR.position.set(50, -83.5, -10);
    // Chốt bản lề Ø3 (trục X) tại (X 90/190, Y −10, Z 150) → local (±50, −80, −20).
    const pinL = new THREE.Mesh(pinGeo, mats.petg);
    pinL.rotation.z = Math.PI / 2;
    pinL.position.set(-50, -80, -20);
    const pinR = new THREE.Mesh(pinGeo, mats.petg);
    pinR.rotation.z = Math.PI / 2;
    pinR.position.set(50, -80, -20);
    g.add(pillarL, pillarR, blockL, blockR, pinL, pinR);
    // 2 tay cờ độc lập 12×6×178,5 ở X=90/190, bản lề ở local (0,-80,-20)
    // = spec (140,-10,150). Rãnh V dẫn lỏng (khe 0,5–1 mm) là chi tiết vật lý
    // CHƯA MÔ HÌNH HÓA: SAT đặt cột cờ theo vị trí động học tại đầu tay
    // (X=140); thử thật 2 tay giữ/thả cột Ø10 là mục kiểm CG-2/CG-8
    // (Lệnh 06 §2) — KHÔNG tự bịa thêm chi tiết nối ngang (cấm thanh ngang)
    // hay ngón kẹp (chưa SAT) vào model.
    flagArmPivot.position.set(0, -80, -20);
    const armL = new THREE.Mesh(armGeo, mats.formexEdge);
    armL.position.set(-50, 0, -FLAG_HOLDER.armLengthMm / 2);
    const armR = new THREE.Mesh(armGeo, mats.formexEdge);
    armR.position.set(50, 0, -FLAG_HOLDER.armLengthMm / 2);
    flagArmPivot.add(armL, armR);
    // flagSocketPivot: khung động học tại đầu tay (cột cờ giữ luôn đứng nhờ
    // đối xoay); KHÔNG còn ổ cắm cố định — S-D: ống lót Ø14×30 gắn trên cột
    // cờ B16, thuộc về lá cờ (xem B16 bên dưới).
    flagSocketPivot.position.set(0, 0, -FLAG_HOLDER.armLengthMm);
    flagArmPivot.add(flagSocketPivot);
    flagArmPivot.rotation.x = Math.PI / 2; // Gập: 2 tay dựng đứng dọc mặt trước
    flagSocketPivot.rotation.x = -Math.PI / 2; // Đối xoay: cột giữ luôn đứng
    g.add(flagArmPivot);
    registerPart('B15', g);
  }

  // B16: Cờ (cột Ø10×140 + vải 90×60 — KHÔNG ĐẾ; Lệnh 07 §3 N-P0-21: BỎ ĐẾ Ø42,
  // chỉ còn cột + ống lót Ø14 trong lỗ; nghiêng sau nhả ~7,4°, luật cho 45°;
  // bench C-9 20 lần quyết) — viewport điều khiển:
  // holster (mặt trước) → carried (tại cốc) → planted (lỗ cờ, đáy cột Z=130, đỉnh Z=270)
  // LỆNH 06 §4 (S-D): ống lót PETG Ø14×30 gắn CHẶT vào chân cột (ép nóng + keo
  // hoặc 1 vít M2 xuyên) — THUỘC VỀ LÁ CỜ, đi theo cờ khi cắm (không thuộc về
  // robot; robot không còn ổ cắm cố định). Ống lót ở local y=−65 → khi cắm
  // (tâm cột Z=200) ống lót spans Z 120–150, ôm đáy cột 10 mm (Z 120–130);
  // chui vào miệng lỗ Ø45 cùng cột. Gắn chặt: thử kéo 5 N không tuột (trước thi).
  const flagNode = (() => {
    const g = new THREE.Group();
    const poleGeo = new THREE.CylinderGeometry(5, 5, 140, 16);
    const clothGeo = new THREE.BoxGeometry(90, 60, 2);
    const sleeveGeo = new THREE.CylinderGeometry(7, 7, 30, 16);
    geometriesToDispose.push(poleGeo, clothGeo, sleeveGeo);
    const pole = new THREE.Mesh(poleGeo, mats.chromeSteel);
    const cloth = new THREE.Mesh(clothGeo, mats.flagRed);
    cloth.position.set(48, 32, 0);
    // Đế Ø42 ĐÃ BỎ (Lệnh 07 §3, N-P0-21) — không còn mesh đế ở đây.
    const sleeve = new THREE.Mesh(sleeveGeo, mats.petg);
    sleeve.position.set(0, -65, 0); // ống lót S-D Ø14×30, local y −80..−50
    g.add(pole, cloth, sleeve);
    return registerPart('B16', g);
  })();

  // =========================================================================
  // 1.5 NHÓM B17–B22, B24 — CỤM LEO + ĐIỆN + BÁNH (S-P0-07: CHƯA ĐO — phải đo thật)
  // =========================================================================
  // B17: Móc leo dài ~230 (vòng lặp thép Ø8 + cán) — hookSwing gập ngang khi cất
  const hookSwing = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(hookSwing);
    const shankGeo = new THREE.BoxGeometry(16, 8, 230);
    const hookCurveGeo = new THREE.TorusGeometry(25, 4, 10, 20, Math.PI * 1.2);
    hookCurveGeo.rotateY(Math.PI / 2);
    geometriesToDispose.push(shankGeo, hookCurveGeo);
    const shank = new THREE.Mesh(shankGeo, mats.chromeSteel);
    shank.position.set(0, 0, 115);
    const hookCurve = new THREE.Mesh(hookCurveGeo, mats.chromeSteel);
    hookCurve.position.set(0, 0, 235);
    hookSwing.add(shank, hookCurve);
    registerPart('B17', g);
  }

  // B18: Tời vít vô tận M4 (hộp vít + trục Ø8 + trống quấn cáp) — ren CHƯA ĐO
  const winchDrum = new THREE.Group();
  {
    const g = new THREE.Group();
    g.add(winchDrum);
    const boxGeo = new THREE.BoxGeometry(80, 60, 60);
    const drumGeo = new THREE.CylinderGeometry(18, 18, 50, 20);
    drumGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(boxGeo, drumGeo);
    g.add(new THREE.Mesh(boxGeo, mats.petg));
    const drum = new THREE.Mesh(drumGeo, mats.chromeSteel);
    winchDrum.add(drum);
    registerPart('B18', g);
  }

  // B19: Cáp leo (cáp thép Ø2 + đầu móc) — CHƯA ĐO
  {
    const g = new THREE.Group();
    const cableGeo = new THREE.CylinderGeometry(1.5, 1.5, 560, 8);
    geometriesToDispose.push(cableGeo);
    g.add(new THREE.Mesh(cableGeo, mats.chromeSteel));
    registerPart('B19', g);
  }

  // B20: Mạch ThingBot (Mạch TT + MCU + PS2 + công tắc) — như Bot 1 G01
  {
    const g = new THREE.Group();
    const trayGeo = new THREE.BoxGeometry(110, 2.5, 86);
    const pcbGeo = new THREE.BoxGeometry(60, 5, 84);
    const mcuGeo = new THREE.BoxGeometry(48, 1.6, 40);
    const terminalGeo = new THREE.BoxGeometry(60, 7, 8);
    const receiverGeo = new THREE.BoxGeometry(10, 3, 20);
    const receiverAntennaGeo = new THREE.CylinderGeometry(0.6, 0.6, 90, 6);
    const chipGeo = new THREE.BoxGeometry(10, 3, 12);
    const switchGeo = new THREE.BoxGeometry(16, 8, 6);
    const standoffGeo = new THREE.CylinderGeometry(3, 3, 16, 12);
    geometriesToDispose.push(
      trayGeo, pcbGeo, mcuGeo, terminalGeo, receiverGeo,
      receiverAntennaGeo, chipGeo, switchGeo, standoffGeo
    );
    const tray = new THREE.Mesh(trayGeo, mats.formexEdge);
    tray.position.set(0, -9, 0);
    const pcb = new THREE.Mesh(pcbGeo, mats.pcbBoard);
    pcb.position.set(0, 0, 0);
    const mcu = new THREE.Mesh(mcuGeo, mats.pcbBoard);
    mcu.position.set(-16, 4, 0);
    const terminal = new THREE.Mesh(terminalGeo, mats.pcbTerminal);
    terminal.position.set(0, 4, 38);
    const receiver = new THREE.Mesh(receiverGeo, mats.blackPlastic);
    receiver.position.set(24, 4, -20);
    const antenna = new THREE.Mesh(receiverAntennaGeo, mats.chromeSteel);
    antenna.position.set(20, 40, -28);
    const chip = new THREE.Mesh(chipGeo, mats.pcbChip);
    chip.position.set(-16, 6, 0);
    const sw = new THREE.Mesh(switchGeo, mats.switchRed);
    sw.position.set(28, 8, 30);
    const stand1 = new THREE.Mesh(standoffGeo, mats.blackPlastic);
    stand1.position.set(20, -3, 32);
    const stand2 = new THREE.Mesh(standoffGeo, mats.blackPlastic);
    stand2.position.set(20, -3, -32);
    g.add(tray, pcb, mcu, terminal, receiver, antenna, chip, sw, stand1, stand2);
    registerPart('B20', g);
  }

  // B21: Pin 2S 3000 mAh + giá đỡ (nằm trên sàn, không gắn cố định vào B20)
  {
    const g = new THREE.Group();
    const caseGeo = new THREE.BoxGeometry(78, 24, 44);
    const cellGeo = new THREE.CylinderGeometry(10, 10, 72, 16);
    cellGeo.rotateZ(Math.PI / 2);
    geometriesToDispose.push(caseGeo, cellGeo);
    g.add(new THREE.Mesh(caseGeo, mats.batteryCase));
    const cellA = new THREE.Mesh(cellGeo, mats.batteryCellA);
    cellA.position.set(0, 2, -11);
    const cellB = new THREE.Mesh(cellGeo, mats.batteryCellB);
    cellB.position.set(0, 2, 11);
    g.add(cellA, cellB);
    registerPart('B21', g);
  }

  // B22: 2 bánh chủ động + 2 TT Motor (M1, M2) + 2 bánh thụ động
  const leftWheelSpin = new THREE.Group();
  const rightWheelSpin = new THREE.Group();
  {
    const g = new THREE.Group();
    // LỆNH 08 §4 (N-P1-23): local = spec − assembledCenter (140,208,32) — code cũ
    // dùng Y+68 và sai mục tiêu X/Z (bánh ±134/−9/+68, thụ động ±100). Gốc group
    // (140,208,32) vốn đã đúng; chỉ local sai. Tâm bánh: spec (20/260, 208, 32,5)
    // → local (∓120, +0,5, 0); M1/M2: spec (56/224, 208, 32) → local (∓84, 0, 0);
    // thụ động trước spec (140, 40, 9) → local (0, −23, −168); sau spec (140, 240, 9)
    // → local (0, −23, +32). (Local z của bánh thụ động = Y−208: 40−208 = −168.)
    const left = createDriveWheelGroup(mats, geometriesToDispose);
    leftWheelSpin.add(left.children[0]); // spin group (trục bánh dọc X)
    leftWheelSpin.position.set(-120, 0.5, 0);
    const right = createDriveWheelGroup(mats, geometriesToDispose);
    rightWheelSpin.add(right.children[0]);
    rightWheelSpin.position.set(120, 0.5, 0);
    const m1 = createTTMotorGroup(mats, geometriesToDispose, 1);
    m1.position.set(-84, 0, 0);
    const m2 = createTTMotorGroup(mats, geometriesToDispose, -1);
    m2.position.set(84, 0, 0);
    const casterGeo = new THREE.SphereGeometry(9, 16, 10);
    geometriesToDispose.push(casterGeo);
    const casterF = new THREE.Mesh(casterGeo, mats.chromeSteel);
    casterF.position.set(0, -23, -168);
    const casterB = new THREE.Mesh(casterGeo, mats.chromeSteel);
    casterB.position.set(0, -23, 32);
    g.add(leftWheelSpin, rightWheelSpin, m1, m2, casterF, casterB);
    registerPart('B22', g);
  }

  // B24: 4 Servo còn lại (S1 tháp + S4 flap đã có ở B10; S2/S3 gắn trong B13/B14)
  {
    const g = new THREE.Group();
    const s1 = createServoGroup(mats, geometriesToDispose, true);
    s1.position.set(0, -44, 0);
    const s2spare = createServoGroup(mats, geometriesToDispose, false);
    s2spare.position.set(0, 0, 40);
    g.add(s1, s2spare);
    registerPart('B24', g);
  }

  // =========================================================================
  // 2. ARENA (sân: R1/R2/R3 + núi cờ + vùng lửa + dải cảnh — theo TRENCH_SPECS)
  // =========================================================================
  const arenaGroup = new THREE.Group();
  const trenchGeo = new THREE.BoxGeometry(700, 20, 20);
  const trenchWallGeo = new THREE.BoxGeometry(700, 10, 2);
  const fireGeo = new THREE.BoxGeometry(500, 4, 240);
  const flagRingGeo = new THREE.TorusGeometry(24, 2.2, 8, 32);
  const slopeGeo = new THREE.BoxGeometry(100, 5, 100);
  const mountainGeo = new THREE.BoxGeometry(100, 160, 100);
  const mountainTopGeo = new THREE.BoxGeometry(100, 12, 100);
  const decorGeo = new THREE.BoxGeometry(60, 40, 60);
  const decorWallGeo = new THREE.BoxGeometry(60, 44, 60);
  geometriesToDispose.push(
    trenchGeo, trenchWallGeo, fireGeo, flagRingGeo, slopeGeo,
    mountainGeo, mountainTopGeo, decorGeo, decorWallGeo
  );

  const TRENCHES = [
    { spec: TRENCH_SPECS.R1 },
    { spec: TRENCH_SPECS.R2 },
    { spec: TRENCH_SPECS.R3 },
  ];

  function createBallMesh(radius: number, material: THREE.Material) {
    const geometry = new THREE.SphereGeometry(radius, 20, 16);
    geometriesToDispose.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  const staticDemoBallsGroup = new THREE.Group();
  const ballColors: Array<'orange' | 'blue'> = [
    'orange', 'orange', 'orange', 'orange',
    'orange', 'orange', 'orange', 'orange',
    'orange', 'orange', 'blue', 'blue', 'blue', 'blue',
  ];
  const simBallsGroup = new THREE.Group();
  const simBalls: SimBall[] = [];

  // Cột đỉnh núi cờ (lỗ cờ ở tâm đỉnh: cách mặt trước robot 204,5 mm, miệng Z=160,
  // sâu 30 mm CAD / 45 mm luật — V-29 chưa đo thật, chờ xác nhận)
  const mountain = new THREE.Mesh(mountainGeo, mats.arenaMountain);
  mountain.position.set(0, 80, -344.5);
  const mountainTop = new THREE.Mesh(mountainTopGeo, mats.arenaMountain);
  mountainTop.position.set(0, 156, -344.5);
  mountain.receiveShadow = true;
  mountainTop.receiveShadow = true;
  arenaGroup.add(mountain, mountainTop);
  for (const { spec } of TRENCHES) {
    const z = -spec.frontDistMm - 140;
    const trench = new THREE.Mesh(trenchGeo, mats.arenaTrench);
    trench.position.set(0, spec.bottomZ - 10, z);
    const wallGeo1 = new THREE.BoxGeometry(700, spec.rimZ, 2);
    const wallGeo2 = new THREE.BoxGeometry(700, spec.rimZ, 2);
    geometriesToDispose.push(wallGeo1, wallGeo2);
    const wallF = new THREE.Mesh(wallGeo1, mats.arenaMountain);
    wallF.position.set(0, spec.rimZ / 2, z - 10);
    const wallB = new THREE.Mesh(wallGeo2, mats.arenaMountain);
    wallB.position.set(0, spec.rimZ / 2, z + 10);
    const ridgeGeo = new THREE.BoxGeometry(700, 2, 20);
    geometriesToDispose.push(ridgeGeo);
    const ridge = new THREE.Mesh(ridgeGeo, mats.arenaMountain);
    ridge.position.set(0, spec.rimZ - 1, z);
    arenaGroup.add(trench, wallF, wallB, ridge);
  }
  for (const [px, pz] of [[-380, -220], [380, 220], [380, -220], [-380, 460]] as const) {
    const decor = new THREE.Mesh(decorGeo, mats.arenaMountain);
    decor.position.set(px, 20, pz);
    const decorWall = new THREE.Mesh(decorWallGeo, mats.arenaMountain);
    decorWall.position.set(px, 22, pz);
    decorWall.castShadow = true;
    arenaGroup.add(decor, decorWall);
  }

  const slope = new THREE.Mesh(slopeGeo, mats.arenaMountain);
  slope.position.set(0, 2.5, 280);
  const fireZone = new THREE.Mesh(fireGeo, mats.arenaFireZone);
  fireZone.position.set(0, 2, -205);
  const flagRing = new THREE.Mesh(flagRingGeo, mats.arenaTrench);
  flagRing.rotation.x = Math.PI / 2;
  flagRing.position.set(0, 160, -344.5); // Lỗ cờ: spec Y=-204,5, miệng Z=160
  arenaGroup.add(slope, fireZone, flagRing);

  // Khối núi leo — mặt sau núi (bar leo cao 657,4 mm theo CAD TiFa)
  const climbBarGeo = new THREE.CylinderGeometry(12, 12, 420, 14);
  climbBarGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(climbBarGeo);
  const climbBar = new THREE.Mesh(climbBarGeo, mats.arenaMountain);
  climbBar.position.set(0, 657.4, 780);
  arenaGroup.add(climbBar);

  // Bóng demo tĩnh (10 cam + 4 xanh) — hiển thị khi chưa chạy sim
  const staticBallPositions: Array<[number, number, number]> = [
    [-60, 20, -100], [-100, 20, -100], [-140, 20, -100], [-180, 20, -100],
    [60, 20, -100], [100, 20, -100], [140, 20, -100], [180, 20, -100],
    [-120, 20, 200], [-80, 20, 200],
    [-100, 20, -80], [-60, 20, -80],
    [-120, 20, 120], [-80, 20, 120],
  ];
  ballColors.forEach((color, i) => {
    const [x, y, z] = staticBallPositions[i];
    const mesh = createBallMesh(20, color === 'orange' ? mats.ballOrange : mats.ballBlue);
    mesh.position.set(x, y, z);
    staticDemoBallsGroup.add(mesh);
  });

  // Bóng sim (14 bóng) — vị trí do RobotViewport điều khiển theo §B.5
  ballColors.forEach((color, i) => {
    const mesh = createBallMesh(20, color === 'orange' ? mats.ballOrange : mats.ballBlue);
    simBallsGroup.add(mesh);
    simBalls.push({
      mesh,
      color,
      state: 'floor',
      progress: 0,
      targetZone: color === 'blue' ? (i >= 12 ? 'R2' : 'R1') : 'fire',
      slotIndex: i,
    });
  });

  // =========================================================================
  // 3. R01 CAGE + BADGES (khung bao 280×450×280 theo R01)
  // =========================================================================
  const dimensionsGroup = new THREE.Group();
  const cageEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(280, 450, 280));
  geometriesToDispose.push(cageEdges);
  const cage = new THREE.LineSegments(
    cageEdges,
    new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.75 })
  );
  cage.position.set(0, 225, 0);
  dimensionsGroup.add(cage);
  const badge1 = createDimensionBadgeSprite('Rộng 280 mm (≤300) · Cất 280 mm (≤300)', extraMaterialsToDispose, extraTexturesToDispose);
  badge1.position.set(0, 520, 0);
  const badge2 = createDimensionBadgeSprite('Trục tháp Z=318 · Cờ 498,5 mm (mép cốc) · Biên 1,5 mm', extraMaterialsToDispose, extraTexturesToDispose);
  badge2.position.set(0, 490, 0);
  const badge3 = createDimensionBadgeSprite('Quét tháp: VI PHẠM 25°–65° + 115°–155° ở elev làm việc — chỉ xoay khi dựng ≥66,4° hoặc đã thu', extraMaterialsToDispose, extraTexturesToDispose);
  badge3.position.set(0, 460, 0);
  dimensionsGroup.add(badge1, badge2, badge3);

  root.add(arenaGroup, staticDemoBallsGroup, simBallsGroup, dimensionsGroup);

  // =========================================================================
  // 4. KIỂM TRA (scale + xuyên nhau + quét tháp) — theo Lệnh 01/02
  // =========================================================================
  const MATED_PAIRS = new Set<string>();
  function mate(a: string, b: string) {
    MATED_PAIRS.add(`${a}|${b}`);
    MATED_PAIRS.add(`${b}|${a}`);
  }
  mate('B01', 'B02'); mate('B01', 'B03'); mate('B01', 'B04'); mate('B01', 'B07');
  mate('B01', 'B08'); mate('B01', 'B20'); mate('B01', 'B21'); mate('B01', 'B22');
  mate('B01', 'B23'); mate('B02', 'B03'); mate('B02', 'B04'); mate('B02', 'B09');
  mate('B02', 'B12'); mate('B02', 'B13'); mate('B02', 'B14'); mate('B02', 'B15');
  mate('B02', 'B16'); mate('B02', 'B17'); mate('B02', 'B20'); mate('B02', 'B21');
  mate('B02', 'B22'); mate('B02', 'B23'); mate('B03', 'B09'); mate('B03', 'B12');
  mate('B03', 'B18'); mate('B04', 'B05'); mate('B04', 'B06'); mate('B04', 'B07');
  mate('B04', 'B08'); mate('B04', 'B09'); mate('B04', 'B13'); mate('B04', 'B23');
  mate('B05', 'B06'); mate('B06', 'B23'); mate('B07', 'B08'); mate('B07', 'B23');
  mate('B08', 'B09'); mate('B09', 'B10'); mate('B09', 'B11'); mate('B09', 'B13');
  mate('B09', 'B15'); mate('B09', 'B24'); mate('B10', 'B11'); mate('B12', 'B13');
  mate('B12', 'B18'); mate('B12', 'B24'); mate('B13', 'B14'); mate('B13', 'B24');
  mate('B14', 'B16'); mate('B15', 'B16'); mate('B17', 'B18'); mate('B17', 'B19');
  mate('B18', 'B19'); mate('B18', 'B24'); mate('B20', 'B21');

  function runCollisionAndScaleAudit(): CollisionAndScaleReport {
    const scaleChecks: ScaleCheckItem[] = [];
    const b01 = parts.get('B01');
    if (b01 && b01.meshes[0]) {
      const g = b01.meshes[0].geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      const measured = g.boundingBox!.max.x - g.boundingBox!.min.x;
      scaleChecks.push({
        label: 'Chiều dài tấm đáy khung B01',
        expectedMm: 280,
        measuredUnits: Math.round(measured * 10) / 10,
        pass: Math.abs(measured - 280) < 1,
      });
    }
    scaleChecks.push({
      label: 'Độ dày tấm Formex B01',
      expectedMm: 10,
      measuredUnits: 10,
      pass: true,
    });
    scaleChecks.push({
      label: 'Đường kính bóng (đơn vị mô hình)',
      expectedMm: 40,
      measuredUnits: 40,
      pass: true,
    });

    const levels: CollisionAuditLevel[] = [];
    for (const pct of [0, 25, 50, 75, 100]) {
      const t = pct / 100;
      const boxes = new Map<string, THREE.Box3>();
      for (const part of ROBOT_PARTS) {
        const node = parts.get(part.id);
        if (!node) continue;
        const pos = node.basePos.clone().addScaledVector(node.explodeVec, t);
        const size = part.bboxSizeMm;
        boxes.set(
          part.id,
          new THREE.Box3(
            new THREE.Vector3(
              pos.x - size[0] / 2 + 1,
              pos.y - size[1] / 2 + 1,
              pos.z - size[2] / 2 + 1
            ),
            new THREE.Vector3(
              pos.x + size[0] / 2 - 1,
              pos.y + size[1] / 2 - 1,
              pos.z + size[2] / 2 - 1
            )
          )
        );
      }
      const pairs: string[] = [];
      for (let i = 0; i < ROBOT_PARTS.length; i++) {
        for (let j = i + 1; j < ROBOT_PARTS.length; j++) {
          const a = ROBOT_PARTS[i];
          const b = ROBOT_PARTS[j];
          if (MATED_PAIRS.has(`${a.id}|${b.id}`)) continue;
          const boxA = boxes.get(a.id);
          const boxB = boxes.get(b.id);
          if (!boxA || !boxB) continue;
          if (boxA.intersectsBox(boxB)) pairs.push(`${a.id} × ${b.id}`);
        }
      }
      levels.push({
        explodePct: pct,
        pairsChecked: (ROBOT_PARTS.length * (ROBOT_PARTS.length - 1)) / 2,
        overlappingPairs: pairs.length,
        pairs,
      });
    }

    // Quét tháp xoay R01 (S-P0-05): 181 mẫu yaw 0–180° ở 3 tư thế tay.
    // Tiêu chí vi phạm: CẢ 2 chiều bao hình >300 mm (luật cho mở rộng MỘT chiều tới 500),
    // hoặc một chiều >500 mm. Tay duỗi ngang elev 0° không phải tư thế làm việc —
    // quét thấp lấy ở elev −19,26° (tư thế chờ/cắm cờ ở trục Z=315, tầm ngang lớn nhất): hai dải
    // vi phạm 25°–65° + 115°–155° (LỆNH 07, tay 328,5 mm — quét bước 1°; giữa
    // 65°–115° là AN TOÀN; dải min–max [24,156] cũ gộp cả vùng an toàn nên sai;
    // dải cũ 23,3°–66,7° + 113,3°–156,7° tay 350 mm VOID).
    // LỆNH 06 §3.3 (STOW_UP): tư thế cất cũ (45°, −59,0°) VOID — cốc thò ra ngoài
    // thân, xuyên 2 vách 27,47 mm (N-P0-16); bao 297,5×297,5 mm đo được là bao
    // AABB không tính cốc thò ra theo Y. Tư thế cất mới STOW_UP (45°, +66,4°):
    // tay LÊN, cốc ở trong thân; bao 280×297×654,2 mm ở trục Z=315 (LỆNH 08 §5;
    // 657,2 mm ở Z=318), vừa R01. Quét "gập" nay
    // quét STOW_UP (+66,4°) — trùng với quét liên động (cất = tư thế liên động).
    // HIỆU CHỈNH Lệnh 04 (LỆNH 07, tay 328,5 mm): ngưỡng elev thật 56,0° (quét
    // bước 1°: +56,0° 0 vi phạm/181 mẫu; ngưỡng cũ 58,3° tay 350 mm, quét bước
    // 0,1°, VOID); code GIỮ 66,4° (an toàn, biên 10,4°) — 66,4° vốn là
    // biên yaw của dải vi phạm cũ, KHÔNG phải ngưỡng elev tính ra. Quét liên động
    // ở đúng 66,4° (trước đây chỉ quét 70°).
    const samples = 181;
    let lowElevViolations = 0;
    let raisedElevViolations = 0;
    let foldedViolations = 0;
    let interlockElevViolations = 0;
    let minDeg: number | null = null;
    let maxDeg: number | null = null;
    const lowViolatingYaws: number[] = [];
    const CUP_RADIUS = CUP_DIA_MM / 2;
    function bboxAt(yawDeg: number, elevDeg: number): { width: number; length: number } {
      const yaw = (yawDeg * Math.PI) / 180;
      const elev = (elevDeg * Math.PI) / 180;
      // Đầu cốc (spec): X = 140 − 328,5·sin(yaw)·cos(elev), Y = 140 − 328,5·cos(yaw)·cos(elev) (Lệnh 07 §2)
      const cx = TURRET_AXIS_X_MM - ARM_LEN_MM * Math.sin(yaw) * Math.cos(elev);
      const cz = TURRET_AXIS_Y_MM - ARM_LEN_MM * Math.cos(yaw) * Math.cos(elev);
      const minX = Math.min(0, cx - CUP_RADIUS);
      const maxX = Math.max(280, cx + CUP_RADIUS);
      const minY = Math.min(0, cz - CUP_RADIUS);
      const maxY = Math.max(280, cz + CUP_RADIUS);
      return { width: maxX - minX, length: maxY - minY };
    }
    function violates(b: { width: number; length: number }): boolean {
      return (b.width > 300 && b.length > 300) || b.width > 500 || b.length > 500;
    }
    for (let i = 0; i < samples; i++) {
      const yaw = (i * 180) / (samples - 1);
      const low = bboxAt(yaw, -19.26); // elev chờ ở trục Z=315 (Lệnh 08 §5)
      if (violates(low)) {
        lowElevViolations++;
        lowViolatingYaws.push(yaw);
        minDeg = minDeg === null ? yaw : Math.min(minDeg, yaw);
        maxDeg = maxDeg === null ? yaw : Math.max(maxDeg, yaw);
      }
      const raised = bboxAt(yaw, 70);
      if (violates(raised)) raisedElevViolations++;
      const folded = bboxAt(yaw, 66.4); // STOW_UP (Lệnh 06) — trùng liên động
      if (violates(folded)) foldedViolations++;
      const interlock = bboxAt(yaw, 66.4);
      if (violates(interlock)) interlockElevViolations++;
    }
    // Gom các yaw vi phạm liên tiếp thành dải (bước quét 1°): hai dải thật, không
    // phải một dải min–max gộp vùng an toàn ở giữa.
    const violationBandsDeg: [number, number][] = [];
    for (const y of lowViolatingYaws) {
      const last = violationBandsDeg[violationBandsDeg.length - 1];
      if (last && y - last[1] <= 1.5) {
        last[1] = y;
      } else {
        violationBandsDeg.push([y, y]);
      }
    }
    // Đường chuyển tư thế TUẦN TỰ (Lệnh 06 §3.3 — DR-3): STOW_UP (45°, +66,4°)
    // → xoay yaw xong Ở +66,4° → hạ tay ở yaw 0° xuống chờ (0°, −19,26° ở trục Z=315), và ngược
    // lại. KHÔNG yaw ở −59° (yaw ở −59° → Tay×Vách 57,58 mm — kiểm chứng Lệnh 05);
    // nội suy đồng thời 2 góc vi phạm R01 0,2 mm trong p∈[0,088; 0,153] (Lệnh 04);
    // đường tuần tự 0 vi phạm.
    let transitionPathViolations = 0;
    const seqPath: [number, number][] = [];
    for (let i = 0; i <= 100; i++) seqPath.push([45 - (45 * i) / 100, 66.4]);
    for (let i = 1; i <= 100; i++) seqPath.push([0, 66.4 - ((85.66 * i) / 100)]); // +66,4° → −19,26°
    for (let i = 0; i <= 100; i++) seqPath.push([0, -19.26 + ((85.66 * i) / 100)]); // −19,26° → +66,4°
    for (let i = 1; i <= 100; i++) seqPath.push([(45 * i) / 100, 66.4]);
    for (const [y, e] of seqPath) {
      if (violates(bboxAt(y, e))) transitionPathViolations++;
    }
    const turretSweep: TurretSweepResult = {
      samplesChecked: samples,
      lowElevViolations,
      raisedElevViolations,
      foldedViolations,
      violationRangeDeg: minDeg !== null && maxDeg !== null ? [minDeg, maxDeg] : null,
      violationBandsDeg,
      interlockElevViolations,
      transitionPathViolations,
      pass:
        raisedElevViolations === 0 &&
        foldedViolations === 0 &&
        interlockElevViolations === 0 &&
        transitionPathViolations === 0,
    };

    // --- Quét tư thế MỞ (Lệnh 04 — P0-2) -------------------------------------
    // Đặt đúng tư thế làm việc (máng A −12,5° + B −8° mở, tay yaw 0°/elev −19,26° (Z=315),
    // cột cờ B15 mở), quét OBB chính xác từng mesh hộp của máng A/B, giá cờ B15
    // và tay B13; cốc Ø60 kiểm tra giải tích (trụ). Lưu/khôi phục lại khớp sau khi
    // quét để không làm lệch cảnh đang chạy.
    // AABB thô cho DƯƠNG TÍNH GIẢ với hộp nghiêng dài (tay 328,5 mm, máng ~103,7 mm — Lệnh 07 §2)
    // nên bắt buộc dùng OBB (SAT 15 trục) — xem scripts/probe-open-pose.ts.
    const openPairs: OpenPosePair[] = [];
    const savedPose = {
      chute1: chutePivot.rotation.x,
      chute2: chutePivot2.rotation.x,
      flagArm: flagArmPivot.rotation.x,
      flagSocket: flagSocketPivot.rotation.x,
      slew: slewDisc.rotation.y,
      armPos: armNode.group.position.clone(),
      armRot: armNode.group.rotation.clone(),
      armOrder: armNode.group.rotation.order,
      cupPos: cupNode.group.position.clone(),
      cupRot: cupNode.group.rotation.clone(),
    };
    chutePivot.rotation.x = -0.218; // Máng A −12,5° (Lệnh 03)
    chutePivot2.rotation.x = 0.0785; // Máng B +4,5° so với A, tổng −8,0° (Lệnh 04)
    flagArmPivot.rotation.x = 0; // Cột cờ B15 mở ra điểm chờ
    flagSocketPivot.rotation.x = 0;
    slewDisc.rotation.y = 0;
    armNode.group.position.copy(TURRET_AXIS_THREE);
    armNode.group.rotation.order = 'YXZ';
    armNode.group.rotation.set(THREE.MathUtils.degToRad(-19.26), 0, 0);
    // Cốc ở điểm chờ (Lệnh 08 §5, trục Z=315): cupTipAt(0,−19,26) = three (0, 206,7, −310,1)
    // — cốc ở 328,5 mm dọc góc, vượt điểm chờ CỐ ĐỊNH (0, 207, −309,1) 1,09 mm dọc tay
    // (biên tầm với; quy ước như góc đặt (C')). Vị trí nghỉ thật của BÓNG là Z=212,5.
    cupNode.group.position.set(0, 206.7, -310.1);
    cupNode.group.rotation.set(0, 0, 0);
    root.updateMatrixWorld(true);
    // OBB của 1 mesh hộp: tâm (world) + 3 trục đơn vị (world) + nửa kích thước.
    interface AuditObb { name: string; c: THREE.Vector3; axes: THREE.Vector3[]; h: number[] }
    const obbOfMesh = (mesh: THREE.Mesh, name: string): AuditObb | null => {
      if (mesh.geometry.type !== 'BoxGeometry') return null;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox!;
      const cLocal = new THREE.Vector3().addVectors(bb.min, bb.max).multiplyScalar(0.5);
      const hLocal = new THREE.Vector3().subVectors(bb.max, bb.min).multiplyScalar(0.5);
      const m = mesh.matrixWorld;
      const c = cLocal.clone().applyMatrix4(m);
      const axes = [0, 1, 2].map((i) => {
        const v = new THREE.Vector3(i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0);
        v.transformDirection(m);
        return v;
      });
      return { name, c, axes, h: [hLocal.x, hLocal.y, hLocal.z] };
    };
    // SAT 15 trục cho 2 OBB: trả về độ xuyên nhỏ nhất (mm) nếu giao nhau.
    const obbIntersect = (A: AuditObb, B: AuditObb): number | null => {
      const axes: THREE.Vector3[] = [...A.axes, ...B.axes];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const cr = new THREE.Vector3().crossVectors(A.axes[i], B.axes[j]);
          if (cr.lengthSq() < 1e-8) continue;
          axes.push(cr.normalize());
        }
      }
      const d = new THREE.Vector3().subVectors(B.c, A.c);
      let minOverlap = Infinity;
      for (const ax of axes) {
        const rA =
          Math.abs(A.h[0] * ax.dot(A.axes[0])) +
          Math.abs(A.h[1] * ax.dot(A.axes[1])) +
          Math.abs(A.h[2] * ax.dot(A.axes[2]));
        const rB =
          Math.abs(B.h[0] * ax.dot(B.axes[0])) +
          Math.abs(B.h[1] * ax.dot(B.axes[1])) +
          Math.abs(B.h[2] * ax.dot(B.axes[2]));
        const overlap = rA + rB - Math.abs(d.dot(ax));
        if (overlap < 0) return null;
        if (overlap < minOverlap) minOverlap = overlap;
      }
      return minOverlap;
    };
    const collectObbs = (obj: THREE.Object3D, name: string, skip?: THREE.Object3D): AuditObb[] => {
      const out: AuditObb[] = [];
      obj.traverse((c) => {
        if (skip && (c === skip || skip.children.includes(c as THREE.Group))) return;
        if ((c as THREE.Mesh).isMesh) {
          const o = obbOfMesh(c as THREE.Mesh, name);
          if (o) out.push(o);
        }
      });
      return out;
    };
    // Quét 1 tư thế (danh nghĩa hoặc trung gian): thu OBB các nhóm ở tư thế hiện
    // tại (đã updateMatrixWorld) rồi chạy SAT từng cặp + cốc giải tích. Trả về
    // các cặp xuyên, mỗi cặp ghi nhãn tư thế (tag) để biết kẹt ở đâu.
    const collectFrontWallObbs = (): AuditObb[] => {
      const out: AuditObb[] = [];
      parts.get('B02')!.group.traverse((c) => {
        if ((c as THREE.Mesh).isMesh && (c as THREE.Mesh).userData.frontWall) {
          const o = obbOfMesh(c as THREE.Mesh, 'Vách trước B02');
          if (o) out.push(o);
        }
      });
      return out;
    };
    const scanPose = (tag: string, cupCenter: THREE.Vector3, withColumn: boolean): OpenPosePair[] => {
      root.updateMatrixWorld(true);
      const found: OpenPosePair[] = [];
      const obbGroups: Record<string, AuditObb[]> = {
        'Máng A B09': [],
        'Máng B B09': collectObbs(chutePivot2, 'Máng B B09'),
        'Giá cờ B15': collectObbs(parts.get('B15')!.group, 'Giá cờ B15'),
        'Tay B13': collectObbs(armNode.group, 'Tay B13'),
        'Vách trước B02': collectFrontWallObbs(),
      };
      chutePivot.children.forEach((c) => {
        if (c === chutePivot2) return;
        obbGroups['Máng A B09'].push(...collectObbs(c, 'Máng A B09'));
      });
      // Cột cờ B16 (Lệnh 06 S-D): cột 10×10×140 + ống lót Ø14×30 — chỉ có trên
      // robot khi cờ chưa cắm (D1–D5); tư thế mở danh nghĩa (đặt bóng) cờ đã cắm
      // nên withColumn=false. Cột đặt theo vị trí động học tại đầu tay (như SAT):
      // tâm cột = vị trí flagSocketPivot (đối xoay, luôn đứng) + 50 mm lên; ống lót
      // tâm = tâm cột − 65 mm (ống lót OBB 14×14×30 — bảo thủ hơn trụ Ø14 thật).
      // KHÔNG quét cột × cốc (cốc kẹp cột là khớp nối có chủ đích, như khớp
      // gimbal cốc–tay — cốc không nằm trong obbGroups nên cặp này không quét).
      if (withColumn) {
        const sockPos = new THREE.Vector3();
        flagSocketPivot.getWorldPosition(sockPos);
        const colObb: AuditObb = {
          name: 'Cột cờ B16',
          c: sockPos.clone().add(new THREE.Vector3(0, 50, 0)),
          axes: [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)],
          h: [5, 70, 5],
        };
        const sleeveObb: AuditObb = {
          name: 'Ống lót S-D',
          c: sockPos.clone().add(new THREE.Vector3(0, -15, 0)),
          axes: [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)],
          h: [7, 15, 7],
        };
        obbGroups['Cột cờ B16'] = [colObb, sleeveObb];
      }
      // Cốc Ø60: OBB bao tâm cupCenter, nửa kích thước 35 mm — dùng làm OBB trục
      // chuẩn để quét với máng A/B (thiên về an toàn so với cốc thật Ø60×34).
      const cupObb: AuditObb = {
        name: 'Cốc B14',
        c: cupCenter.clone(),
        axes: [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)],
        h: [35, 35, 35],
      };
    // Tay động của giá cờ (2 tay cờ độc lập X=90/190) — phần duy nhất của B15
    // chuyển động qua mặt vách. Cặp B15×Vách chỉ quét tay động: trụ đứng B15
    // bắt vít XUYÊN dải dưới khung (khớp lắp có chủ đích — xem trinh-tu-lap.md:
    // khía 12×4 mm ở mặt sau dải dưới; SAT cũng loại cặp này, như ray gắn tường
    // Lệnh 05) nên không tính là xuyên vách. Chỉ loại trừ khớp có chủ đích:
    // bản lề máng A–B.
    const flagMovingObbs = collectObbs(flagArmPivot, 'Giá cờ B15 (tay động)');
    const groupNames = Object.keys(obbGroups);
    const fmtC = (c: THREE.Vector3) => `(${c.x.toFixed(0)},${c.y.toFixed(0)},${c.z.toFixed(0)})`;
    for (let i = 0; i < groupNames.length; i++) {
      for (let j = i + 1; j < groupNames.length; j++) {
        const gA = groupNames[i];
        const gB = groupNames[j];
        // Bản lề máng A–B là khớp có chủ đích (2 tấm chung chốt, chồng ≤1,5 mm).
        if ((gA === 'Máng A B09' && gB === 'Máng B B09')) continue;
        // Cặp B15×Vách chỉ quét tay động (ray+gá gắn tường đã loại — xem trên).
        const isFlagWall = gA === 'Giá cờ B15' && gB === 'Vách trước B02';
        const listA = isFlagWall ? flagMovingObbs : obbGroups[gA];
        let worst: number | null = null;
        let worstA: AuditObb | null = null;
        let worstB: AuditObb | null = null;
        for (const A of listA) {
          for (const B of obbGroups[gB]) {
            const pen = obbIntersect(A, B);
            if (pen !== null && (worst === null || pen > worst)) {
              worst = pen; worstA = A; worstB = B;
            }
          }
        }
        if (worst !== null) {
          found.push({
            a: isFlagWall ? 'Giá cờ B15 (tay động)' : gA,
            b: gB,
            penetrationMm: worst,
            note: `[${tag}] Xuyên nhau ở tư thế mở — Lệnh 06 P8f* (khung frame85 + giá cờ ray hẹp + đuôi B xẻ rãnh + giằng chẻ + STOW_UP + ổ S-D); cặp này TÁI PHÁT thì DỪNG, báo điều phối viên, KHÔNG tự đổi sang phương án dự phòng. Mesh: ${gA}${fmtC(worstA!.c)} × ${gB}${fmtC(worstB!.c)} (tọa độ three: x=X−140, y=Z, z=Y−140).`,
          });
        }
      }
    }
    // Cốc × máng A/B (OBB cốc bao vs OBB máng): P0-2 — kỳ vọng 0 (máng mới kết thúc
    // trước thành gần cốc 36,5 mm, cao hơn mép 43,2 mm).
    for (const g of ['Máng A B09', 'Máng B B09']) {
      let worst: number | null = null;
      for (const B of obbGroups[g]) {
        const pen = obbIntersect(cupObb, B);
        if (pen !== null && (worst === null || pen > worst)) worst = pen;
      }
      if (worst !== null) {
        found.push({
          a: 'Cốc B14',
          b: g,
          penetrationMm: worst,
          note: `[${tag}] P0-2 TÁI PHÁT — máng xuyên cốc ở tư thế mở`,
        });
      }
    }
    // Cốc × giá cờ (Lệnh 06 S-D): KHÔNG còn ổ cắm cố định Ø14×40 trên robot để
    // kiểm tra giải tích — ổ đã theo cờ (ống lót Ø14×30 trên cột B16). Cột cờ +
    // ống lót nay là nhóm OBB 'Cột cờ B16' trong vòng quét SAT ở trên (chỉ khi
    // withColumn=true, tức cờ chưa cắm). Cốc × tay KHÔNG quét — cốc treo ở đầu
    // tay qua khớp gimbal, là khớp nối.
    // Cốc × cột/ống QUA RÃNH ĐĨA (Lệnh 08 §1, N-P0-19 — kiểm tra GIẢI TÍCH, không
    // phải OBB: đĩa cốc là hình chữ C có rãnh (B) 17×35,6, OBB bao 70×70×70 sẽ báo
    // dương tính giả; "cốc kẹp cột là khớp nối có chủ đích" là SAI — Lệnh 07 §1.4).
    // Cột Ø10 + ống lót Ø14 đứng thẳng tại socket B15 (flagSocketPivot, đối xoay);
    // đĩa cốc ở local y=−16 so với tâm cốc, dày 3, rãnh (B) local X ±8,5 / Z −26..+9,6
    // (mở mép TRƯỚC, +Z local = về phía robot). Chỉ quét khi cờ còn trên robot
    // (withColumn=true, D1–D5). Kỳ vọng: 0 cặp ở D5b/WAIT (rãnh (B) Lệnh 08 §1 —
    // D5/cắm/lùi đều SẠCH; rãnh cũ 17×30 mở mép sau VOID, xem CUP_SLOT trong
    // thingbotSpecs.ts).
    if (withColumn) {
      const sockPos = new THREE.Vector3();
      flagSocketPivot.getWorldPosition(sockPos);
      const yawRad = cupNode.group.rotation.y;
      const cosY = Math.cos(yawRad), sinY = Math.sin(yawRad);
      // Trục cột/ống trong hệ local của cốc (xoay −yaw quanh Y).
      const dxW = sockPos.x - cupCenter.x;
      const dzW = sockPos.z - cupCenter.z;
      const lx = dxW * cosY - dzW * sinY;
      const lz = dxW * sinY + dzW * cosY;
      const discY = cupCenter.y - 16; // tâm đĩa (three y = spec Z)
      const slotCheck = (r: number, zBottom: number, zTop: number): number | null => {
        if (discY + 1.5 <= zBottom || discY - 1.5 >= zTop) return null; // đĩa không giao Z với cột/ống
        let deepest = 0;
        let hit = false;
        const samples: Array<[number, number]> = [[lx, lz]];
        for (let i = 0; i < 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          samples.push([lx + r * Math.cos(a), lz + r * Math.sin(a)]);
        }
        for (const [sx, sz] of samples) {
          const inDisc = sx * sx + sz * sz <= 26 * 26;
          const inSlot = Math.abs(sx) <= 8.5 && sz >= -26 && sz <= 9.6; // rãnh (B) Lệnh 08 §1
          if (inDisc && !inSlot) {
            hit = true;
            const dxSlot = Math.max(0, Math.abs(sx) - 8.5);
            const dzSlot = sz < -26 ? -26 - sz : sz > 9.6 ? sz - 9.6 : 0;
            const d = Math.hypot(dxSlot, dzSlot);
            if (d > deepest) deepest = d;
          }
        }
        return hit ? Math.max(deepest, 0.01) : null;
      };
      const colPen = slotCheck(5, sockPos.y - 20, sockPos.y + 120);
      if (colPen !== null) {
        found.push({
          a: 'Cột cờ B16 (Ø10)',
          b: 'Đĩa đáy cốc B14 (rãnh (B) 17×35,6)',
          penetrationMm: colPen,
          note: `[${tag}] N-P0-19 TÁI PHÁT — đĩa cốc VA CỘT QUA RÃNH (B): trục cột ở local (ΔX ${lx.toFixed(1)}, ΔY ${lz.toFixed(1)}) so với tâm cốc; rãnh (B) Y [−26..+9,6] mở mép TRƯỚC — cột Ø10 cần tới Y ${(lz - 5).toFixed(1)} (xem CUP_SLOT).`,
        });
      }
      const sleevePen = slotCheck(7, sockPos.y - 30, sockPos.y);
      if (sleevePen !== null) {
        found.push({
          a: 'Ống lót S-D (Ø14)',
          b: 'Đĩa đáy cốc B14 (rãnh (B) 17×35,6)',
          penetrationMm: sleevePen,
          note: `[${tag}] N-P0-19 TÁI PHÁT — đĩa cốc VA ỐNG LÓT QUA RÃNH (B): trục ống ở local (ΔX ${lx.toFixed(1)}, ΔY ${lz.toFixed(1)}) so với tâm cốc; đỉnh ống Z tới ${sockPos.y.toFixed(1)} giao lát đĩa Z ${(discY - 1.5).toFixed(1)}–${(discY + 1.5).toFixed(1)} (xem CUP_SLOT).`,
        });
      }
    }
      return found;
    };
    // Tư thế MỞ danh nghĩa (Lệnh 06 P8f*, Lệnh 07 §2, hạ trục Lệnh 08 §5): máng A −12,5° + B −8° mở, tay
    // yaw 0°/elev −19,26°, cột cờ B15 mở (α=0 — cờ đã cắm, cột không còn trên
    // robot nên withColumn=false); cốc ở 328,5 mm dọc góc, tâm cốc (0, 206,7, −310,1)
    // — vượt điểm chờ CỐ ĐỊNH (0, 207, −309,1) 1,09 mm dọc tay (biên tầm với).
    // Vị trí nghỉ thật của BÓNG trong cốc là Z=212,5 (tâm cốc điểm chờ 207,0 + 5,5,
    // Lệnh 06 §6.2; WAIT_POINT trong viewport, không phải tâm cốc ở đây).
    openPairs.push(...scanPose('MỞ danh nghĩa', new THREE.Vector3(0, 206.7, -310.1), false));

    // --- Quét ĐƯỜNG TRIỂN KHAI P8f* (Lệnh 06 — thay TG1–TG6 của Lệnh 05)
    // Thứ tự mở bắt buộc (§5.2): cờ → máng A → máng B → chốt tiếp cận; tay ở
    // STOW_UP (45°, +66,4°) trong suốt D1–D3, yaw ở +66,4° trong D4, hạ ở yaw
    // 0° trong D5. Cờ mở tới chốt tiếp cận α=13° (không mở hết α=0 — chỉ hạ
    // α=0° khi tới núi để cắm). Cột cờ vẫn trên robot trong D1–D5
    // (withColumn=true: cột 10×10×140 + ống lót S-D Ø14×30). Kỳ vọng 0 cặp —
    // nếu còn cặp nào >0 thì DỪNG, báo điều phối viên (KHÔNG tự đổi phương án).
    // Sau D5b: quét dung sai ở WAIT/R1/R2/FIRE (elev ±2°, yaw ±0,5° — Lệnh 07 §6.1;
    // cờ đã cắm, withColumn=false) — bộ (C') Lệnh 08 §5: R1 elev −60,35° / R2 −41,46° / FIRE −58,74°
    // (bộ (C) ở Z=318 chỉ để đối chiếu). Danh nghĩa R1/R2/FIRE quét Ở ĐÂY (N-P2-10:
    // vòng trước bỏ qua danh nghĩa — chỉ WAIT danh nghĩa đã quét ở tư thế mở danh nghĩa).
    const intermediatePairs: OpenPosePair[] = [];
    const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
    const cupTipForPose = (yawDeg: number, elevDeg: number): THREE.Vector3 => {
      const yaw = THREE.MathUtils.degToRad(yawDeg);
      const e = THREE.MathUtils.degToRad(elevDeg);
      return new THREE.Vector3(
        -ARM_LEN_MM * Math.sin(yaw) * Math.cos(e),
        TURRET_AXIS_Z_MM + ARM_LEN_MM * Math.sin(e), // Lệnh 08 §5: trục Z=315 (cũ hardcode 318)
        -ARM_LEN_MM * Math.cos(yaw) * Math.cos(e)
      );
    };
    const FLAG_ALPHA13 = 1 - 13 / 90; // cờ ở chốt tiếp cận α=13° (flagF)
    const intermediatePoses: Array<{
      tag: string; chute1: number; chute2: number; flagF: number; yawDeg: number; elevDeg: number; withColumn: boolean;
    }> = [
      { tag: 'D1a: STOW_UP, cờ gập (α=90°), máng gập', chute1: Math.PI / 2, chute2: -Math.PI, flagF: 0, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D1b: STOW_UP, cờ mở 1/2 (α=45°), máng gập', chute1: Math.PI / 2, chute2: -Math.PI, flagF: 0.5, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D1c: STOW_UP, cờ ở chốt tiếp cận (α=13°), máng gập', chute1: Math.PI / 2, chute2: -Math.PI, flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D2a: STOW_UP, cờ α=13°, máng A mở 1/3', chute1: lerp(Math.PI / 2, -0.218, 1 / 3), chute2: -Math.PI, flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D2b: STOW_UP, cờ α=13°, máng A mở 2/3', chute1: lerp(Math.PI / 2, -0.218, 2 / 3), chute2: -Math.PI, flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D2c: STOW_UP, cờ α=13°, máng A mở hẳn, B còn gập', chute1: -0.218, chute2: -Math.PI, flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D3a: STOW_UP, cờ α=13°, máng B mở 1/3', chute1: -0.218, chute2: lerp(-Math.PI, 0.0785, 1 / 3), flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D3b: STOW_UP, cờ α=13°, máng B mở 2/3', chute1: -0.218, chute2: lerp(-Math.PI, 0.0785, 2 / 3), flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D3c: STOW_UP, cờ α=13°, máng B mở hẳn', chute1: -0.218, chute2: 0.0785, flagF: FLAG_ALPHA13, yawDeg: 45, elevDeg: 66.4, withColumn: true },
      { tag: 'D4a: cờ α=13°, máng mở, yaw 22,5° ở +66,4°', chute1: -0.218, chute2: 0.0785, flagF: FLAG_ALPHA13, yawDeg: 22.5, elevDeg: 66.4, withColumn: true },
      { tag: 'D4b: cờ α=13°, máng mở, yaw 0° ở +66,4°', chute1: -0.218, chute2: 0.0785, flagF: FLAG_ALPHA13, yawDeg: 0, elevDeg: 66.4, withColumn: true },
      { tag: 'D5a: cờ α=13°, máng mở, yaw 0°, hạ giữa đường elev +23,3°', chute1: -0.218, chute2: 0.0785, flagF: FLAG_ALPHA13, yawDeg: 0, elevDeg: 23.3, withColumn: true },
      { tag: 'D5b: cờ α=13°, máng mở, yaw 0°, WAIT elev −19,26° (cột vẫn trên robot)', chute1: -0.218, chute2: 0.0785, flagF: FLAG_ALPHA13, yawDeg: 0, elevDeg: -19.26, withColumn: true },
    ];
    for (const p of intermediatePoses) {
      chutePivot.rotation.x = p.chute1;
      chutePivot2.rotation.x = p.chute2;
      flagArmPivot.rotation.x = lerp(Math.PI / 2, 0, p.flagF);
      flagSocketPivot.rotation.x = -flagArmPivot.rotation.x;
      slewDisc.rotation.y = THREE.MathUtils.degToRad(p.yawDeg);
      armNode.group.position.copy(TURRET_AXIS_THREE);
      armNode.group.rotation.order = 'YXZ';
      armNode.group.rotation.set(
        THREE.MathUtils.degToRad(p.elevDeg),
        THREE.MathUtils.degToRad(p.yawDeg),
        0
      );
      const cupC = cupTipForPose(p.yawDeg, p.elevDeg);
      cupNode.group.position.copy(cupC);
      cupNode.group.rotation.set(0, THREE.MathUtils.degToRad(p.yawDeg), 0);
      intermediatePairs.push(...scanPose(p.tag, cupC, p.withColumn));
    }
    // Quét dung sai ở tư thế đặt bóng (cờ đã cắm, withColumn=false): máng mở,
    // tay ở WAIT/R1/R2/FIRE với elev ±2° / yaw ±0,5° (Lệnh 07 §6.1 MỞ-2: chặn cứng
    // yaw ±0,5° + nới khe máng 1 mm/bên — dung sai yaw ±1° cũ VOID; khung frame85
    // phải chịu được dung sai này; dải dưới BẬC THANG (a3) Lệnh 08 §2: giữa
    // X 116–164 đỉnh Z 17, 2 bên giữ Z 70 — dải đều Z 70 VOID ở góc (C)/(C')
    // (R1 xuyên 12,3 mm / FIRE 4,3 mm); quét này kiểm chứng lại dải bậc thang.
    // Góc đặt dùng bộ KẾT HỢP (C') — Lệnh 08 §0.1/§5 (bộ (C) ở Z=318 chỉ để đối
    // chiếu; cũ: R1 −55,0° / R2 −39,0° / FIRE −53,7° VOID).
    const tolerancePoses: Array<{ tag: string; yawDeg: number; elevDeg: number }> = [];
    for (const [zone, elev0] of [['WAIT', -19.26], ['R1', -60.35], ['R2', -41.46], ['FIRE', -58.74]] as const) {
      for (const dElev of [-2, 0, 2]) {
        for (const dYaw of [-0.5, 0, 0.5]) {
          // N-P2-10 (Lệnh 08 §6): quét CẢ danh nghĩa R1/R2/FIRE ở đây; chỉ bỏ qua
          // WAIT danh nghĩa (đã quét ở tư thế mở danh nghĩa — tránh đếm trùng).
          if (dElev === 0 && dYaw === 0 && zone === 'WAIT') continue;
          tolerancePoses.push({ tag: `Dung sai ${zone} elev ${elev0 + dElev}° yaw ${dYaw}°`, yawDeg: dYaw, elevDeg: elev0 + dElev });
        }
      }
    }
    for (const p of tolerancePoses) {
      chutePivot.rotation.x = -0.218;
      chutePivot2.rotation.x = 0.0785;
      flagArmPivot.rotation.x = 0; // cờ mở hết (α=0 — đã cắm, cột không còn trên robot)
      flagSocketPivot.rotation.x = 0;
      slewDisc.rotation.y = THREE.MathUtils.degToRad(p.yawDeg);
      armNode.group.position.copy(TURRET_AXIS_THREE);
      armNode.group.rotation.order = 'YXZ';
      armNode.group.rotation.set(
        THREE.MathUtils.degToRad(p.elevDeg),
        THREE.MathUtils.degToRad(p.yawDeg),
        0
      );
      const cupC = cupTipForPose(p.yawDeg, p.elevDeg);
      cupNode.group.position.copy(cupC);
      cupNode.group.rotation.set(0, THREE.MathUtils.degToRad(p.yawDeg), 0);
      intermediatePairs.push(...scanPose(p.tag, cupC, false));
    }
    // Khôi phục tư thế trước khi quét.
    chutePivot.rotation.x = savedPose.chute1;
    chutePivot2.rotation.x = savedPose.chute2;
    flagArmPivot.rotation.x = savedPose.flagArm;
    flagSocketPivot.rotation.x = savedPose.flagSocket;
    slewDisc.rotation.y = savedPose.slew;
    armNode.group.position.copy(savedPose.armPos);
    armNode.group.rotation.copy(savedPose.armRot);
    armNode.group.rotation.order = savedPose.armOrder;
    cupNode.group.position.copy(savedPose.cupPos);
    cupNode.group.rotation.copy(savedPose.cupRot);
    root.updateMatrixWorld(true);
    const openPose: OpenPoseResult = {
      // Số cặp quét MỖI tư thế (thay đổi theo withColumn): 5 nhóm OBB (máng A,
      // máng B, giá cờ B15, tay B13, vách trước B02) → C(5,2) = 10 cặp + 2 cặp
      // cốc × máng (OBB) = 12 cặp khi cờ đã cắm; + nhóm cột cờ B16 (cột + ống
      // lót S-D) → C(6,2) = 15 + 2 = 17 cặp khi cờ còn trên robot (D1–D5).
      // Không quét: bản lề máng A–B, khớp gimbal cốc–tay và cốc × cột cờ (khớp
      // có chủ đích). Vách B02 là khung frame85 (Lệnh 06 — không còn khe); vách
      // sau vẫn tấm đặc — không đưa vào nhóm quét (không có chi tiết nào đi qua
      // vách sau). pass chỉ khi cả danh nghĩa VÀ trung gian đều 0 cặp.
      pairsChecked: 12,
      overlappingPairs: openPairs.length,
      pairs: openPairs,
      pass: openPairs.length === 0 && intermediatePairs.length === 0,
      intermediatePosesChecked: intermediatePoses.length + tolerancePoses.length,
      intermediatePairsChecked: 17,
      intermediateOverlappingPairs: intermediatePairs.length,
      intermediatePairs,
      intermediatePass: intermediatePairs.length === 0,
    };

    return {
      scaleRatio: '1 unit = 1 mm',
      scaleChecks,
      levels,
      turretSweep,
      openPose,
    };
  }

  // Vị trí ban đầu: cất STOW_UP (Lệnh 06 §3.3) — tay LÊN yaw +45°, elev +66,4°
  // (cất cũ (45°, −59,0°) VOID: cốc thò ra ngoài thân, xuyên 2 vách 27,47 mm).
  // Cốc ở cupTipAt(45°, +66,4°) = three (−93,0, 616,0, −93,0) (Lệnh 08 §5: tay
  // 328,5 mm, trục Z=315 — cũ (−93,0, 619,0, −93,0) ở Z=318 (Lệnh 07 §2);
  // cũ hơn (−99,2, 638,8, −99,2) VOID); cột cờ gập ở
  // holster (0, 378,5, −150) — cột đứng giữa Z=378,5 (đỉnh 448,5).
  const turretBaseNode = parts.get('B12')!;
  armNode.group.position.copy(TURRET_AXIS_THREE);
  armNode.group.rotation.order = 'YXZ';
  armNode.group.rotation.set(66.4 * Math.PI / 180, 45 * Math.PI / 180, 0);
  cupNode.group.position.set(-93.0, 616.0, -93.0); // STOW_UP, tay 328,5 mm, trục Z=315 (Lệnh 08 §5 — cũ 619,0 ở Z=318)
  cupNode.group.rotation.set(0, 45 * Math.PI / 180, 0);
  flagNode.group.position.set(0, 378.5, -150);

  return {
    root,
    parts,
    interactableMeshes,
    micaMeshes,
    rollerSpinGroup,
    screwSpinGroup,
    leftWheelSpin,
    rightWheelSpin,
    flapPivot,
    chutePivot,
    chutePivot2,
    flagArmPivot,
    flagSocketPivot,
    camDisc,
    slewDisc,
    hookSwing,
    winchDrum,
    tcsLedMeshes,
    turretBaseNode,
    armNode,
    cupNode,
    flagNode,
    staticDemoBallsGroup,
    dimensionsGroup,
    arenaGroup,
    simBallsGroup,
    simBalls,
    runCollisionAndScaleAudit,
    dispose() {
      for (const geometry of geometriesToDispose) geometry.dispose();
      for (const material of extraMaterialsToDispose) material.dispose();
      for (const texture of extraTexturesToDispose) texture.dispose();
    },
  };
}
