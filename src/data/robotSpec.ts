/**
 * ROBOT SPEC — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * Lệnh Cải Tiến 01 + 02 — Vòng 2. Nguồn số duy nhất: ./thingbotSpecs.ts (§B + §0 + §7).
 * Commit 7e19ee01 lẫn toàn bộ nội dung Bot 1 / Mẫu A (băng nghiêng + tay 2 bậc, 23 mảnh
 * A01..H02) — file này VIẾT LẠI HOÀN TOÀN theo Mẫu B: 24 mảnh B01–B24 (12 CHỐT + 12 CHƯA ĐO).
 * Số "CHƯA ĐO — phải đo thật" để dạng tham số, không chốt số bịa (CG-2).
 */
import {
  BODY,
  DRIVING_RULES_B,
  FLAG,
  OPEN_ITEMS,
  SCREW,
  TRENCH,
  TURRET,
} from './thingbotSpecs';

export type PartCategory =
  | 'laser_formex'
  | 'laser_mica'
  | 'petg_3d'
  | 'screw'
  | 'turret_arm'
  | 'motor_drive'
  | 'electronics'
  | 'flag'
  | 'climb';

export type PartVerificationStatus = 'CHỐT' | 'CHƯA ĐO';

export type RobotPose = 'stowed' | 'exploded' | 'flag' | 'reach_r2';

export interface LaserHoleSpec {
  label: string;
  x: number; // local mm from front-left (0,0)
  y: number;
  diameter: number; // mm (3.2 for M3)
}

export interface LaserCutoutSpec {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LaserPlateDrawingSpec {
  partId: string;
  code: string;
  name: string;
  status: PartVerificationStatus;
  material: 'Formex 10 mm' | 'Mica trong 5 mm' | 'Formex 5–10 mm';
  thicknessMm: number;
  widthMm: number;
  heightMm: number;
  toleranceMm: string;
  originNote: string;
  matingNote: string;
  parametricWarning?: string;
  holes: LaserHoleSpec[];
  cutouts: LaserCutoutSpec[];
}

export interface RobotPartSpec {
  id: string;
  code: string;
  groupName: string;
  name: string;
  shapeDesc: string;
  category: PartCategory;
  status: PartVerificationStatus;
  material: string;
  thicknessMm?: number;
  dimensionsMm: string;
  parametricNote?: string;
  blockingTests: string[];
  /** Spec coordinate center (X, Y, Z) in mm. 1 unit = 1 mm */
  assembledCenter: [number, number, number];
  /** Collision-free linear explode vector (dx, dy, dz) in mm at 100% */
  explodeVector: [number, number, number];
  /** Axis-aligned local envelope [sx, sy, sz] in mm for collision audit */
  bboxSizeMm: [number, number, number];
  colorSwatch: string;
  colorLabel: string;
  assemblyStep: number;
  fasteners: string;
  notes: string;
  isLaserFlat?: boolean;
  isPetg3d?: boolean;
  stlPrintSpec?: string;
}

export interface AssemblyStepSpec {
  step: number;
  stage: string;
  title: string;
  partIds: string[];
  fasteners: string;
  tool: string;
  check: string;
  jamWarning: string;
}

export interface R01AuditRow {
  poseId: string;
  poseName: string;
  datum: string;
  widthX: number;
  lengthY: number;
  worstCaseLenY: number;
  heightZ: number;
  limitSummary: string;
  marginMm: number;
  worstMarginMm: number;
  status: 'ĐẠT' | 'CÓ ĐIỀU KIỆN' | 'VI PHẠM';
  note: string;
}

export interface PortBudgetRow {
  port: string;
  partRef: string;
  device: string;
  modelType: string;
  task: string;
  status: string;
}

export interface ArmMassRow {
  partCode: string;
  name: string;
  estMassG: number;
  cogFromShoulderMm: number;
  torqueKgCmAtHoriz: number;
  measureNote: string;
}

export interface ElectronicsCogRow {
  partCode: string;
  name: string;
  coordMm: string;
  estMassG: number;
  status: PartVerificationStatus;
  purpose: string;
}

export interface BomItem {
  code: string;
  partRefs: string;
  name: string;
  spec: string;
  material: string;
  unit: string;
  qty: number;
  /** null = "chưa có giá" (CG-5: không tự chốt tổng tuyệt đối khi còn món chưa có giá) */
  unitPriceVnd: number | null;
  source: string;
}

export interface BenchTestRow {
  code: string;
  title: string;
  methodAndTool: string;
  passCriterion: string;
  blockedParts: string;
  cadStatus: string;
  benchStatus: string;
}

export interface DrivingRuleItem {
  id: string;
  title: string;
  rule: string;
}

export interface ChangeLogEntry {
  item: string;
  v1Value: string;
  v2Value: string;
  reason: string;
}

export interface MaterialLegendItem {
  key: string;
  label: string;
  swatch: string;
  border?: string;
}

/** EXACT 1 unit = 1 mm scale (CG-2 / P1-06 verified) */
export const MM_SCALE = 1.0;

/** Horizontal origin shift: Chassis X 0..280 (center 140), Y 0..280 (center 140), Z 0 = floor */
export const ROBOT_CENTER_X = 140;
export const ROBOT_CENTER_Y = 140;

/** Tháp xoay Mẫu B — xem thingbotSpecs.ts (O-1 TÍNH LẠI Lệnh 08 §5, K5): trục (140, 140, Z=315), cửa sổ mới Z ≤ 318,27 mm (cận dưới cũ 315,3 VOID); bộ góc (C') R1 −60,35° / R2 −41,46° / FIRE −58,74°. */
export const TURRET_AXIS_X_MM = TURRET.axisX;
export const TURRET_AXIS_Y_MM = TURRET.axisY;
export const TURRET_AXIS_Z_MM = TURRET.axisZMm;
export const ARM_LEN_MM = TURRET.armLengthMm;
export const ARM_EFF_MAX_MM = TURRET.armEffectiveMaxMm;
export const CUP_DIA_MM = TURRET.cupDiaMm;
export const SCREW_DIA_MM = SCREW.diaMm;
export const SCREW_TUBE_DIA_MM = SCREW.tubeDiaMm;
export const SCREW_TUBE_H_MM = SCREW.tubeHeightMm;
export const SCREW_PITCH_MM = SCREW.pitchMm;
export const SCREW_RPM_REQUIRED = SCREW.rpmRequired;
/** Tỉ số đai M3 (Lệnh 05 §3 / Lệnh 06 §6.4 — tham số tự do, chờ bench B-2 đo puli thật). */
export const SCREW_BELT_RATIO_M3 = SCREW.beltRatioM3;
/** Tốc độ vít tải trong sim (Lệnh 06 §6.4 — KHÔNG hardcode 13,96 rad/s nữa): TT có tải
 * đầu dưới 120 rpm (dải 120–160, xem SCREW) × beltRatioM3 1,25 = 150 rpm = 15,71 rad/s
 * (2,67 s/bóng, biên 12% trên tiêu chí K-B2 133,3 rpm). Bench B-2 xác nhận có tải. */
export const SCREW_SPEED_RAD_S = (120 * SCREW.beltRatioM3 * 2 * Math.PI) / 60;
export const TRAY_Z_MM = 300;

/** Cao độ rãnh thật (CAD TiFa) — chung §B.3/§8.1, lấy từ thingbotSpecs (một nguồn sự thật). */
export const TRENCH_SPECS = TRENCH;

/**
 * Convert CAD coordinate (mm) -> Three.js world coordinate (mm, 1 unit = 1 mm)
 * Spec: X=0..280 (left->right from rear), Y=0..280 (0=front, 280=rear), Z=0 (floor->up)
 * Three.js: +X = right, +Y = up (Z_spec), +Z = rear (Y_spec - 140)
 */
export function specToThree(sx: number, sy: number, sz: number): [number, number, number] {
  return [(sx - ROBOT_CENTER_X) * MM_SCALE, sz * MM_SCALE, (sy - ROBOT_CENTER_Y) * MM_SCALE];
}

export function vecSpecToThree(dx: number, dy: number, dz: number): [number, number, number] {
  return [dx * MM_SCALE, dz * MM_SCALE, dy * MM_SCALE];
}

export const MATERIAL_LEGEND: MaterialLegendItem[] = [
  { key: 'formex', label: 'Formex 10 mm (cắt laser)', swatch: '#8fd1a6' },
  { key: 'mica', label: 'Mica trong 5 mm (cắt laser)', swatch: '#7dd3fc', border: '#0284c7' },
  { key: 'petg', label: 'In 3D PETG (STL)', swatch: '#ea6c1e' },
  { key: 'screw', label: 'Vít tải Ø50 / ống Ø56 (PETG + mica)', swatch: '#334155' },
  { key: 'tt', label: 'Động cơ TT 1:48 (M1–M4)', swatch: '#eab308' },
  { key: 'mg996r', label: 'Servo MG996R tháp/tay (S1–S2)', swatch: '#1e3a8a' },
  { key: 'sg90', label: 'Servo SG90 cốc/nắp (S3–S5)', swatch: '#2563eb' },
  { key: 'pcb', label: 'Mạch ThingBot / Pin 2S 18650', swatch: '#15803d' },
];

/**
 * EXACT 24 PARTS — LỆNH CẢI TIẾN 02 §1 (MỘT NGUỒN SỰ THẬT)
 * 12 CHỐT: B01, B02, B04, B05, B07 (miệng scoop), B08, B09 (Z + 2 ngăn), B12 (góc ±180°),
 *           B13, B14, B16, B21
 * 12 CHƯA ĐO: B03 (vị trí trục tháp), B06, B10, B11, B15, B17, B18, B19, B20 (kích thước mạch),
 *           B22, B23 (tỉ số đai), B24 (loại S1 + stall)
 * (Một mảnh trong nhóm CHỐT vẫn có thể có phần chưa đo — ví dụ B07 phần còn lại, B09 tọa độ
 * khay, B12 loại S1 + cao độ trục, B13 khối lượng tay — phần chưa đo ghi rõ, không giấu.)
 */
export const ROBOT_PARTS: RobotPartSpec[] = [
  // === 1.1. KHUNG THÂN + GẦM (B01–B03) ===
  {
    id: 'B01',
    code: 'B01',
    groupName: '1.1 Khung thân',
    name: 'Tấm đáy khung thân (280×280)',
    shapeDesc: 'Tấm phẳng chữ nhật bo cạnh (không cạnh sắc RC01), 4 lỗ M3 góc + lỗ gá TT + hốc bánh âm',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm, cắt laser, bo cạnh',
    thicknessMm: 10,
    dimensionsMm: '280 × 280 × 10 (Z 10–20; ±0,5 mm)',
    blockingTests: ['V-3'],
    assembledCenter: [140, 140, 15],
    explodeVector: [0, 0, -165],
    bboxSizeMm: [280, 280, 10],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 1,
    fasteners: '16× vít M3×16 + đai ốc M3 + vòng đệm',
    notes: 'Gốc tọa độ (0,0) tại góc trước-trái tấm. Khoét 2 hốc bánh âm để giữ tổng rộng ≤280 mm theo R01.',
    isLaserFlat: true,
  },
  {
    id: 'B02',
    code: 'B02',
    groupName: '1.1 Khung thân',
    name: 'Vách thân / thành bao — vách TRƯỚC thành khung frame85 (Lệnh 06)',
    shapeDesc: 'Vách trước thành KHUNG frame85 (2 vách hông + dải dưới); vách sau/trái/phải tấm đặc; vách hông trái có lỗ/khe ôm ống vít Ø56',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm, cắt laser',
    thicknessMm: 10,
    dimensionsMm: 'Cao 450 mm (thu gọn); vách trước frame85: 2 vách hông X 0–76 / 204–280 suốt cao + dải dưới BẬC THANG (Lệnh 08 §2, N-P0-22): 2 đoạn bên X 76–116 / 164–204 × Z 15–70 (40×55) + đoạn giữa X 116–164 × Z 15–17 (48×2, đỉnh CHỐT Z 17 — SAT Z=315 0 cặp; dải đều 128×55 Z 70 cũ VOID ở (C)/(C\')); vách hông trái ôm ống vít sát hông trái, trong bao 280 mm',
    blockingTests: ['V-3'],
    assembledCenter: [140, 140, 235],
    explodeVector: [-210, 0, 0],
    bboxSizeMm: [280, 280, 440],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 1,
    fasteners: '12× vít M3×16 + đai ốc M3',
    notes: 'LỆNH 06 §1 (P8f*): vách TRƯỚC thành khung frame85 — 2 vách hông X 0–76 / 204–280 + dải dưới X 76–204 × Z 15–70 (CHỐT Z 70 theo audit TS 02/12/2026: dải Z 85 còn Tay×Vách 2,82 mm ở R1 dung sai elev ±2°, vi phạm yêu cầu 0 cặp §1.2 dòng 59); BỎ mảnh giữa-dưới (Z 15–245) và mảnh giữa-trên (Z 306–455); KHÔNG còn khe vách. Vách hông trái khoét lỗ/khe ôm ống vít tải B04 Ø56. Không khoan lỗ trục cố định cho tới khi đo thật TT (V-3). Trụ B15 bắt vít xuyên dải dưới khung — cắt khía 12×4 mm ở mặt sau dải dưới (xem trinh-tu-lap.md).',
    isLaserFlat: true,
  },
  {
    id: 'B03',
    code: 'B03',
    groupName: '1.1 Khung thân',
    name: 'Tấm nóc / sàn đỡ tháp + khay (280×280)',
    shapeDesc: 'Tấm phẳng ngang ở cao độ đỡ tháp; lỗ trục tháp ở vị trí tham số',
    category: 'laser_formex',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm, cắt laser',
    thicknessMm: 10,
    dimensionsMm: '280 × 280 × 10 ở cao độ đỡ tháp (vị trí trục tháp THAM SỐ — xem dưới)',
    parametricNote:
      'O-1 TÍNH LẠI (Lệnh 08 §5, K5): trục (140, 140, Z=315) — cửa sổ mới Z ≤ 318,27 mm (chặn bởi cờ/chờ: dy 309,08 mm; R1 Z ≤ 320,79; R2 Z ≤ 346,77; cận dưới cũ 315,3 VOID — cận dưới nay là cơ khí: cột B12 177 mm, đế Z 150). Cửa sổ cũ [315,3; 320,8] + Z=318 tính cho tay 350 mm — VOID. Hai giới hạn Lệnh 02 §2.3 (≤221,8; ≤276,6) KHÔNG áp dụng (giả định cốc hạ tới miệng lỗ Z=160 — tiền đề sai; tư thế đó vi phạm R01, mép cốc 514,5 mm). Trục chốt theo tính toán; còn chờ đo V-29 (tâm lỗ danh nghĩa 204,5 mm — nếu lỗ thật lệch quá 17,5 mm thì tính lại d và Z). Bản vẽ để CHỜ ĐO V-29 — CHƯA CẮT.',
    blockingTests: ['V-29'],
    assembledCenter: [140, 140, 440],
    explodeVector: [0, 0, 155],
    bboxSizeMm: [280, 280, 10],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Xanh lá Formex',
    assemblyStep: 2,
    fasteners: '12× vít M3×16 vào vách B02',
    notes: 'Lỗ trục tháp để tham số trong mô hình (không khoan cố định theo số chưa đo).',
    isLaserFlat: true,
  },

  // === 1.2. CỤM HÚT + VÍT TẢI ĐỨNG (B04–B08, B23) ===
  {
    id: 'B04',
    code: 'B04',
    groupName: '1.2 Vít tải đứng',
    name: 'Ống vít tải (Ø56 trong, cao 300)',
    shapeDesc: 'Ống tròn đứng trong suốt để nhìn bóng, đặt sát hông trái, trong bao 280 mm',
    category: 'laser_mica',
    status: 'CHỐT',
    material: 'Mica 5 mm (ống trong suốt) hoặc PETG in 3D',
    thicknessMm: 5,
    dimensionsMm: 'Ø56 mm (trong) × cao 300 mm (sàn → Z~300)',
    blockingTests: ['K-B2', 'T8'],
    assembledCenter: [28, 140, 150],
    explodeVector: [-190, 0, 60],
    bboxSizeMm: [56, 56, 300],
    colorSwatch: '#7dd3fc',
    colorLabel: 'Mica trong 5 mm',
    assemblyStep: 5,
    fasteners: '6× vít M3×12 vào vách B02 + đai ôm ống',
    notes: 'Ống trong suốt để lái nhìn bóng xoắn ốc đi lên. Khe hở vít–ống 3 mm/bên. LÁ MỘT CHIỀU CHỐNG TỤT (T8, Lệnh 03): 13 lá PETG 0,5 mm trong thành ống, cách nhau 22,5 mm (nửa bước vít), xếp xoắn theo bước vít — bóng đi lên gạt lá ép sát thành, bóng tụt bị lá kẹp lại; tụt tối đa 22,5 mm < 45 mm.',
    isLaserFlat: true,
  },
  {
    id: 'B05',
    code: 'B05',
    groupName: '1.2 Vít tải đứng',
    name: 'Vít tải — trục xoắn ốc đứng (Ø50, bước 45)',
    shapeDesc: 'Ren xoắn nâng bóng: Ø50, bước vít ~45 mm, góc nâng ren 16,0°, cao ~300 mm',
    category: 'screw',
    status: 'CHỐT',
    material: 'PETG in 3D (hoặc nhựa tiện)',
    dimensionsMm: 'Ø50 × bước 45 mm × cao ~300 mm · Góc nâng 16,0° · Khe vít–ống 3 mm/bên',
    blockingTests: ['K-B2', 'T8'],
    assembledCenter: [28, 140, 150],
    explodeVector: [0, 0, 210],
    bboxSizeMm: [50, 50, 300],
    colorSwatch: '#334155',
    colorLabel: 'Vít tải PETG',
    assemblyStep: 5,
    fasteners: 'Lắp trên trục B06, dẫn động bởi đai chung M3 (B23)',
    notes:
      'Nâng 300 mm cần 6,67 vòng/bóng → để ≤3 s/bóng (K-B2) vít phải quay ≥133,3 rpm. TT không tải 200 rpm; có tải 120–160 rpm — SÁT tiêu chí, đầu dưới TRƯỢT (F-B2). Góc nâng 16,0° → bóng lăn ngược 1,93 m/s² khi vít dừng (F-B1). Lệnh 03 thêm 13 lá một chiều trong ống B04 (T8): dừng giữa chừng tụt tối đa 22,5 mm < 45 mm — vẫn giữ kỷ luật chạy vít liên tục khi có thể (DR-2).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 vít xoắn Ø50×300, bước 45 mm · PETG wall 1,6 mm, infill 50%',
  },
  {
    id: 'B06',
    code: 'B06',
    groupName: '1.2 Vít tải đứng',
    name: 'Trục vít + ổ đỡ trên/dưới',
    shapeDesc: 'Trục tròn + ổ đỡ trên/dưới giữ vít tải quay trơn, không lắc ngang >0,5 mm',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'Trục thép/nhôm + ổ đỡ PETG in 3D',
    dimensionsMm: 'Ø trục, chiều dài trục, vị trí ổ đỡ: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: phụ thuộc động cơ TT thật V-3 + tỉ số đai M3 (B23). Cách đo: đo trục TT thật + ổ đỡ có sẵn; tiêu chí: trục quay trơn, không lắc ngang >0,5 mm. Để tham số trong mô hình.',
    blockingTests: ['V-3'],
    assembledCenter: [28, 140, 150],
    explodeVector: [190, 0, 120],
    bboxSizeMm: [30, 30, 320],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Trục thép + ổ PETG',
    assemblyStep: 5,
    fasteners: '2× ổ bi/bạc lót + 2× vít hãm M3×8',
    notes: 'Không cắt gá trục theo số ước — đo trục TT thật trước (CG-2).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 ổ đỡ PETG · infill 50% (chờ đo Ø trục theo V-3)',
  },
  {
    id: 'B07',
    code: 'B07',
    groupName: '1.2 Hút hông',
    name: 'Scoop hút hông + con lăn cao su (miệng 120 mm)',
    shapeDesc: 'Máng scoop cong + con lăn tròn ngang hông trái, miệng rộng ~120 mm, sát sàn, khe ~5 mm',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Scoop: Formex 10 mm / mica 5 mm; con lăn: cao su (Ø chưa chốt)',
    thicknessMm: 10,
    dimensionsMm: 'Miệng scoop rộng ~120 mm, sát sàn, khe ~5 mm · Con lăn quay cuốn bóng vào (M3 chung đai với vít tải)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (phần còn lại): chiều dài/rộng scoop, vị trí dọc hông trái, đường kính con lăn (S-P1-11). Cách đo: thử scoop thật với đống bóng, đo miệng hút vừa 1 bóng/lượt; tiêu chí: 10/10 bóng vào cửa, 0 kẹt. Để tham số.',
    blockingTests: ['V-3'],
    assembledCenter: [14, 140, 25],
    explodeVector: [0, -210, 0],
    bboxSizeMm: [40, 120, 50],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Formex + cao su',
    assemblyStep: 6,
    fasteners: '4× vít M3×16 + 2× vít M3×30 (M3)',
    notes:
      'Khâu 1 chuỗi Mẫu B: con lăn M3 quay cuốn bóng Ø40 từ sàn qua khe ~5 mm vào cửa vít tải B08. Robot dẫn động vi sai không đi ngang được — phải có thao tác quay/áp hông vào đống bóng (S-P1-11).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 lõi con lăn PETG (chờ chốt Ø theo thử scoop thật)',
  },
  {
    id: 'B08',
    code: 'B08',
    groupName: '1.2 Vít tải đứng',
    name: 'Cửa vào vít tải (~55 mm) + cửa xả sự cố',
    shapeDesc: 'Khe cửa chữ nhật ở chân ống + nắp xả mở được bằng tay để lấy bóng kẹt',
    category: 'laser_mica',
    status: 'CHỐT',
    material: 'Mica 5 mm (nắp xả)',
    thicknessMm: 5,
    dimensionsMm: 'Cửa vào rộng ~55 mm (chỉ vừa 1 bóng Ø40, hở 15 mm) · Nắp xả ≥60 mm để lấy bóng Ø40 ra',
    blockingTests: ['K-B2'],
    assembledCenter: [28, 140, 25],
    explodeVector: [-160, -160, -60],
    bboxSizeMm: [60, 60, 50],
    colorSwatch: '#7dd3fc',
    colorLabel: 'Mica trong 5 mm',
    assemblyStep: 5,
    fasteners: '2× vít M3×10 (bản lề nắp xả) + chốt cài',
    notes:
      'Cửa vào ~55 mm chỉ cho 1 bóng vào mỗi nhịp (2 bóng xếp dọc vẫn lọt — giảm bằng đai chung M3 đồng bộ nhịp + cửa xả sự cố chân ống, R-B1).',
    isLaserFlat: true,
  },
  {
    id: 'B23',
    code: 'B23',
    groupName: '1.2 Vít tải đứng',
    name: 'Đai chung M3 (con lăn hút + vít tải) + 2 puli',
    shapeDesc: 'Dây đai + 2 puli nối con lăn hút B07 với trục vít B06, đồng bộ nhịp cấp–nâng',
    category: 'motor_drive',
    status: 'CHƯA ĐO',
    material: 'Đai cao su + puli PETG/nhôm',
    dimensionsMm: 'Tỉ số truyền đai: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: tỉ số cố định theo bước vít 45 mm; phải đo tốc độ vít có tải thật K-B2 trước. Nếu vít có tải <133 rpm thì báo lại đội ý tưởng, không tự sửa tỉ số. Tỉ số đai M3 mục tiêu 1,25:1 (Lệnh 05 §5 / Lệnh 06 §6.4 — beltRatioM3=1,25 đã nối vào code sim, tốc độ vít 15,71 rad/s ở 120 rpm; bench B-2 xác nhận có tải trước khi chốt). Để tham số.',
    blockingTests: ['K-B2'],
    assembledCenter: [20, 140, 150],
    explodeVector: [-220, 0, 100],
    bboxSizeMm: [20, 280, 300],
    colorSwatch: '#eab308',
    colorLabel: 'Đai cao su + puli',
    assemblyStep: 6,
    fasteners: '2× puli + đai khép kín + ốc căng đai M3',
    notes:
      'M3 chung đai giải phóng đúng 1 cổng TT (M4 dành cho tời leo), đồng thời khóa nhịp hút–nâng thành một tốc độ duy nhất nên bóng vào vít cách nhịp, giảm nguy cơ 2 bóng chui cùng lúc.',
  },

  // === 1.3. CỤM CHỜ + PHÂN LOẠI (B09–B11) ===
  {
    id: 'B09',
    code: 'B09',
    groupName: '1.3 Khay chờ',
    name: 'Khay chờ 2 ngăn + máng trượt gập (Z~300)',
    shapeDesc: 'Hộp chữ nhật 2 ngăn, mỗi ngăn 1 bóng; máng trượt gập đưa bóng ra điểm chờ mặt trước',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm / mica 5 mm',
    thicknessMm: 10,
    dimensionsMm: 'Cao độ Z~300 mm · 2 ngăn, mỗi ngăn 1 bóng Ø40 (ngăn rộng ~44 mm, hở 2 mm/bên)',
    parametricNote:
      'O-2 ĐÃ CHỐT HƯỚNG CHÍNH (Lệnh 03) + HÌNH HỌC MỚI Lệnh 04: tay 328,5 mm (Lệnh 07 §2 — cũ 350 mm) KHÔNG với tới điểm nào trên thân ở Z~300, nên khay dùng MÁNG TRƯỢT GẬP 2 đoạn đưa bóng ra điểm chờ (Y=-169,2, Z=207,0) ở mặt trước: đoạn A 81,9 mm dốc 12,5° trong thân (mép khay Y=80, Z=295 → bản lề mặt trước Y=0, Z=277,3) + đoạn B 107,0 mm dốc 8° (gập nhẹ 4,5° so với A; Lệnh 07 §2 + §12 — cũ 123,2 mm VOID) → đầu máng (Y=-106,0, Z=262,4), cao hơn mép cốc mới (Z=224) 38,4 mm. Bóng lăn + bay vào cốc đang chờ ở điểm chờ; thử lăn vật lý Lệnh 07 làm lại: 10/10 danh nghĩa + 50/50 Monte Carlo ±10 mm (hở mép nhỏ nhất 0,3 mm — BIÊN MỎNG, bench M-1/M-2 quyết định cuối). LỆNH 06 §3.1: tấm máng xẻ 2 rãnh X 118–130 / 150–162 cho ray tay B13 đi qua — máng A xẻ SUỐT 81,9 mm; máng B xẻ rãnh TOÀN CHIỀU DÀI tới s=107,0 mm (Lệnh 07 §2 + §12 — cũ s=123,2 mm VOID; đuôi đặc cũ s=70–123,2 đâm ray tay 13,13 mm ở elev −13,8° — VOID). CHƯA ĐO: kích thước máng thật + thử lăn bóng thật 10/10.',
    blockingTests: ['K-B3', 'K-B5'],
    assembledCenter: [90, 140, 310],
    explodeVector: [0, 175, 175],
    bboxSizeMm: [140, 120, 60],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Formex + Mica',
    assemblyStep: 7,
    fasteners: '10× vít M3×14 + 2× bản lề máng gập',
    notes:
      'Cửa ra vít tải → ngăn qua nắp lật S4 (B10). Máng trượt gập 2 đoạn (HƯỚNG CHÍNH ĐÃ DUYỆT, Lệnh 03; HÌNH HỌC MỚI Lệnh 04): khi cất thì gập sát mặt trước (không tính vào R01 cất); khi thi đấu thì mở ra — đoạn A 81,9 mm dốc 12,5° trong thân + đoạn B 107,0 mm dốc 8° ngoài thân (Lệnh 07 §2 + §12 — cũ 123,2 mm VOID); bóng lăn từ khay qua máng tới đầu máng (Y=-106,0, Z=262,4), rơi vào cốc đón ở điểm chờ mới (Y=-169,2, Z=207,0). Dốc 12,5° ĐỀU trên cả quãng là SAI (cần 451 mm chạy, chỉ có 329 mm) — đã sửa thành 2 đoạn (Lệnh 03). Bóng tới đầu máng 0,676 m/s, hở mép 5,5 mm; thử lăn vật lý Lệnh 07: 10/10 danh nghĩa + 50/50 Monte Carlo ±10 mm.',
    isLaserFlat: true,
  },
  {
    id: 'B10',
    code: 'B10',
    groupName: '1.3 Khay chờ',
    name: 'Nắp lật phân luồng S4 (2 vị trí)',
    shapeDesc: 'Tấm gạt 2 vị trí sau cửa ra vít tải, gạt bóng sang ngăn cam hoặc ngăn xanh',
    category: 'petg_3d',
    status: 'CHƯA ĐO',
    material: 'PETG in 3D',
    dimensionsMm: 'Kích thước tấm gạt, góc gạt, vị trí trục lật: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: phụ thuộc kích thước khay B09 thật; thử với bóng thật 10 lần/màu. Nếu đọc lỗi thì mặc định gạt sang ngăn cam (sai vị trí −3đ còn hơn kẹt chuỗi, R-B2). Để tham số.',
    blockingTests: ['K-B3'],
    assembledCenter: [90, 140, 300],
    explodeVector: [195, 55, 225],
    bboxSizeMm: [60, 50, 40],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Nắp lật PETG',
    assemblyStep: 7,
    fasteners: '1× vít servo M2×8 + chốt bản lề M3',
    notes: 'Khâu phân loại: gạt bóng xanh sang ngăn trái, bóng cam sang ngăn phải theo kết quả đọc TCS3200 (B11).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 tấm gạt PETG (chờ chốt kích thước theo khay B09 thật)',
  },
  {
    id: 'B11',
    code: 'B11',
    groupName: '1.3 Khay chờ',
    name: 'Cảm biến màu TCS3200 + giá cảm biến ở cửa ra vít tải',
    shapeDesc: 'Mạch cảm biến + giá đỡ PETG đặt ở cửa ra vít tải; điểm đọc là điểm bóng DỪNG thật trong khay',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Mạch TCS3200 (mua sẵn); giá: PETG in 3D',
    dimensionsMm: 'Khoảng cách đọc + thời gian ổn định: CHƯA ĐO — phải đo thật (xem dưới)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (K-B3): đọc khi bóng dừng trong khay, ánh sáng sân; thử cả khi vít tải đang chạy; tiêu chí đúng ≥9/10 mỗi màu. KHÔNG đọc trên bóng đang bị vít đẩy. Để tham số.',
    blockingTests: ['K-B3'],
    assembledCenter: [60, 140, 320],
    explodeVector: [-185, -35, 225],
    bboxSizeMm: [50, 50, 40],
    colorSwatch: '#2563eb',
    colorLabel: 'TCS3200 + giá PETG',
    assemblyStep: 7,
    fasteners: '4× vít M3×10 (TCS3200)',
    notes:
      'Điểm đọc màu phải là điểm bóng DỪNG thật ở cửa ra vít tải (không đọc trên bóng đang bị vít đẩy — §B.6 điều kiện 3). Giữ bóng khi dừng đã có lá một chiều trong ống B04 (T8, Lệnh 03) — nếu K-B3 trượt thì kiểm tra lá/khe hở trước, chỉ xem xét thêm cửa dừng ở cửa ra khi lá không giữ được.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 giá cảm biến PETG (chờ đo khoảng cách đọc K-B3)',
  },

  // === 1.4. CỤM THÁP XOAY + TAY + CỐC NHẢ (B12–B14) ===
  {
    id: 'B12',
    code: 'B12',
    groupName: '1.4 Tháp xoay',
    name: 'Tháp xoay (đế slew S1, ±180°)',
    shapeDesc: 'Đế xoay tròn + vòng bi xoay; trục tháp ở tâm thân, cột tháp 177 mm lên tới trục tay Z=315 (Lệnh 08 §5 — cũ 180 mm tới Z=318)',
    category: 'turret_arm',
    status: 'CHỐT',
    material: 'Đế nhôm/PETG + vòng bi thép',
    dimensionsMm: 'Xoay ±180° (tổng 360°) · Trục tháp (140, 140, Z=315 — O-1 tính lại, Lệnh 08 §5) · Cột tháp 177 mm (đáy Z 150 → đỉnh Z 327)',
    parametricNote:
      'O-1 TÍNH LẠI (Lệnh 08 §5, K5): cao độ trục tháp chốt 315 mm (cửa sổ mới Z ≤ 318,27 mm: cờ/chờ Z ≤ 318,27; R1 Z ≤ 320,79; R2 Z ≤ 346,77; cận dưới cũ 315,3 VOID). Cột tháp 177 mm (đáy Z 150 → đỉnh Z 327 = 315+12). Hai giới hạn Lệnh 02 §2.3 (≤221,8; ≤276,6) KHÔNG áp dụng (giả định cốc hạ tới miệng lỗ Z=160 — tiền đề sai). Loại servo S1 chưa chốt (180°/360°/bánh răng 2:1, O-4 — cần V-9 + M-m). Tháp quét vi phạm R01 ở hai dải 23,3°–66,7° + 113,3°–156,7° nếu xoay khi tay ở elev làm việc (quét bước 0,1° Lệnh 04; Lệnh 02 ghi 23,6°–66,4° — khớp trong sai số làm tròn; giữa 66,7°–113,3° an toàn) — liên động DR-3.',
    blockingTests: ['V-29', 'V-9'],
    assembledCenter: [140, 140, 240],
    explodeVector: [0, 0, 275],
    bboxSizeMm: [90, 90, 200],
    colorSwatch: '#1e3a8a',
    colorLabel: 'Đế slew + MG996R S1',
    assemblyStep: 8,
    fasteners: '8× vít M3×14 (đế slew) + 4× vít M3×12 (S1)',
    notes:
      'O-1 TÍNH LẠI (Lệnh 08 §5, K5): giới hạn ≤221,8 mm (Lệnh 02 §2.3) giả định cốc hạ tới miệng lỗ ngay tâm lỗ — tiền đề sai (thiết kế kẹp GIỮA cột: cốc ở Z=200, chỉ đầu cột xuống Z=160/130) và tư thế đó vi phạm R01 (mép cốc 514,5 mm). Cửa sổ mới Z ≤ 318,27 mm, chốt trục 315 mm (cột tháp 177 mm). Cửa sổ cũ [315,3; 320,8] + Z=318 tính cho tay 350 mm — VOID. Còn chờ đo V-29 xác nhận tâm lỗ danh nghĩa 204,5 mm.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 đế tháp PETG/nhôm (chờ chốt cao độ trục + loại S1)',
  },
  {
    id: 'B13',
    code: 'B13',
    groupName: '1.4 Tháp xoay',
    name: 'Tay 1 bậc (S2) — thanh tay thẳng 328,5 mm (Lệnh 07 §2)',
    shapeDesc: 'Thanh tay thẳng 1 đoạn, tiết diện hộp (không thanh dẹt), góc làm việc 0–85° so với phương ngang',
    category: 'turret_arm',
    status: 'CHỐT',
    material: 'Nhôm hộp / Formex 10 mm (tiết diện hộp)',
    thicknessMm: 10,
    dimensionsMm: 'Dài 328,5 mm (Lệnh 07 §2 — cũ 350 mm VOID: bao D5 520 mm > R01 500 mm) · Góc làm việc 0–85° · Tay hiệu dụng 328,5 mm (bao trường hợp xấu 498,5 mm, biên 1,5 mm)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (khối lượng tay + cốc): cân thật để tính mô-men S2 theo tải làm việc, không theo stall (G-P1-05, O-4). Ước tính lập kế hoạch: tay ~150 g; mô-men ngang ~5,5 kg·cm (bóng) / ~7,5 kg·cm (cờ) VƯỢT 3,76 kg·cm (40% stall MG996R) — S2 nhiều khả năng cần giảm tốc ≥2:1.',
    blockingTests: ['V-29', 'M-m', 'K-B5'],
    assembledCenter: [75, 75, 172],
    explodeVector: [0, -210, 275],
    bboxSizeMm: [140, 140, 300],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Tay 328,5 mm',
    assemblyStep: 9,
    fasteners: '4× vít M3×12 vào đĩa nhôm 25T MG996R S2',
    notes:
      'Tầm với ngang tối đa khỏi mép thân ≤200 mm (cắm cờ / đặt bóng rãnh ngoài). Tư thế cất STOW_UP (Lệnh 06 §3.3): tay LÊN yaw +45°, elev +66,4°, cốc ở trong thân — bao cất 280×297×654,2 mm ở trục Z=315 (Lệnh 08 §5; 657,2 mm ở Z=318; Lệnh 07 §7: số cũ 655,7 thiếu boss đầu Ø28 1,5 mm; bao cất CÓ đế Ø42 là 280×311×654,2 mm ở Z=315 — VI PHẠM R01, đế đã BỎ theo Lệnh 07 §3). Cất cũ (45°, −59,0°) VOID: cốc thò ra ngoài thân, xuyên 2 vách 27,47 mm (N-P0-16). LỆNH 06 §3.2: giằng tay CHẺ thành 2 mảnh 4×8×80, mỗi mảnh trên 1 ray (aZ −150) — giằng ngang 30 mm cũ đâm dải máng giữa 5,28/5,03 mm ở elev −9,8° (VOID).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 thanh tay hộp 328,5 mm (Lệnh 07 §2) · PETG wall 1,2 mm, infill 35% (~150 g ước tính)',
  },
  {
    id: 'B14',
    code: 'B14',
    groupName: '1.4 Tháp xoay',
    name: 'Cốc nhả S3 (Ø~60 mm, gimbal tự giữ thăng bằng)',
    shapeDesc: 'Cốc tròn hở miệng ôm bóng Ø40; khớp gimbal giữ cốc luôn đứng khi tay nghiêng 0–85°',
    category: 'turret_arm',
    status: 'CHỐT',
    material: 'PETG in 3D',
    dimensionsMm: 'Ø~60 mm (rộng hơn bóng 20 mm, tha sai số ±10 mm) · Gắn GIMBAL (không gắn cứng — xem dưới)',
    parametricNote:
      'GHI RÕ THEO LỆNH 02 §2.5: cốc GIMBAL tự giữ thăng bằng (không gắn cứng). Nếu gắn cứng, ở góc tay cao cốc nghiêng gần thẳng đứng → bóng rơi khỏi cốc trước khi tới rãnh (F-B3). Thử mang bóng tay nâng 0→85°, 10/10 không rơi. Cao độ thả: ≤30 mm trên đáy rãnh (đặt, không thả rơi).',
    blockingTests: ['K-B5'],
    assembledCenter: [10, 10, 30],
    explodeVector: [0, -320, 415],
    bboxSizeMm: [60, 60, 50],
    colorSwatch: '#ea6c1e',
    colorLabel: 'Cốc nhả Ø60 + gimbal',
    assemblyStep: 9,
    fasteners: '1× trục gimbal M3 + 2× vít M2×10 (S3)',
    notes:
      'Cốc gắp 1 bóng từ điểm chờ (mágn trượt B09), ôm chắc không rơi khi tay nâng/hạ; nhả bóng xanh đúng rãnh R1/R2 (tha sai số ±10 mm), bóng cam đúng Khu Chữa Cháy. Tâm cốc khi cắm cờ ở 187–190 mm ngoài mặt trước (cửa sổ rộng 3 mm — đo theo mép cốc thì tổng dài 497–500 mm, biên chỉ 0–3 mm). Đĩa đáy cốc có rãnh (B) 17×35,6 mm mở mép TRƯỚC (Y −26..+9,60 — Lệnh 08 §1, N-P0-19 đóng ở mức mô hình; rãnh cũ 17×30 mở mép sau VOID).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 cốc Ø60 + khớp gimbal · PETG infill 35%',
  },

  // === 1.5. GIÁ GIỮ CỜ + CỜ (B15–B16) ===
  {
    id: 'B15',
    code: 'B15',
    groupName: '1.5 Cờ thi đấu',
    name: 'Giá cờ gập — 2 ray hẹp + khối bản lề + trụ (Lệnh 06, P8f*)',
    shapeDesc: 'Giá cờ ở mặt trước: 2 ray hẹp 12 mm + 2 khối bản lề Z 140–153 + 2 trụ Z 0–140 gắn từ đáy + 2 tay cờ độc lập 178,5 mm; mở ra đưa cột cờ tới (Y=-183,9, Z=240,1) — trục cột lệch +4,6 mm so với đầu tay do α=13° (Lệnh 08 §1: điểm chờ cốc mới Y=-169,2, cách trục cột 14,7 mm — xem CUP_SLOT, rãnh (B) mở mép TRƯỚC, N-P0-19 đóng ở mức mô hình); KHÔNG thanh ngang, KHÔNG ổ cắm cố định (S-D)',
    category: 'laser_formex',
    status: 'CHỐT',
    material: 'Formex 10 mm / PETG in 3D',
    dimensionsMm: 'Ray 12 mm (X 84–96 / 184–196) · Khối bản lề 12×28×13 (X 84–96 / 184–196, Y −14–14, Z 140–153 — đỉnh Z 153) · Trụ 12×8×140 (X 84–96 / 184–196, Y 6–14, Z 0–140) · Tay cờ 12×6×178,5 ở X=90/190 · Chốt bản lề Ø3 ở (X 90/190, Y −10, Z 150)',
    parametricNote:
      'LỆNH 06 §2 (P8f*): 2 ray hẹp 12 mm (X 84–96 / 184–196), NGẮN, KHÔNG thanh ngang; 2 tay cờ độc lập X=90/190 (12×6×178,5), giữ cột bằng rãnh V dẫn lỏng (khe 0,5–1 mm) ở Z ~150 — rãnh V là chi tiết vật lý chờ thử thật CG-2 (SAT đặt cột theo vị trí động học tại đầu tay). Khối bản lề PETG Z 140–153 (đỉnh PHẢI Z 153 — Z 155 còn chạm đuôi máng 0,93 mm); trụ Formex Z 0–140 gắn từ đáy (không gắn vách — vách đã thành khung). Bản lề (Y=-10, Z=150); mở ra cột đứng ở (140, -183,9), giữa cột Z=240,1 (đáy 170,2 · đỉnh 310,2) — LỆNH 07: "giữa cột Z=200" là khi ĐÃ CẮM, không phải khi mở; cốc KHÔNG kẹp cột (cờ do rãnh V + C-clip giữ — Lệnh 07 §1.4). Gập lên cột đứng ở mặt trước, giữa cột Z=378,5 (đỉnh 448,5). Ổ cắm theo S-D (§4): ống lót Ø14×30 trên cột cờ B16 — robot KHÔNG còn ổ cố định. CHƯA ĐO: thử 2 tay độc lập giữ/thả cột Ø10 20 lần + võng trụ ≤1 mm (CG-2).',
    blockingTests: ['V-29'],
    assembledCenter: [140, 10, 230],
    explodeVector: [0, -260, 200],
    bboxSizeMm: [120, 30, 180],
    colorSwatch: '#8fd1a6',
    colorLabel: 'Giá cờ gập',
    assemblyStep: 10,
    fasteners: '2× chốt bản lề Ø3 + 2× vít M3 + ke góc (trụ→đáy, trụ→khối bản lề) + kẹp C-clip mềm 0,29 N (S-D)',
    notes:
      'Bước lấy cờ vào timeline lượt 4 (120–160 s): tay tháp lấy cờ từ giá như thế nào, mất bao nhiêu giây — trình diễn trong mô phỏng (từ lúc gắp cờ tới khi ấn cờ thẳng đứng vào lỗ Ø45, cờ đứng vững nghiêng ≤45° sau khi nhả). Thứ tự mở bắt buộc (Lệnh 06 §5.2): cờ → máng A → máng B → chốt tiếp cận α=13°. LỆNH 08 §4 (N-P1-22): sửa gốc local trong buildRobot.ts — local z = Y−10 (trụ +0 / khối −10 / chốt −20; assembledCenter [140,10,230] vốn đã đúng, lỗi chỉ ở local).',
    isLaserFlat: true,
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 khối bản lề PETG Z 140–153 + ống lót S-D Ø14×30 (B16) + kẹp C-clip PETG (xem danh-muc-stl.md)',
  },
  {
    id: 'B16',
    code: 'B16',
    groupName: '1.5 Cờ thi đấu',
    name: 'Cột cờ Ø10 + Lá cờ 2:3 (KHÔNG đế — Lệnh 07 §3 bỏ đế Ø42)',
    shapeDesc: 'Cột tròn Ø10 cao 140 mm, lá Quốc kỳ 90×60 mm (2:3), đế tròn vừa lỗ Ø45 sâu 30 mm CAD',
    category: 'flag',
    status: 'CHỐT',
    material: 'Cột nhựa/gỗ Ø10 + vải/giấy cờ đỏ sao vàng (KHÔNG đế — Lệnh 07 §3: bỏ đế Ø42, chỉ còn cột + ống lót Ø14)',
    dimensionsMm: `Cột Ø10 × 140 (luật 120–150) · Cờ 90×60 · Lỗ Ø45, sâu ${FLAG.holeDepthCadMm} mm CAD / ${FLAG.holeDepthRuleMm} mm luật`,
    parametricNote:
      'CHƯA ĐO (sâu lỗ thật): cờ do rãnh V + C-clip trên giá B15 giữ — cốc KHÔNG kẹp cột (Lệnh 07 §1.4 — "cốc kẹp cột" là SAI hình học); khi cắm, đáy cột Z=130, đỉnh Z=270. Đế Ø42 ĐÃ BỎ (Lệnh 07 §3, N-P0-21 — nghiêng sau nhả ~7,4°, luật cho 45°; bench C-9 20 lần quyết). Sâu lỗ 30 mm CAD vs 45 mm luật — chờ V-29 & T2. LỆNH 06 §4 (S-D): ống lót PETG Ø14 (ngoài) × Ø10,5 (trong) × 30 mm gắn CHẶT vào chân cột (ép nóng + keo hoặc 1 vít M2 xuyên) — THUỘC VỀ LÁ CỜ, đi theo cờ khi cắm; ống lót spans Z 120–150 khi cắm, ôm đáy cột 10 mm (Z 120–130); chui vào miệng lỗ Ø45 cùng cột. Gắn chặt: thử kéo 5 N không tuột (trước thi). Rãnh V trên 2 tay cờ chỉ dẫn lỏng (khe 0,5–1 mm); kẹp C-clip mềm 0,29 N. Trình bày cờ KÈM ống lót ở R02 (R04).',
    blockingTests: ['V-29', 'T2'],
    assembledCenter: [140, -10, 230],
    explodeVector: [225, -45, 220],
    bboxSizeMm: [100, 20, 160],
    colorSwatch: '#dc2626',
    colorLabel: 'Cờ đỏ sao vàng',
    assemblyStep: 10,
    fasteners: 'Ống lót S-D Ø14×30 gắn chặt vào cột (keo + vít M2) · Rãnh V dẫn lỏng trên 2 tay cờ B15 + C-clip mềm 0,29 N giữ cột (cốc B14 KHÔNG kẹp cột — Lệnh 07 §1.4)',
    notes:
      'FAQ Câu 40: cờ nạp sẵn KHÔNG tính vào R01 lúc cất. Cờ cắm ở lượt 4 (120–160 s): tay tháp lấy cờ từ giá B15 rồi ấn thẳng đứng vào lỗ Ø45; sau khi cắm đứng vững, nghiêng ≤45°. Chốt tiếp cận α=13° (đáy cột Z 170,2 mm) khi lái tới núi; tới núi mới hạ α=0° để cắm (Lệnh 06 §5.1). Robot lùi → cột tuột khỏi rãnh V, ống lót đi theo cờ.',
  },

  // === 1.6. CỤM LEO (B17–B19) — HOÃN LEO, nhánh dự phòng, KHÔNG DÙNG ở 220đ (O-3) ===
  {
    id: 'B17',
    code: 'B17',
    groupName: '1.6 Cụm leo',
    name: 'Móc leo thụ động gập sát thân (họng ~30 mm)',
    shapeDesc: 'Móc hình móc câu gập sát thân; khi leo giơ lên móc qua thanh thang Ø20 ở cao 657,4 mm',
    category: 'climb',
    status: 'CHƯA ĐO',
    material: 'Thép/nhôm (móc chịu tải ~3 kg)',
    dimensionsMm: 'Chiều dài móc, hành trình, vị trí móc trên thân: CHƯA CÓ SỐ NÀO — chưa đo, để tham số',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (O-3, S-P0-07): móc phải vươn từ đỉnh robot 450 mm lên xà 657,4 mm: tối thiểu 207,4 mm + phần qua ống Ø20. Móc lên tới thanh bằng gì CHƯA MÔ TẢ (lò xo bị cấm RC04, servo hết cổng trừ S5 dự phòng, tay đòn cơ khí chưa vẽ). Đỉnh móc khi giơ tới ~667 mm; đỉnh khi treo ~697 mm (<850, biên ~150 mm). HOẶC hoãn leo theo phép thử T4.',
    blockingTests: ['K-B4', 'K-B6', 'T4'],
    assembledCenter: [140, 260, 430],
    explodeVector: [0, 220, 180],
    bboxSizeMm: [40, 30, 60],
    colorSwatch: '#94a3b8',
    colorLabel: 'Móc thép (chưa đo)',
    assemblyStep: 11,
    fasteners: '1× trục móc M3 + chốt hãm (KHÔNG dùng chốt pawl — đã fail 2 lần ở v3)',
    notes:
      'Bỏ tên "càng giữ leo chống lật SG90" (sai brief — U2-B2-P0-09). Móc thụ động gập sát thân + tời vít vô tận M4 tự khóa. Thử móc lên thanh thật, treo 30 s không trượt/tuột (K-B6). HOÃN LEO — nhánh dự phòng, không dùng ở 220đ.',
  },
  {
    id: 'B18',
    code: 'B18',
    groupName: '1.6 Cụm leo',
    name: 'Tời leo vít vô tận M4 + trống tời (thông số ren CHƯA ĐO)',
    shapeDesc: 'Vít vô tận + bánh vít + trống cuốn cáp; tự khóa khi ngắt điện, không dùng chốt pawl',
    category: 'climb',
    status: 'CHƯA ĐO',
    material: 'Thép (vít/bánh vít), nhôm (trống)',
    dimensionsMm: 'Thông số ren đầy đủ: CHƯA ĐO — phải đo thật (góc nâng, tỉ số, mô-đun)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (O-3, F-B0, G-P0-01): không có góc nâng, tỉ số, mô-đun nào → không tính được tự khóa, không kết luận được. Cửa sổ lực–tốc độ KHÔNG CÓ NGHIỆM với số hiện tại (cần ≥18,8:1 để đủ lực; leo 650 mm trong 20 s chỉ cho phép ≤6,4:1; ở 7,35:1 leo mất 22,8 s chưa kể móc + di chuyển). Leo ĐÃ HOÃN (ông chủ quyết, Lệnh 03 — nhánh 220đ); móc/tời chỉ là phương án dự phòng. Quay lại leo chỉ khi T4 ĐẠT và ông chủ quyết lại — không tự sửa timeline.',
    blockingTests: ['K-B4', 'T4'],
    assembledCenter: [140, 140, 420],
    explodeVector: [180, 180, 180],
    bboxSizeMm: [80, 80, 60],
    colorSwatch: '#94a3b8',
    colorLabel: 'Tời vít vô tận (chưa đo)',
    assemblyStep: 11,
    fasteners: '4× vít M3×14 (vỏ tời) + 2× vít M3×30 (M4)',
    notes:
      'Tự khóa khi ngắt điện phải chứng minh bằng phép thử T4 (treo tải thật 30 s không tụt). Không dùng chốt pawl (đã fail 2 lần ở v3). Trống tời r=10 mm (tham số). HOÃN LEO — nhánh dự phòng, không dùng ở 220đ.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 bánh vít + trống tời (chờ đo thông số ren thật)',
  },
  {
    id: 'B19',
    code: 'B19',
    groupName: '1.6 Cụm leo',
    name: 'Cáp tời + ròng rọc dẫn cáp',
    shapeDesc: 'Cáp thép + ròng rọc dẫn từ trống tời B18 lên móc B17',
    category: 'climb',
    status: 'CHƯA ĐO',
    material: 'Cáp thép; ròng rọc PETG/nhôm',
    dimensionsMm: 'Đường kính ròng rọc, góc ôm cáp, vật liệu móc, hình dạng móc: CHƯA ĐO — phải đo thật',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (F-B5): không tính được lực giữ cáp theo công thức capstan khi chưa có số. Tiêu chí: móc thử lên thanh thật, treo 30 s không trượt/tuột (K-B4/K-B6). Để tham số.',
    blockingTests: ['K-B4', 'K-B6', 'T4'],
    assembledCenter: [140, 200, 450],
    explodeVector: [-180, 180, 120],
    bboxSizeMm: [40, 120, 40],
    colorSwatch: '#94a3b8',
    colorLabel: 'Cáp thép + ròng rọc',
    assemblyStep: 11,
    fasteners: '1× kẹp cáp M3 + ốc căng cáp',
    notes: 'Cáp nối trống tời B18 với móc B17 qua ròng rọc dẫn. Kiểm tra cáp không cạ vào tháp xoay khi tời kéo. HOÃN LEO — nhánh dự phòng, không dùng ở 220đ.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 ròng rọc dẫn cáp (chờ đo Ø thật)',
  },

  // === 1.7. ĐIỆN + TRUYỀN ĐỘNG + BÁNH XE (B20–B22, B24) ===
  {
    id: 'B20',
    code: 'B20',
    groupName: '1.7 Điện tử & Pin',
    name: 'Mạch ThingBot + Gá rãnh trượt ±15 mm',
    shapeDesc: 'Bo mạch ThingBot + đầu nhận PS2 đặt trên gá rãnh trượt điều chỉnh ±15 mm',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Mạch ThingBot mua Thing Edges + gá rãnh Mica/PETG (STL)',
    dimensionsMm: 'Rãnh chỉnh ±15 mm · Tọa độ lắp (X=140, Y=215, Z=178) — mạch chưa đo V-1',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: kích thước & vị trí lỗ mạch ThingBot thật chưa đo (V-1) → TUYỆT ĐỐI không khoan lỗ cố định, dùng rãnh trượt ±15 mm (§7.2).',
    blockingTests: ['V-1', 'M-m'],
    assembledCenter: [140, 215, 178],
    explodeVector: [0, 225, 115],
    bboxSizeMm: [110, 86, 24],
    colorSwatch: '#15803d',
    colorLabel: 'Mạch ThingBot',
    assemblyStep: 4,
    fasteners: '4× trụ đồng M3×12 + 4× vít M3×8 trượt trong rãnh',
    notes:
      'Đặt phía sau ở Z=178 mm hỗ trợ cân bằng trọng tâm CoG (G-P2-06); nối đủ M1–M4, S1–S5, TCS3200, PS2. Vị trí pin/mạch ghi tọa độ vào bản vẽ.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 khung gá rãnh trượt ±15 mm · PETG infill 30% (chờ đo V-1)',
  },
  {
    id: 'B21',
    code: 'B21',
    groupName: '1.7 Điện tử & Pin',
    name: 'Pin 2S (2×18650 ≤9V) + Khay pin PETG',
    shapeDesc: 'Khay PETG giữ chắc 2 cell 18650 nối tiếp (cấm hàn trực tiếp cực pin RE03)',
    category: 'electronics',
    status: 'CHỐT',
    material: 'Khay PETG (STL) + 2 cell 18650 chuẩn Ø18×65 + công tắc',
    dimensionsMm: 'Cell chuẩn Ø18×65 · Tọa độ khay (X=140, Y=230, Z=56) — đo cell & cân M-m',
    parametricNote:
      'CHƯA ĐO (phần cell thật): Ø18×65 là số chuẩn cell (phải đo lại cell thật có mạch bảo vệ hay không) và tinh chỉnh tọa độ Y sau khi cân CoG thật (M-m, G-P2-06).',
    blockingTests: ['M-m'],
    assembledCenter: [140, 230, 56],
    explodeVector: [0, 120, -125],
    bboxSizeMm: [78, 44, 24],
    colorSwatch: '#166534',
    colorLabel: 'Pin 2S 18650',
    assemblyStep: 4,
    fasteners: '2× vít M3×10 vào tấm đáy B01 + dây rút an toàn',
    notes: 'Đúng 2 cell 18650 nối tiếp (≤9 V danh định), trong khay/gá chắc chắn, cấm hàn dây trực tiếp vào cực pin, không thay pin trong trận. Đặt thấp sát đáy B01 (Z=56) và lùi sau (Y=230) để hạ CoG.',
    isPetg3d: true,
    stlPrintSpec: 'SL: 1 khay giữ pin 2S · PETG infill 35% (đo cell thật trước khi in)',
  },
  {
    id: 'B22',
    code: 'B22',
    groupName: '1.7 Điện tử & Pin',
    name: '2 bộ Bánh dẫn động nhựa + Động cơ TT (M1/M2) + Gá TT',
    shapeDesc: '2 bộ trái/phải gồm bánh nhựa (cấm gai cứng RC01), TT Thing Edges và gá giữ TT',
    category: 'motor_drive',
    status: 'CHƯA ĐO',
    material: 'Bánh nhựa Ø~65 (cấm gai cứng RC01) + 2× TT M1/M2 + Gá PETG (STL)',
    dimensionsMm: '2 bộ (M1/M2) · Kích thước TT (tham khảo cũ 70×22×18), Ø bánh & Y chưa đo',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT: kích thước TT thật (V-3), vị trí bánh theo Y ảnh hưởng mép trước tì chân núi (S-P2-02), bán kính quay đầu / wheelbase-track (S-P2-03) và ma sát EVA–bánh xe M-μ1 (≥0,30) đều chưa đo.',
    blockingTests: ['V-3', 'M-μ1', 'K-B6'],
    assembledCenter: [140, 208, 32],
    explodeVector: [0, 160, -90],
    bboxSizeMm: [272, 70, 65],
    colorSwatch: '#eab308',
    colorLabel: 'Bánh nhựa + TT M1/M2',
    assemblyStep: 3,
    fasteners: '4× vít M3×30 + 2× vít M3×10 khóa trục TT',
    notes:
      'Mép ngoài 2 bánh đặt âm trong hốc đáy B01 (tổng rộng ≤280 mm). Đúng 4 TT tối đa (M1/M2 chạy, M3 hút+vít, M4 tời). Không cắt gá TT theo số 70×22×18 cũ trước khi đo V-3. LỆNH 08 §4 (N-P1-23): sửa gốc local trong buildRobot.ts — bánh ∓120/+0,5/+0; M1/M2 ∓84/0/+0; thụ động trước (0,−23,−168), sau (0,−23,+32) (assembledCenter [140,208,32] vốn đã đúng, lỗi chỉ ở local).',
    isPetg3d: true,
    stlPrintSpec: 'SL: 2 gá giữ TT M1/M2 · PETG infill 45% (chờ đo TT thật V-3)',
  },
  {
    id: 'B24',
    code: 'B24',
    groupName: '1.7 Điện tử & Pin',
    name: 'Servo S1/S2/S3/S4/S5 (S5 cam ĐÃ DUYỆT 19:11 02/12/2026 — Lệnh 07 §4) — 5 servo tối đa',
    shapeDesc: 'Nhóm servo: S1 slew tháp, S2 tay 1 bậc, S3 cốc nhả, S4 nắp lật, S5 cam ĐÃ DUYỆT (bộ nhân cam 4 nấc Ø45×3, Lệnh 07 §4 — SG90 trên gá deck (200, 60, 440), chỉ kéo chốt nhả; CẤM lái trực tiếp cờ)',
    category: 'electronics',
    status: 'CHƯA ĐO',
    material: 'Servo SG90/MG996R (mua sẵn)',
    dimensionsMm: 'Bảng cổng §B.4: S1 ±180°, S2 0–85°, S3 cốc nhả, S4 nắp lật, S5 cam ĐÃ DUYỆT (bộ nhân cam 4 nấc Ø45×3, Lệnh 07 §4)',
    parametricNote:
      'CHƯA ĐO — PHẢI ĐO THẬT (O-4): loại servo từng cổng (đặc biệt S1: 180° hay 360° hay bánh răng 2:1) và kích thước thật servo (V-9: stall + kích thước thật SG90/MG996R, kiểm tra 180°/360°; tiêu chí stall MG996R ≥9,4 kg·cm, ghi số thật). Không tự thêm cổng/cảm biến/công tắc — S5 chỉ dùng khi đội ý tưởng đồng ý; mọi thay đổi linh kiện điện tử phải báo BTC phê duyệt (RE05). S5 làm bộ nhân cam 4 nấc **ĐÃ ĐƯỢC DUYỆT 19:11 (Lệnh 07 §4)** — chế tạo đĩa cam Ø45×3 + gá S5 (200, 60, 440) + 4 chốt nhả + 3 lò xo xoắn + cáp; S5 chỉ kéo chốt nhả (~0,03–0,115 kg·cm), CẤM lái trực tiếp cờ (0,85 > 0,72 kg·cm).',
    blockingTests: ['V-9'],
    assembledCenter: [140, 140, 300],
    explodeVector: [220, 0, 220],
    bboxSizeMm: [120, 120, 120],
    colorSwatch: '#1e3a8a',
    colorLabel: 'Servo S1–S5',
    assemblyStep: 8,
    fasteners: '8× vít M3×14 (S1/S2) + 4× vít M2×8 (S3/S4)',
    notes:
      'Trong mô hình 3D: thân S1 đặt ở đế tháp B12, thân S4 ở khay B09; thân S2 gắn trên tay B13, thân S3 gắn trên cốc B14 (bấm vào tay/cốc vẫn hiện B24). S5 ĐÃ DUYỆT (Lệnh 07 §4): SG90 + đĩa cam Ø45×3 + gá deck (200, 60, 440) + 4 chốt nhả + 3 lò xo xoắn + cáp (xem CAM_S5 trong thingbotSpecs.ts); dùng S5 phải BÁO BTC theo RE05 lúc nộp.',
  },
];

export const PARTS_BY_ID: Record<string, RobotPartSpec> = Object.fromEntries(
  ROBOT_PARTS.map((p) => [p.id, p])
);

export const PART_STATUS_SUMMARY = {
  total: ROBOT_PARTS.length,
  chot: ROBOT_PARTS.filter((p) => p.status === 'CHỐT').length,
  chuaDo: ROBOT_PARTS.filter((p) => p.status === 'CHƯA ĐO').length,
};

/**
 * 8 LASER-CUT FLAT PLATE DRAWINGS (§4.1 — CG-3)
 * Origin (0,0) = front-left corner of each plate, unit = mm, tolerance ±0,5 mm.
 * Plates with status 'CHƯA ĐO' carry explicit "CHỜ ĐO THẬT — CHƯA CẮT" banners!
 */
export const LASER_PLATE_DRAWINGS: LaserPlateDrawingSpec[] = [
  {
    partId: 'B01',
    code: 'B01',
    name: 'Tấm đáy khung chính',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái tấm; mặt trên hướng lên trong khung',
    matingNote: 'Bắt vách B02 (M3×16), tấm nóc B03, khay pin B21, bánh B22, máng B09.',
    cutouts: [
      { label: 'Hốc bánh trái B22', x: 0, y: 173, w: 38, h: 70 },
      { label: 'Hốc bánh phải B22', x: 242, y: 173, w: 38, h: 70 },
      { label: 'Khe ống vít B04', x: 0, y: 112, w: 56, h: 56 },
    ],
    holes: [
      { label: 'B02-FL', x: 14, y: 14, diameter: 3.2 },
      { label: 'B02-FR', x: 266, y: 14, diameter: 3.2 },
      { label: 'B02-RL', x: 14, y: 266, diameter: 3.2 },
      { label: 'B02-RR', x: 266, y: 266, diameter: 3.2 },
      { label: 'B21-1', x: 115, y: 230, diameter: 3.2 },
      { label: 'B21-2', x: 165, y: 230, diameter: 3.2 },
      { label: 'B22-L', x: 52, y: 208, diameter: 3.2 },
      { label: 'B22-R', x: 228, y: 208, diameter: 3.2 },
    ],
  },
  {
    partId: 'B02',
    code: 'B02',
    name: 'Vách TRƯỚC — khung frame85 (3 mảnh: 2 vách hông + dải dưới)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 440,
    toleranceMm: '±0,5 mm',
    originNote: 'LỆNH 06 §1: vách trước thành KHUNG frame85 — 2 vách hông X 0–76 / 204–280 (76×440, suốt cao) + dải dưới X 76–204 × Z 15–70 (128×55 — CHỐT Z 70 theo audit TS 02/12/2026). Gốc (0,0) góc trước-dưới; cắt 3 mảnh (vách sau/trái/phải vẫn tấm đặc 280×440 như cũ).',
    matingNote: 'Bắt vào B01 & B03; vách hông trái khoét lỗ ôm ống vít B04 Ø56. Dải dưới: trụ B15 bắt vít xuyên — cắt khía 12×4 mm ở mặt sau dải (2 chỗ, X 84–96 / 184–196).',
    cutouts: [
      { label: 'Lỗ ôm ống vít B04 Ø56 (vách trái)', x: 112, y: 0, w: 56, h: 300 },
      { label: 'Khoảng trống khung frame85 (X 76–204 × Z 85–455 — KHÔNG có tấm)', x: 76, y: 85, w: 128, h: 370 },
    ],
    holes: [
      { label: 'Đáy-1', x: 50, y: 12, diameter: 3.2 },
      { label: 'Đáy-2', x: 150, y: 12, diameter: 3.2 },
      { label: 'Đáy-3', x: 250, y: 12, diameter: 3.2 },
      { label: 'Nắp-1', x: 50, y: 428, diameter: 3.2 },
      { label: 'Nắp-2', x: 150, y: 428, diameter: 3.2 },
      { label: 'Nắp-3', x: 250, y: 428, diameter: 3.2 },
    ],
  },
  {
    partId: 'B03',
    code: 'B03',
    name: 'Tấm nóc / sàn đỡ tháp + khay',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái tấm; lỗ trục tháp để tham số',
    matingNote: 'Bắt vào 4 vách B02; đỡ đế tháp B12 + khay B09.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Vị trí lỗ trục tháp chờ đo V-29 (O-1 tính lại Lệnh 08 §5: trục 315 mm; còn chờ V-29 xác nhận tâm lỗ 204,5 mm).',
    cutouts: [],
    holes: [
      { label: 'B02-FL', x: 14, y: 14, diameter: 3.2 },
      { label: 'B02-FR', x: 266, y: 14, diameter: 3.2 },
      { label: 'B02-RL', x: 14, y: 266, diameter: 3.2 },
      { label: 'B02-RR', x: 266, y: 266, diameter: 3.2 },
      { label: 'Trục tháp (tham số)', x: 140, y: 140, diameter: 8.0 },
    ],
  },
  {
    partId: 'B07',
    code: 'B07',
    name: 'Scoop hút hông (bản trải cắt phẳng)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 120,
    heightMm: 80,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) mép trước-trái scoop; uốn cong ôm con lăn',
    matingNote: 'Bắt lên hông trái B02; miệng scoop rộng 120 mm, khe sàn ~5 mm.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Chiều dài/rộng scoop + Ø con lăn chờ thử scoop thật (S-P1-11).',
    cutouts: [],
    holes: [
      { label: 'Trục con lăn (chờ đo)', x: 60, y: 30, diameter: 8.0 },
      { label: 'M3-1', x: 12, y: 10, diameter: 3.2 },
      { label: 'M3-2', x: 108, y: 10, diameter: 3.2 },
    ],
  },
  {
    partId: 'B08',
    code: 'B08',
    name: 'Nắp cửa xả sự cố chân ống vít',
    status: 'CHỐT',
    material: 'Mica trong 5 mm',
    thicknessMm: 5,
    widthMm: 70,
    heightMm: 70,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái nắp; mở được bằng tay',
    matingNote: 'Bắt bản lề vào chân ống B04; nắp ≥60 mm để lấy bóng Ø40 ra.',
    cutouts: [],
    holes: [
      { label: 'Bản lề-1', x: 10, y: 10, diameter: 3.2 },
      { label: 'Bản lề-2', x: 60, y: 10, diameter: 3.2 },
      { label: 'Chốt cài', x: 35, y: 60, diameter: 3.2 },
    ],
  },
  {
    partId: 'B09',
    code: 'B09',
    name: 'Đáy & Thành khay chờ 2 ngăn (Z~300)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 140,
    heightMm: 120,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái khay; lòng mỗi ngăn 44 mm (Ø40 + 2 mm/bên)',
    matingNote: 'Đặt cạnh cửa ra vít tải B04 tại Z~300; bắt nắp lật B10 + TCS3200 B11 + máng trượt gập.',
    cutouts: [],
    holes: [
      { label: 'Trục nắp S4 (B10)', x: 70, y: 54, diameter: 4.0 },
      { label: 'M3-FL', x: 12, y: 15, diameter: 3.2 },
      { label: 'M3-FR', x: 128, y: 15, diameter: 3.2 },
      { label: 'M3-RL', x: 12, y: 105, diameter: 3.2 },
      { label: 'M3-RR', x: 128, y: 105, diameter: 3.2 },
    ],
  },
  {
    partId: 'B15',
    code: 'B15',
    name: 'Trụ đứng giá cờ B15 (×2, Formex — khối bản lề PETG in 3D riêng)',
    status: 'CHỐT',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 12,
    heightMm: 140,
    toleranceMm: '±0,5 mm',
    originNote: 'LỆNH 06 §2: 2 trụ đứng 12×140 (X 84–96 / 184–196, Y 6–14, Z 0–140), đứng trên tấm đáy thân. Gốc (0,0) chân trụ; cắt 2 trụ. Khối bản lề (12×28×13, Z 140–153) là PETG in 3D — xem danh-muc-stl.md, KHÔNG cắt laser.',
    matingNote: 'Bắt vít M3 + ke góc vào tấm đáy B01 (chân trụ) và vào khối bản lề (đỉnh trụ). KHÔNG bắt vào vách — vách trước đã thành khung frame85. Trụ bắt xuyên dải dưới khung: khía 12×4 mm ở mặt sau dải dưới B02.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: võng trụ ≤1 mm chưa đo (CG-2); thử 2 tay độc lập giữ/thả cột Ø10 20 lần trước khi cắt loạt.',
    cutouts: [],
    holes: [
      { label: 'Ke chân-1', x: 6, y: 10, diameter: 3.2 },
      { label: 'Ke chân-2', x: 6, y: 22, diameter: 3.2 },
      { label: 'Ke đỉnh-1', x: 6, y: 118, diameter: 3.2 },
      { label: 'Ke đỉnh-2', x: 6, y: 130, diameter: 3.2 },
    ],
  },
  {
    partId: 'B20',
    code: 'B20',
    name: 'Gá rãnh trượt mạch ThingBot (±15 mm)',
    status: 'CHƯA ĐO',
    material: 'Formex 10 mm',
    thicknessMm: 10,
    widthMm: 116,
    heightMm: 88,
    toleranceMm: '±0,5 mm',
    originNote: 'Gốc (0,0) góc trước-trái gá; rãnh trượt ±15 mm, không khoan lỗ cố định',
    matingNote: 'Bắt lên vách sau B02; mạch ThingBot trượt trong rãnh khớp lỗ thật V-1.',
    parametricWarning: 'CHỜ ĐO THẬT — CHƯA CẮT: Rãnh chờ đo kích thước mạch thật V-1.',
    cutouts: [
      { label: 'Rãnh trượt 1 (±15)', x: 28, y: 29, w: 30, h: 4 },
      { label: 'Rãnh trượt 2 (±15)', x: 28, y: 59, w: 30, h: 4 },
    ],
    holes: [
      { label: 'M3-1', x: 10, y: 10, diameter: 3.2 },
      { label: 'M3-2', x: 106, y: 10, diameter: 3.2 },
      { label: 'M3-3', x: 10, y: 78, diameter: 3.2 },
      { label: 'M3-4', x: 106, y: 78, diameter: 3.2 },
    ],
  },
];

/**
 * R01 BOUNDING BOX VERIFICATION TABLE (Lệnh 02 §4.5 — CG-8)
 * Đo từ datum xấu nhất (mặt trước nhất thật: mép cốc/bánh/khung) + dung sai worst-case
 * (laser ±0,5 mm, lắp ±1 mm; sân R07 ±25 mm ghi riêng). CÓ ĐIỀU KIỆN = đạt với điều kiện ghi trong ghi chú.
 */
export const R01_AUDIT_ROWS: R01AuditRow[] = [
  {
    poseId: 'stowed',
    poseName: 'Thu gọn STOW_UP (Xuất phát)',
    datum: 'Mép ngoài thân/bánh đến mép cốc Ø60 (tính tới mép thật, như tư thế cờ); min Y −17 do cột cờ gập',
    widthX: 280,
    lengthY: 297,
    worstCaseLenY: 298.5,
    heightZ: 654.2, // LỆNH 08 §5 (trục Z=315; 657,2 mm ở Z=318; Lệnh 07 §7: 655,7 thiếu boss đầu Ø28 1,5 mm).
    limitSummary: '≤300×300×850',
    marginMm: 3,
    worstMarginMm: 1.5,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'Tư thế cất STOW_UP (Lệnh 06 §3.3): tay LÊN yaw +45°, elev +66,4°, cốc ở trong thân — bao 280×297×654,2 mm ở trục Z=315 (Lệnh 08 §5; 657,2 mm ở Z=318), vừa R01 (biên Y 3 mm, X 20 mm, Z 192,8 mm; Lệnh 07 §7: số cũ 655,7 thiếu boss đầu Ø28 1,5 mm). Bao cất CÓ đế Ø42 là 280×311×654,2 mm ở Z=315 — VI PHẠM R01, đế đã BỎ theo Lệnh 07 §3 (N-P0-21). Cất cũ (45°, −59,0°) VOID: cốc thò ra ngoài thân, xuyên 2 vách 27,47 mm (N-P0-16) — số bao 297,5×297,5 mm cũ đo AABB không tính cốc thò ra theo Y. Biên Y mỏng — giữ đúng STOW_UP khi cất; ống lót S-D gập cho min Y −17 mm.',
  },
  {
    poseId: 'flag',
    poseName: 'Tay vươn cắm cờ (tâm cốc 169,2 mm ngoài mặt trước ở điểm chờ)',
    datum: 'Mặt sau robot (280) → mép trước nhất thật của cốc Ø60 (tâm cốc + 30 mm)',
    widthX: 280,
    lengthY: 479.2,
    worstCaseLenY: 500.0,
    heightZ: 450,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 20.8,
    worstMarginMm: 0.0,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'LỆNH 07 §2: ĐO THEO MÉP CỐC (không phải tâm cốc): điểm chờ mới tâm cốc 169,2 + bán kính cốc 30 = 199,2 ngoài mặt trước → tổng 479,2 mm, biên 20,8 mm (cũ 498,5 / biên 1,5 ở điểm chờ cũ). Worst-case 500,0 mm là bao D5 MAX ở elev 0° (tâm cốc 188,5 + 30 → 498,5) + 1,5 mm dung sai — biên 0,0 mm: KHÔNG được hạ tay quá elev 0° khi cắm cờ. Bảng §4.5 Lệnh 02 ghi "467–470 mm, biên 30–33 mm" là đo tới TÂM cốc — mâu thuẫn quy tắc "mặt trước nhất thật", đã sửa ở đây. CẢNH BÁO R07 ±25 mm: biên D5 max 1,5 mm < 25 mm — bắt buộc đo V-29 & căn mặt trước vuông góc chân núi. Tay rút 350 → 328,5 mm chính là phương án nới biên (cũ: rút tay ≤340 mm) — ĐÃ ÁP DỤNG.',
  },
  {
    poseId: 'reach_r2',
    poseName: 'Tay vươn đặt bóng xa nhất (R2)',
    datum: 'Mặt sau (280) → mép trước nhất của cốc ở tư thế đặt R2 (tâm cốc 103,7 mm ngoài mặt trước)',
    widthX: 280,
    lengthY: 413.7,
    worstCaseLenY: 415.2,
    heightZ: 380,
    limitSummary: '≤500 một chiều × 300 × 850',
    marginMm: 86.3,
    worstMarginMm: 84.8,
    status: 'ĐẠT',
    note: 'LỆNH 08 §5 — bộ (C′): góc đặt R2 −41,46°, tâm cốc (Y=-103,7, Z=99,7), tầm với tới đích 325,2 mm ≤ 328,5 (cốc trong sim ở 328,5 mm dọc góc). Tâm cốc lệch tâm rãnh R2 (Y=-120, Z=100) 16,3 mm theo Y (cũ 8,8 mm ở góc −39,0° tay 350) — ⚠️ CẦN KIỂM CHỨNG: rãnh R2 dài bao nhiêu mà lệch 16,3 mm vẫn vào rãnh? Thử K-B5 (≥9/10 đúng rãnh) PHẢI LÀM LẠI với bộ (C′). Hạ cốc sát đáy rãnh rồi mới mở; tránh tầng trang trí đáy 40 mm (0đ).',
  },
  {
    poseId: 'turret_sweep',
    poseName: 'Tháp xoay góc 25°–65° + 115°–155° (tay chưa dựng) — TƯ THẾ CẤM',
    datum: 'Bao hình khi tay lệch góc θ so với trục dọc thân, tay duỗi ngang (elev 0°)',
    widthX: 374,
    lengthY: 427,
    worstCaseLenY: 429,
    heightZ: 450,
    limitSummary: '≤300 chiều còn lại (trong trận chỉ mở rộng MỘT chiều tới 500)',
    marginMm: -74,
    worstMarginMm: -74,
    status: 'VI PHẠM',
    note: 'VI PHẠM R01 nếu xoay khi tay ở elev làm việc thấp (−19,8°): θ=30° → 324,5×437,7 mm; θ=45° → 388,6×388,6 mm — cả 2 chiều >300 mm (tay 350 cũ: 334×455 / 403×403). Quét đầy đủ yaw 0–180° (LỆNH 07, tay 328,5 mm, audit TS bước 1°): 82/181 mẫu vi phạm, hai dải 25°–65° + 115°–155° (dải cũ 23,3°–66,7° + 113,3°–156,7°, quét bước 0,1° tay 350 mm, VOID; giữa 65°–115° an toàn). Đường chuyển tuần tự cất ↔ chờ: 0 vi phạm (tay 350 cũ: 90/402 mẫu — đã giải bằng tay 328,5 mm, N-P0-20). Bao hình minh họa ở θ=38,5°, tay duỗi ngang (elev 0°): 374×427 mm (tay 350 cũ: 387×443). LIÊN ĐỘNG DR-3 (Lệnh 06): chỉ xoay khi tay dựng ≥66,4° (tầm ngang còn ≤140 mm) — tư thế cất STOW_UP cũng ở +66,4° (quét 0 vi phạm); cất cũ (45°, −59,0°) VOID, KHÔNG còn là tư thế thu cho phép xoay. "Thu" KHÔNG có nghĩa elev ≤ −50° chung chung: ở −50° cửa sổ vi phạm vẫn rộng 38°–142° (tay 350 cũ: 36°–144°). Mô phỏng + bảng R01 này KHÔNG giấu vi phạm — tư thế này bị cấm bằng liên động phần mềm, quét kiểm tra trong tab Kiểm tra.',
  },
  {
    poseId: 'climb',
    poseName: 'Đang leo (treo dưới thanh 657,4 mm)',
    datum: 'Mặt sàn → đỉnh móc khi treo (~697 mm); thân treo ~620 mm',
    widthX: 280,
    lengthY: 280,
    worstCaseLenY: 281.5,
    heightZ: 697,
    limitSummary: '≤850 cao',
    marginMm: 153,
    worstMarginMm: 151.5,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'Chiều cao ĐẠT với biên ~150 mm — NHƯNG leo ĐÃ HOÃN (ông chủ quyết, Lệnh 03): cửa sổ lực–tốc độ không có nghiệm, tự khóa chưa chứng minh, móc chưa mô tả. Tư thế này chỉ còn là phương án dự phòng (móc tới ~667 mm khi giơ). Quay lại leo chỉ khi T4 ĐẠT và ông chủ quyết lại.',
  },
  {
    poseId: 'worst_case',
    poseName: 'Trường hợp xấu (tháp tâm thân, tay 328,5 mm duỗi ngang về trước)',
    datum: 'Mặt sau (280) → mép cốc khi tay ngang 0° về trước (tâm cốc 188,5 + bán kính 30)',
    widthX: 280,
    lengthY: 498.5,
    worstCaseLenY: 500.0,
    heightZ: 450,
    limitSummary: '≤500 một chiều',
    marginMm: 1.5,
    worstMarginMm: 0.0,
    status: 'CÓ ĐIỀU KIỆN',
    note: 'LỆNH 07 §2: tay rút 350 → 328,5 mm nên tay duỗi ngang 0° về trước NAY ĐẠT R01 (498,5 mm, biên 1,5 mm; worst-case +1,5 mm dung sai = 500,0, biên 0,0) — ĐÃ SỬA VI PHẠM 520 mm cũ. Điều kiện brief "tay hiệu dụng ≤340 mm" nay ĐÃ THỎA (328,5 mm) mà vẫn đủ tầm với (điểm chờ cách gốc đúng 328,5 mm; góc đặt bộ (C) tầm với ≤327,2 mm). Tư thế này vẫn KHÔNG BAO GIỜ dùng trong mô phỏng/timeline (tay làm việc ở elev −19,8°…−60,6°).',
  },
];

/** Port Budget Table (§B.4, RE02, RE05: 4 TT + 5 Servo, S5 ĐÃ DUYỆT — bộ nhân cam 4 nấc Ø45×3, Lệnh 07 §4) */
export const PORT_BUDGET_ROWS: PortBudgetRow[] = [
  { port: 'M1', partRef: 'B22', device: 'Động cơ TT chạy trái', modelType: 'TT Thing Edges (đo V-3)', task: 'Dẫn động bánh nhựa trái', status: 'Đang dùng' },
  { port: 'M2', partRef: 'B22', device: 'Động cơ TT chạy phải', modelType: 'TT Thing Edges (đo V-3)', task: 'Dẫn động bánh nhựa phải', status: 'Đang dùng' },
  { port: 'M3', partRef: 'B07/B05/B23', device: 'Động cơ TT con lăn hút + vít tải đứng', modelType: 'TT Thing Edges (đo V-3)', task: 'CHUNG qua dây đai B23, đồng bộ nhịp cấp–nâng; vít cần ≥133,3 rpm', status: 'Đang dùng' },
  { port: 'M4', partRef: 'B18', device: 'Động cơ TT tời leo (vít vô tận)', modelType: 'TT Thing Edges (đo V-3)', task: 'Tời leo tự khóa, không pawl — CHƯA CHỨNG MINH (O-3, T4)', status: 'bỏ trống (nhánh hoãn leo)' },
  { port: 'S1', partRef: 'B12/B24', device: 'Servo tháp xoay (slew)', modelType: 'CHƯA CHỐT: 180° / 360° / bánh răng 2:1 (đo V-9)', task: 'Xoay tháp ±180° (tổng 360°); ±90° là đủ nhu cầu thực', status: 'CHƯA CHỐT' },
  { port: 'S2', partRef: 'B13/B24', device: 'Servo tay 1 bậc', modelType: 'MG996R 180° (stall datasheet 9,4 kg·cm — đo V-9)', task: 'Nâng/hạ tay 328,5 mm (Lệnh 07 §2 — cũ 350 mm) (0–85°); nhiều khả năng cần giảm tốc ≥2:1 (O-4)', status: 'Đang dùng' },
  { port: 'S3', partRef: 'B14/B24', device: 'Servo cốc nhả (gimbal)', modelType: 'SG90 180° (đo V-9)', task: 'Mở/đóng cốc Ø60; gimbal giữ cốc luôn đứng', status: 'Đang dùng' },
  { port: 'S4', partRef: 'B10/B24', device: 'Servo nắp lật khay chờ', modelType: 'SG90 180° (đo V-9)', task: 'Gạt phân luồng cam/xanh; mặc định gạt cam nếu đọc lỗi', status: 'Đang dùng' },
  { port: 'S5', partRef: 'B24', device: 'Servo cam SG90 — bộ nhân cam 4 nấc (Lệnh 07 §4, ĐÃ DUYỆT 19:11 02/12/2026)', modelType: 'SG90', task: 'ĐÃ DUYỆT: S5 chỉ kéo chốt nhả qua đĩa cam Ø45×3 PETG (4 nấc cách 45° — cờ → máng A → máng B → chốt tiếp cận; ~0,03–0,115 kg·cm, biên 6–24× so với SG90 làm việc 0,72 kg·cm). CẤM lái TRỰC TIẾP cờ (0,85 > 0,72 kg·cm). Gá S5 (200, 60, 440) + 4 chốt + 3 lò xo xoắn + cáp (xem CAM_S5). Báo BTC theo RE05 lúc nộp.', status: 'Đang dùng — ĐÃ DUYỆT' },
  { port: 'IO / PS2 / PWR', partRef: 'B20/B21/B11', device: 'ThingBot + PS2 + TCS3200 + Pin 2S', modelType: 'Bắt buộc V4 · 2×18650 ≤9V (RE03)', task: 'Không tự thêm cổng/cảm biến/công tắc ngoài RE05', status: 'Đủ 4 TT + 5 Servo (S5 đã dùng — cam)' },
];

/**
 * Turret + Arm Mass & Torque Budget (G-P1-05 / O-4)
 * Khối lượng là ƯỚC TÍNH LẬP KẾ HOẠCH — CHƯA ĐO (cân thật M-m). Mô-men tính theo tải làm việc,
 * không theo stall. Tay 328,5 mm (Lệnh 07 §2 — cũ 350 mm) + cốc: mô-men ngang ~5,2 kg·cm (bóng) / ~7,0 kg·cm (cờ)
 * VƯỢT 3,76 kg·cm (40% stall MG996R 9,4) — S2 nhiều khả năng cần giảm tốc ≥2:1.
 * Ở tư thế đặt bóng −41,9°…−60,6° (cos 0,49–0,74) mô-men còn ~2,5–3,9 kg·cm (bóng) / ~3,4–5,2 kg·cm (cờ) — vẫn sát/vượt giới hạn.
 */
export const ARM_MASS_ROWS: ArmMassRow[] = [
  { partCode: 'B12', name: 'Đế slew + cột tháp + vòng bi (trên trục, CoG ~0)', estMassG: 180, cogFromShoulderMm: 0, torqueKgCmAtHoriz: 0, measureNote: 'Cân thật bằng cân nhà bếp ±1 g (M-m)' },
  { partCode: 'B13', name: 'Tay 1 bậc 328,5 mm (nhôm hộp/Formex, CoG ~164,25 mm) — Lệnh 07 §2', estMassG: 150, cogFromShoulderMm: 164.25, torqueKgCmAtHoriz: 2.47, measureNote: 'Cân thật riêng đoạn B13 (M-m)' },
  { partCode: 'B14 (S3)', name: 'Cốc nhả Ø60 + gimbal + SG90 S3', estMassG: 80, cogFromShoulderMm: 328.5, torqueKgCmAtHoriz: 2.63, measureNote: 'Cân thật sau khi in PETG (M-m)' },
  { partCode: 'Bóng Ø40', name: 'Bóng bàn thi đấu 40+ (tải hữu ích)', estMassG: 2.7, cogFromShoulderMm: 328.5, torqueKgCmAtHoriz: 0.08, measureNote: 'Luật V4: 2,7 g chuẩn' },
  { partCode: 'B16 (cờ)', name: 'Cột cờ Ø10×140 + lá cờ (KHÔNG đế — Lệnh 07 §3)', estMassG: 60, cogFromShoulderMm: 328.5, torqueKgCmAtHoriz: 1.93, measureNote: 'Cân thật cột + lá cờ (M-m)' },
  { partCode: 'B24 (S2)', name: 'Servo tay MG996R S2 tại trục (CoG ~0)', estMassG: 55, cogFromShoulderMm: 0, torqueKgCmAtHoriz: 0, measureNote: 'Kiểm tra khối lượng & stall thật V-9' },
];

export const ARM_MASS_SUMMARY = {
  totalEstMassG: Number(ARM_MASS_ROWS.reduce((s, r) => s + r.estMassG, 0).toFixed(1)),
  limitMassG: 500,
  /** Mô-men ngang lớn nhất khi tay duỗi ngang hoàn toàn (mang bóng: 2,47+2,63+0,08 = 5,18; mang cờ: 2,47+2,63+1,93 = 7,03) — tỉ lệ lại ×328,5/350 theo Lệnh 07 §2. */
  estWorstHorizTorqueKgCm: 7.03,
  workingTorqueLimit40PctKgCm: 3.76, // 40% of 9.4 kg·cm datasheet (V-9 unmeasured)
  note: 'Mô-men tay duỗi ngang hoàn toàn ~5,2 kg·cm (mang bóng) / ~7,0 kg·cm (mang cờ) VƯỢT 3,76 kg·cm (40% stall MG996R datasheet) — S2 nhiều khả năng cần giảm tốc ≥2:1 (không tự đổi servo, RE05). Ở tư thế đặt bóng −41,9°…−60,6° (cos 0,49–0,74) mô-men còn ~2,5–3,9 kg·cm (bóng) / ~3,4–5,2 kg·cm (cờ) — vẫn sát/vượt giới hạn. BẮT BUỘC cân thật M-m & đo stall V-9 rồi chốt tỉ số giảm tốc S2 (O-4). Khối lượng trên là ước tính lập kế hoạch, CHƯA ĐO.',
};

/** Pin & ThingBot CoG Coordinates (§B.4, G-P2-06) */
export const ELECTRONICS_COG_ROWS: ElectronicsCogRow[] = [
  {
    partCode: 'B20',
    name: 'Mạch ThingBot + đầu nhận PS2 + gá rãnh ±15 mm',
    coordMm: 'X = 140, Y = 215, Z = 178 mm',
    estMassG: 55,
    status: 'CHƯA ĐO',
    purpose: 'Lùi về nửa sau thân giúp giữ CoG gần tâm trục sau; rãnh chỉnh ±15 mm chờ đo V-1. Vít tải đứng sát hông trái làm trọng tâm lệch trái (chưa lượng hóa — ghi CoG sau khi cân M-m).',
  },
  {
    partCode: 'B21',
    name: 'Pin 2S (2×18650 ≤9V) + khay PETG',
    coordMm: 'X = 140, Y = 230, Z = 56 mm',
    estMassG: 105,
    status: 'CHƯA ĐO',
    purpose: 'Đặt thấp sát tấm đáy B01 và lùi sau làm đối trọng khi tay vươn cắm cờ / đặt R2.',
  },
];

/**
 * REAL-PRICED BOM MAPPING ALL 24 PARTS (CG-5)
 * Unmeasured / contingent items explicitly carry unitPriceVnd: null ("chưa có giá")!
 * Chỉ mua mạch ThingBot + động cơ TT từ Thing Edges; khung và cơ cấu học sinh tự chế, không mua kit.
 */
export const BOM_ITEMS: BomItem[] = [
  {
    code: 'BOM-01',
    partRefs: 'B20, B22, B07(M3), B18(M4)',
    name: 'Bộ mạch ThingBot + Tay cầm PS2 + 4 động cơ TT + 2 bánh dẫn động nhựa',
    spec: 'Bộ điều khiển bắt buộc FANROC (chỉ mua, không chế — RC01)',
    material: 'Điện tử + nhựa ABS',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 2999000,
    source: 'Thing Edges (giá niêm yết công khai)',
  },
  {
    code: 'BOM-02',
    partRefs: 'B24 (S1/S2)',
    name: 'Servo MG996R 180° bánh răng kim loại + đĩa nhôm 25T',
    spec: 'Tháp xoay S1 & tay 1 bậc S2 (stall datasheet 9,4 kg·cm @6V — đo thật V-9)',
    material: 'Kim loại / ABS',
    unit: 'Cái',
    qty: 2,
    unitPriceVnd: 85000,
    source: 'Hshop / NShop VN',
  },
  {
    code: 'BOM-03',
    partRefs: 'B24 (S3/S4/S5)',
    name: 'Servo SG90 180°',
    spec: 'Cốc nhả S3, nắp lật S4, S5 dự phòng trống',
    material: 'Nhựa ABS',
    unit: 'Cái',
    qty: 3,
    unitPriceVnd: 28000,
    source: 'Hshop / NShop VN',
  },
  {
    code: 'BOM-04',
    partRefs: 'B11',
    name: 'Module cảm biến màu TCS3200 (GY-31)',
    spec: '4 LED trắng + bộ lọc RGB đặt ở cửa ra vít tải, đọc khi bóng dừng',
    material: 'PCB quang học',
    unit: 'Module',
    qty: 1,
    unitPriceVnd: 55000,
    source: 'Hshop VN',
  },
  {
    code: 'BOM-05',
    partRefs: 'B21',
    name: '2 cell pin Li-ion 18650 (≤9V danh định) + công tắc nguồn + đầu nối',
    spec: 'Đúng 2 cell nối tiếp, cấm hàn trực tiếp cực pin (RE03)',
    material: 'Li-ion 18650',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 135000,
    source: 'NShop / Thế Giới IC',
  },
  {
    code: 'BOM-06',
    partRefs: 'B01, B02, B03, B07, B09, B15, B20',
    name: 'Tấm Formex PVC dày 10 mm + công cắt laser ±0,5 mm',
    spec: 'Khổ 600 × 900 mm (cắt mảnh CHỐT trước; mảnh CHƯA ĐO cắt sau khi đo §4)',
    material: 'Formex 10 mm',
    unit: 'Tấm + cắt',
    qty: 1,
    unitPriceVnd: 145000,
    source: 'Xưởng laser địa phương',
  },
  {
    code: 'BOM-07',
    partRefs: 'B04, B08, B09 (thành)',
    name: 'Tấm Mica trong suốt dày 5 mm + công cắt laser ±0,5 mm',
    spec: 'Khổ 400 × 600 mm (ống vít Ø56 + nắp xả + thành khay)',
    material: 'Mica 5 mm',
    unit: 'Tấm + cắt',
    qty: 1,
    unitPriceVnd: 130000,
    source: 'Xưởng laser địa phương',
  },
  {
    code: 'BOM-08',
    partRefs: 'B05, B06, B10, B11, B12, B14, B15, B18, B19, B21, B22',
    name: 'Cuộn nhựa in 3D PETG (ước tính ~500 g cho toàn bộ STL)',
    spec: 'In wall 1,2–1,6 mm, infill 30–50% tùy chi tiết',
    material: 'PETG 1,75 mm',
    unit: 'Cuộn 0,5 kg',
    qty: 1,
    unitPriceVnd: 135000,
    source: '3DThinking / Meme3D VN',
  },
  {
    code: 'BOM-09',
    partRefs: 'B23, B07',
    name: 'Dây đai cao su + 2 puli đai chung M3 + tấm cao su bọc con lăn',
    spec: 'Đai khép kín + puli PETG/nhôm (tỉ số đai chờ đo K-B2)',
    material: 'Cao su / PETG',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 95000,
    source: 'Chợ Dân Sinh / Shopee cơ khí',
  },
  {
    code: 'BOM-10',
    partRefs: 'B04',
    name: 'Ống mica trong Ø56 × 300 mm (ống vít tải)',
    spec: 'Ống trong suốt để nhìn bóng; khe vít–ống 3 mm/bên',
    material: 'Mica ống Ø56',
    unit: 'Ống',
    qty: 1,
    unitPriceVnd: 60000,
    source: 'Xưởng nhựa địa phương',
  },
  {
    code: 'BOM-11',
    partRefs: 'B16',
    name: 'Cột cờ Ø10 cao 140 mm + lá cờ Quốc kỳ 2:3 (90×60) + đế Ø45',
    spec: 'Đúng Bảng 4 luật V4',
    material: 'Nhựa/gỗ + vải',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: 25000,
    source: 'Văn phòng phẩm / tự hoàn thiện',
  },
  {
    code: 'BOM-12',
    partRefs: 'Toàn robot (B01..B24)',
    name: 'Bộ ốc inox M3 chi tiết: M3×8 (20), M3×12 (30), M3×16 (40), M3×20 (24), M3×30 (12) + đai ốc chống trôi (100) + vòng đệm (100) + trụ đồng M3×12 (8) + M2×8 (16)',
    spec: 'Khớp chính xác số lượng theo trình tự lắp §4.4',
    material: 'Inox 304 + đồng',
    unit: 'Bộ đầy đủ',
    qty: 1,
    unitPriceVnd: 75000,
    source: 'Cửa hàng bulong inox',
  },
  {
    code: 'BOM-13',
    partRefs: 'B06, B23',
    name: 'Trục thép + ổ bi/bạc lót cho vít tải B05 và puli B23',
    spec: 'Ø trục & mã ổ bi chờ đo khớp nối TT thật (V-3) và đai B23 thật',
    material: 'Thép trục + ổ bi',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt mã ổ bi sau khi đo V-3',
  },
  {
    code: 'BOM-14',
    partRefs: 'B18',
    name: 'Bộ vít vô tận + bánh vít tời leo M4 (tỉ số chờ đo)',
    spec: 'Thông số ren chưa đo — không tính được tự khóa (F-B0); chỉ mua sau khi đo T4/T5',
    material: 'Thép',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt tỉ số sau khi đo T5',
  },
  {
    code: 'BOM-15',
    partRefs: 'B19, B17',
    name: 'Cáp thép tời + ròng rọc dẫn + móc leo thép',
    spec: 'Ø cáp, Ø ròng rọc, hình dạng móc chờ đo (F-B5, S-P0-07)',
    material: 'Thép',
    unit: 'Bộ',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chốt sau khi đo K-B6/T4',
  },
  {
    code: 'BOM-16',
    partRefs: 'B13 (dự phòng O-4)',
    name: 'Cặp bánh răng giảm tốc tay S2 2:1 (chỉ mua nếu cân tay thật M-m + đo stall V-9 xác nhận cần)',
    spec: 'Dự phòng theo O-4: mô-men ngang ~5,5–7,5 kg·cm vượt 3,76 kg·cm (40% stall MG996R)',
    material: 'PETG / nhôm',
    unit: 'Bộ (dự phòng)',
    qty: 1,
    unitPriceVnd: null,
    source: 'chưa có giá — chỉ kích hoạt sau khi cân thật M-m + đo V-9',
  },
];

export const BOM_PRICED_SUBTOTAL_VND = BOM_ITEMS.reduce(
  (acc, item) => acc + (item.unitPriceVnd !== null ? item.qty * item.unitPriceVnd : 0),
  0
);
export const BOM_UNPRICED_COUNT = BOM_ITEMS.filter((i) => i.unitPriceVnd === null).length;

/** 12-Step Assembly Sequence (§4.4 — CG-6): khung → bánh/TT → mạch/pin → vít tải → khay → tháp/tay → cờ → leo → kiểm tra */
export const ASSEMBLY_STEPS: AssemblyStepSpec[] = [
  {
    step: 1,
    stage: '1. Khung thân',
    title: 'Đặt tấm đáy B01 và lắp vách thân B02 — vách TRƯỚC thành khung frame85 (Lệnh 06)',
    partIds: ['B01', 'B02'],
    fasteners: '16× vít M3×16 + 16× đai ốc M3 + vòng đệm',
    tool: 'Tua vít lục giác M3, thước vuông',
    check: 'Khung vuông 280×280 mm; vách trước frame85: 2 vách hông X 0–76 / 204–280 + dải dưới X 76–204 × Z 15–70 (CHỐT Z 70 — audit TS 02/12/2026); vách hông trái ôm ống vít B04 Ø56 đúng vị trí; cắt khía 12×4 mm ở mặt sau dải dưới cho trụ B15 (2 chỗ).',
    jamWarning: 'Chờ đo chiều cao thật B03 trước khi cắt vách cố định.',
  },
  {
    step: 2,
    stage: '1. Khung thân',
    title: 'Đóng tấm nóc B03 (lỗ trục tháp để tham số)',
    partIds: ['B03'],
    fasteners: '12× vít M3×16 vào vách B02',
    tool: 'Tua vít M3, thước đo',
    check: 'Đo khung vuông 280×280 mm, ấn thử tải đỉnh khung không võng >5 mm.',
    jamWarning: 'KHÔNG khoan lỗ trục tháp cố định — chờ đo V-29 + duyệt cao độ trục (O-1).',
  },
  {
    step: 3,
    stage: '2. Truyền động & Nguồn',
    title: 'Lắp 2 bộ TT + bánh dẫn động B22 và khay pin 2S B21',
    partIds: ['B22', 'B21'],
    fasteners: '4× vít M3×30 (TT) + 2× vít M3×10 (B21)',
    tool: 'Tua vít M3, thước cặp',
    check: 'Mép ngoài bánh ≤280 mm; pin B21 ở (140, 230, 56).',
    jamWarning: 'Cấm hàn dây trực tiếp vào cực pin 18650 (RE03); kiểm tra bánh không cạ mép hốc B01.',
  },
  {
    step: 4,
    stage: '2. Truyền động & Nguồn',
    title: 'Gắn mạch ThingBot + đầu nhận PS2 trên gá rãnh trượt ±15 mm (B20)',
    partIds: ['B20'],
    fasteners: '4× trụ đồng M3×12 + 4× vít M3×8',
    tool: 'Tua vít M3',
    check: 'Tọa độ mạch ở (140, 215, 178), trượt rãnh ±15 mm khớp lỗ thật V-1.',
    jamWarning: 'Dây nguồn và cáp servo phải đi gọn về phía sau, tránh vướng ống vít B04.',
  },
  {
    step: 5,
    stage: '3. Vít tải đứng',
    title: 'Lắp ống vít B04 + vít tải B05 + trục/ổ đỡ B06 + cửa vào/xả B08',
    partIds: ['B04', 'B05', 'B06', 'B08'],
    fasteners: '6× vít M3×12 (B04) + 2× ổ bi/bạc lót + 2× vít hãm M3×8',
    tool: 'Tua vít M3, thước lá',
    check: 'Ống Ø56 đứng thẳng sát hông trái; vít Ø50 quay trơn trong ống, không lắc ngang >0,5 mm; cửa vào 55 mm; cửa xả mở được.',
    jamWarning: 'Thử chạy vít với bóng thật (K-B2): 10 bóng, 0 kẹt, ≤3 s/bóng; thử dừng giữa chừng T8 với lá một chiều (0 bóng tụt quá 45 mm — tụt tối đa 22,5 mm).',
  },
  {
    step: 6,
    stage: '3. Hút & Truyền bóng',
    title: 'Lắp scoop + con lăn hút B07 và đai chung M3 B23',
    partIds: ['B07', 'B23'],
    fasteners: '4× vít M3×16 (B07) + 2× puli + đai khép kín',
    tool: 'Tua vít M3, thước lá',
    check: 'Miệng scoop rộng 120 mm, sát sàn, khe ~5 mm; con lăn quay cuốn bóng VÀO cửa vít B08.',
    jamWarning: 'Kiểm tra hướng quay M3 cuốn bóng vào, không đẩy văng ra ngoài; đo tốc độ vít có tải (≥133,3 rpm).',
  },
  {
    step: 7,
    stage: '4. Khay chờ & Phân loại',
    title: 'Lắp khay chờ 2 ngăn B09 + nắp lật S4 B10 + TCS3200 B11 + máng trượt gập (đuôi B xẻ rãnh toàn chiều dài, Lệnh 06)',
    partIds: ['B09', 'B10', 'B11'],
    fasteners: '10× vít M3×14 (B09) + 4× M3×10 (TCS3200) + 4× vít M2×8 (S4)',
    tool: 'Tua vít M2/M3',
    check: 'Rộng lòng mỗi ngăn 44 mm (Ø40 + 2 mm/bên); S4 gạt đúng ngăn; mắt TCS3200 đọc khi bóng DỪNG trong khay; máng B xẻ rãnh X 117–131 / 150–162 toàn chiều dài (A suốt, B tới s=107,0 — Lệnh 07 §2 + §6.1 + §12) cho ray tay đi qua.',
    jamWarning: 'Chỉnh giới hạn góc S4 trên mạch trước khi vặn vít tay đòn để tránh gãy bánh răng SG90. Máng gập phải mở/khóa chắc khi thi đấu.',
  },
  {
    step: 8,
    stage: '5. Tháp xoay',
    title: 'Lắp đế slew tháp B12 + servo S1 (B24) lên tấm nóc B03',
    partIds: ['B12', 'B24'],
    fasteners: '8× vít M3×14 (đế slew) + 4× vít M3×12 (S1)',
    tool: 'Tua vít M3, thước cặp',
    check: 'Trục tháp ở (140, 140), cao độ trục 315 mm (O-1 tính lại, Lệnh 08 §5); cột tháp 177 mm (đáy Z 150 → đỉnh Z 327); tháp xoay ±180° trơn, phanh giữ vị trí.',
    jamWarning: 'Chốt loại servo S1 (180°/360°/bánh răng 2:1) trước khi cắt gá (O-4). Kiểm tra tháp không quét chạm ống vít B04 khi xoay.',
  },
  {
    step: 9,
    stage: '5. Tháp xoay',
    title: 'Lắp tay 1 bậc B13 + cốc nhả gimbal B14 (kèm servo S2/S3) — giằng tay chẻ 2 mảnh (Lệnh 06)',
    partIds: ['B13', 'B14'],
    fasteners: '4× vít M3×12 (S2) + 1× trục gimbal M3 + 2× vít M2×10 (S3)',
    tool: 'Tua vít M2/M3, cân điện tử ±1 g',
    check: 'Tay dài 328,5 mm (Lệnh 07 §2 — cũ 350 mm), góc 0–85°; cốc Ø60 gimbal giữ thăng bằng (mang bóng nâng 0→85° không rơi 10/10); cân cụm tháp+tay (M-m); giằng tay chẻ 2 mảnh 4×8×80 (aZ −150), mỗi mảnh trên 1 ray — KHÔNG còn giằng ngang 30 mm.',
    jamWarning: 'Quét thử tay khi gắp bóng ở điểm chờ đảm bảo không quét chạm ống vít B04 & khay B09. Liên động DR-3: chỉ xoay khi tay dựng ≥66,4° (tư thế cất STOW_UP cũng ở +66,4°; cất cũ −59° VOID).',
  },
  {
    step: 10,
    stage: '6. Cờ & Kiểm tra R01',
    title: 'Lắp giá cờ B15 (trụ→khối→tay cờ) + nạp sẵn cờ B16 & đo kiểm R01 (Lệnh 06)',
    partIds: ['B15', 'B16'],
    fasteners: '2× chốt bản lề Ø3 + 2× vít M3 + ke góc (trụ→đáy, trụ→khối) + ống lót S-D Ø14×30 (keo + vít M2 vào cột cờ)',
    tool: 'Thước dây đo R01 các tư thế',
    check: 'Trình tự lắp: trụ (từ đáy, xuyên dải dưới khung) → khối bản lề (đỉnh Z 153) → tay cờ (X=90/190) → ống lót S-D gắn chặt vào cột cờ (thử kéo 5 N không tuột). Thu gọn STOW_UP 280×297×654,2 mm ở trục Z=315 (Lệnh 08 §5; 657,2 mm ở Z=318); điểm chờ vươn 479,2 mm tới mép cốc (biên 20,8 mm), bao D5 max 498,5 mm ở elev 0° (biên 1,5 mm — CÓ ĐIỀU KIỆN); vươn R2 413,7 mm; cắm cờ SỚM 10–30 s (Lệnh 07 §5.2; Lệnh 08 §6: 14 bóng, timeline bóng 30–170 s ở ~10 s/bóng); sau cắm lùi 22 mm ở WAIT thoát qua mép TRƯỚC rãnh (B) (Lệnh 08 §1.3); tháp xoay chỉ khi tay dựng ≥66,4°.',
    jamWarning: 'Đo trực tiếp từ mặt trước nhất thật (mép cốc) — phải xác nhận V-29 trước khi thi đấu. S5 (bộ nhân cam 4 nấc Ø45×3) ĐÃ DUYỆT (Lệnh 07 §4, 19:11 02/12/2026) — ĐƯA VÀO THIẾT KẾ (đĩa cam + gá S5 + 4 chốt + 3 lò xo + cáp); báo BTC theo RE05 lúc nộp. N-P0-19 ĐÃ ĐÓNG ở mức mô hình (Lệnh 08 §1): rãnh đĩa B14 (B) 17×35,6 mm mở mép TRƯỚC — D5/cắm/lùi đều SẠCH (SAT Z=315); bench C-11 20/20 + D-2 10/10 quyết.',
  },
  {
    step: 11,
    stage: '7. Cụm leo',
    title: 'Lắp móc leo B17 + tời vít vô tận B18 + cáp/ròng rọc B19 (HOẶC hoãn leo theo T4)',
    partIds: ['B17', 'B18', 'B19'],
    fasteners: '4× vít M3×14 (vỏ tời) + 1× trục móc M3 + 1× kẹp cáp M3',
    tool: 'Tua vít M3, thước dây',
    check: 'Móc gập sát thân; giơ móc tới ~667 mm; tời tự khóa khi ngắt điện (thử T4: treo 30 s không tụt + leo ≤20 s).',
    jamWarning: 'Leo ĐÃ HOÃN (Lệnh 03, nhánh 220đ): móc/tời là phương án dự phòng, không lắp lên robot khi thi đấu nhánh hoãn; quay lại leo chỉ khi T4 ĐẠT và ông chủ quyết lại — không tự sửa timeline hay tỉ số tời.',
  },
  {
    step: 12,
    stage: '8. Chạy thử 180 s',
    title: 'Chạy thử liên động 6 khâu trong 180 s + kỷ luật vít tải + liên động tháp',
    partIds: ['B07', 'B05', 'B11', 'B10', 'B13', 'B14', 'B16', 'B17'],
    fasteners: 'Dây rút cố định toàn bộ cáp servo/motor',
    tool: 'Tay cầm PS2 + đồng hồ 180 s',
    check: 'Đủ chuỗi: hút → vít tải → đọc/phân loại → tay/tháp → vào khu → cắm cờ → kết thúc sớm (hoãn leo: 20 s cuối lượt bóng/kết thúc sớm). Robot 100đ (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận 220đ (×1,00).',
    jamWarning: 'Không dừng vít khi còn bóng trong ống (F-B1); chỉ xoay tháp khi tay dựng ≥66,4° hoặc đã thu (DR-3); hạ cốc sát đáy rãnh rồi mới mở (DR-4).',
  },
];

/** Measurement & Bench Test Matrix (Lệnh 02 §3 — CG-2, CG-7) */
export const BENCH_TEST_ROWS: BenchTestRow[] = [
  {
    code: 'V-29',
    title: 'Lỗ cờ núi thật (PHÉP ĐO CHẶN)',
    methodAndTool: 'Thước/kẹp + thước dây trên cả 4 núi thật: khoảng cách lỗ Ø45 tới chân núi (4 hướng), Ø lỗ, sâu lỗ, Z miệng lỗ',
    passCriterion: 'Lỗ 195–214 mm vuông góc (danh nghĩa 204,5 mm), sâu ≥30 mm, Ø45 (nếu >237 mm phải tính lại tay)',
    blockedParts: 'B12, B13, B15, B16, tư thế cờ 498,5 mm',
    cadStatus: 'Đã khóa trục tháp 315 mm (O-1 tính lại, Lệnh 08 §5) & tư thế cờ theo CAD 204,5 mm (chờ V-29)',
    benchStatus: 'Chưa xác định được — phải đo trên núi thật trước khi cắt',
  },
  {
    code: 'V-1',
    title: 'Kích thước mạch ThingBot thật',
    methodAndTool: 'Thước cặp đo dài × rộng × tọa độ 4 lỗ bắt mạch thật',
    passCriterion: 'Có số đo thật ±0,5 mm; khớp gá rãnh trượt ±15 mm',
    blockedParts: 'B20',
    cadStatus: 'Đã thiết kế gá rãnh trượt ±15 mm, không khoan lỗ cố định',
    benchStatus: 'Chưa xác định được — đo mạch thật rồi chốt',
  },
  {
    code: 'V-3',
    title: 'Kích thước động cơ TT thật',
    methodAndTool: 'Thước cặp đo TT thật (dài × rộng × cao, Ø trục, vị trí bánh theo Y)',
    passCriterion: 'Có số đo thật; gá B22 và lỗ puli B23 cắt theo số thật',
    blockedParts: 'B22, B23, B06, B02',
    cadStatus: 'Để tham số trong B06/B22/B23 (không chốt theo số cũ 70×22×18)',
    benchStatus: 'Chưa xác định được — đo TT thật trước khi cắt gá',
  },
  {
    code: 'V-9',
    title: 'Lực stall + kích thước servo thật',
    methodAndTool: 'Servo kéo quả cân qua ròng rọc ở 6V ghi stall; thước cặp đo SG90/MG996R',
    passCriterion: 'Stall MG996R ≥9,4 kg·cm (nếu thấp hơn phải báo đội ý tưởng thêm giảm tốc S2)',
    blockedParts: 'B24, B12, B13, B14, B10',
    cadStatus: 'Ghi rõ 9,4 kg·cm là số datasheet; hốc servo B12 để tham số',
    benchStatus: 'Chưa xác định được — đo lực kéo thật ở 6V',
  },
  {
    code: 'M-m',
    title: 'Cân từng cụm + toàn robot thật',
    methodAndTool: 'Cân điện tử nhà bếp (±1 g): cân riêng B13, B14, B12, pin B21, mạch B20',
    passCriterion: 'Có khối lượng thật từng cụm; ghi CoG thật; chốt tỉ số giảm tốc S2 (O-4)',
    blockedParts: 'B12, B13, B14, B20, B21',
    cadStatus: 'Ước tính lập kế hoạch ~528 g cụm tháp+tay (CHƯA ĐO); ghi rõ bảng khối lượng',
    benchStatus: 'Chưa xác định được — cân thật sau khi gia công',
  },
  {
    code: 'M-μ1',
    title: 'Hệ số ma sát μ EVA–bánh xe',
    methodAndTool: 'Kéo khối bánh xe trên thảm EVA thật bằng cân lò xo tới khi trượt (lặp 5 lần)',
    passCriterion: 'μ_s ≥0,30 (biên ~30% trên ngưỡng quay gấp 0,23); 0,23–0,30 hạn chế tốc độ quay',
    blockedParts: 'B22',
    cadStatus: 'Dùng bánh nhựa không gai cứng theo RC01',
    benchStatus: 'Chưa xác định được — kéo thử trên thảm EVA thật',
  },
  {
    code: 'K-B2',
    title: 'Vít tải với 10 bóng thật (0 kẹt, ≤3 s/bóng)',
    methodAndTool: 'Chế vít Ø50/ống Ø56 thử, cho 10 bóng chạy liên tục; bấm giờ từng bóng',
    passCriterion: '0 kẹt / 10 bóng; nâng 1 bóng ≤3 s (vít ≥133,3 rpm có tải)',
    blockedParts: 'B05, B04, B06, B23, B08',
    cadStatus: 'Vít Ø50 bước 45 mm, ống Ø56, cửa vào 55 mm, cửa xả sự cố có mặt',
    benchStatus: 'Chưa xác định được — thử 10 bóng thật trên cụm vít ráp',
  },
  {
    code: 'K-B3',
    title: 'TCS3200 đọc màu ở cửa ra vít tải (cả khi vít đang chạy)',
    methodAndTool: 'Đọc bóng cam/xanh khi bóng dừng trong khay, ánh sáng sân — thử cả khi vít tải đang chạy',
    passCriterion: 'Đúng ≥9/10 lần mỗi màu; ghi rõ khoảng cách đọc và thời gian ổn định',
    blockedParts: 'B11, B10',
    cadStatus: 'Bố trí điểm đọc là điểm bóng DỪNG thật trong khay (không đọc trên bóng đang bị vít đẩy)',
    benchStatus: 'Chưa xác định được — hiệu chuẩn thực tế với GY-31',
  },
  {
    code: 'K-B4',
    title: 'Mô-men tời leo với tải thật',
    methodAndTool: 'Treo robot (khối lượng thật) bằng tời vít vô tận M4, đo dòng/mô-men',
    passCriterion: 'Nâng được toàn bộ khối lượng + biên độ ≥30%; tự khóa khi ngắt điện (không tụt)',
    blockedParts: 'B18, B19, B17',
    cadStatus: 'Thông số ren CHƯA ĐO — không tính được tự khóa (F-B0); cửa sổ lực–tốc độ không có nghiệm',
    benchStatus: 'Chưa xác định được — thử treo tải thật (T4)',
  },
  {
    code: 'K-B5',
    title: 'Tay đặt bóng vào R1/R2 (10 bóng)',
    methodAndTool: 'Mô hình núi đúng kích thước (~400×400, đỉnh Z≈160), tay đặt 10 bóng',
    passCriterion: 'Rơi đúng rãnh ≥9/10; không bóng sai vị trí (−3đ); thả ≤30 mm trên đáy rãnh',
    blockedParts: 'B13, B14',
    cadStatus: 'Tâm cốc tới gần nhất 10,1 mm (R1) / 8,8 mm (R2) so với tâm rãnh — trong sai số cốc ±10 mm',
    benchStatus: 'Chưa xác định được — thử đặt 10 bóng trên núi mô phỏng',
  },
  {
    code: 'K-B6',
    title: 'Móc leo + thanh 1300 mm ở cao 650 mm',
    methodAndTool: 'Móc thử lên thanh thật, treo 30 s',
    passCriterion: 'Không trượt, không tuột; chiều cao robot ≤850 mm',
    blockedParts: 'B17, B19',
    cadStatus: 'Móc phải vươn ≥207,4 mm trên đỉnh robot; hành trình móc CHƯA ĐO (S-P0-07)',
    benchStatus: 'Chưa xác định được — thử móc trên thanh thật',
  },
  {
    code: 'T2',
    title: 'Cắm cờ 5/5 trên núi thật',
    methodAndTool: 'Áp mặt trước robot tì sát chân núi, căn vuông góc; cắm 5 lần; đo R01 từ mặt trước nhất thật',
    passCriterion: '5/5 cờ vào lỗ Ø45 đứng vững nghiêng ≤45°, tổng dài R01 ≤500 mm (tới mép cốc)',
    blockedParts: 'B13, B14, B15, B16',
    cadStatus: 'Điểm chờ: tâm cốc 169,2 mm ngoài mặt trước, tổng dài tới mép cốc 479,2 mm (biên 20,8 mm); bao D5 max 498,5 mm ở elev 0° (biên 1,5 mm) — Lệnh 07 §2',
    benchStatus: 'Chưa xác định được — thử 5/5 trên núi thật sau khi đo V-29',
  },
  {
    code: 'T4',
    title: 'Treo thử tời leo với tải thật (QUYẾT ĐỊNH GIỮ/HOÃN LEO)',
    methodAndTool: 'Treo robot (hoặc bao cát ~3 kg) lên thanh xà thật bằng tời + vít vô tận sẽ dùng; ngắt điện 30 s; bấm giờ leo 650 mm',
    passCriterion: '30 s không tụt + leo ≤20 s (chưa kể di chuyển) → đủ điều kiện QUAY LẠI leo (cần thêm ông chủ quyết lại; điểm trận 242đ). Tụt hoặc >20 s → giữ nguyên nhánh hoãn leo 220đ',
    blockedParts: 'B17, B18, B19',
    cadStatus: 'Cửa sổ lực–tốc độ không có nghiệm với số hiện tại (G-P0-01)',
    benchStatus: 'Chưa xác định được — thử T4 trước khi chốt cụm leo',
  },
  {
    code: 'T7',
    title: 'Thả bóng vào rãnh mockup (chốt cao độ thả)',
    methodAndTool: 'Mockup rãnh bằng vật liệu núi thật (đáy 5/80/110, gờ 10/15), thả bóng từ 15/30/50/100 mm, đếm số bóng lăn ra ngoài (10 lần/cao độ)',
    passCriterion: 'Chốt cao độ thả tối đa + quy trình "hạ sát rồi mở cốc" (đặt, không thả rơi)',
    blockedParts: 'B14, quy trình đặt DR-4',
    cadStatus: 'Đã sửa tâm bóng R1/R2 = 25/100 mm & mô phỏng đặt sát đáy không thả rơi',
    benchStatus: 'Chưa xác định được — hệ số nảy e=0,85 là giả định minh họa, cần thử T7 thật',
  },
  {
    code: 'T8',
    title: 'Vít tải dừng giữa chừng (K-B2 mở rộng)',
    methodAndTool: 'Ống + vít thật, 10 bóng; nâng 3 bóng lên giữa ống, dừng 10 s, đếm bóng tụt; bấm giờ 10 bóng',
    passCriterion: '0 bóng tụt quá 45 mm (1 bước vít) + ≤3 s/bóng → giữ thiết kế. Tụt quá 45 mm → kiểm tra lá một chiều (kẹt/rách/mòn) rồi thử lại. Chậm → giãn timeline lượt, báo đội ý tưởng.',
    blockedParts: 'B05, B04, B08',
    cadStatus: 'Lá một chiều chống tụt (Lệnh 03): 13 lá PETG 0,5 mm, cách 22,5 mm — tụt tối đa 22,5 mm < 45 mm (lý thuyết). Mô phỏng có chế độ thử T8 (dừng vít 10 s, 3 bóng giữa ống).',
    benchStatus: 'Chưa xác định được — thử dừng giữa chừng trên cụm vít thật (lá đã gắn)',
  },
];

/** Mandatory Operating & Driving Rules (một nguồn: thingbotSpecs.ts DRIVING_RULES_B) */
export const DRIVING_RULES: DrivingRuleItem[] = [...DRIVING_RULES_B];

/** Điểm còn mở — ghi rõ trong app (tab kiểm tra) và báo cáo, KHÔNG giấu (thingbotSpecs.ts). */
export const OPEN_ITEMS_B = OPEN_ITEMS;

/** Change Log: Lệnh 01 -> Lệnh 02 + Sửa lẫn Bot 1 (commit 7e19ee01) -> Bot 2 Mẫu B đúng */
export const CHANGELOG_V2: ChangeLogEntry[] = [
  {
    item: 'Danh tính bot trong repo',
    v1Value: 'Commit 7e19ee01 lẫn toàn bộ Bot 1 / Mẫu A (băng nghiêng 35° + tay 2 bậc, "ThingBot 01", 23 mảnh A01..H02, vai s=58 mm, cắm cờ 484,5 mm)',
    v2Value: 'Bot 2 "ThingBot 02" · Mẫu B (vít tải đứng + tháp xoay + tay 1 bậc + leo), 24 mảnh B01–B24',
    reason: 'Kiểm commit 7e19ee01: metadata.json, index.html, toàn bộ src/ đều là Mẫu A — viết lại đúng danh tính Bot 2 (Bước 2)',
  },
  {
    item: 'Cơ cấu truyền bóng',
    v1Value: 'Băng tải nghiêng 35° + 15 gờ bước 28 mm (Mẫu A)',
    v2Value: 'Vít tải đứng Ø50 trong ống Ø56, bước 45 mm, cao 300 mm (M3 chung đai với con lăn hút)',
    reason: '§B.2/B.3: vít đứng chiếm mặt bằng chỉ Ø56 mm, bóng kẹp giữa rãnh vít và thành ống nên không lăn ngược (chưa chứng minh khi dừng — F-B1/T8)',
  },
  {
    item: 'Tay servo + phân loại',
    v1Value: 'Tay 2 bậc (vai + khuỷu MG996R) + kẹp 2 ngón mở 46 mm + cửa đọc S5 + cửa phân luồng S4',
    v2Value: 'Tháp xoay ±180° (S1) + tay 1 bậc 328,5 mm (S2 — Lệnh 07 §2, cũ 350 mm) + cốc nhả Ø60 gimbal (S3) + nắp lật S4; đọc màu khi bóng DỪNG trong khay 2 ngăn (B09–B11)',
    reason: '§B.2/B.3/B.4 + Lệnh 02 §2.5 (cốc gimbal, không gắn cứng) + §2.6 (loại S1 chưa chốt)',
  },
  {
    item: 'Cao độ trục tháp',
    v1Value: 'Không ghi trong brief (Lệnh 02 §2.3: "≤221,8 mm mới tới được miệng lỗ")',
    v2Value: 'Trục (140, 140, Z=315 mm) — O-1 TÍNH LẠI (Lệnh 08 §5, K5)',
    reason: 'Cửa sổ khả thi [315,3; 320,8] (cờ Z ≤ 320,8; R1 Z ≤ 320,9; R2 Z ≤ 334,3; cất Z ≥ 315,3); chốt 318 mm (giữa cửa sổ): cờ 349,05 (biên 0,95); R1 357,6 (tới gần 7,6 < 10); R2 339,3 (biên 10,7); cất STOW_UP (45°, +66,4°) → bao 280×297×657,2 mm (Lệnh 06; Lệnh 07 §7 hiệu chỉnh 655,7 → 657,2 do boss đầu Ø28; cất cũ −59,0° → bao 297,5, đáy cốc cách sàn 0,49 mm, VOID — xuyên 2 vách 27,47 mm). Z=321 cũ nằm ngoài cửa sổ 0,2 mm. Hai giới hạn Lệnh 02 §2.3 (≤221,8; ≤276,6) KHÔNG áp dụng — giả định cốc hạ tới miệng lỗ Z=160, tiền đề sai. LỊCH SỬ: cửa sổ [315,3; 320,8] + Z=318 (Lệnh 03–07) tính cho tay 350 mm — VOID cho tay 328,5 mm. LỆNH 08 §5 (K5) TÍNH LẠI: cửa sổ mới Z ≤ 318,27 mm (chặn bởi cờ/chờ: dy 309,08 mm; R1 Z ≤ 320,79; R2 Z ≤ 346,77); cận dưới cũ 315,3 VOID (cận dưới nay là cơ khí: cột B12 177 mm, đế Z 150); chốt Z=315 (hạ 3 mm, biên WAIT 0,09 → 1,09 mm); góc đặt bộ (C′) R1 −60,35° / R2 −41,46° / FIRE −58,74° (tầm với tới đích 324,3 / 325,2 / 324,3 mm); bao cất STOW_UP 280×297×654,2 mm ở Z=315. Đội xây PHẢI chạy lại toàn bộ SAT ở Z=315 trước khi cắt (scripts/sat_lenh08_z315.py).',
  },
  {
    item: 'Tư thế cắm cờ & biên R01',
    v1Value: '484,5 mm (biên 15,5 mm) — số của Mẫu A',
    v2Value: '498,5 mm tới MÉP CỐC (tâm cốc 188,5 mm ngoài mặt trước), biên 1,5 mm danh nghĩa / 0,0 mm worst-case',
    reason: 'Đo theo mặt trước nhất thật (mép cốc + dung sai) theo Lệnh 02 §2.3/§4.5; bảng §4.5 ghi "467–470 mm, biên 30–33 mm" là đo tới tâm cốc — đã sửa ở đây, ghi rõ mâu thuẫn',
  },
  {
    item: 'Khay chờ & giá giữ cờ',
    v1Value: 'Khay 2 ngăn Z~300 + giá cờ (chưa có thiết kế) — tay 350 mm "phải với tới khay"',
    v2Value: 'Khay B09 + máng trượt gập 2 đoạn + giá cờ gập (tay 178,5 mm) chung điểm chờ (Y=-188,5, Z=200) — HƯỚNG CHÍNH ĐÃ DUYỆT (Lệnh 03)',
    reason: 'Tay cứng 350 mm từ trục tâm thân không với tới điểm nào trên thân ở Z~300 (mặt cầu R=350 chỉ cắt cột thân ở Z ≳ 600) — khay/cờ trên thân không gắp trực tiếp được. Lệnh 03 giải 2 mâu thuẫn: dốc máng 12,5° đều (cần 451 mm chạy) → 2 đoạn 12,5° + 28,5°; tấm giá 60×180 ngắn hơn 188,5 mm → tay gập 178,5 mm vươn ra điểm chờ. Lệnh 04 sửa handoff P0-1/P0-2 (trong hướng O-2 đã duyệt): B đổi thành 123,2 mm @8° (đầu máng Y=-122, Z=260,2) — xem thingbotSpecs.ts CHUTE.',
  },
  {
    item: 'Đường triển khai P8f* (Lệnh 06)',
    v1Value: 'Lệnh 05 (b)+(d-mix): ray B15 đỉnh Z=245 + máng A xẻ rãnh suốt + máng B xẻ tới s=70 + vách B02 khoét khe X 76–204 × Z 245–306 + tư thế cất (45°, −59,0°) — 0 cặp ở tư thế MỞ danh nghĩa nhưng 18 cặp xuyên thật ở vị trí trung gian (TG1–TG6) + trạng thái mặc định kẹt (tay cất × vách trái 18,88 mm); Lệnh 05 DỪNG GIỮA CHỪNG (CHƯA ĐẠT 7 P0 / 15 P1 / 6 P2)',
    v2Value: 'P8f*: vách trước thành khung frame85 (2 vách hông + dải dưới Z 15–70 — CHỐT Z 70 theo audit TS 02/12/2026) + giá cờ 2 ray hẹp 12 mm + khối bản lề Z 140–153 + trụ Z 0–140 gắn từ đáy + đuôi máng B xẻ rãnh toàn chiều dài (s=123,2) + giằng tay chẻ 2 mảnh + tư thế cất STOW_UP (45°, +66,4°) + ổ cắm cờ S-D (ống lót Ø14×30 trên cột cờ) + chốt tiếp cận α=13° — SAT 0 cặp toàn đường (G1/G2) + quét dung sai elev ±2° / yaw ±1°',
    reason: 'Kiểm chứng Lệnh 05: (b)+(d-mix) chỉ cứu tư thế cuối, không cứu đường triển khai; tay đặt bóng xuyên vách trước 46–52 mm (R1 52,00; R2 46,07; FIRE 52,00) → phải bỏ vách đặc. Lệnh 06 §1–§6: thay cả vách, cờ, đuôi máng, giằng và tư thế cất; thứ tự mở bắt buộc cờ → máng A → máng B → chốt tiếp cận. Dang dở Lệnh 05 đã làm xong (§6): R2 −39,0° (rơi vật lý +3,3 mm), WAIT_POINT Z=205,5 (vị trí nghỉ thật của bóng), lái 16 mm trước khi cắm cờ vào sim, beltRatioM3=1,25 nối vào code (tốc độ vít 15,71 rad/s), roll test ±10 mm. S5 (bộ nhân cam 4 nấc) CHỜ QUYẾT ĐỊNH — không chế tạo đĩa cam.',
  },
  {
    item: 'Điểm robot & điểm trận',
    v1Value: '110đ robot (12 bóng + cờ), trận ~220–230đ (×1,00)',
    v2Value: '100đ robot (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận 220đ (×1,00 — hoãn leo đã chốt, Lệnh 03); 242đ (×1,10) chỉ là dự phòng khi T4 ĐẠT + ông chủ quyết lại',
    reason: '§B.5: Mẫu B chỉ nhắm R1/R2 (đủ 100đ robot); R3 để đồng đội hoặc bản sau',
  },
  {
    item: 'Lệnh 07 (02/12/2026) — rút tay + điểm chờ + máng B + S5 cam + cắm cờ sớm',
    v1Value: 'Tay 350 mm + điểm chờ (Y=-188,5, Z=200) + máng B 123,2 mm + góc đặt lửa −53,7° / R1 −55,0° / R2 −39,0° + S5 CHỜ QUYẾT ĐỊNH + cắm cờ lượt 4 (120–160 s) + bao D5 520 mm (VI PHẠM R01) + bao cất 655,7 mm + đế cờ Ø42',
    v2Value: 'Tay 328,5 mm + điểm chờ (Y=-169,2, Z=207,0) + máng B 107,0 mm (chốt sau quét roll test; ~103,7 mm nghiên cứu TRƯỢT 9/10 + 43/50) + góc đặt bộ (C) lửa −59,01° / R1 −60,61° / R2 −41,85° + S5 cam Ø45×3 ĐÃ DUYỆT (19:11) + cắm cờ SỚM 10–30 s (bóng 30–162 s) + bao D5 max 498,5 mm (điểm chờ 479,2 mm) + bao cất 657,2 mm (số cũ thiếu boss đầu Ø28) + BỎ đế cờ Ø42 + khe máng X 117–131 + chặn cứng yaw ±0,5° + rãnh đĩa B14 17×30 mm',
    reason: 'Lệnh 07 §0–§7: tay 350 cho bao D5 520 mm > R01 500 mm → rút tay 21,5 mm + dời điểm chờ 20,55 mm về gốc tay + rút máng B 19,5 mm → bao D5 498,5 mm (biên 1,5 mm), trường hợp xấu tay ngang cũng ĐẠT (498,5 mm, trước VI PHẠM 520 mm). Góc đặt CHỈ dùng bộ (C) — bộ (A)/(B) chỉ để phân tích, KHÔNG TRỘN; bộ (C) ĐÃ được kiểm chứng độc lập tính lại (sat_lenh07_verify_l07.py exit 0 + SAT 15 trục Python — góc khớp lệnh). S5 ĐÃ DUYỆT làm bộ nhân cam 4 nấc (chỉ kéo chốt ~0,03–0,115 kg·cm; CẤM lái trực tiếp cờ 0,85 > 0,72); báo BTC theo RE05 lúc nộp. ⛔ N-P0-19 DỪNG: rãnh đĩa B14 17×30 theo lệnh KHÔNG chứa được cột/ống ở điểm chờ mới (tay 328,5 mm) — đĩa va cột từ elev ≈ −8,5° tới WAIT (cột ở ΔY −14,8, rãnh chỉ tới −4); rãnh cần Y [−21,7..+11,6] (dài 33,3 mm), mở mép TRƯỚC — chờ nghiên cứu/hội đồng quyết lại, KHÔNG tự sửa lén. ⛔ DỪNG MỚI (audit TS Lệnh 07, 02/12/2026): tư thế đặt bộ (C) R1 −60,61° / FIRE −59,01° làm ray tay B13 xuyên dải dưới vách trước B02 (Z 15–70): R1 danh nghĩa 12,3 mm (dung sai elev ±2°: 2,3–22,4 mm — cả 9 mẫu đều xuyên), FIRE danh nghĩa 4,3 mm (dung sai −2°: 14,3 mm; +2°: sạch); R2 −41,85° và WAIT −19,8° sạch. Kiểm chứng độc lập 2 phương pháp (audit TS OBB + SAT 15 trục Python) khớp ≤0,2 mm. KHÔNG tự sửa (không hạ dải, không đổi góc, không đổi đường đi) — chờ hội đồng/nghiên cứu quyết. Cửa sổ O-1 [315,3; 320,8] tính cho tay 350 cũ, CHƯA tính lại cho tay 328,5 — Z=318 giữ nguyên. Cáp cam ~306/158/183/306 mm là ƯỚC LƯỢNG (đo lại trên mô hình trước khi cắt); máng B 107,0 mm ĐÃ CHỐT sau quét roll test (cửa sổ ĐẠT [105,5; 109,0] mm — BIÊN MỎNG, MC hở mép nhỏ nhất 0,3 mm, bench M-1/M-2 quyết định cuối).',
  },
  {
    item: 'Lệnh 08 (02/12/2026) — rãnh đĩa (B) + dải bậc thang + khe máng 2 + gốc local + hạ trục Z=315',
    v1Value: 'Rãnh đĩa B14 17×30 mm mở mép SAU (Y −4..+26) + dải dưới vách trước B02 đều Z 70 + khe máng 2 X 150–162 + local B15 z=Y−140 / B22 Y+68 sai mục tiêu + trục tháp Z=318 + góc đặt bộ (C) lửa −59,01° / R1 −60,61° / R2 −41,85° + WAIT tâm cốc Z=207,0 / bóng nghỉ 212,5 + bao cất 657,2 mm + 12 bóng (Lệnh 07 §5.2 ghi sai) + N-P0-19 DỪNG + N-P0-22 DỪNG (tay×vách R1 12,3 mm / FIRE 4,3 mm)',
    v2Value: 'Rãnh đĩa B14 (B) 17×35,6 mm mở mép TRƯỚC (Y −26..+9,60) + dải dưới B02 BẬC THANG (a3): giữa X 116–164 đỉnh Z 17, 2 bên giữ Z 70 + khe máng 2 X 149–163 (dải giữa 18 mm) + local B15 z=Y−10 / B22 theo bảng Lệnh 08 §4 + trục tháp Z=315 (cột B12 177 mm) + góc đặt bộ (C\') lửa −58,74° / R1 −60,35° / R2 −41,46° + WAIT tâm cốc Z=207,0 (điểm chờ CỐ ĐỊNH — không đổi khi hạ trục; elev WAIT −19,8° → −19,26°, tầm với 327,41 mm, biên 1,09 mm) / bóng nghỉ 212,5 + bao cất 654,2 mm + 14 bóng, timeline bóng 30–170 s ở ~10 s/bóng + sau cắm lùi 22 mm ở WAIT thoát qua mép TRƯỚC',
    reason: 'Lệnh 08 §0–§6 + nghiên cứu Lệnh 08 (sat_lenh08_bot2.py exit 0, VERDICT ĐẠT) + SAT Z=315 của đội xây (scripts/sat_lenh08_z315.py, 0 cặp). N-P0-19: rãnh (B) D5/cắm/lùi đều SẠCH; rãnh kín (A) [−21,82..+9,60] KHÔNG cắm được cờ trực tiếp (xuyên 2,60 mm ở α=0° — kiểm chứng chỉ xét ống lót) — chỉ dùng kèm nâng-trước-khi-cắm tới elev −4,0°; Lệnh 07 §1.1 sai dấu (mở mép SAU → TRƯỚC). N-P0-22: dải bậc thang (a3) — boss đầu tay là cặp chặn cuối (cần đỉnh ≤ 17 mm); LOẠI (b) góc nông (rơi R1 19,4 mm > 13,8) + (c) đổi đường đi (xuyên ở tư thế đặt cuối). N-P1-18: khe 2 nới 1 mm/bên; dư 0,44–0,45 mm ở elev −17,8° + yaw ±1° là tiếp xúc góc, chỉ cữ yaw ±0,5° hoặc đo V9-5 mới đóng hẳn (ở Z=315: dư 0,35 mm ở elev −17,26° + yaw ±1° — SAT Z=315, cùng kết luận). N-P1-22/23: sửa gốc assembledCenter (B15 lệch −130 mm, B22 sai mục tiêu) + quét lại toàn bộ B01–B24 (chỉ B15/B22 sai — xem docs/che-tao/bang-goc-local.md). O-1 tính lại: Z ≤ 318,27 mm (cận dưới cũ 315,3 VOID); hạ trục 318 → 315 mm, biên WAIT 0,09 → 1,09 mm. Hạ Z KHÔNG sửa N-P0-22 (FIRE −58,74° vẫn dốc hơn ngưỡng sạch −58,1°). Trần sau Lệnh 08 (nếu sửa đúng + bench qua): 100đ/220đ. Rủi ro lớn nhất: biên bao D5 1,5 mm (worst-case 0,0) + biên WAIT 1,09 mm — đều mỏng, phụ thuộc dung sai chế tạo. Gate đo thật (khoảng trống trước núi ≥45 mm + V-29 MAX 4 núi + bench C-9/C-11/D-2/D-4/C-6/C-7/M-1/M-2/V-1/V9-5/K-B5) vẫn CHƯA ĐO — KHÔNG cắt thử trước khi CG-2 + CG-4 + CG-7 qua.',
  },
  {
    item: 'Cụm leo',
    v1Value: '"Càng giữ leo chống lật SG90" (sai brief) + leo 20 s chưa chứng minh',
    v2Value: 'Móc thụ động gập sát thân + tời vít vô tận M4 (thông số ren CHƯA ĐO) + phép thử T4 quyết định giữ/hoãn leo',
    reason: '§B.6 R-B4 + Lệnh 02 §2.7 (G-P0-01/F-B0/S-P0-07): cửa sổ lực–tốc độ không có nghiệm với số hiện tại; mô phỏng leo chỉ là minh họa có nhãn',
  },
];
