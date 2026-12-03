/**
 * THINGBOT SPECS — BOT 2 "ThingBot 02" · MẪU B (Vít tải đứng + Tháp xoay + Tay 1 bậc + Leo HOÃN)
 * Nguồn số duy nhất (§B + §0 + §7 + Lệnh 01..08 — Vòng 2).
 */

export const BODY = {
  widthMm: 280,
  lengthMm: 280,
  heightMm: 450,
  centerX: 140,
  centerY: 140,
  r01StowedLimitMm: [300, 300, 850] as const,
  r01ExpandedMaxOneAxisMm: 500,
  frontWallStepped: {
    leftSideX: [76, 116] as const,
    leftSideTopZ: 70,
    middleX: [116, 164] as const,
    middleTopZ: 17,
    rightSideX: [164, 204] as const,
    rightSideTopZ: 70,
    bottomZ: 15,
  },
} as const;

export const TURRET = {
  axisX: 140,
  axisY: 140,
  axisZMm: 315,
  axisZWindowMaxMm: 318.27,
  columnHeightMm: 177,
  armLengthMm: 328.5,
  armEffectiveMaxMm: 340,
  cupDiaMm: 60,
  waitPoint: {
    x: 140,
    y: -169.2,
    z: 207.0,
    elevDeg: -19.26,
    reachMm: 327.41,
    marginMm: 1.09,
  },
  placeAnglesDeg: {
    R1: -60.35,
    R2: -41.46,
    FIRE: -58.74,
  },
  interlockMinRaisedElevDeg: 66.4,
  interlockTrueMinElevDeg: 56.0,
  sweepViolationBandsDeg: [
    [25, 65],
    [115, 155],
  ] as [number, number][],
  cupBaseSlotB: {
    widthMm: 17,
    lengthMm: 35.6,
    xRangeMm: [-8.5, 8.5] as const,
    yRangeMm: [-26.0, 9.6] as const,
    openEdge: 'front' as const,
    ballSagMm: 1.9,
  },
  placePoseWallCollision: 'CLOSED_BY_STEPPED_LOWER_BAR_Z17',
} as const;

export const SCREW = {
  diaMm: 50,
  tubeDiaMm: 56,
  tubeOuterDiaMm: 60,
  tubeHeightMm: 300,
  pitchMm: 45,
  helixAngleDeg: 16.0,
  rpmRequired: 133.3,
  beltRatioM3: 1.25,
  oneWayFlapsCount: 13,
  oneWayFlapSpacingMm: 22.5,
  maxDropOnStopMm: 22.5,
  t8DropLimitMm: 45.0,
} as const;

export const CHUTE = {
  segmentAMm: 81.9,
  segmentASlopeDeg: 12.5,
  segmentBMm: 107.0,
  segmentBSlopeDeg: 8.0,
  pivotA: { y: 80, z: 295 },
  hingeB: { y: 0, z: 277.3 },
  tip: { y: -106.0, z: 262.4 },
  armRailSlots: {
    slot1X: [117, 131] as [number, number],
    slot2X: [149, 163] as [number, number],
    stripsX: [
      [80, 117],
      [131, 149],
      [163, 200],
    ] as [number, number][],
    segmentBSlotLengthMm: 107.0,
  },
} as const;

export const FLAG_HOLDER = {
  armLengthMm: 178.5,
  pivotY: -10,
  pivotZ: 150,
  approachStopAlphaDeg: 13,
} as const;

export const FLAG = {
  poleDiaMm: 10,
  poleHeightMm: 140,
  clothWidthMm: 90,
  clothHeightMm: 60,
  holeDiaMm: 45,
  holeDepthCadMm: 30,
  holeDepthRuleMm: 45,
  sleeveOuterDiaMm: 14,
  sleeveInnerDiaMm: 10.5,
  sleeveLengthMm: 30,
} as const;

export const CAM_S5 = {
  discDiaMm: 45,
  discThicknessMm: 3,
  mountCoordMm: [200, 60, 440] as const,
  stepsDeg: [45, 90, 135, 180] as const,
  releaseOrder: ['flag', 'chuteA', 'chuteB', 'approachStop'] as const,
} as const;

export const TRENCH = {
  R1: {
    id: 'R1',
    bottomZ: 5,
    rimZ: 15,
    ballCenterZ: 25,
    frontDistMm: 65,
    dropLimitMm: 13.8,
    score: 5,
  },
  R2: {
    id: 'R2',
    bottomZ: 80,
    rimZ: 95,
    ballCenterZ: 100,
    frontDistMm: 120,
    dropLimitMm: 20.8,
    score: 10,
  },
  R3: {
    id: 'R3',
    bottomZ: 110,
    rimZ: 125,
    ballCenterZ: 130,
    frontDistMm: 158,
    dropLimitMm: 20.8,
    score: 20,
  },
  PEAK: {
    id: 'PEAK',
    bottomZ: 130,
    rimZ: 160,
    ballCenterZ: 160,
    frontDistMm: 204.5,
    holeDiaMm: 45,
    score: 20,
  },
} as const;

export const DRIVING_RULES_B = [
  {
    id: 'DR-1',
    title: 'Căn vuông góc chân núi trước khi cắm cờ / đặt bóng (S-P1-01, G-P1-03)',
    rule: 'Bắt buộc ép mặt trước phẳng của khung thân (Y=0) vuông góc với mép chân núi (gap=0) rồi mới lái tiến 16 mm cắm cờ và đặt bóng R1/R2; tiếp cận lệch góc làm lỗ cờ xa tới 230–262 mm, vượt tầm với.',
  },
  {
    id: 'DR-2',
    title: 'Khay chờ đầy 2/2 bóng thì tạm dừng vít tải M3',
    rule: 'Khi 2 ngăn khay B09 đã có đủ 2 bóng chờ gắp, tạm ngắt M3 để không dồn bóng thứ 3 ở cửa ra Z=300; lá một chiều PETG giữ bóng đang ở giữa ống không tụt quá 22,5 mm (< 45 mm, T8).',
  },
  {
    id: 'DR-3',
    title: 'Liên động xoay tháp R01 — CHỈ xoay khi tay dựng ≥66,4° (S-P0-05, Lệnh 06/07/08)',
    rule: 'Cấm xoay tháp S1 khi tay đang vươn ngang ở hai dải yaw 25°–65° và 115°–155° (vi phạm R01 388,6×388,6 mm ở 45°). Chuyển tư thế cất STOW_UP (45°, +66,4°) ↔ chờ (0°, −19,26°) bắt buộc TUẦN TỰ: nâng lên +66,4° → xoay yaw ở +66,4° → hạ xuống ở yaw 0°.',
  },
  {
    id: 'DR-4',
    title: 'Đặt bóng sát đáy rãnh theo bộ góc (C\') ở trục Z=315 + lùi 22 mm sau cắm cờ (Lệnh 08)',
    rule: 'Cắm cờ SỚM (10–30 s): mở cờ α=13° → hạ D5 qua rãnh đĩa (B) mở mép trước → lái 16 mm → hạ α=0° cắm cờ → LÙI 22 mm ở WAIT cho cột thoát qua mép trước rãnh (B). Đặt bóng ở bộ góc (C\'): R1 −60,35° (rơi ≤11,8 mm < 13,8 mm), R2 −41,46°, FIRE −58,74°; dừng 0,5 s hết rung mới mở cốc S3.',
  },
] as const;

export const OPEN_ITEMS = [
  {
    id: 'O-1',
    title: 'Cao độ trục tháp Z=315 mm (cửa sổ mới Z ≤ 318,27 mm — ĐÃ GIẢI ở mức mô hình, chờ V-29)',
    status: 'ĐÃ CHỐT MÔ HÌNH Z=315 · CHỜ V-29',
    detail: 'Hạ trục Z 318 → 315 mm (cột B12 177 mm) tăng biên WAIT từ 0,09 lên 1,09 mm với điểm chờ cố định (140, −169,2, 207,0), elev WAIT −19,26°, bộ góc (C\') R1 −60,35° / R2 −41,46° / FIRE −58,74°.',
  },
  {
    id: 'O-2',
    title: 'Máng trượt gập 2 đoạn A 81,9 mm @12,5° + B 107,0 mm @8° & khe máng 2 X 149–163',
    status: 'ROLL TEST 10/10 + 50/50 MC ĐẠT · CHỜ BENCH M-1/M-2 & V9-5',
    detail: 'Khe máng 2 nới 149–163 (dải giữa 18 mm): SẠCH ở yaw ±0,5° mọi elev và ở elev −21,26°/−19,26° yaw ±1°; dư 0,35 mm ở −17,26° + yaw ±1° là tiếp xúc góc cross-axis, chờ đo sai số yaw S1 thật (V9-5).',
  },
  {
    id: 'O-3',
    title: 'Nhánh HOÃN LEO 220đ đã chốt (Lệnh 03 — B17–B19 không lắp, M4 để trống)',
    status: 'ĐÃ CHỐT HOÃN LEO (220đ)',
    detail: 'Cửa sổ lực–tốc độ tời M4 ở 3 kg không có tỉ số truyền đơn thỏa đồng thời treo 30 s + leo ≤20 s (T4). Hoãn leo lấy 220đ (×1,00); chỉ xét lại nhánh 242đ nếu T4 ĐẠT và ông chủ quyết lại.',
  },
  {
    id: 'O-9',
    title: 'Rãnh đĩa cốc B14 (B) mở mép TRƯỚC [−26..+9,60] & dải vách trước BẬC THANG (a3) đỉnh giữa Z=17',
    status: 'ĐÓNG N-P0-19 & N-P0-22 Ở MỨC MÔ HÌNH (SAT Z=315 0 CẶP) · CHỜ BENCH C-9/C-11/C-6/C-7/D-2',
    detail: 'SAT Z=315 xác nhận D5 / cắm / lùi 22 mm = 0 cặp và tư thế đặt bộ (C\') R1/R2/FIRE/WAIT + dung sai = 0 cặp.',
  },
] as const;
