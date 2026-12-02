export type ModuleId =
  | "base-chassis"
  | "body-frame"
  | "drive-wheels"
  | "side-intake"
  | "vertical-auger"
  | "hopper-sorter"
  | "turret-slew"
  | "arm-cup"
  | "flag-holder"
  | "climb-hook"
  | "worm-winch"
  | "thingbot-board"
  | "battery-pack";

export type MaterialCategory =
  | "Formex 10 mm (Cắt laser)"
  | "Mica 5 mm (Cắt laser)"
  | "PETG in 3D (FDM)"
  | "Linh kiện điện tử / Cơ khí";

export interface HoleCoord {
  label: string;
  xMm: number;
  yMm: number;
  diameterMm: number;
}

export interface LaserPlateSpec {
  plateCode: string;
  moduleId: ModuleId;
  name: string;
  material: "Formex 10 mm" | "Mica 5 mm";
  thicknessMm: number;
  widthMm: number;
  heightMm: number;
  quantity: number;
  toleranceMm: string;
  originNote: string;
  assemblyNote: string;
  holes: HoleCoord[];
  cutouts?: Array<{
    label: string;
    xMm: number;
    yMm: number;
    wMm: number;
    hMm: number;
  }>;
}

export interface ModuleSpec {
  id: ModuleId;
  code: string;
  name: string;
  quantity: number;
  category:
    | "Khung & Di chuyển"
    | "Thu & Vít tải đứng"
    | "Phân loại & Tháp xoay"
    | "Cờ & Leo thang"
    | "Điện tử & Nguồn";
  materialType: MaterialCategory;
  materialDetail: string;
  thicknessMm: string;
  dimensionsMm: {
    length: number;
    width: number;
    height: number;
  };
  massGrams: number;
  hasStl: boolean;
  hasLaserDrawing: boolean;
  jointMechanism: string;
  fasteners: string;
  briefRef: string;
  explodeOffsetMm: [number, number, number];
  assemblyStage: number;
}

export interface R01PoseCheck {
  poseId: string;
  poseName: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  worstCaseLengthMm: number;
  worstCaseWidthMm: number;
  worstCaseHeightMm: number;
  limitText: string;
  minMarginMm: number;
  status: "ĐẠT" | "ĐẠT (CẬN BIÊN)";
  note: string;
}

export interface PortAllocation {
  port: string;
  category: "Động cơ TT (4/4)" | "Servo (4/5 + 1 dự phòng)" | "Cảm biến / Khác";
  device: string;
  specDetail: string;
  functionDesc: string;
  status: "Đã gán" | "DỰ PHÒNG TRỐNG";
}

export interface BomLineItem {
  code: string;
  name: string;
  category: "Điện tử KIT" | "Vật liệu tấm" | "In 3D PETG" | "Cơ khí & Ốc M3";
  spec: string;
  unit: string;
  qty: number;
  unitPriceVnd: number;
  source: string;
  priceStatus: "Giá công khai" | "Giá tham khảo VN";
}

export interface MatchTimelineStage {
  id: string;
  startSec: number;
  endSec: number;
  label: string;
  actionDesc: string;
  pointsAdded: number;
  cumulativeRobotPts: number;
}

export interface AssemblyStepSpec {
  stage: number;
  title: string;
  modules: ModuleId[];
  fasteners: string;
  tools: string;
  instruction: string;
  checkNote: string;
}

export interface SimulationState {
  playing: boolean;
  timeSec: number; // 0 .. 180s
  speed: number; // 0.5, 1, 2, 4
  showArena: boolean;
}

// =============================================================================
// SINGLE SOURCE OF TRUTH — FANROC 2026-2027 · LUẬT V4 · MẪU B (§B + §7)
// Scale: 1 Three.js unit = 1.0 mm
// =============================================================================

export const BOT2_CONSTANTS = {
  competition: "FANROC 2026–2027 · CYAN FLAMES (Luật V4)",
  botName: "Bot 2 · ThingBot 02 — Mẫu B",
  subtitle: "Hút hông + Vít tải đứng Ø50/56 + Tháp xoay ±180° + Tời leo M4",
  // Bao hình thân thu gọn theo §B.3
  bodyLengthMm: 280,
  bodyWidthMm: 280,
  stowedHeightMm: 450,
  // Bóng & ống vít tải theo §B.2 & §B.3
  ballDiameterMm: 40,
  augerOuterDiaMm: 50,
  augerTubeOuterDiaMm: 56,
  augerTubeInnerDiaMm: 52,
  augerPitchMm: 45,
  augerHeightMm: 300,
  augerInletWidthMm: 55,
  intakeScoopWidthMm: 120,
  intakeFloorGapMm: 5,
  hopperHeightMm: 300,
  // Tháp xoay & tay theo §B.3 & §7.3 (lùi >=150 mm khỏi mép trước!)
  turretSetbackFromFrontMm: 155, // Z_three = -15mm (mép trước +140mm -> lùi 155mm >= 150mm)
  armEffectiveLengthMm: 335, // <= 340mm -> vươn qua mép trước = 180mm (460mm <= 500mm, biên 40mm!)
  releaseCupDiaMm: 60,
  // Leo thang theo §B.3 & §0
  ladderBarHeightMm: 650,
  ladderBarLengthMm: 1300,
  climbingMaxHeightMm: 620,
  // Vật liệu tấm theo HUONG_DAN §3
  formexThicknessMm: 10,
  micaThicknessMm: 5,
  // Thông số tời vít vô tận M4 & thời gian leo (P0-09)
  wormGearRatio: 20,
  winchDrumDiaMm: 24, // Tang Ø24mm -> 13.6s kéo + 5.9s tiếp cận/móc = 19.5s <= 20s
  estimatedRobotMassKg: 1.48,
  winchWorkingTorqueKgCm: 3.85,
  winchPullForceKgf: 3.21, // Dư biên 2.17x (>117% vượt yêu cầu >=30% K-B4)
  climbTotalEstimatedSec: 19.5,
  augerMinRpmRequired: 133, // 300mm / 45mm * 60 / 3s = 133.3 RPM (P1-08)
};

export const BOT2_MODULES: ModuleSpec[] = [
  {
    id: "base-chassis",
    code: "B2-01",
    name: "Tấm Khung Đáy Chính (Hốc Bánh & Cửa Xả)",
    quantity: 1,
    category: "Khung & Di chuyển",
    materialType: "Formex 10 mm (Cắt laser)",
    materialDetail: "Tấm Formex đen/trắng dày 10 mm cắt laser CNC",
    thicknessMm: "10.0 mm",
    dimensionsMm: { length: 280, width: 280, height: 10 },
    massGrams: 165,
    hasStl: false,
    hasLaserDrawing: true,
    jointMechanism:
      "Mộng xuyên chữ T cho vách đứng + 2 hốc bánh Ø65 nằm lọt trong bao 280 mm + cửa xả sự cố chân vít tải",
    fasteners: "12× Vít M3×20 + 12× Đai ốc M3",
    briefRef: "§B.3 (280×280 mm), HUONG_DAN §3 (Formex 10 mm)",
    explodeOffsetMm: [0, -75, 0],
    assemblyStage: 1,
  },
  {
    id: "body-frame",
    code: "B2-02",
    name: "Khung Vách Đứng & Sàn Tầng Giữa (Z=220)",
    quantity: 1,
    category: "Khung & Di chuyển",
    materialType: "Mica 5 mm (Cắt laser)",
    materialDetail: "2 vách hông Formex 10 mm + Tầng giữa Mica trong 5 mm",
    thicknessMm: "10.0 mm / 5.0 mm",
    dimensionsMm: { length: 260, width: 240, height: 215 },
    massGrams: 240,
    hasStl: false,
    hasLaserDrawing: true,
    jointMechanism:
      "Khớp răng lược mộng xuyên Formex 10 mm + ke góc M3 + cổ tròn Ø57 mm ôm cố định ống vít tải đứng",
    fasteners: "16× Vít M3×16 + 16× Đai ốc M3 + 8× Ke góc L",
    briefRef: "§B.3, §7.1 mục 2 (Formex 10 mm + Mica 5 mm)",
    explodeOffsetMm: [0, 145, 0],
    assemblyStage: 2,
  },
  {
    id: "drive-wheels",
    code: "B2-03",
    name: "Hệ Truyền Động 2 Bánh Lái (M1/M2) + 2 Caster",
    quantity: 1,
    category: "Khung & Di chuyển",
    materialType: "Linh kiện điện tử / Cơ khí",
    materialDetail: "2× TT 1:48 (M1/M2) + 2× Bánh Ø65 + 2× Caster + Gá PETG",
    thicknessMm: "Gá PETG 4.0 mm",
    dimensionsMm: { length: 260, width: 276, height: 65 },
    massGrams: 195,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Gá kẹp động cơ TT in PETG bắt ốc M3×30 xuyên lỗ thân TT; bánh Ø65 ăn khớp trục chữ D Ø5.4/3.7 mm nằm gọn trong rộng 280 mm",
    fasteners: "4× Vít M3×30 + 8× Vít M3×16 + 2× Vít tâm trục M2.5×8",
    briefRef: "§B.4 (M1/M2 chạy, chừa M3 cho hút+vít, M4 cho tời)",
    explodeOffsetMm: [0, -125, 0],
    assemblyStage: 1,
  },
  {
    id: "side-intake",
    code: "B2-04",
    name: "Cụm Hút Hông Trái (Con Lăn + Scoop 120 mm, M3)",
    quantity: 1,
    category: "Thu & Vít tải đứng",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Khung máng Scoop PETG + Con lăn cao su Ø48 + TT M3 + Đai GT2",
    thicknessMm: "Thành PETG 3.5 mm",
    dimensionsMm: { length: 120, width: 74, height: 78 },
    massGrams: 115,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Miệng hút rộng 120 mm, khe sàn 5 mm, cổ nạp thu hẹp đúng 55 mm (chống 2 bóng Ø40 chui cùng lúc); puly GT2 chung đai M3 đồng bộ vít tải",
    fasteners: "4× Vít M3×16 + 2× Vít M3×30 (M3) + 1× Dây đai GT2 240 mm",
    briefRef: "§B.2, §B.4 (M3 chung đai), §B.6 R-B1, §7.3",
    explodeOffsetMm: [-215, -35, 0],
    assemblyStage: 3,
  },
  {
    id: "vertical-auger",
    code: "B2-05",
    name: "Vít Tải Đứng Ø50 / Ống Ø56 (Bước 45, Cao 300)",
    quantity: 1,
    category: "Thu & Vít tải đứng",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Trục vít xoắn PETG Ø50 (bước 45) + Ống Mica trong Ø56 + Cửa xả",
    thicknessMm: "Ống 2.0 mm / Cánh vít 3.2 mm",
    dimensionsMm: { length: 68, width: 68, height: 300 },
    massGrams: 145,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Bóng Ø40 nằm trong rãnh bước 45 mm giữa trục vít Ø50 và ống trong Ø52 (không lăn ngược); chân ống có cửa xả sự cố mở chốt nhanh + ổ bi 608ZZ",
    fasteners: "6× Vít M3×12 + 2× Ổ bi 608ZZ + Puly GT2 20T đồng bộ M3",
    briefRef: "§B.2, §B.3 (Ø50/Ø56, bước 45, cao 300), §7.3, P1-08",
    explodeOffsetMm: [-115, 55, 0],
    assemblyStage: 3,
  },
  {
    id: "hopper-sorter",
    code: "B2-06",
    name: "Khay Chờ 2 Ngăn (Z=300) + TCS3200 + Nắp Lật S4",
    quantity: 1,
    category: "Phân loại & Tháp xoay",
    materialType: "Mica 5 mm (Cắt laser)",
    materialDetail: "Khay Mica trong 5 mm (2 ngăn Cam/Xanh) + TCS3200 + Servo S4 SG90",
    thicknessMm: "5.0 mm",
    dimensionsMm: { length: 132, width: 108, height: 68 },
    massGrams: 110,
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Cửa ra vít tải dẫn vào khoang DỪNG đọc màu TCS3200 (khoảng đọc 15 mm); nắp lật S4 (SG90) xoay ±35° gạt bóng vào Ngăn Cam hoặc Ngăn Xanh (mỗi ngăn 1 bóng)",
    fasteners: "6× Vít M3×12 + 2× Vít M2×8 (SG90 S4) + 2× Vít M3 (TCS3200)",
    briefRef: "§B.2, §B.3 (Z=300, 2 ngăn), §B.6 R-B2, §7.3, P1-01",
    explodeOffsetMm: [-95, 165, -25],
    assemblyStage: 4,
  },
  {
    id: "turret-slew",
    code: "B2-07",
    name: "Tháp Xoay ±180° (S1 MG996R + Bánh Răng 2:1)",
    quantity: 1,
    category: "Phân loại & Tháp xoay",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Ổ đỡ xoay PETG Ø92 + Cặp bánh răng 2:1 (32T/16T) + MG996R S1",
    thicknessMm: "Vành PETG 6.0 mm",
    dimensionsMm: { length: 98, width: 98, height: 86 },
    massGrams: 135,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Đặt trục tháp lùi 155 mm khỏi mép trước (≥150 mm theo §7.3); truyền động bánh răng PETG tỉ số 2:1 biến hành trình 180° của MG996R thành góc xoay đủ ±180° (360°) có phanh giữ",
    fasteners: "4× Vít M3×16 (đế tháp) + 4× Vít M3×10 (MG996R S1) + Ổ bi 6808",
    briefRef: "§B.3, §B.4 (S1 ±180°), §7.3 (lùi ≥150 mm), P1-03",
    explodeOffsetMm: [0, 145, 0],
    assemblyStage: 5,
  },
  {
    id: "arm-cup",
    code: "B2-08",
    name: "Tay 1 Bậc Tự Do (S2, 335 mm) + Cốc Nhả Ø60 (S3)",
    quantity: 1,
    category: "Phân loại & Tháp xoay",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Cần tay Mica 5 mm / PETG + MG996R S2 (0–85°) + Cốc Ø60 PETG + SG90 S3",
    thicknessMm: "Mica 5.0 mm / Cốc PETG 3.0 mm",
    dimensionsMm: { length: 335, width: 66, height: 74 },
    massGrams: 125,
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Khớp vai S2 (MG996R) nâng hạ 0–85° (gập 85° cao tổng ≤450 mm); đầu tay gắn Cốc nhả Ø60 mm (tha sai số ±10 mm) mở đáy bằng SG90 S3 + khe giữ cờ Ø10 mm",
    fasteners: "4× Vít M3×12 (đĩa nhôm 25T S2) + 2× Vít M2×8 (SG90 S3)",
    briefRef: "§B.2, §B.3 (tay ≤340 mm, cốc Ø60), P2-01",
    explodeOffsetMm: [0, 215, 95],
    assemblyStage: 6,
  },
  {
    id: "flag-holder",
    code: "B2-09",
    name: "Giá Giữ Cờ Trên Thân & Cờ Nạp Sẵn (Lượt 4)",
    quantity: 1,
    category: "Cờ & Leo thang",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Ngàm kẹp đàn hồi PETG + Ống định vị đáy + Cờ cột Ø10×180 mm",
    thicknessMm: "Ngàm PETG 3.2 mm",
    dimensionsMm: { length: 48, width: 44, height: 195 },
    massGrams: 52,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Gắn trên tầng giữa góc phải-sau (X=+96, Z=-88); ngàm chữ C đàn hồi giữ cột cờ Ø10 chắc chắn suốt lượt 1–3, đến lượt 4 tháp S1 quay về -142° cho cốc S3 kẹp & rút thẳng lên cắm vào lỗ Ø45",
    fasteners: "2× Vít M3×14 bắt xuống tấm Mica tầng giữa",
    briefRef: "§B.6 điều kiện 1, §7.3 Mẫu B, P0-08",
    explodeOffsetMm: [120, 225, -75],
    assemblyStage: 6,
  },
  {
    id: "climb-hook",
    code: "B2-10",
    name: "Móc Leo Thụ Động Gập Sát Thân (Thanh 650 mm)",
    quantity: 1,
    category: "Cờ & Leo thang",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Thanh vươn 2 đoạn PETG gia cường + Móc chữ J miệng 48 mm + Chốt lẫy",
    thicknessMm: "Thành móc PETG 8.0 mm (infill 60%)",
    dimensionsMm: { length: 58, width: 42, height: 390 },
    massGrams: 85,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Gập gọn sát vách phải thân lúc xuất phát (cao 435 mm ≤ 450 mm); khi vào pha leo 160–180 s, thanh trượt vươn cao 668 mm móc chữ J ôm thanh thang 650 mm, cáp Dyneema nối thẳng xuống tời M4",
    fasteners: "4× Vít M4×18 (trục bản lề chịu lực) + Cáp dù Dyneema Ø1.5 mm",
    briefRef: "§B.2, §B.3 (cao leo ≤620 mm), §B.7 K-B6, P0-09",
    explodeOffsetMm: [135, 130, 35],
    assemblyStage: 7,
  },
  {
    id: "worm-winch",
    code: "B2-11",
    name: "Tời Leo Vít Vô Tận Tự Khóa (M4 — Không Pawl)",
    quantity: 1,
    category: "Cờ & Leo thang",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Hộp số trục vít – bánh vít 20:1 PETG + Tang cáp Ø24 + TT M4",
    thicknessMm: "Vỏ hộp số PETG 4.0 mm",
    dimensionsMm: { length: 78, width: 58, height: 56 },
    massGrams: 95,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Bộ truyền trục vít vô tận tỉ số 20:1 tự khóa 100% khi ngắt điện (KHÔNG dùng chốt pawl); lực kéo làm việc 3.21 kgf (~2.17× khối lượng robot 1.48 kg); kéo nâng 120 mm trong 13.6 s",
    fasteners: "4× Vít M3×16 (đế tời) + 2× Vít M3×30 (M4) + 2× Ổ bi 608ZZ",
    briefRef: "§B.2, §B.4 (M4 tời vít vô tận), §B.6 R-B4, K-B4, P0-09",
    explodeOffsetMm: [0, -25, 135],
    assemblyStage: 7,
  },
  {
    id: "thingbot-board",
    code: "B2-12",
    name: "Mạch ThingBot (Core + Shield) & Gá Rãnh Trượt ±15",
    quantity: 1,
    category: "Điện tử & Nguồn",
    materialType: "Linh kiện điện tử / Cơ khí",
    materialDetail: "Mạch ThingBot (ESP32-C3 + Shield) + 4 Trụ đồng M3 trên rãnh ±15 mm",
    thicknessMm: "PCB 1.6 mm + Trụ M3×10",
    dimensionsMm: { length: 78, width: 58, height: 28 },
    massGrams: 62,
    hasStl: false,
    hasLaserDrawing: false,
    jointMechanism:
      "Bắt trên 4 rãnh trượt chữ thập ±15 mm cắt sẵn ở tầng giữa Mica 5 mm (vì kích thước lỗ ThingBot thật V-1 chưa đo); thoáng cổng M1–M4, S1–S5 (S5 trống), PS2, USB-C",
    fasteners: "4× Trụ đồng M3×10 + 4× Vít M3×6 + Long đền nhựa cách điện",
    briefRef: "§7.2 (ThingBot bắt buộc, rãnh ±15 mm V-1), §B.4",
    explodeOffsetMm: [15, 225, -115],
    assemblyStage: 5,
  },
  {
    id: "battery-pack",
    code: "B2-13",
    name: "Khay 2 Cell Pin 18650 (7.4V) Đối Trọng Trượt Nhanh",
    quantity: 1,
    category: "Điện tử & Nguồn",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Khay trượt PETG + 2 Cell 18650 (2S 7.4V) đặt thấp phía phải-sau",
    thicknessMm: "Khay PETG 3.0 mm",
    dimensionsMm: { length: 84, width: 48, height: 26 },
    massGrams: 118,
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Đặt sát khung đáy phía phải-sau (đối trọng trực tiếp với vít tải đứng ở hông trái); lắp trượt đuôi én 60° có lẫy cài đàn hồi thay pin nhanh không cần tháo tầng",
    fasteners: "2× Vít M3×12 (ray đáy) + Lẫy gài nhanh PETG",
    briefRef: "§0 & §7.2 (đúng 2 cell 18650), HUONG_DAN §3",
    explodeOffsetMm: [0, -45, -135],
    assemblyStage: 4,
  },
];

// =============================================================================
// BẢNG KIỂM R01 MỌI TƯ THẾ (P0-07, §B.3, §7.1 mục 5)
// Tính từ datum xấu nhất (mép ngoài khung/bánh/đầu cốc) + dung sai chế tạo ±2..5 mm
// =============================================================================
export const R01_POSE_CHECKS: R01PoseCheck[] = [
  {
    poseId: "R01-STOWED",
    poseName: "1. Tư thế xuất phát (Thu gọn hoàn toàn, cờ nạp sẵn)",
    lengthMm: 280,
    widthMm: 280,
    heightMm: 450,
    worstCaseLengthMm: 283,
    worstCaseWidthMm: 283,
    worstCaseHeightMm: 454,
    limitText: "≤ 300 × 300 × 850 mm",
    minMarginMm: 17,
    status: "ĐẠT",
    note: "Bánh Ø65 nằm lọt hốc khung 280 mm; vít tải Ø56 sát hông trái trong bao; tay gập 85° & móc leo gập sát thân ≤450 mm (biên danh nghĩa 20/20/400 mm).",
  },
  {
    poseId: "R01-FLAG",
    poseName: "2. Tay vươn cắm cờ (L=335 mm, tháp lùi 155 mm khỏi mép trước)",
    lengthMm: 465,
    widthMm: 280,
    heightMm: 445,
    worstCaseLengthMm: 472,
    worstCaseWidthMm: 283,
    worstCaseHeightMm: 450,
    limitText: "≤ 500 mm (1 chiều) × 300 × 850 mm",
    minMarginMm: 28,
    status: "ĐẠT",
    note: "Đã áp dụng điều kiện §7.3: lùi trục tháp 155 mm (≥150 mm) và tay hiệu dụng 335 mm (≤340 mm) nên vươn qua mép trước 185 mm → dài 465 mm, biên worst-case 28 mm (thay vì 10 mm ở bản thảo cũ). Điều kiện V-29: lỗ cờ cách chân núi ≤200 mm.",
  },
  {
    poseId: "R01-BALL-R2",
    poseName: "3. Tay vươn đặt bóng xanh vào rãnh R2 (góc nâng 28°)",
    lengthMm: 438,
    widthMm: 280,
    heightMm: 420,
    worstCaseLengthMm: 444,
    worstCaseWidthMm: 283,
    worstCaseHeightMm: 425,
    limitText: "≤ 500 mm (1 chiều) × 300 × 850 mm",
    minMarginMm: 56,
    status: "ĐẠT",
    note: "Cốc nhả Ø60 mở phía trên rãnh R2 (Z=95 mm), chiều ngang giữ nguyên 280 mm (không mở rộng 2 chiều đồng thời).",
  },
  {
    poseId: "R01-CLIMB",
    poseName: "4. Đang leo (Treo hoàn toàn dưới thanh thang 650 mm trong Khu Đất)",
    lengthMm: 280,
    widthMm: 280,
    heightMm: 620,
    worstCaseLengthMm: 284,
    worstCaseWidthMm: 284,
    worstCaseHeightMm: 626,
    limitText: "Cao ≤ 850 mm (R01 + luật leo V4)",
    minMarginMm: 224,
    status: "ĐẠT",
    note: "Móc chữ J treo trên thanh 650 mm, đỉnh thân robot ≤620 mm (biên 224 mm dưới 850 mm); đáy bánh cao hơn sàn 120 mm, treo hoàn toàn trong Khu Đất (+0,10 hệ số). Không chạm/trèo lên núi (đạt P12).",
  },
];

// =============================================================================
// BẢNG NGÂN SÁCH CỔNG (4 TT + 5 SERVO — S5 DỰ PHÒNG TRỐNG) (§B.4, P0-07, P1-03)
// =============================================================================
export const PORT_BUDGET: PortAllocation[] = [
  {
    port: "M1",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (Trái)",
    specDetail: "6V, 200 RPM, stall 0.8 kg·cm, bánh Ø65",
    functionDesc: "Di chuyển dẫn động vi sai bánh trái",
    status: "Đã gán",
  },
  {
    port: "M2",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (Phải)",
    specDetail: "6V, 200 RPM, stall 0.8 kg·cm, bánh Ø65",
    functionDesc: "Di chuyển dẫn động vi sai bánh phải",
    status: "Đã gán",
  },
  {
    port: "M3",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (CHUNG ĐAI GT2)",
    specDetail: "Puly 20T + đai GT2 đồng bộ con lăn hút & vít tải Ø50",
    functionDesc: "Quay con lăn hút hông trái + trục vít tải đứng đồng nhịp (chống 2 bóng chui cùng lúc)",
    status: "Đã gán",
  },
  {
    port: "M4",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (Tời vít vô tận)",
    specDetail: "Truyền trục vít – bánh vít 20:1 tự khóa + tang cáp Ø24 mm",
    functionDesc: "Kéo tời leo thanh 650 mm, tự khóa 100% khi ngắt điện (KHÔNG dùng pawl)",
    status: "Đã gán",
  },
  {
    port: "S1",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "MG996R 180° + Bánh răng tăng tốc 2:1 (32T/16T)",
    specDetail: "Góc ra tháp ±180° (tổng 360°), giữ phanh vị trí",
    functionDesc: "Xoay tháp Slew giữa Khay chờ, Núi, Khu Chữa Cháy và Giá giữ cờ",
    status: "Đã gán",
  },
  {
    port: "S2",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "MG996R 180° (Tay 1 bậc tự do)",
    specDetail: "Cánh tay dài hiệu dụng 335 mm, góc 0°–85°",
    functionDesc: "Nâng/hạ tay đặt bóng R1/R2, thả Khu CC và rút/ấn cờ thẳng đứng",
    status: "Đã gán",
  },
  {
    port: "S3",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "SG90 180° (Cốc nhả Ø60 mm)",
    specDetail: "Đóng/mở đáy cốc Ø60 mm + lẫy giữ thân cờ Ø10",
    functionDesc: "Giữ/nhả 1 bóng Ø40 (tha sai số ±10 mm) và kẹp/nhả cột cờ Ø10",
    status: "Đã gán",
  },
  {
    port: "S4",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "SG90 180° (Nắp lật phân luồng)",
    specDetail: "Góc gạt ±35° tại khay chờ 2 ngăn Z=300",
    functionDesc: "Phân loại bóng Cam / bóng Xanh sau khi TCS3200 đọc dừng",
    status: "Đã gán",
  },
  {
    port: "S5",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "DỰ PHÒNG (Trống)",
    specDetail: "Chưa gán tải — tuân thủ §B.4 & §7.2",
    functionDesc: "Giữ trống cho sửa chữa sau thử nghiệm (ví dụ cửa dừng vít tải nếu K-B3 yêu cầu)",
    status: "DỰ PHÒNG TRỐNG",
  },
  {
    port: "IO0/IO1 + IO4/IO5",
    category: "Cảm biến / Khác",
    device: "Cảm biến màu TCS3200 (GY-31)",
    specDetail: "Đặt tại khoang dừng cửa ra vít tải, cách bóng 15 mm",
    functionDesc: "Phân biệt bóng Cam / Xanh khi bóng dừng hẳn trước khi S4 gạt",
    status: "Đã gán",
  },
  {
    port: "PS2 (6-pin) & 2S",
    category: "Cảm biến / Khác",
    device: "Tay cầm PS2 + 2 Cell 18650 (7.4V)",
    specDetail: "Không Wi-Fi/BLE/Camera (tuân thủ luật V4)",
    functionDesc: "Điều khiển thủ công + cấp nguồn 7.4V cho mạch ThingBot",
    status: "Đã gán",
  },
];

// =============================================================================
// BOM CÓ GIÁ THẬT (P0-05) — Giá công khai ThingEdges + giá thị trường VN có nguồn
// =============================================================================
export const PRICED_BOM: BomLineItem[] = [
  {
    code: "EL-01",
    name: "Mạch điều khiển ThingBot (Core ESP32-C3 + Shield)",
    category: "Điện tử KIT",
    spec: "SKU: TB — bắt buộc chung kết quốc gia FANROC",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 959000,
    source: "thingedges.com/products/mach-thingbot-meo (đã kiểm chứng)",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-02",
    name: "Động cơ DC giảm tốc TT 1:48 (70×22.3×36.9 mm)",
    category: "Điện tử KIT",
    spec: "3–6V, 200 RPM @ 6V, trục chữ D Ø5.4/3.7 mm (M1–M4)",
    unit: "Cái",
    qty: 4,
    unitPriceVnd: 25000,
    source: "HShop / NShop VN (linh kiện TT 1:48 chuẩn)",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-03",
    name: "Bánh xe TT Ø65×26 mm + 2 Bánh tự lựa (Caster)",
    category: "Điện tử KIT",
    spec: "2 bánh chính khớp chữ D Ø65 + 2 bánh đa hướng bi thép",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 58000,
    source: "HShop / NShop VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-04",
    name: "Servo lực lớn MG996R 180° (nhông kim loại)",
    category: "Điện tử KIT",
    spec: "Stall 9.4 kg·cm @ 6V (S1 tháp xoay, S2 tay 1 bậc)",
    unit: "Cái",
    qty: 2,
    unitPriceVnd: 68000,
    source: "HShop / NShop VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-05",
    name: "Servo mini SG90 180° (cốc nhả S3, nắp lật S4, 1 dự phòng)",
    category: "Điện tử KIT",
    spec: "1.8 kg·cm @ 4.8V (S3, S4 + 1 dự phòng)",
    unit: "Cái",
    qty: 3,
    unitPriceVnd: 24000,
    source: "HShop / NShop VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-06",
    name: "Cảm biến màu TCS3200 (Module GY-31 có 4 LED trắng)",
    category: "Điện tử KIT",
    spec: "Đọc màu Cam/Xanh tại cửa ra vít tải Z=300",
    unit: "Cái",
    qty: 1,
    unitPriceVnd: 58000,
    source: "NShop / LinhKienDienTu VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-07",
    name: "Tay cầm PS2 không dây + Mạch nhận 6-pin + Dây 6P",
    category: "Điện tử KIT",
    spec: "Tương thích cổng PS2 6 chân trên ThingBotShield",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 155000,
    source: "HShop / NShop VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "EL-08",
    name: "2 Cell Pin 18650 (2S 7.4V, xả 10A) + Khay nối tiếp + Sạc 2S",
    category: "Điện tử KIT",
    spec: "Đúng 2 cell 18650 theo luật V4",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 195000,
    source: "Shop pin 18650 VN (Samsung/LG 2500mAh)",
    priceStatus: "Giá tham khảo VN",
  },
  {
    code: "MAT-01",
    name: "Tấm Formex 10 mm (khổ 600 × 600 mm + công cắt laser)",
    category: "Vật liệu tấm",
    spec: "Cắt khung đáy B2-01 + 2 vách hông B2-02 (dung sai ±0.5 mm)",
    unit: "Tấm",
    qty: 1,
    unitPriceVnd: 95000,
    source: "Xưởng cắt laser CNC địa phương (Formex 10 mm)",
    priceStatus: "Giá tham khảo VN",
  },
  {
    code: "MAT-02",
    name: "Tấm Mica trong đúc 5 mm (khổ 600 × 600 mm + công cắt laser)",
    category: "Vật liệu tấm",
    spec: "Tầng giữa B2-02 + Khay 2 ngăn B2-06 + Cần tay B2-08",
    unit: "Tấm",
    qty: 1,
    unitPriceVnd: 195000,
    source: "Xưởng cắt laser Mica địa phương (Mica 5 mm)",
    priceStatus: "Giá tham khảo VN",
  },
  {
    code: "MAT-03",
    name: "Ống Mica / Acrylic trong suốt Ø56 mm (dày 2 mm, dài 350 mm)",
    category: "Vật liệu tấm",
    spec: "Ống vỏ vít tải đứng Ø56 (trong Ø52), quan sát trực tiếp bóng",
    unit: "Ống",
    qty: 1,
    unitPriceVnd: 55000,
    source: "Nhà cung cấp ống Mica kỹ thuật VN",
    priceStatus: "Giá tham khảo VN",
  },
  {
    code: "FDM-01",
    name: "Nhựa in 3D PETG (~520 g cho 9 cụm chi tiết STL)",
    category: "In 3D PETG",
    spec: "Vít xoắn Ø50, Scoop, Tháp 2:1, Cốc Ø60, Giá cờ, Móc leo, Tời 20:1, Gá TT, Khay pin",
    unit: "Cuộn 1kg",
    qty: 1,
    unitPriceVnd: 260000,
    source: "eSUN / Sunlu PETG 1.75 mm chính hãng VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "HW-01",
    name: "Bộ truyền đai GT2 (2 Puly 20T + Dây đai 240 mm) & Ổ bi (608ZZ, 6808)",
    category: "Cơ khí & Ốc M3",
    spec: "Đồng bộ M3 hút–vít tải + ổ bi trục vít + ổ bi tháp xoay + đĩa nhôm 25T",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 135000,
    source: "Cửa hàng linh kiện máy in 3D / CNC VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "HW-02",
    name: "Bộ ốc vít M3/M4/M2 Inox 304 + Trụ đồng M3 + Cáp dù Dyneema Ø1.5",
    category: "Cơ khí & Ốc M3",
    spec: "60× Vít M3 (12/16/20/30), 60× Đai ốc M3, 4× M4×18, 4× Trụ đồng, 2 m cáp",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 95000,
    source: "Kim khí cơ khí M3/M4 VN",
    priceStatus: "Giá công khai",
  },
];

export function computeBomTotalVnd(): number {
  return PRICED_BOM.reduce((sum, item) => sum + item.qty * item.unitPriceVnd, 0);
}

// =============================================================================
// BẢN VẼ CẮT LASER (DXF & SVG) CHO MỌI MẢNH PHẲNG (P0-03, §7.1 mục 3)
// Gốc tọa độ (0,0) = góc dưới-trái của từng tấm phôi
// =============================================================================
export const LASER_PLATES: LaserPlateSpec[] = [
  {
    plateCode: "LP-01-BASE",
    moduleId: "base-chassis",
    name: "Tấm Khung Đáy Chính B2-01",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    quantity: 1,
    toleranceMm: "±0.5 mm (bù kerf 0.15 mm)",
    originNote: "Gốc (0,0) tại góc Sau-Trái; +X sang Phải (280), +Y lên Trước (280)",
    assemblyNote:
      "Lắp với 2 vách hông LP-02 bằng 8 ốc M3×20; lắp gá TT M1/M2 bằng 4 ốc M3×16; lắp tời M4 góc Phải-Trước.",
    holes: [
      { label: "H1-VachTrai1", xMm: 25, yMm: 60, diameterMm: 3.2 },
      { label: "H2-VachTrai2", xMm: 25, yMm: 220, diameterMm: 3.2 },
      { label: "H3-VachPhai1", xMm: 255, yMm: 60, diameterMm: 3.2 },
      { label: "H4-VachPhai2", xMm: 255, yMm: 220, diameterMm: 3.2 },
      { label: "H5-M1-A", xMm: 42, yMm: 120, diameterMm: 3.2 },
      { label: "H6-M1-B", xMm: 42, yMm: 160, diameterMm: 3.2 },
      { label: "H7-M2-A", xMm: 238, yMm: 120, diameterMm: 3.2 },
      { label: "H8-M2-B", xMm: 238, yMm: 160, diameterMm: 3.2 },
      { label: "H9-ToiM4-A", xMm: 200, yMm: 195, diameterMm: 3.2 },
      { label: "H10-ToiM4-B", xMm: 245, yMm: 195, diameterMm: 3.2 },
      { label: "H11-Pin-A", xMm: 185, yMm: 48, diameterMm: 3.2 },
      { label: "H12-Pin-B", xMm: 185, yMm: 112, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "HocBanhTrai", xMm: 0, yMm: 102, wMm: 34, hMm: 76 },
      { label: "HocBanhPhai", xMm: 246, yMm: 102, wMm: 34, hMm: 76 },
      { label: "CuaXaVitTai", xMm: 18, yMm: 188, wMm: 42, hMm: 42 },
    ],
  },
  {
    plateCode: "LP-02-SIDE",
    moduleId: "body-frame",
    name: "Vách Hông Đứng Trái & Phải B2-02 (2 tấm)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 240,
    heightMm: 210,
    quantity: 2,
    toleranceMm: "±0.5 mm (bù kerf 0.15 mm)",
    originNote: "Gốc (0,0) tại góc Dưới-Sau; +X lên Trước (240), +Y lên Đỉnh (210)",
    assemblyNote:
      "Dựng vuông góc trên tấm đáy LP-01 bằng ke L + ốc M3×20; đỉnh đỡ sàn tầng giữa LP-03 bằng ốc M3×16.",
    holes: [
      { label: "B1-DaySau", xMm: 40, yMm: 12, diameterMm: 3.2 },
      { label: "B2-DayTruoc", xMm: 200, yMm: 12, diameterMm: 3.2 },
      { label: "T1-TangSau", xMm: 40, yMm: 198, diameterMm: 3.2 },
      { label: "T2-TangTruoc", xMm: 200, yMm: 198, diameterMm: 3.2 },
      { label: "C1-MocLeo1", xMm: 160, yMm: 145, diameterMm: 4.2 },
      { label: "C2-MocLeo2", xMm: 160, yMm: 180, diameterMm: 4.2 },
    ],
    cutouts: [
      { label: "OThoangDay", xMm: 75, yMm: 55, wMm: 90, hMm: 85 },
    ],
  },
  {
    plateCode: "LP-03-DECK",
    moduleId: "body-frame",
    name: "Tấm Sàn Tầng Giữa & Rãnh ThingBot ±15 mm (Z=220)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 260,
    heightMm: 260,
    quantity: 1,
    toleranceMm: "±0.5 mm (bù kerf 0.15 mm)",
    originNote: "Gốc (0,0) tại góc Sau-Trái; +X sang Phải (260), +Y lên Trước (260)",
    assemblyNote:
      "Bắt lên đỉnh 2 vách LP-02; tâm (130, 115) lắp Tháp xoay B2-07 (lùi 155 mm tính từ mép trước thân 280); góc Sau-Phải có 4 rãnh ±15 mm cho ThingBot + Giá cờ B2-09.",
    holes: [
      { label: "Slew-1", xMm: 96, yMm: 81, diameterMm: 3.2 },
      { label: "Slew-2", xMm: 164, yMm: 81, diameterMm: 3.2 },
      { label: "Slew-3", xMm: 96, yMm: 149, diameterMm: 3.2 },
      { label: "Slew-4", xMm: 164, yMm: 149, diameterMm: 3.2 },
      { label: "Flag-1", xMm: 215, yMm: 42, diameterMm: 3.2 },
      { label: "Flag-2", xMm: 235, yMm: 42, diameterMm: 3.2 },
      { label: "TB-Slot1", xMm: 155, yMm: 25, diameterMm: 3.3 },
      { label: "TB-Slot2", xMm: 215, yMm: 25, diameterMm: 3.3 },
      { label: "TB-Slot3", xMm: 155, yMm: 75, diameterMm: 3.3 },
      { label: "TB-Slot4", xMm: 215, yMm: 75, diameterMm: 3.3 },
    ],
    cutouts: [
      { label: "CoOmOngVit57", xMm: 10, yMm: 102, wMm: 58, hMm: 58 },
      { label: "KheCapDay", xMm: 105, yMm: 210, wMm: 50, hMm: 16 },
    ],
  },
  {
    plateCode: "LP-04-HOPPER",
    moduleId: "hopper-sorter",
    name: "Bộ Tấm Khay Chờ 2 Ngăn Cam/Xanh B2-06 (Z=300)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 132,
    heightMm: 108,
    quantity: 1,
    toleranceMm: "±0.5 mm (bù kerf 0.15 mm)",
    originNote: "Gốc (0,0) tại góc Sau-Trái đáy khay; ngăn Cam phía Trước, ngăn Xanh phía Sau",
    assemblyNote:
      "Gắn ngang cửa ra ống vít tải Ø56 ở cao độ Z=300 mm; bắt TCS3200 phía trên cửa dừng và SG90 S4 ở trục nắp lật giữa.",
    holes: [
      { label: "TCS-1", xMm: 24, yMm: 42, diameterMm: 3.2 },
      { label: "TCS-2", xMm: 24, yMm: 66, diameterMm: 3.2 },
      { label: "S4-Pivot", xMm: 56, yMm: 54, diameterMm: 3.2 },
      { label: "Mount-1", xMm: 118, yMm: 16, diameterMm: 3.2 },
      { label: "Mount-2", xMm: 118, yMm: 92, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "LoGiuBongCam", xMm: 78, yMm: 64, wMm: 32, hMm: 32 },
      { label: "LoGiuBongXanh", xMm: 78, yMm: 12, wMm: 32, hMm: 32 },
    ],
  },
  {
    plateCode: "LP-05-ARM",
    moduleId: "arm-cup",
    name: "Cặp Thanh Cần Tay 1 Bậc Tự Do B2-08 (Dài hiệu dụng 335 mm)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 345,
    heightMm: 28,
    quantity: 2,
    toleranceMm: "±0.5 mm (bù kerf 0.15 mm)",
    originNote: "Gốc (0,0) tại tâm trục vai S2 (10, 14); tâm cốc nhả S3 tại (345-10, 14) -> L=335 mm",
    assemblyNote:
      "Bắt song song vào đĩa nhôm 25T của MG996R S2 bằng 4 ốc M3×12; đầu kia kẹp cốc nhả Ø60 PETG bằng 2 ốc M3×16.",
    holes: [
      { label: "Vai-Tam", xMm: 14, yMm: 14, diameterMm: 3.2 },
      { label: "Vai-25T-A", xMm: 22, yMm: 14, diameterMm: 3.2 },
      { label: "Vai-25T-B", xMm: 14, yMm: 22, diameterMm: 3.2 },
      { label: "Coc-A", xMm: 326, yMm: 8, diameterMm: 3.2 },
      { label: "Coc-B", xMm: 326, yMm: 20, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "KhoetNhe1", xMm: 60, yMm: 8, wMm: 105, hMm: 12 },
      { label: "KhoetNhe2", xMm: 185, yMm: 8, wMm: 115, hMm: 12 },
    ],
  },
];

// =============================================================================
// TIMELINE TRẬN ĐẤU 180 GIÂY THEO §B.5 + BƯỚC LẤY CỜ (P0-08) + LEO (P0-09)
// =============================================================================
export const MATCH_TIMELINE: MatchTimelineStage[] = [
  {
    id: "turn-1",
    startSec: 0,
    endSec: 35,
    label: "Lượt 1 · Hút 4 Cam → Khu Chữa Cháy",
    actionDesc:
      "Con lăn hông trái M3 cuốn 4 bóng cam qua cửa nạp 55 mm → vít tải đứng Ø50 nâng lên Z=300 → TCS3200 đọc dừng → S4 gạt ngăn Cam → tháp S1 + tay S2 + cốc Ø60 thả Khu Chữa Cháy.",
    pointsAdded: 20,
    cumulativeRobotPts: 20,
  },
  {
    id: "turn-2",
    startSec: 35,
    endSec: 75,
    label: "Lượt 2 · 3 Cam (Khu CC) + 1 Xanh (R1)",
    actionDesc:
      "Hút và nâng đồng nhịp M3; TCS3200 tách 3 cam / 1 xanh qua nắp lật S4; tháp xoay ±180° đặt 3 cam vào Khu Chữa Cháy và 1 xanh vào rãnh R1 (Z=15 mm).",
    pointsAdded: 20,
    cumulativeRobotPts: 40,
  },
  {
    id: "turn-3",
    startSec: 75,
    endSec: 120,
    label: "Lượt 3 · 3 Cam (Khu CC) + 1 Xanh (R1)",
    actionDesc:
      "Lặp chuỗi hút → vít tải đứng → phân loại 2 ngăn → cốc nhả Ø60 đặt 3 cam vào Khu Chữa Cháy và 1 xanh vào rãnh R1.",
    pointsAdded: 20,
    cumulativeRobotPts: 60,
  },
  {
    id: "turn-4",
    startSec: 120,
    endSec: 160,
    label: "Lượt 4 · 2 Xanh (R2) + LẤY CỜ & CẮM CỜ",
    actionDesc:
      "120–148 s: đặt 2 bóng xanh lên rãnh R2 (Z=95 mm, +20đ). 148–152 s: tháp S1 xoay -142° về Giá giữ cờ B2-09, cốc S3 kẹp & rút cờ thẳng lên. 152–160 s: xoay 0° vươn tới đỉnh núi (465 mm ≤ 500) ấn cờ vào lỗ Ø45 (+20đ).",
    pointsAdded: 40,
    cumulativeRobotPts: 100,
  },
  {
    id: "turn-climb",
    startSec: 160,
    endSec: 180,
    label: "Pha Leo (160–180 s) · Móc 650 mm & Tời Vít Vô Tận M4",
    actionDesc:
      "160–166 s: tiếp cận thanh thang 650 mm (Khu Đất) & bật móc thụ động B2-10 gài lên thanh. 166–179.5 s: tời vít vô tận M4 (20:1, tang Ø24) kéo robot treo hoàn toàn khỏi sàn 120 mm (đỉnh 620 mm ≤ 850) và tự khóa cơ học (+0,10 hệ số → 242đ trận).",
    pointsAdded: 0,
    cumulativeRobotPts: 100,
  },
];

// =============================================================================
// TRÌNH TỰ LẮP RÁP 7 BƯỚC (Mảnh + Ốc M3 + Dụng cụ)
// =============================================================================
export const ASSEMBLY_STEPS: AssemblyStepSpec[] = [
  {
    stage: 1,
    title: "Khung Đáy Formex 10 mm & Hệ Bánh Lái M1/M2",
    modules: ["base-chassis", "drive-wheels"],
    fasteners: "4× Vít M3×30 + 8× Vít M3×16 + 2× M2.5×8",
    tools: "Lục giác 2.5 mm, tua-vít bake, thước kẹp",
    instruction:
      "Bắt 2 gá động cơ TT PETG vào hốc bánh trên tấm đáy Formex B2-01, lắp 2 động cơ M1/M2 + bánh Ø65 sao cho mép ngoài bánh không vượt quá 280 mm; gắn 2 bánh đa hướng (caster) trước/sau.",
    checkNote: "Đo kiểm bề rộng phủ bì bánh ≤ 280 mm (biên R01 = 20 mm).",
  },
  {
    stage: 2,
    title: "Dựng Vách Hông Formex 10 mm & Sàn Tầng Giữa Mica 5 mm",
    modules: ["base-chassis", "drive-wheels", "body-frame"],
    fasteners: "16× Vít M3×20/16 + 16× Đai ốc M3 + 8× Ke góc L",
    tools: "Lục giác 2.5 mm, ê-ke vuông 90°",
    instruction:
      "Dựng 2 vách hông Formex LP-02 vuông góc trên tấm đáy, đặt sàn tầng giữa Mica 5 mm LP-03 ở cao độ Z=220 mm sao cho cổ tròn Ø57 mm nằm đúng tâm lỗ cửa xả phía hông trái.",
    checkNote: "Kiểm tra độ vuông góc vách đứng trước khi siết chặt hoàn toàn.",
  },
  {
    stage: 3,
    title: "Lắp Cụm Hút Hông Trái & Vít Tải Đứng Ø50/56 Chung Đai M3",
    modules: ["base-chassis", "drive-wheels", "body-frame", "side-intake", "vertical-auger"],
    fasteners: "10× Vít M3×16 + 2× M3×30 + Đai GT2 240 mm + 2× 608ZZ",
    tools: "Lục giác 2.5 mm, bóng thử Ø40 mm",
    instruction:
      "Lắp ống Mica trong Ø56 xuyên qua cổ ôm tầng giữa, đặt trục vít xoắn PETG Ø50 (bước 45 mm) lên ổ bi 608ZZ, gắn cụm Scoop + con lăn hông trái và căng dây đai GT2 nối chung động cơ TT M3.",
    checkNote: "Thử thả 5 bóng Ø40 qua cửa nạp 55 mm kiểm tra cửa xả chân ống đóng/mở trơn tru.",
  },
  {
    stage: 4,
    title: "Lắp Khay Chờ 2 Ngăn (Z=300) + TCS3200 + S4 & Khay Pin 2S",
    modules: [
      "base-chassis",
      "drive-wheels",
      "body-frame",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "battery-pack",
    ],
    fasteners: "8× Vít M3×12 + 2× M2×8 (S4 SG90)",
    tools: "Lục giác 2.5 mm, tua-vít nhỏ M2",
    instruction:
      "Gắn khay chờ 2 ngăn Mica B2-06 khớp miệng ra ống vít tải ở Z=300 mm; bắt TCS3200 cách mặt bóng 15 mm và servo nắp lật S4; trượt khay 2 cell pin 18650 B2-13 vào ray đối trọng phía phải-sau.",
    checkNote: "Kiểm tra S4 gạt sạch sang ngăn Cam / Xanh mà không cạ thành Mica.",
  },
  {
    stage: 5,
    title: "Lắp Tháp Xoay ±180° (S1 2:1) & Mạch ThingBot Trên Rãnh ±15 mm",
    modules: [
      "base-chassis",
      "drive-wheels",
      "body-frame",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "battery-pack",
      "turret-slew",
      "thingbot-board",
    ],
    fasteners: "8× Vít M3×16 + 4× Trụ đồng M3×10 + 4× Vít M3×6",
    tools: "Lục giác 2.5 mm, cờ-lê 5.5 mm",
    instruction:
      "Bắt đế tháp xoay B2-07 tại vị trí lùi 155 mm khỏi mép trước thân, ăn khớp cặp bánh răng PETG 2:1 với MG996R S1; lắp lỏng 4 trụ đồng M3 trong 4 rãnh trượt ±15 mm rồi bắt mạch ThingBot (V-1).",
    checkNote: "Quay thử tháp ±180° đảm bảo không chạm ống vít tải và không đứt dây.",
  },
  {
    stage: 6,
    title: "Lắp Tay 1 Bậc S2 + Cốc Nhả Ø60 S3 & Giá Giữ Cờ B2-09",
    modules: [
      "base-chassis",
      "drive-wheels",
      "body-frame",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "battery-pack",
      "turret-slew",
      "thingbot-board",
      "arm-cup",
      "flag-holder",
    ],
    fasteners: "6× Vít M3×12 + 2× M3×14 + 2× M2×8 (S3 SG90)",
    tools: "Lục giác 2.5 mm, thước đo góc",
    instruction:
      "Bắt cặp cần tay Mica dài hiệu dụng 335 mm lên đĩa 25T của MG996R S2, gắn cốc nhả Ø60 mm + SG90 S3 ở đầu tay; lắp Giá giữ cờ PETG B2-09 góc phải-sau và cài thử cờ nạp sẵn.",
    checkNote: "Kiểm R01: tay gập 85° cao ≤450 mm; tay duỗi cắm cờ dài tổng ≤465 mm (≤500 mm).",
  },
  {
    stage: 7,
    title: "Lắp Tời Vít Vô Tận M4 Tự Khóa & Móc Leo Thụ Động 650 mm",
    modules: [
      "base-chassis",
      "drive-wheels",
      "body-frame",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "battery-pack",
      "turret-slew",
      "thingbot-board",
      "arm-cup",
      "flag-holder",
      "climb-hook",
      "worm-winch",
    ],
    fasteners: "4× Vít M4×18 + 6× Vít M3×16 + 2× M3×30 + Cáp Dyneema Ø1.5",
    tools: "Lục giác 3 mm & 2.5 mm, cân điện tử kiểm tải",
    instruction:
      "Bắt hộp số tời vít vô tận M4 (20:1) lên khung đáy góc phải-trước, buộc cáp Dyneema lên móc leo thụ động gập sát vách phải B2-10; đấu dây M1–M4, S1–S4 (để trống S5) và chạy thử đủ chuỗi 180 s.",
    checkNote: "Thử treo tĩnh 30 s ngắt điện (K-B4/K-B6) xác nhận tời vít vô tận không tụt 1 mm.",
  },
];
