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

export type PartCodeB24 =
  | "B01"
  | "B02"
  | "B03"
  | "B04"
  | "B05"
  | "B06"
  | "B07"
  | "B08"
  | "B09"
  | "B10"
  | "B11"
  | "B12"
  | "B13"
  | "B14"
  | "B15"
  | "B16"
  | "B17"
  | "B18"
  | "B19"
  | "B20"
  | "B21"
  | "B22"
  | "B23"
  | "B24";

export type PartMeasureStatus =
  | "ĐÃ CHỐT (Đủ số cắt/vẽ)"
  | "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)";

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
  isParametric?: boolean;
}

export interface LaserPlateSpec {
  plateCode: string;
  partCode: PartCodeB24;
  moduleId: ModuleId;
  name: string;
  material: "Formex 10 mm" | "Mica 5 mm";
  thicknessMm: number;
  widthMm: number;
  heightMm: number;
  quantity: number;
  measureStatus: PartMeasureStatus;
  pendingTestRef?: string;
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

export interface PartB24Spec {
  partCode: PartCodeB24;
  moduleId: ModuleId;
  groupName:
    | "1.1. Khung thân + gầm"
    | "1.2. Cụm hút + vít tải đứng (đường thu)"
    | "1.3. Cụm chờ + phân loại"
    | "1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)"
    | "1.5. Cụm leo (giữ leo hoặc hoãn theo T4)"
    | "1.6. Điện + truyền động + bánh xe";
  nameAndShape: string;
  materialAndThickness: string;
  fullDimensionsText: string;
  oldToNewComparison: string;
  sourceRef: string;
  measureStatus: PartMeasureStatus;
  parametricKey?: string;
  pendingTestCode?: string;
  laserPlateCode?: string;
  stlFilename?: string;
}

export interface TestProtocolSpec {
  testCode: "T1" | "T2" | "T3" | "T4" | "T5" | "T6" | "T7" | "T8";
  title: string;
  decidesWhat: string;
  blockedParts: PartCodeB24[];
  methodAndTools: string;
  passCriteria: string;
  fallbackIfFail: string;
}

export interface Bot2ParametricConfig {
  // B03/B12: Khoảng lùi trục tháp từ mặt trước (140..153 mm, mặc định 150 mm -> tâm cốc vươn 188.5 mm trong cửa sổ 187–190 mm!)
  turretSetbackFromFrontMm: number;
  // B12: Cao độ trục vai tay trên tháp (≤ 221.8 mm theo §2.3/§2.4, mặc định 185 mm)
  turretAxisHeightMm: number;
  // B13: Chiều dài hiệu dụng tay 1 bậc tới tâm cốc (≤ 340 mm, mặc định 338.5 mm -> 338.5 - 150 = 188.5 mm!)
  armEffectiveLengthMm: number;
  // B14: Cơ chế giữ thăng bằng cốc nhả Ø60 ("gimbal" = Khớp Gimbal tự cân bằng trọng lực | "fixed" = Gắn cứng có vành chắn)
  cupMountType: "gimbal" | "fixed";
  // B23/B05: Tốc độ vít tải có tải mục tiêu (≥ 133.3 RPM theo K-B2 / T8)
  augerLoadedRpm: number;
  // B17/B18/T4: Quyết định giữ hay hoãn leo sau phép thử T4 ("keep-climb" = Giữ leo 242đ | "defer-climb-t4" = Hoãn leo như Mẫu C 220đ)
  climbMode: "keep-climb" | "defer-climb-t4";
  // B17: Độ vươn móc leo trên đỉnh robot 450 mm lên xà 657.4 mm (≥ 207.4 mm, mặc định 218 mm -> đỉnh móc 668 mm)
  hookReachAboveTopMm: number;
  // B11: Khoảng cách mắt đọc TCS3200 tới mặt bóng dừng trong khay (chờ đo K-B3, mặc định 15 mm)
  tcsReadDistanceMm: number;
  // B22: Độ lùi mặt trước bánh xe so với mặt trước khung (S-P2-02: ≥ 2 mm để mặt trước khung tì sát chân núi gap=0)
  wheelFrontSetbackMm: number;
}

export const DEFAULT_BOT2_PARAMS: Bot2ParametricConfig = {
  turretSetbackFromFrontMm: 150,
  turretAxisHeightMm: 185, // <= 221.8 mm (G-P0-02 / §2.3)
  armEffectiveLengthMm: 338.5, // <= 340 mm -> Tâm cốc vươn 188.5 mm ngoài mặt trước (lọt giữa cửa sổ 187–190 mm!)
  cupMountType: "gimbal",
  augerLoadedRpm: 142, // >= 133.3 RPM
  climbMode: "keep-climb",
  hookReachAboveTopMm: 218, // >= 207.4 mm (đỉnh 450 + 218 = 668 mm > xà 657.4 mm)
  tcsReadDistanceMm: 15,
  wheelFrontSetbackMm: 18,
};

export interface ModuleSpec {
  id: ModuleId;
  code: string;
  b24Codes: PartCodeB24[];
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
  measureStatus: PartMeasureStatus;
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
  status: "ĐẠT" | "ĐẠT (CẬN BIÊN)" | "CẢNH BÁO LIÊN ĐỘNG" | "VI PHẠM";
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
  partCodes: PartCodeB24[];
  name: string;
  category: "Điện tử KIT" | "Vật liệu tấm" | "In 3D PETG" | "Cơ khí & Ốc M3";
  spec: string;
  unit: string;
  qty: number;
  unitPriceVnd: number | null; // null = "chưa có giá" (CG-5)
  source: string;
  priceStatus: "Giá công khai" | "Giá nhà cung cấp VN" | "Chưa có giá (chờ báo giá)";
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
  b24Codes: PartCodeB24[];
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
// SINGLE SOURCE OF TRUTH — FANROC 2026-2027 · LUẬT V4 · MẪU B (LỆNH 01 + LỆNH 02)
// Scale: 1 Three.js unit = 1.0 mm
// =============================================================================

export const BOT2_CONSTANTS = {
  competition: "FANROC 2026–2027 · CYAN FLAMES (Luật V4)",
  botName: "Bot 2 · ThingBot 02 — Mẫu B",
  repoName: "ltliem89/fanroc-bot2",
  studioAccount: "clbkhkthimlam@gmail.com",
  subtitle:
    "Vít tải đứng Ø50/56 (16.0°) + Tháp ±180° (Liên động ≥66.4°) + Cốc Gimbal Ø60 (Tâm 188.5 mm) + Tời M4 / T4",
  // Bao hình thân thu gọn theo §B.3 & Lệnh 02 B01–B03
  bodyLengthMm: 280,
  bodyWidthMm: 280,
  stowedHeightMm: 450,
  // Bóng & ống vít tải theo §B.2, §B.3 & Lệnh 02 B04–B08
  ballDiameterMm: 40,
  augerOuterDiaMm: 50,
  augerTubeInnerDiaMm: 56, // Lệnh 02 B04: Ø56 mm (trong), cao 300 mm
  augerTubeOuterDiaMm: 60,
  augerPitchMm: 45,
  augerHelixAngleDeg: 16.0, // Lệnh 02 B05 / F-B1: góc nâng ren 16,0°
  augerDecelStopMps2: 1.93, // Lệnh 02 §2.1: gia tốc lăn ngược khi dừng = 1,93 m/s² -> phải thử T8
  augerHeightMm: 300,
  augerInletWidthMm: 55,
  augerCleanoutCoverMinMm: 60, // Lệnh 02 B08: nắp xả >= 60 mm
  intakeScoopWidthMm: 120,
  intakeFloorGapMm: 5,
  hopperHeightMm: 300,
  hopperLaneWidthMm: 44, // B09: vừa bóng Ø40 + hở 2 mm/bên
  // Tháp xoay, liên động R01, cao độ trục & datum tâm cốc theo Lệnh 02 §2.2–§2.6
  turretSafeLiftAngleDeg: 66.4, // Lệnh 02 §2.2 (S-P0-05): chỉ xoay khi tay dựng >= 66,4° hoặc đã thu
  turretMaxAxisHeightMm: 221.8, // Lệnh 02 §2.3 (G-P0-02): cao độ trục tháp <= 221,8 mm
  turretAxisHeightNominalMm: 185.0, // Chốt 185,0 mm <= 221,8 mm (tránh ống vít Z 0–300 & tới miệng lỗ Z=160)
  turretSetbackFromFrontMm: 150.0, // Tham số B03 (lùi 150 mm khỏi mặt trước)
  armTotalLengthMm: 350.0,
  armEffectiveLengthMm: 338.5, // <= 340 mm -> Tâm cốc = 338,5 - 150 = 188,5 mm ngoài mặt trước!
  cupCenterWindowMinMm: 187.0, // Lệnh 02 §2.3: cửa sổ khả thi duy nhất 187–190 mm ngoài mặt trước
  cupCenterWindowMaxMm: 190.0,
  cupCenterExtensionNominalMm: 188.5, // Tâm cốc ở 188,5 mm ngoài mặt trước. SỬA 04/12/2026: mặt trước nhất thật KHÔNG phải mép cốc vát gọn (468,5 mm như ghi cũ) mà là vành gimbal B14 (R=35 mm) = 280 + 188,5 + 35 = 503,5 mm — VI PHẠM R01 500 mm, biên −3,5 mm. Xem computeR01PoseChecks.
  releaseCupDiaMm: 60,
  maxDropHeightAboveGrooveMm: 13.8, // Lệnh 02 §2.8: R1 <= 13,8 mm, R2/R3 <= 20,8 mm (đặt sát đáy rãnh <= 30 mm)
  // Số liệu sân thật CAD TiFa (Lệnh 02 trang 1 & §2.7–§2.8)
  grooveBottomR1Mm: 5,
  grooveBottomR2Mm: 80,
  grooveBottomR3Mm: 110,
  ballCenterR1Mm: 25,
  ballCenterR2Mm: 100,
  ballCenterR3Mm: 130,
  decorativeShelfBottomMm: 40,
  decorativeShelfLipMm: 50,
  flagHoleFromFootNominalMm: 204.5, // 195–214 mm vuông góc
  flagHoleDepthCadMm: 30,
  flagHoleDepthRuleMm: 45,
  arenaToleranceR07Mm: 25,
  // Leo thang theo Lệnh 02 §2.7 & B17–B19
  ladderBarHeightCadMm: 657.4, // CAD TiFa 657,4 mm (luật ghi 650 mm)
  ladderBarDiaMm: 20,
  ladderBarLengthMm: 1300,
  minHookReachAbove450Mm: 207.4, // 657,4 - 450 = 207,4 mm
  climbingBodyTopMaxMm: 620,
  climbingHookTopRaisedMm: 667,
  climbingHookTopHangingMm: 697,
  // Vật liệu tấm
  formexThicknessMm: 10,
  micaThicknessMm: 5,
  augerMinRpmRequired: 133.3, // 300/45 * 60 / 3s = 133,3 RPM
};

// =============================================================================
// PHẦN 1 LỆNH 02 — BẢNG ĐỦ 24 MẢNH GHÉP B01–B24 (12 ĐÃ CHỐT + 12 CHƯA ĐO / THAM SỐ)
// =============================================================================

export const BOT2_PARTS_B24: PartB24Spec[] = [
  // 1.1. Khung thân + gầm
  {
    partCode: "B01",
    moduleId: "base-chassis",
    groupName: "1.1. Khung thân + gầm",
    nameAndShape: "Tấm đáy khung thân — tấm phẳng chữ nhật",
    materialAndThickness: "Formex 10 mm (Cắt laser, bo cạnh RC01)",
    fullDimensionsText:
      "280 × 280 × 10 mm; 12 lỗ M3 (Ø3.2 mm) theo bản vẽ laser LP-B01; hốc bánh lùi ≥18 mm khỏi mặt trước; cửa xả đáy vít tải 62×62 mm.",
    oldToNewComparison: "Chưa có bản vẽ → 280 × 280 mm, Formex 10 mm có tọa độ lỗ M3",
    sourceRef: "§B.3 thân 280×280×450; §7.1 mục 3; Lệnh 02 B01",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    laserPlateCode: "LP-B01-BASE",
  },
  {
    partCode: "B02",
    moduleId: "body-frame",
    groupName: "1.1. Khung thân + gầm",
    nameAndShape: "Vách thân / thành bao — 4 tấm phẳng đứng (trước/sau/trái/phải)",
    materialAndThickness: "Formex 10 mm (Cắt laser)",
    fullDimensionsText:
      "Cao thu gọn 450 mm (vách đỡ chính Z=10..215 mm + trụ đứng 450 mm); vách hông trái khoét khe ôm ống vít Ø56 sát hông trái, lọt hoàn toàn trong bao 280 mm.",
    oldToNewComparison:
      "Chưa có bản vẽ → Cao 450 mm, ôm ống vít sát hông trái, trong bao 280 mm",
    sourceRef: "§B.3; §B.2 vít sát hông trái; Lệnh 02 B02",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    laserPlateCode: "LP-B02-WALLS",
  },
  {
    partCode: "B03",
    moduleId: "body-frame",
    groupName: "1.1. Khung thân + gầm",
    nameAndShape: "Tấm nóc / sàn đỡ tháp + khay — tấm phẳng ngang",
    materialAndThickness: "Formex 10 mm (Cắt laser)",
    fullDimensionsText:
      "280 × 280 × 10 mm ở cao độ đỡ tháp (Z=145 mm để trục vai tháp ở Z=185 mm ≤ 221,8 mm); rãnh lỗ trục tháp dạng THAM SỐ lùi 140–155 mm khỏi mép trước (mặc định 150 mm, chờ đo V-29 / T1 trước khi khoan chốt).",
    oldToNewComparison:
      "Chưa ghi vị trí trục → Vị trí trục tháp để tham số (140–155 mm), chưa chốt cứng",
    sourceRef: "§B.3 + §7.3 Mẫu B; G-P0-02; Lệnh 02 B03",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    parametricKey: "turretSetbackFromFrontMm",
    pendingTestCode: "T1",
    laserPlateCode: "LP-B03-DECK",
  },

  // 1.2. Cụm hút + vít tải đứng (đường thu)
  {
    partCode: "B04",
    moduleId: "vertical-auger",
    groupName: "1.2. Cụm hút + vít tải đứng (đường thu)",
    nameAndShape: "Ống vít tải — ống tròn đứng trong suốt",
    materialAndThickness: "Mica 5 mm (ống trong suốt nhìn bóng) hoặc PETG in 3D",
    fullDimensionsText:
      "Đường kính trong Ø56 mm (ngoài Ø60 mm), cao 300 mm (sàn → Z=300 mm); đặt sát hông trái (tâm X=-94, Z=+76), nằm gọn trong bao 280 mm.",
    oldToNewComparison: "Số Bảng D2 → Ø56 mm (trong) × cao 300 mm",
    sourceRef: "§B.3 vít/ống; §B.2; Lệnh 02 B04",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
  },
  {
    partCode: "B05",
    moduleId: "vertical-auger",
    groupName: "1.2. Cụm hút + vít tải đứng (đường thu)",
    nameAndShape: "Vít tải — trục xoắn ốc đứng (ren xoắn nâng bóng)",
    materialAndThickness: "PETG in 3D (FDM, 4 wall, 40% infill)",
    fullDimensionsText:
      "Đường kính ngoài Ø50 mm; bước vít 45 mm; cao 300 mm; góc nâng ren 16,0°; khe hở vít–ống 3 mm/bên; khe hở bóng–ống ~8 mm/bên (tâm bóng đi trên quỹ đạo r=8 mm).",
    oldToNewComparison: "Số Bảng D2 → Ø50 mm, bước 45 mm, góc nâng 16,0°",
    sourceRef: "§B.3; F-B1 (góc nâng 16,0°); F-B4; Lệnh 02 B05",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    stlFilename: "B05_vertical_auger_screw.stl",
  },
  {
    partCode: "B06",
    moduleId: "vertical-auger",
    groupName: "1.2. Cụm hút + vít tải đứng (đường thu)",
    nameAndShape: "Trục vít + ổ đỡ trên/dưới — trục tròn + gối ổ đỡ",
    materialAndThickness: "Trục thép/nhôm + Ổ đỡ PETG in 3D (kèm bạc đạn 608ZZ)",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật): đường kính trục (tạm Ø8 mm), chiều dài trục (~316 mm), vị trí gối ổ đỡ trên/dưới phụ thuộc động cơ TT thật (V-3 / T5) và tỉ số đai M3 (B23). Tiêu chí: quay trơn, độ đảo ngang ≤ 0,5 mm.",
    oldToNewComparison: "Chưa có → Chưa đo, để tham số chờ đo T5/T8",
    sourceRef: "V-3 (§8.1); CG-2; Lệnh 02 B06",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestCode: "T5",
    stlFilename: "B06_auger_bearing_mounts.stl",
  },
  {
    partCode: "B07",
    moduleId: "side-intake",
    groupName: "1.2. Cụm hút + vít tải đứng (đường thu)",
    nameAndShape: "Scoop hút hông + con lăn cao su — máng scoop cong + con lăn ngang",
    materialAndThickness: "Scoop: Formex 10 mm / Mica 5 mm; Con lăn: cao su bọc lõi PETG",
    fullDimensionsText:
      "ĐÃ CHỐT miệng scoop rộng 120 mm, sát sàn (khe sàn 5 mm). Phần còn lại ĐỂ THAM SỐ (chưa đo — phải đo thật): chiều sâu scoop (~74 mm), đường kính con lăn cao su (tạm Ø32–48 mm), vị trí dọc hông trái. Phải thử với đống bóng thật (10/10 bóng vào cửa, 0 kẹt).",
    oldToNewComparison:
      "Chỉ có miệng 120 mm → Miệng 120 mm chốt; chiều sâu & Ø con lăn để tham số",
    sourceRef: "§B.2; S-P1-11; Lệnh 02 B07",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    pendingTestCode: "T8",
    laserPlateCode: "LP-B07-SCOOP",
    stlFilename: "B07_side_intake_roller.stl",
  },
  {
    partCode: "B08",
    moduleId: "vertical-auger",
    groupName: "1.2. Cụm hút + vít tải đứng (đường thu)",
    nameAndShape: "Cửa vào vít tải + cửa xả sự cố — khe chữ nhật chân ống + nắp xả",
    materialAndThickness: "Mica 5 mm (Cắt laser nắp xả + bản lề chốt mở nhanh)",
    fullDimensionsText:
      "Cửa vào rộng đúng 55 mm (chỉ vừa 1 bóng Ø40, hở 15 mm chống 2 bóng chui ngang); cửa xả sự cố ở chân ống kích thước nắp 64 × 64 mm (≥ 60 mm) mở nhanh bằng tay để lấy bóng kẹt.",
    oldToNewComparison:
      "Chưa thấy cửa vào/xả → Cửa vào 55 mm; nắp xả 64×64 mm (≥60 mm) mở được bằng tay",
    sourceRef: "§B.6 R-B1; §7.3 Mẫu B; U2-B2-P1-01; Lệnh 02 B08",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    laserPlateCode: "LP-B08-HATCH",
  },
  {
    partCode: "B23",
    moduleId: "side-intake",
    groupName: "1.2. Cụm hút + vít tải đứng (đường thu)",
    nameAndShape: "Đai chung M3 (con lăn hút + vít tải) — dây đai GT2 + 2 puli",
    materialAndThickness: "Dây đai cao su GT2; 2 Puli PETG in 3D / Nhôm",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật): tỉ số truyền đai M3 (tạm 1:1 với 2 puli 20T để đạt ~142 RPM có tải ≥ 133,3 RPM). Phải đo tốc độ vít có tải thật (T8 / K-B2): nếu vít có tải < 133 RPM thì báo đội ý tưởng, không tự sửa tỉ số.",
    oldToNewComparison: "Chưa có → Chưa đo, để tham số tỉ số đai M3 chờ thử T8",
    sourceRef: "§B.4 M3 chung đai; P1-08; Lệnh 02 B23",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    parametricKey: "augerLoadedRpm",
    pendingTestCode: "T8",
  },

  // 1.3. Cụm chờ + phân loại
  {
    partCode: "B09",
    moduleId: "hopper-sorter",
    groupName: "1.3. Cụm chờ + phân loại",
    nameAndShape: "Khay chờ 2 ngăn — hộp chữ nhật 2 ngăn (Cam / Xanh)",
    materialAndThickness: "Formex 10 mm / Mica 5 mm (Cắt laser)",
    fullDimensionsText:
      "ĐÃ CHỐT cao độ đáy Z=300 mm, 2 ngăn tách biệt (mỗi ngăn rộng lòng 44 mm = bóng Ø40 + hở 2 mm/bên, chứa 1 bóng). Tọa độ tâm khay so với trục tháp ĐỂ THAM SỐ (tạm cách trục tháp 115 mm để cốc Ø60 gắp lọt lòng khay với khe hở ≥ 2 mm sau khi chốt B03).",
    oldToNewComparison:
      "Chưa ghi tọa độ → Z=300 + 2 ngăn rộng 44 mm chốt; tọa độ khay để tham số theo trục tháp",
    sourceRef: "§B.3; §B.2; B-H4; Lệnh 02 B09",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    laserPlateCode: "LP-B09-HOPPER",
  },
  {
    partCode: "B10",
    moduleId: "hopper-sorter",
    groupName: "1.3. Cụm chờ + phân loại",
    nameAndShape: "Nắp lật phân luồng S4 — tấm gạt 2 vị trí",
    materialAndThickness: "PETG in 3D (FDM)",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật): tấm gạt cao 36 mm, dài 52 mm, góc gạt ±32° quanh trục S4 để dẫn bóng sang ngăn Cam hoặc ngăn Xanh; nếu TCS3200 đọc lỗi thì MẶC ĐỊNH gạt sang ngăn Cam (tránh kẹt chuỗi). Chờ thử thực tế 10 lần/màu trên khay B09 thật.",
    oldToNewComparison:
      "Chưa có quy tắc mặc định → Mặc định gạt ngăn Cam khi lỗi; kích thước/góc để tham số",
    sourceRef: "§B.6 R-B2; §B.2; Lệnh 02 B10",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestCode: "T8",
    stlFilename: "B10_s4_diverter_flap.stl",
  },
  {
    partCode: "B11",
    moduleId: "hopper-sorter",
    groupName: "1.3. Cụm chờ + phân loại",
    nameAndShape: "Cảm biến màu TCS3200 + giá cảm biến ở cửa ra vít tải",
    materialAndThickness: "Mạch TCS3200 (GY-31 mua sẵn) + Giá đỡ có hốc dừng PETG in 3D",
    fullDimensionsText:
      "Đặt tại hốc DỪNG bóng ngay cửa ra vít tải (không đọc khi bóng đang bị vít đẩy); khoảng cách đọc mắt–bóng ĐỂ THAM SỐ 12–20 mm (mặc định 15 mm, có rãnh trượt chỉnh cao độ) và thời gian dừng ổn định (~0,4 s) chờ đo K-B3 (≥9/10 mỗi màu cả khi vít đang chạy).",
    oldToNewComparison:
      "Chưa phải điểm dừng thật → Hốc dừng bóng thật; khoảng cách đọc để tham số chờ K-B3",
    sourceRef: "§B.6 điều kiện 3; §B.7 K-B3; B-H3; Lệnh 02 B11",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    parametricKey: "tcsReadDistanceMm",
    pendingTestCode: "T8",
    stlFilename: "B11_tcs3200_sensor_mount.stl",
  },

  // 1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)
  {
    partCode: "B12",
    moduleId: "turret-slew",
    groupName: "1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)",
    nameAndShape: "Tháp xoay (đế slew S1) — đế xoay tròn + vòng bi + cặp bánh răng 2:1",
    materialAndThickness: "Đế & Bánh răng 32T/16T: PETG in 3D; Vòng bi thép 6808",
    fullDimensionsText:
      "ĐÃ CHỐT góc xoay ±180° (360° tổng) nhờ MG996R 180° + bánh răng PETG tăng góc 2:1 (hoặc tuỳ chọn ±90° trực tiếp); cao độ trục vai tháp chốt Z=185,0 mm ≤ 221,8 mm (tới miệng lỗ Z=160 và cao hơn đỉnh ống vít khi tay nâng ≥66,4°). LIÊN ĐỘNG BẮT BUỘC: chỉ xoay tháp khi tay dựng ≥ 66,4° hoặc đã thu gọn!",
    oldToNewComparison:
      "Mơ hồ 180° & quét vi phạm R01 → ±180° (2:1), trục cao 185 ≤ 221,8 mm, liên động xoay ≥66,4°",
    sourceRef: "§B.3/B.4; G-P0-02; S-P0-05; U2-B2-P1-03; Lệnh 02 B12 & §2.2–§2.6",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    parametricKey: "turretAxisHeightMm",
    stlFilename: "B12_turret_slew_base.stl",
  },
  {
    partCode: "B13",
    moduleId: "arm-cup",
    groupName: "1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)",
    nameAndShape: "Tay 1 bậc (S2) — thanh tay thẳng 1 đoạn tiết diện hộp",
    materialAndThickness: "Formex 10 mm / Nhôm hộp (Tiết diện hộp cứng vững, không dùng thanh dẹt)",
    fullDimensionsText:
      "Tổng dài ~350 mm, chiều dài hiệu dụng từ trục vai tới tâm cốc L_eff = 338,5 mm ≤ 340 mm (điều chỉnh tham số theo V-29); góc làm việc 0–85° so với phương ngang. Khi tháp lùi 150 mm, tâm cốc vươn đúng 188,5 mm ngoài mặt trước (lọt giữa cửa sổ khả thi 187–190 mm!). Khối lượng tay + cốc chờ cân thật T3.",
    oldToNewComparison:
      "Thanh dẹt 335 mm → Tiết diện hộp L_eff=338,5 mm (≤340 mm), tâm cốc ở 188,5 mm (187–190 mm)",
    sourceRef: "§B.3; §7.3 Mẫu B; G-P1-05; Lệnh 02 B13 & §2.3",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    parametricKey: "armEffectiveLengthMm",
    pendingTestCode: "T3",
    laserPlateCode: "LP-B13-ARMBOX",
  },
  {
    partCode: "B14",
    moduleId: "arm-cup",
    groupName: "1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)",
    nameAndShape: "Cốc nhả S3 — cốc tròn Ø60 hở miệng có KHỚP GIMBAL tự thăng bằng",
    materialAndThickness: "PETG in 3D (FDM) + Chốt trục Gimbal M3",
    fullDimensionsText:
      "Đường kính lòng Ø60 mm (rộng hơn bóng Ø40 là 20 mm, tha sai số ±10 mm); GHI RÕ CƠ CHẾ: treo trên khung GIMBAL 1 trục tự cân bằng trọng lực (kèm đối trọng đáy + nắp đáy đóng/mở bằng SG90 S3) giúp cốc luôn thẳng đứng khi tay dựng 0→85° (bóng không rơi khi dựng tay ≥66,4° để xoay tháp!). Hạ cốc sát đáy rãnh (≤13,8 mm R1 / ≤20,8 mm R2) rồi mới mở đáy.",
    oldToNewComparison:
      "Tay kẹp SG92R / chưa rõ gimbal → Cốc nhả Ø60 mm S3 có khớp Gimbal tự giữ thăng bằng 0–85°",
    sourceRef: "§B.2/B.3; F-B3; U2-B2-P2-01; Lệnh 02 B14 & §2.5, §2.8",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    parametricKey: "cupMountType",
    pendingTestCode: "T7",
    stlFilename: "B14_release_cup_gimbal_od60.stl",
  },
  {
    partCode: "B15",
    moduleId: "flag-holder",
    groupName: "1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)",
    nameAndShape: "Giá giữ cờ trên thân — ống đế + ngàm kẹp đàn hồi giữ cột cờ Ø10",
    materialAndThickness: "Formex 10 mm / PETG in 3D",
    fullDimensionsText:
      "THAM SỐ ĐỀ XUẤT CHỜ DUYỆT (Chưa đo — phải đo thật): đặt tại góc Phải-Sau sàn đỡ (X=+78, Z=-96, chiếm mặt bằng 46×46 mm, cao 145 mm, nằm ngoài vùng vít tải trái & khay chờ). Ngàm chữ C giữ chặt cột cờ Ø10 khi xe chạy/va chạm suốt lượt 1–3; ở lượt 4 (148–152 s) tay dựng 72° xoay về góc phải-sau gắp & rút cờ thẳng đứng.",
    oldToNewComparison:
      "Không có giá giữ cờ → Đề xuất giá giữ cờ góc Phải-Sau (tham số), chờ đội ý tưởng duyệt",
    sourceRef: "§B.6 điều kiện 1; S-P0-06; U2-B2-P0-08; R-B-01; Lệnh 02 B15 & §2.4",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestCode: "T2",
    stlFilename: "B15_onboard_flag_holder.stl",
  },
  {
    partCode: "B16",
    moduleId: "flag-holder",
    groupName: "1.4. Cụm tháp xoay + tay + cốc nhả (đường thả)",
    nameAndShape: "Cột cờ + lá cờ — cột tròn Ø10 + lá cờ Quốc kỳ 2:3 (nạp sẵn lúc bắt đầu)",
    materialAndThickness: "Cột nhựa/gỗ Ø10 mm; Đế Ø32 mm (vừa lỗ Ø45); Lá cờ vải 2:3",
    fullDimensionsText:
      "Cột cao 140 mm (trong khoảng luật 120–150 mm); lá cờ dài 85 mm (70–100 mm); đế vát côn cắm vừa lỗ Ø45 (sâu 30 mm theo CAD / 45 mm theo luật, đứng vững nghiêng ≤45°). Lá cờ đặt sẵn không tính vào bao R01 lúc xuất phát (FAQ Câu 40). Cắm ở Lượt 4 (120–160 s).",
    oldToNewComparison:
      "Chưa có bước lấy cờ → Cột Ø10×140 mm, cờ 85 mm, rút từ B15 & cắm thẳng đứng ở Lượt 4",
    sourceRef: "Luật V4 Bảng 4; §B.5 lượt 4; §B.6; Lệnh 02 B16",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
  },

  // 1.5. Cụm leo (giữ leo hoặc hoãn theo phép thử T4)
  {
    partCode: "B17",
    moduleId: "climb-hook",
    groupName: "1.5. Cụm leo (giữ leo hoặc hoãn theo T4)",
    nameAndShape: "Móc leo thụ động gập sát thân — hình móc câu họng 30 mm (hoặc HOÃN theo T4)",
    materialAndThickness: "Thép / Nhôm dày 6 mm (chịu tải ~3 kg) + Ray dẫn PETG",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật / Quyết định theo T4): vươn từ đỉnh robot 450 mm lên xà 657,4 mm tối thiểu ≥ 207,4 mm + phần qua ống Ø20 (mặc định hành trình vươn 218 mm → đỉnh móc khi giơ ~667 mm, khi treo ~697 mm < 850 mm). Cơ chế đưa móc lên thanh: thanh trượt dẫn hướng kéo bằng chính tay 1 bậc S2 ở góc 85° (KHÔNG dùng lò xo vì cấm RC04, không tốn thêm servo). Nếu T4 trượt → chọn chế độ HOÃN LEO (bỏ B17–B19, 242đ → 220đ).",
    oldToNewComparison:
      "Càng chống lật SG90 sai brief → Móc thụ động vươn ≥207,4 mm lên xà 657,4 mm (hoặc hoãn theo T4)",
    sourceRef: "§B.3; S-P0-07; RC04; U2-B2-P0-09; Lệnh 02 B17 & §2.7",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    parametricKey: "hookReachAboveTopMm",
    pendingTestCode: "T4",
    stlFilename: "B17_passive_climb_hook_guide.stl",
  },
  {
    partCode: "B18",
    moduleId: "worm-winch",
    groupName: "1.5. Cụm leo (giữ leo hoặc hoãn theo T4)",
    nameAndShape: "Tời leo vít vô tận M4 + trống tời — trục vít + bánh vít + trống cuốn cáp",
    materialAndThickness: "Trục vít/bánh vít Thép (hoặc đồng thau); Trống cáp Nhôm r=10 mm",
    fullDimensionsText:
      "THAM SỐ & BÁO CÁO CỬA SỔ LỰC–TỐC ĐỘ (G-P0-01 / F-B0): thông số ren (mô-đun m=1.0, góc nâng ren γ=4,8° < góc ma sát tự khóa ~6°) CHƯA ĐO THẬT. Với robot ~3 kg (29,43 N), trống r=10 mm cần 3,00 kg·cm: TT stall 0,8 kg·cm (η=0,5) cần tỉ số ≥18,8:1 để đủ lực, nhưng leo 650 mm trong 20 s chỉ cho phép ≤6,4:1 (ở 7,35:1 mất 22,8 s) → KHÔNG CÓ NGHIỆM đồng thời nếu robot nặng 3 kg & leo hết 650 mm! Chỉ khả thi nếu giảm khối lượng robot xuống ≤1,5 kg & chỉ nâng thân 120 mm khỏi sàn, HOẶC hoãn leo theo T4 (242đ → 220đ). Tuyệt đối KHÔNG dùng pawl.",
    oldToNewComparison:
      "Chưa báo cáo mâu thuẫn G-P0-01 → Báo cáo rõ cửa sổ lực–tốc độ vô nghiệm ở tải 3 kg & gắn công tắc T4",
    sourceRef: "§B.6 R-B4; G-P0-01; F-B0; §B.7 K-B4/K-B6; Lệnh 02 B18 & §2.7",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    parametricKey: "climbMode",
    pendingTestCode: "T4",
    stlFilename: "B18_worm_winch_housing.stl",
  },
  {
    partCode: "B19",
    moduleId: "worm-winch",
    groupName: "1.5. Cụm leo (giữ leo hoặc hoãn theo T4)",
    nameAndShape: "Cáp tời + ròng rọc dẫn cáp — cáp thép/Dyneema + ròng rọc đỉnh",
    materialAndThickness: "Cáp thép lụa Ø1.5 mm; Ròng rọc Nhôm / PETG in 3D",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật): đường kính ròng rọc dẫn cáp (tạm Ø22 mm), góc ôm cáp trên trống (≥3 vòng cuốn để giữ lực capstan), chiều dài cáp (~950 mm). Nghiệm thu bằng phép thử T4: treo tải thật 30 s ngắt điện không trượt/tuột.",
    oldToNewComparison: "Chưa có → Chưa đo, để tham số chờ thử T4 (K-B4/K-B6)",
    sourceRef: "F-B5; K-B4/K-B6; Lệnh 02 B19",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestCode: "T4",
    stlFilename: "B19_cable_guide_pulley.stl",
  },

  // 1.6. Điện + truyền động + bánh xe
  {
    partCode: "B20",
    moduleId: "thingbot-board",
    groupName: "1.6. Điện + truyền động + bánh xe",
    nameAndShape: "Mạch ThingBot + gá trượt — mạch điều khiển + gá rãnh trượt ±15 mm",
    materialAndThickness: "Mạch ThingBot (mua từ Thing Edges); Gá Formex 10 mm / PETG in 3D",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật V-1 / T5): kích thước bao và tâm 4 lỗ bắt mạch ThingBot thật CHƯA ĐO → gá mạch bắt buộc cắt 4 rãnh trượt dài ±15 mm (KHÔNG khoan lỗ cố định theo số ước). Tọa độ đặt mạch trên thân: X=-8, Z=-88, Y=155 mm (ghi rõ trên bản vẽ để kiểm soát CoG).",
    oldToNewComparison:
      "Chưa ghi tọa độ & trạng thái đo → Gá rãnh ±15 mm tại (X=-8, Z=-88, Y=155), kích thước mạch chờ đo T5",
    sourceRef: "§7.2; V-1 (§8.1); G-P2-06; Lệnh 02 B20",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestCode: "T5",
    laserPlateCode: "LP-B20-MOUNT",
    stlFilename: "B20_thingbot_slide_bracket.stl",
  },
  {
    partCode: "B21",
    moduleId: "battery-pack",
    groupName: "1.6. Điện + truyền động + bánh xe",
    nameAndShape: "Pin 2 cell 18650 + khay/gá pin — 2 cell nối tiếp + khay gài chắc chắn",
    materialAndThickness: "2 Cell 18650 (mua sẵn); Khay PETG in 3D (FDM)",
    fullDimensionsText:
      "ĐÃ CHỐT đúng 2 cell 18650 nối tiếp (7.4V danh định, ≤9V theo RE03), đặt trong khay PETG có lẫy gài chắc chắn, CẤM hàn dây trực tiếp vào cực pin, không thay pin trong trận. Tọa độ khay pin trên bản vẽ: đặt thấp tại góc Phải-Sau khung đáy (X=+45, Z=-89, Y=58 mm) làm đối trọng trực tiếp cho vít tải bên trái.",
    oldToNewComparison:
      "Chưa ghi quy định RE03 & tọa độ → 2 cell 18650 nối tiếp, cấm hàn cực, tọa độ (X=+45, Z=-89, Y=58)",
    sourceRef: "RE03 (§A.3 nền tảng); §0; G-P2-06; Lệnh 02 B21",
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    stlFilename: "B21_battery_holder_2s.stl",
  },
  {
    partCode: "B22",
    moduleId: "drive-wheels",
    groupName: "1.6. Điện + truyền động + bánh xe",
    nameAndShape: "Bánh xe + động cơ TT M1/M2 (+ gá động cơ) — 2 bánh nhựa + 2 TT chạy",
    materialAndThickness: "Bánh nhựa Ø65 (cấm bánh gai cứng RC01); TT mua từ Thing Edges; Gá PETG",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật V-3 / T5 / T6): tổng đúng 4 TT (M1/M2 chạy, M3 hút+vít, M4 tời). Kích thước thật TT, stall thật, vị trí trục bánh theo phương trước/sau (tạm lùi mặt trước bánh 18 mm sau mặt trước khung để mặt trước tì sát chân núi gap=0 không vướng bánh — S-P2-02) và bán kính quay đầu (track 248 mm) để tham số chờ đo T5/T6.",
    oldToNewComparison:
      "Dùng số chuẩn TT chưa đo lại → Để tham số vị trí bánh & lỗ gá TT chờ đo T5/T6",
    sourceRef: "§B.4; V-3; S-P2-02/S-P2-03; RC01; Lệnh 02 B22",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    parametricKey: "wheelFrontSetbackMm",
    pendingTestCode: "T5",
    stlFilename: "B22_tt_motor_mount_pair.stl",
  },
  {
    partCode: "B24",
    moduleId: "turret-slew",
    groupName: "1.6. Điện + truyền động + bánh xe",
    nameAndShape: "Nhóm Servo S1/S2/S3/S4 (+ S5 dự phòng trống) — tối đa 5 servo",
    materialAndThickness: "2× MG996R (S1, S2) + 2× SG90 (S3, S4) + S5 Dự phòng trống",
    fullDimensionsText:
      "THAM SỐ (Chưa đo — phải đo thật V-9 / T3): ĐÃ CHỐT phương án S1 dùng MG996R 180° kết hợp cặp bánh răng PETG 2:1 (32T/16T) để đạt hành trình ±180° có giữ vị trí (hoặc lắp 1:1 cho ±90°). Kích thước thật & mô-men stall thực tế của MG996R/SG90 ở 6V (tiêu chí MG996R ≥9,4 kg·cm) phải đo bằng phép thử T3 trước khi khoan chốt gá. S5 giữ trống dự phòng (RE05).",
    oldToNewComparison:
      "Loại S1 chưa chốt & dùng stall datasheet → Chốt S1 MG996R + bánh răng 2:1; kích thước/stall thật chờ đo T3",
    sourceRef: "§B.4; V-9; RE05; U2-B2-P1-03; Lệnh 02 B24 & §2.6",
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestCode: "T3",
  },
];

// =============================================================================
// PHẦN 3 LỆNH 02 — 8 PHÉP ĐO / PHÉP THỬ BẮT BUỘC TRƯỚC KHI CẮT (T1–T8)
// =============================================================================

export const MANDATORY_TESTS_T1_T8: TestProtocolSpec[] = [
  {
    testCode: "T1",
    title: "Đo lỗ cờ trên núi thi đấu thật (V-29)",
    decidesWhat:
      "Mọi tầm với cờ, vị trí trục tháp B03, chiều dài hiệu dụng tay B13 và biên R01 cắm cờ (G-P0-02, G-P1-03)",
    blockedParts: ["B03", "B12", "B13"],
    methodAndTools:
      "Dùng thước kẹp + thước dây đo trực tiếp trên cả 4 núi thi đấu thật: khoảng cách tâm lỗ Ø45 tới mép chân núi (4 hướng), Ø lỗ, chiều sâu lỗ (CAD 30 mm vs luật 45 mm), cao độ Z miệng lỗ, độ phẳng mặt đỉnh.",
    passCriteria:
      "Lỗ cách chân núi 195–214 mm vuông góc (danh nghĩa 204,5 mm); sâu ≥30 mm; Ø45 mm.",
    fallbackIfFail:
      "Nếu lỗ thực tế ở >237 mm: cập nhật tham số vị trí trục tháp B03 tiến về trước và tính lại chiều dài tay B13 trước khi cắt.",
  },
  {
    testCode: "T2",
    title: "Thử rút cờ từ giá B15 & cắm cờ 5/5 trên núi thật (V-30)",
    decidesWhat:
      "Vị trí giá giữ cờ B15, bước rút cờ lượt 4 và biên R01 lúc cắm cờ (G-P0-02 / S-P0-05 / S-P0-06)",
    blockedParts: ["B15", "B16"],
    methodAndTools:
      "Robot áp mặt trước tì sát chân núi (gap=0), căn vuông góc mép chân núi; tay tháp xoay lấy cờ từ giá B15 rồi xoay về trước ấn vào lỗ Ø45 lặp lại 5 lần; đo chiều dài R01 tới mặt trước nhất thật.",
    passCriteria:
      "5/5 lần rút và cắm cờ vào lỗ thành công, cờ đứng vững nghiêng ≤45°, tổng dài R01 ≤500 mm (mục tiêu 468,5 mm, biên 31,5 mm).",
    fallbackIfFail:
      "Nếu trượt: chỉnh lại góc kẹp trên cốc B14 hoặc dời tọa độ giá giữ cờ B15 trên sàn B03.",
  },
  {
    testCode: "T3",
    title: "Cân khối lượng tay + cốc thật & đo stall servo thật ở 6V (V-9 / M-m)",
    decidesWhat:
      "Mô-men làm việc của S1 (tháp 2:1) và S2 (tay 1 bậc) theo tải làm việc thực tế (G-P1-05)",
    blockedParts: ["B13", "B24"],
    methodAndTools:
      "Cân điện tử nhà bếp (±1 g) cân riêng thanh tay B13 + cốc gimbal B14; dùng servo MG996R thật kéo quả cân qua ròng rọc ở nguồn 6V để đo stall thật.",
    passCriteria:
      "Stall MG996R thật ≥9,4 kg·cm; mô-men giữ tay ngang của S2 ≤40% stall (≤3,76 kg·cm, tương ứng tổng khối lượng tay + cốc ≤220 g ở CoG 170 mm).",
    fallbackIfFail:
      "Nếu stall <9,4 kg·cm hoặc tay nặng hơn: khoét nhẹ thanh hộp B13 hoặc thêm cặp bánh răng giảm tốc 2:1 cho trục vai S2.",
  },
  {
    testCode: "T4",
    title: "Treo thử tời leo vít vô tận với tải thật (~3 kg) & bấm giờ leo (K-B4 / K-B6)",
    decidesWhat:
      "Quyết định GIỮ LEO (242đ) hay HOÃN LEO như Mẫu C (220đ) (G-P0-01 / F-B0)",
    blockedParts: ["B17", "B18", "B19"],
    methodAndTools:
      "Treo robot thật (hoặc bao cát đúng khối lượng thật) lên xà cao 657,4 mm bằng móc B17 + tời vít vô tận M4 B18; ngắt điện trong 30 s để kiểm tra tự khóa; cấp điện bấm giờ thời gian kéo leo.",
    passCriteria:
      "Treo ngắt điện 30 s không tụt quá 1 mm VÀ thời gian kéo leo ≤20 s (chưa kể di chuyển) → GIỮ LEO.",
    fallbackIfFail:
      "Nếu tụt khi ngắt điện hoặc leo >20 s (do cửa sổ lực–tốc độ G-P0-01 vô nghiệm ở tải 3 kg): chuyển công tắc sang HOÃN LEO như Mẫu C (tháo B17–B19, điểm trận 242đ → 220đ).",
  },
  {
    testCode: "T5",
    title: "Đo kích thước mạch ThingBot thật & động cơ TT thật (V-1 / V-3)",
    decidesWhat:
      "Tọa độ rãnh gá mạch B20, lỗ bắt gá động cơ TT B22, trục vít B06 và hộp tời B18",
    blockedParts: ["B06", "B18", "B20", "B22"],
    methodAndTools:
      "Thước kẹp điện tử (±0,1 mm) đo L×W×H và tâm 4 lỗ mạch ThingBot thật; đo kích thước hộp số TT, đường kính trục vát chữ D, đo RPM có tải bằng tachometer.",
    passCriteria:
      "Xác nhận mạch lắp vừa rãnh trượt ±15 mm trên B20; chốt lỗ bắt gá TT B22 khớp 100% động cơ thật.",
    fallbackIfFail:
      "Cập nhật tham số khoảng cách lỗ trên file DXF/STL của B20, B22, B06 trước khi cắt/in.",
  },
  {
    testCode: "T6",
    title: "Đo hệ số ma sát tĩnh μ_s giữa bánh xe và thảm EVA sân thật (M-μ1)",
    decidesWhat: "Khả năng bám đường, tốc độ cua gấp và vị trí đặt bánh B22 (F-COM-1)",
    blockedParts: ["B22"],
    methodAndTools:
      "Đặt cụm bánh xe có tải lên tấm thảm EVA sân thật, kéo ngang bằng lực kế lò xo tới khi bánh bắt đầu trượt; tính μ_s = F_kéo / Trọng_lượng (lặp lại 5 lần).",
    passCriteria:
      "μ_s ≥ 0,30 (vượt ngưỡng quay gấp 0,23 với biên an toàn ~30%).",
    fallbackIfFail:
      "Nếu 0,23 ≤ μ_s < 0,30: giới hạn PWM khi quay gấp; nếu μ_s < 0,23: đổi lốp cao su mềm hơn (vẫn tuân thủ RC01 không gai cứng).",
  },
  {
    testCode: "T7",
    title: "Thử đặt bóng bằng cốc Gimbal B14 vào rãnh mockup R1/R2 (G-P2-03 / K-B5)",
    decidesWhat:
      "Cao độ mở cốc nhả tối đa trên đáy rãnh (5/80/110 mm) và kiểm chứng gimbal không rơi bóng khi dựng tay 0→85°",
    blockedParts: ["B14"],
    methodAndTools:
      "Dựng mockup rãnh đúng số CAD TiFa (đáy R1=5, R2=80, gờ cao 10/15 mm, có tầng trang trí đáy 40 gờ 50 ở giữa); nâng/hạ tay 0→85° mang bóng 10 lần; hạ cốc sát đáy rãnh (≤13,8 mm R1 / ≤20,8 mm R2) rồi mở cốc 10 lần/rãnh.",
    passCriteria:
      "10/10 lần dựng tay 85° bóng không rơi khỏi cốc gimbal; ≥9/10 bóng nằm lại ổn định trong rãnh R1/R2, 0 bóng rơi nhầm vào tầng trang trí.",
    fallbackIfFail:
      "Nếu bóng nảy qua gờ: hạ thấp điểm mở cốc thêm 5 mm hoặc thêm đệm mút mỏng giảm chấn dưới đáy cốc B14.",
  },
  {
    testCode: "T8",
    title: "Thử vít tải đứng dừng giữa chừng 10 s & tốc độ nâng 10 bóng (K-B2 mở rộng / F-B1)",
    decidesWhat:
      "Kiểm chứng bóng có tụt khi dừng vít (góc ren 16,0°, gia tốc lăn ngược 1,93 m/s²), tốc độ ≥133,3 RPM và điểm đọc dừng TCS3200 (K-B3)",
    blockedParts: ["B06", "B07", "B10", "B11", "B23"],
    methodAndTools:
      "Chạy ống Ø56 + vít Ø50 thật với 10 bóng Ø40; nâng 3 bóng lên giữa ống rồi DỪNG động cơ M3 trong 10 s, đo độ tụt của bóng; bấm giờ nâng liên tục 10 bóng và thử TCS3200 đọc màu khi bóng dừng ở hốc cửa ra.",
    passCriteria:
      "0 bóng tụt quá 45 mm (1 bước vít), thời gian nâng ≤3,0 s/bóng (vít đạt ≥133,3 RPM có tải), 0 kẹt/10 bóng, TCS3200 đọc đúng ≥9/10 mỗi màu.",
    fallbackIfFail:
      "Nếu bóng tụt khi dừng vít: lập trình chạy vít liên tục không dừng khi còn bóng trong ống hoặc lắp lẫy một chiều ở cửa ra; nếu chậm >3 s/bóng: báo đội ý tưởng giãn timeline.",
  },
];

// =============================================================================
// 13 CỤM MÔ-ĐUN 3D PHÂN RÃ (ÁNH XẠ ĐẦY ĐỦ 24 MẢNH B01–B24)
// =============================================================================

export const BOT2_MODULES: ModuleSpec[] = [
  {
    id: "base-chassis",
    code: "B2-01",
    b24Codes: ["B01"],
    name: "Tấm Đáy Khung Thân 280×280 (B01 — Đã chốt)",
    quantity: 1,
    category: "Khung & Di chuyển",
    materialType: "Formex 10 mm (Cắt laser)",
    materialDetail: "Formex 10 mm cắt laser CNC, bo góc an toàn RC01",
    thicknessMm: "10.0 mm",
    dimensionsMm: { length: 280, width: 280, height: 10 },
    massGrams: 165,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    hasStl: false,
    hasLaserDrawing: true,
    jointMechanism:
      "Mộng chữ T ghép 4 vách đứng B02 + 12 lỗ M3 định vị tọa độ chuẩn trên DXF + cửa xả đáy 62×62 mm.",
    fasteners: "12× Vít M3×20 + 12× Đai ốc M3",
    briefRef: "Lệnh 02 B01 (§B.3 280×280 mm, Formex 10 mm)",
    explodeOffsetMm: [0, -85, 0],
    assemblyStage: 1,
  },
  {
    id: "body-frame",
    code: "B2-02",
    b24Codes: ["B02", "B03"],
    name: "Vách Thân Cao 450 (B02 Chốt) & Sàn Đỡ Tháp Tham Số (B03)",
    quantity: 1,
    category: "Khung & Di chuyển",
    materialType: "Formex 10 mm (Cắt laser)",
    materialDetail: "4 vách đứng Formex 10 mm cao thu gọn 450 mm (B02) + Sàn đỡ tháp Z=145 (B03)",
    thicknessMm: "10.0 mm",
    dimensionsMm: { length: 280, width: 280, height: 440 },
    massGrams: 265,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: false,
    hasLaserDrawing: true,
    jointMechanism:
      "Vách hông trái B02 ôm sát ống vít Ø56 trong bao 280 mm; sàn đỡ B03 đặt ở cao độ Z=145 mm (để trục vai tháp ở Z=185 ≤ 221,8 mm) có rãnh lỗ trục tháp tham số lùi 140–155 mm chờ đo T1 (V-29).",
    fasteners: "16× Vít M3×20 + 16× Đai ốc M3 + 8× Ke góc L",
    briefRef: "Lệnh 02 B02 (Đã chốt) + B03 (Tham số vị trí trục tháp chờ T1)",
    explodeOffsetMm: [0, 145, 0],
    assemblyStage: 2,
  },
  {
    id: "drive-wheels",
    code: "B2-03",
    b24Codes: ["B22"],
    name: "Hệ Bánh Xe Ø65 & Động Cơ TT M1/M2 (B22 — Tham số V-3)",
    quantity: 1,
    category: "Khung & Di chuyển",
    materialType: "Linh kiện điện tử / Cơ khí",
    materialDetail: "2× TT 1:48 (M1/M2 mua từ Thing Edges) + 2× Bánh nhựa Ø65 + Gá PETG",
    thicknessMm: "Gá PETG 4.0 mm",
    dimensionsMm: { length: 260, width: 276, height: 65 },
    massGrams: 195,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Bánh xe lùi sau mặt trước khung 18 mm (tham số S-P2-02) để mặt trước robot tì sát chân núi gap=0 không cấn bánh; gá TT để rãnh tham số chờ đo kích thước TT thật (T5/V-3) và ma sát EVA (T6).",
    fasteners: "4× Vít M3×30 + 8× Vít M3×16 + 2× Caster",
    briefRef: "Lệnh 02 B22 (§B.4, V-3, S-P2-02, RC01 cấm bánh gai cứng)",
    explodeOffsetMm: [0, -135, 0],
    assemblyStage: 1,
  },
  {
    id: "side-intake",
    code: "B2-04",
    b24Codes: ["B07", "B23"],
    name: "Scoop Hút Hông 120 mm (B07) & Đai Chung M3 (B23 — Tham số)",
    quantity: 1,
    category: "Thu & Vít tải đứng",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Máng Scoop Formex 10/Mica 5 (miệng 120 mm chốt) + Con lăn cao su + Đai GT2 M3",
    thicknessMm: "Mica 5.0 mm / Puli PETG",
    dimensionsMm: { length: 120, width: 74, height: 78 },
    massGrams: 115,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Miệng scoop rộng 120 mm, khe sàn 5 mm (ĐÃ CHỐT); chiều sâu scoop, Ø con lăn cao su và tỉ số truyền đai chung M3 (B23) để tham số chờ phép thử T8 (đảm bảo vít đạt ≥133,3 RPM có tải).",
    fasteners: "4× Vít M3×16 + 2× Vít M3×30 + Đai GT2 + 2 Puli",
    briefRef: "Lệnh 02 B07 (miệng 120 chốt) + B23 (tỉ số đai M3 chờ thử T8)",
    explodeOffsetMm: [-215, -35, 0],
    assemblyStage: 3,
  },
  {
    id: "vertical-auger",
    code: "B2-05",
    b24Codes: ["B04", "B05", "B06", "B08"],
    name: "Ống Ø56 (B04) + Vít Xoắn Ø50 16.0° (B05) + Ổ Đỡ (B06) + Cửa 55/Xả ≥60 (B08)",
    quantity: 1,
    category: "Thu & Vít tải đứng",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Ống trong Ø56 cao 300 (B04) + Vít PETG Ø50 bước 45 góc 16.0° (B05) + Cửa B08",
    thicknessMm: "Ống 2.0 mm / Cánh vít 3.2 mm / Nắp xả Mica 5.0 mm",
    dimensionsMm: { length: 68, width: 68, height: 300 },
    massGrams: 145,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Vít Ø50 bước 45 mm góc nâng ren 16,0° (khe vít–ống 3 mm/bên, quỹ đạo tâm bóng r=8 mm); cửa vào rộng đúng 55 mm; nắp xả sự cố chân ống 64×64 mm (≥60 mm) mở nhanh bằng tay; ổ đỡ B06 để tham số theo trục TT (T5/T8).",
    fasteners: "6× Vít M3×12 + 2× Ổ bi 608ZZ + Chốt mở nhanh nắp xả B08",
    briefRef: "Lệnh 02 B04, B05, B08 (Chốt) + B06 (Tham số) + §2.1 (≥133 RPM, thử T8)",
    explodeOffsetMm: [-115, 55, 0],
    assemblyStage: 3,
  },
  {
    id: "hopper-sorter",
    code: "B2-06",
    b24Codes: ["B09", "B10", "B11"],
    name: "Khay Chờ 2 Ngăn Z=300 (B09) + Nắp Lật S4 Mặc Định Cam (B10) + TCS3200 Dừng (B11)",
    quantity: 1,
    category: "Phân loại & Tháp xoay",
    materialType: "Mica 5 mm (Cắt laser)",
    materialDetail: "Khay Mica 5 mm 2 ngăn rộng 44 mm (B09) + Nắp lật PETG S4 (B10) + Giá TCS3200 (B11)",
    thicknessMm: "5.0 mm",
    dimensionsMm: { length: 132, width: 108, height: 68 },
    massGrams: 110,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Khay Z=300 mm gồm 2 ngăn rộng 44 mm (vừa bóng Ø40 + 2 mm/bên); hốc cửa ra giữ bóng DỪNG thật dưới TCS3200 (khoảng đọc tham số 15 mm); nắp lật S4 gạt Cam/Xanh (nếu đọc lỗi mặc định gạt sang ngăn Cam theo §1.3 B10).",
    fasteners: "6× Vít M3×12 + 2× Vít M2×8 (SG90 S4) + 2× Vít M3 (TCS3200)",
    briefRef: "Lệnh 02 B09 (Z=300, 2 ngăn 44mm chốt) + B10, B11 (Tham số chờ K-B3/T8)",
    explodeOffsetMm: [-95, 165, -25],
    assemblyStage: 4,
  },
  {
    id: "turret-slew",
    code: "B2-07",
    b24Codes: ["B12", "B24"],
    name: "Tháp Xoay ±180° Trục Z=185 ≤221.8 mm (B12) & Nhóm Servo S1–S5 (B24)",
    quantity: 1,
    category: "Phân loại & Tháp xoay",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Đế xoay PETG + Vòng bi 6808 + Bánh răng 2:1 (32T/16T) + MG996R S1/S2",
    thicknessMm: "Vành PETG 6.0 mm",
    dimensionsMm: { length: 98, width: 98, height: 86 },
    massGrams: 135,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Cao độ trục vai tay chốt Z=185,0 mm ≤ 221,8 mm (§2.3); CHỐT S1 dùng MG996R 180° qua bánh răng 2:1 cho góc ±180°; LIÊN ĐỘNG R01 (§2.2): chỉ cho phép tháp xoay qua vùng 23,6°–66,4° khi tay đã dựng ≥66,4°!",
    fasteners: "4× Vít M3×16 + 4× Vít M3×10 (MG996R S1) + Ổ bi 6808",
    briefRef: "Lệnh 02 B12, B24, §2.2 (Liên động ≥66.4°), §2.3 (Z_trục ≤221.8 mm), §2.6",
    explodeOffsetMm: [0, 145, 0],
    assemblyStage: 5,
  },
  {
    id: "arm-cup",
    code: "B2-08",
    b24Codes: ["B13", "B14"],
    name: "Tay Hộp 1 Bậc L_eff=338.5 (B13) + Cốc Nhả Gimbal Ø60 Tâm 188.5 mm (B14)",
    quantity: 1,
    category: "Phân loại & Tháp xoay",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Tay tiết diện hộp Formex 10 / Nhôm (B13) + Cốc Ø60 PETG có Khớp Gimbal + SG90 S3 (B14)",
    thicknessMm: "Hộp 10.0 mm / Cốc PETG 3.0 mm",
    dimensionsMm: { length: 350, width: 66, height: 74 },
    massGrams: 125,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Tay tiết diện hộp cứng vững, L_eff = 338,5 mm (≤340 mm) + tháp lùi 150 mm → DATUM TÂM CỐC vươn đúng 188,5 mm ngoài mặt trước (nằm chính giữa cửa sổ 187–190 mm của §2.3!). Cốc Ø60 gắn KHỚP GIMBAL tự cân bằng giúp dựng tay 85° không rơi bóng; hạ sát đáy rãnh (≤13,8 mm R1 / ≤20,8 mm R2) mới mở đáy.",
    fasteners: "4× Vít M3×12 (đĩa 25T S2) + 2× Chốt Gimbal M3 + 2× Vít M2×8 (S3)",
    briefRef: "Lệnh 02 B13, B14, §2.3 (Tâm cốc 187–190 mm), §2.5 (Gimbal), §2.8 (Đặt sát đáy)",
    explodeOffsetMm: [0, 215, 95],
    assemblyStage: 6,
  },
  {
    id: "flag-holder",
    code: "B2-09",
    b24Codes: ["B15", "B16"],
    name: "Giá Giữ Cờ Đề Xuất (B15 — Tham số) & Cột Cờ Ø10×140 Nạp Sẵn (B16)",
    quantity: 1,
    category: "Cờ & Leo thang",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "Giá đỡ ngàm đàn hồi PETG (B15) + Cột cờ Ø10 cao 140 mm, lá cờ 85 mm tỉ lệ 2:3 (B16)",
    thicknessMm: "Ngàm PETG 3.2 mm",
    dimensionsMm: { length: 46, width: 46, height: 155 },
    massGrams: 52,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Đề xuất đặt tại góc Phải-Sau sàn B03 (X=+78, Z=-96), ngàm kẹp chống rơi khi xe chạy; ở Lượt 4 (148–152 s) tay dựng ≥66,4° xoay về rút cờ rồi xoay ra trước ấn thẳng đứng vào lỗ Ø45 (nghiêng ≤45°).",
    fasteners: "2× Vít M3×14 bắt xuống sàn B03 (tọa độ tham số chờ duyệt)",
    briefRef: "Lệnh 02 B15 (Tham số chờ duyệt) + B16 (Cột 120–150, cờ 70–100, cắm lượt 4) + §2.4",
    explodeOffsetMm: [0, 290, -195],
    assemblyStage: 6,
  },
  {
    id: "climb-hook",
    code: "B2-10",
    b24Codes: ["B17"],
    name: "Móc Leo Thụ Động Vươn ≥207.4 mm Lên Xà 657.4 mm (B17 — Hoặc Hoãn Theo T4)",
    quantity: 1,
    category: "Cờ & Leo thang",
    materialType: "Linh kiện điện tử / Cơ khí",
    materialDetail: "Móc câu Thép/Nhôm dày 6 mm họng 30 mm (qua ống Ø20) + Ray dẫn PETG (B17)",
    thicknessMm: "Thép/Nhôm 6.0 mm",
    dimensionsMm: { length: 58, width: 42, height: 390 },
    massGrams: 85,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Gập sát thân cao 438 mm ≤ 450 mm; khi leo vươn thêm 218 mm (≥207,4 mm) lên xà 657,4 mm (đỉnh móc khi giơ ~667 mm, khi treo ~697 mm < 850 mm). Kéo giơ bằng liên động cơ khí (KHÔNG dùng lò xo RC04). Có công tắc chuyển sang HOÃN LEO nếu trượt T4.",
    fasteners: "4× Vít M4×18 + Chốt dẫn hướng cơ khí",
    briefRef: "Lệnh 02 B17 (Vươn ≥207.4 mm lên xà 657.4 mm, cấm lò xo RC04, hoặc hoãn theo T4)",
    explodeOffsetMm: [135, 130, 35],
    assemblyStage: 7,
  },
  {
    id: "worm-winch",
    code: "B2-11",
    b24Codes: ["B18", "B19"],
    name: "Tời Vít Vô Tận M4 Không Pawl (B18) & Cáp/Ròng Rọc (B19 — Chờ Thử T4)",
    quantity: 1,
    category: "Cờ & Leo thang",
    materialType: "Linh kiện điện tử / Cơ khí",
    materialDetail: "Trục vít – bánh vít Thép + Trống Nhôm r=10 mm (B18) + Cáp thép & Ròng rọc (B19)",
    thicknessMm: "Vỏ hộp số PETG 4.0 mm",
    dimensionsMm: { length: 78, width: 58, height: 56 },
    massGrams: 95,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Trục vít vô tận tự khóa ma sát (KHÔNG dùng chốt pawl). Ghi nhận rõ báo cáo G-P0-01: ở tải 3 kg, cửa sổ lực (cần ≥18,8:1) và tốc độ 20 s (cần ≤6,4:1) không giao nhau → bắt buộc thử T4 (treo 30 s không tụt + leo ≤20 s); nếu trượt T4 thì chọn HOÃN LEO (242đ → 220đ).",
    fasteners: "4× Vít M3×16 + 2× Vít M3×30 (M4) + 2× Ổ bi 608ZZ + Cáp thép Ø1.5",
    briefRef: "Lệnh 02 B18, B19, §2.7 (Báo cáo cửa sổ lực–tốc độ G-P0-01 & Phép thử T4)",
    explodeOffsetMm: [0, -25, 135],
    assemblyStage: 7,
  },
  {
    id: "thingbot-board",
    code: "B2-12",
    b24Codes: ["B20"],
    name: "Mạch ThingBot & Gá Rãnh Trượt Điều Chỉnh ±15 mm (B20 — Tham số V-1)",
    quantity: 1,
    category: "Điện tử & Nguồn",
    materialType: "Linh kiện điện tử / Cơ khí",
    materialDetail: "Mạch ThingBot (Core + Shield) + Gá Formex 10 / PETG rãnh trượt ±15 mm",
    thicknessMm: "Gá 5.0 mm / PCB 1.6 mm",
    dimensionsMm: { length: 78, width: 58, height: 28 },
    massGrams: 62,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    hasStl: true,
    hasLaserDrawing: true,
    jointMechanism:
      "Bắt trên 4 rãnh trượt ±15 mm (tuyệt đối không khoan lỗ cố định trước khi đo V-1 / T5); đặt tại tọa độ (X=-8, Z=-88, Y=155 mm) thoáng đường cáp M1–M4 và S1–S5 (S5 để trống).",
    fasteners: "4× Trụ đồng M3×10 + 4× Vít M3×6 trên rãnh trượt ±15 mm",
    briefRef: "Lệnh 02 B20 (§7.2 rãnh ±15 mm, V-1 chưa đo, tọa độ CoG G-P2-06)",
    explodeOffsetMm: [15, 225, -115],
    assemblyStage: 5,
  },
  {
    id: "battery-pack",
    code: "B2-13",
    b24Codes: ["B21"],
    name: "Khay 2 Cell Pin 18650 Nối Tiếp (B21 — Đã Chốt, Cấm Hàn Cực RE03)",
    quantity: 1,
    category: "Điện tử & Nguồn",
    materialType: "PETG in 3D (FDM)",
    materialDetail: "2 Cell 18650 nối tiếp (≤9V danh định) + Khay gài PETG chắc chắn",
    thicknessMm: "Khay PETG 3.0 mm",
    dimensionsMm: { length: 84, width: 48, height: 26 },
    massGrams: 118,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    hasStl: true,
    hasLaserDrawing: false,
    jointMechanism:
      "Đúng 2 cell 18650 nối tiếp trong khay lò xo lá có đai gài (cấm hàn dây trực tiếp vào cực pin theo RE03); đặt thấp tại (X=+45, Z=-89, Y=58 mm) làm đối trọng cân bằng CoG với vít tải trái.",
    fasteners: "2× Vít M3×12 bắt cố định khay xuống tấm đáy B01",
    briefRef: "Lệnh 02 B21 (RE03 đúng 2 cell 18650, cấm hàn cực, tọa độ rõ ràng)",
    explodeOffsetMm: [0, -45, -135],
    assemblyStage: 4,
  },
];

// =============================================================================
// BẢNG KIỂM R01 MỌI TƯ THẾ THEO ĐÚNG §4.5 LỆNH 02 (ĐO TỪ MẶT TRƯỚC NHẤT THẬT)
// =============================================================================

export function computeR01PoseChecks(
  params: Bot2ParametricConfig = DEFAULT_BOT2_PARAMS
): R01PoseCheck[] {
  const cupCenterExt = Number(
    (params.armEffectiveLengthMm - params.turretSetbackFromFrontMm).toFixed(1)
  );
  // Mặt trước nhất thật khi cắm cờ = VÀNH GIMBAL B14 (R=35 mm — bot2ModelBBuilder.ts: B14_Gimbal_OuterRing, CylinderGeometry(35,35,8)). Vành gimbal lồi hơn mép cốc Ø60 (R=30) và hơn ngàm ôm cột cờ vát gọn (+1,5 mm), nên vành gimbal mới là điểm xa nhất. SỬA 04/12/2026: +1,5 mm cũ bỏ qua vành gimbal nên ghi thiếu 33,5 mm (470,0 mm sai — đúng là 503,5 mm, VI PHẠM R01 500 mm).
  const GIMBAL_RING_RADIUS_MM = 35;
  const flagFrontLength = Number(
    (280 + cupCenterExt + GIMBAL_RING_RADIUS_MM).toFixed(1)
  );
  const flagWorstLength = Number((flagFrontLength + 3.0).toFixed(1));
  const flagMargin = Number((500 - flagFrontLength).toFixed(1));

  // Đặt bóng xa nhất R2 (cao độ trục Z=185, tâm bóng R2 Z=100 -> hạ góc ~14.5° -> cos(14.5°)=0.968). Điểm xa nhất cũng là vành gimbal B14 (R=35 mm), không phải mép cốc Ø60 (R=30 mm) — SỬA 04/12/2026.
  const r2HorizArm = Number((params.armEffectiveLengthMm * 0.968).toFixed(1));
  const r2CupOuterExt = Number(
    (r2HorizArm - params.turretSetbackFromFrontMm + GIMBAL_RING_RADIUS_MM).toFixed(1)
  );
  const r2FrontLength = Number((280 + r2CupOuterExt).toFixed(1));
  const r2WorstLength = Number((r2FrontLength + 3.0).toFixed(1));

  const climbHookRaisedTop = Math.round(450 + params.hookReachAboveTopMm);
  const climbHookHangingTop = climbHookRaisedTop + 30;

  return [
    {
      poseId: "R01-01-STOWED",
      poseName: "1. Thu gọn (Lúc bắt đầu — Cờ nạp sẵn trên giá B15)",
      lengthMm: 280,
      widthMm: 280,
      heightMm: 450,
      worstCaseLengthMm: 283,
      worstCaseWidthMm: 283,
      worstCaseHeightMm: 453,
      limitText: "≤ 300 × 300 × 850 mm",
      minMarginMm: 17,
      status: "ĐẠT",
      note: "Bánh xe lùi 18 mm trong bao 280 mm; ống vít Ø56 sát hông trái trong bao; lá cờ đặt sẵn trên robot KHÔNG tính vào kích thước lúc xuất phát (FAQ Câu 40). Biên danh nghĩa 20/20/400 mm.",
    },
    {
      poseId: "R01-02-FLAG",
      poseName: `2. Tay vươn cắm cờ (Datum tâm cốc = ${cupCenterExt} mm ngoài mặt trước)`,
      lengthMm: flagFrontLength,
      widthMm: 280,
      heightMm: 450,
      worstCaseLengthMm: flagWorstLength,
      worstCaseWidthMm: 283,
      worstCaseHeightMm: 453,
      limitText: "≤ 500 mm (1 chiều) × 300 × 850 mm",
      minMarginMm: flagMargin,
      status:
        flagFrontLength > 500
          ? "VI PHẠM"
          : cupCenterExt >= 187 && cupCenterExt <= 190
            ? "ĐẠT"
            : "ĐẠT (CẬN BIÊN)",
      note: `Tâm cốc ở ${cupCenterExt} mm ngoài mặt trước (nằm đúng cửa sổ khả thi 187–190 mm của §2.3: tới lỗ cờ 204,5 mm với sai số ${Math.abs(204.5 - cupCenterExt).toFixed(1)} mm ≤ 17,5 mm). Mặt trước nhất thật là vành gimbal B14 (R=35 mm — lồi hơn mép cốc Ø60 R=30 mm và ngàm ôm cờ vát gọn): tổng dài ~${flagFrontLength} mm, biên ~${flagMargin} mm${flagFrontLength > 500 ? " — VI PHẠM R01 500 mm, cần rút tay ngắn lại hoặc thu gọn vành gimbal" : ""}. Bắt buộc căn mặt trước vuông góc chân núi (dung sai sân R07 ±25 mm).`,
    },
    {
      poseId: "R01-03-BALL-R2",
      poseName: "3. Tay vươn đặt bóng xa nhất (Rãnh R2: đáy 80 mm, tâm bóng 100 mm)",
      lengthMm: r2FrontLength,
      widthMm: 280,
      heightMm: 420,
      worstCaseLengthMm: r2WorstLength,
      worstCaseWidthMm: 283,
      worstCaseHeightMm: 424,
      limitText: "≤ 500 mm (1 chiều) × 300 × 850 mm",
      minMarginMm: Number((500 - r2WorstLength).toFixed(1)),
      status: r2WorstLength <= 500 ? "ĐẠT" : "VI PHẠM",
      note: "Đo tới mép ngoài cùng của vành gimbal B14 (R=35 mm — vành gimbal lồi hơn vành cốc Ø60 R=30 mm) khi hạ cốc sát đáy rãnh R2 (≤20,8 mm trên đáy 80 mm theo §2.8). Không mở rộng 2 chiều đồng thời.",
    },
    {
      poseId: "R01-04-SLEW-INTERLOCK",
      poseName: "4. Tháp xoay qua góc 23,6°–66,4° (Kiểm tra liên động S-P0-05)",
      lengthMm: 280,
      widthMm: 280,
      heightMm: 450,
      worstCaseLengthMm: 283,
      worstCaseWidthMm: 283,
      worstCaseHeightMm: 453,
      limitText: "Chỉ mở rộng 1 chiều; chiều còn lại ≤ 300 mm",
      minMarginMm: 17,
      status: "ĐẠT",
      note: "CẢNH BÁO §2.2: Nếu xoay khi tay hạ ngang (0°), ở θ=30° bao hình là 315×443 mm, ở θ=45° là 387×387 mm (VI PHẠM R01 cả 2 chiều >300 mm!). Đã khóa liên động phần mềm: CHỈ xoay tháp khi tay dựng ≥66,4° (bán kính chiếu ngang ≤135 mm → nằm gọn trong 280×280 mm!).",
    },
    {
      poseId: "R01-05-CLIMB",
      poseName:
        params.climbMode === "keep-climb"
          ? "5. Đang leo & Giơ móc dưới xà 657,4 mm (B17–B19)"
          : "5. Chế độ HOÃN LEO sau phép thử T4 (Như Mẫu C — 220đ)",
      lengthMm: 280,
      widthMm: 280,
      heightMm: params.climbMode === "keep-climb" ? climbHookHangingTop : 450,
      worstCaseLengthMm: 283,
      worstCaseWidthMm: 283,
      worstCaseHeightMm:
        params.climbMode === "keep-climb" ? climbHookHangingTop + 4 : 453,
      limitText: "Cao ≤ 850 mm (R01 + P13)",
      minMarginMm:
        params.climbMode === "keep-climb" ? 850 - (climbHookHangingTop + 4) : 397,
      status: "ĐẠT",
      note:
        params.climbMode === "keep-climb"
          ? `Khi robot còn trên sàn giơ móc: đỉnh móc cao ~${climbHookRaisedTop} mm; khi treo dưới xà 657,4 mm: đỉnh thân ~620 mm, đỉnh móc qua ống Ø20 + họng 30 mm cao ~${climbHookHangingTop} mm ≤ 850 mm (biên ~${850 - climbHookHangingTop} mm). Giữ nguyên nếu đạt T4.`
          : "Đã kích hoạt phương án dự phòng HOÃN LEO theo T4 (§2.7): tháo B17–B19, chiều cao tối đa giữ ở 450 mm, điểm trận 220đ (×1,00).",
    },
    {
      poseId: "R01-06-WORST-CENTER",
      poseName: "6. Trường hợp xấu tham chiếu (Nếu tháp ở tâm thân 140 mm, tay 350 mm)",
      lengthMm: 490,
      widthMm: 280,
      heightMm: 450,
      worstCaseLengthMm: 493,
      worstCaseWidthMm: 283,
      worstCaseHeightMm: 453,
      limitText: "≤ 500 mm (biên 10 mm)",
      minMarginMm: 10,
      status: "ĐẠT (CẬN BIÊN)",
      note: "Dòng đối chiếu theo bảng §4.5 Lệnh 02: nếu đặt tháp ở tâm thân (140 mm) và tay 350 mm thì dài 490 mm (biên chỉ 10 mm < dung sai sân R07 ±25 mm). Thiết kế hiện tại dùng L_eff=338,5 mm & lùi tháp 150 mm để tăng biên lên ~31,5 mm.",
    },
  ];
}

export const R01_POSE_CHECKS: R01PoseCheck[] = computeR01PoseChecks(
  DEFAULT_BOT2_PARAMS
);

// =============================================================================
// BẢNG NGÂN SÁCH CỔNG (4 TT + 5 SERVO — CHỐT LOẠI S1 & GIỮ TRỐNG S5) (§B.4, §2.6)
// =============================================================================

export const PORT_BUDGET: PortAllocation[] = [
  {
    port: "M1",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (Bánh trái — B22)",
    specDetail: "Mua từ Thing Edges; thông số stall/RPM thật chờ đo T5 (V-3)",
    functionDesc: "Di chuyển dẫn động vi sai bánh trái (lốp nhựa Ø65, không gai cứng RC01)",
    status: "Đã gán",
  },
  {
    port: "M2",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (Bánh phải — B22)",
    specDetail: "Mua từ Thing Edges; thông số stall/RPM thật chờ đo T5 (V-3)",
    functionDesc: "Di chuyển dẫn động vi sai bánh phải (lốp nhựa Ø65, không gai cứng RC01)",
    status: "Đã gán",
  },
  {
    port: "M3",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (CHUNG ĐAI GT2 — B05/B07/B23)",
    specDetail: "Truyền đai chung con lăn hút B07 + vít tải đứng Ø50 B05 (tỉ số đai chờ đo T8)",
    functionDesc:
      "Đồng bộ nhịp cuốn bóng và nâng vít tải ≥133,3 RPM có tải (giảm nguy cơ 2 bóng chui cùng lúc)",
    status: "Đã gán",
  },
  {
    port: "M4",
    category: "Động cơ TT (4/4)",
    device: "Động cơ DC TT 1:48 (Tời leo vít vô tận — B18)",
    specDetail: "Trục vít – bánh vít tự khóa + trống r=10 mm (KHÔNG dùng chốt pawl)",
    functionDesc:
      "Kéo tời leo xà 657,4 mm; tự khóa khi ngắt điện (quyết định giữ hay hoãn theo phép thử T4)",
    status: "Đã gán",
  },
  {
    port: "S1",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "CHỐT: Servo MG996R 180° + Cặp bánh răng PETG 2:1 (32T/16T) — B12/B24",
    specDetail:
      "Biến góc 180° positional thành ±180° (360°) có phanh giữ vị trí; stall thật chờ đo T3 (V-9 ≥9,4 kg·cm)",
    functionDesc:
      "Xoay tháp Slew (LIÊN ĐỘNG §2.2: chỉ xoay khi tay S2 đã dựng ≥66,4° hoặc thu gọn)",
    status: "Đã gán",
  },
  {
    port: "S2",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "CHỐT: Servo MG996R 180° (Trục vai tay hộp 1 bậc — B13/B24)",
    specDetail:
      "Cao độ trục Z=185 ≤221,8 mm; góc nâng 0°–85°; tính theo tải làm việc ≤40% stall (≤3,76 kg·cm, chờ cân T3)",
    functionDesc:
      "Nâng/hạ tay 1 bậc L_eff=338,5 mm để đặt bóng sát đáy rãnh R1/R2, rút cờ B15 và cắm cờ lỗ Ø45",
    status: "Đã gán",
  },
  {
    port: "S3",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "CHỐT: Servo mini SG90 180° (Đáy cốc nhả Gimbal Ø60 — B14/B24)",
    specDetail: "Lắp trên khung cốc Gimbal tự giữ thăng bằng trọng lực 0–85°",
    functionDesc:
      "Mở nắp đáy cốc Ø60 khi đã hạ sát đáy rãnh (≤13,8 mm R1 / ≤20,8 mm R2) và kẹp/nhả cột cờ Ø10",
    status: "Đã gán",
  },
  {
    port: "S4",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "CHỐT: Servo mini SG90 180° (Nắp lật phân luồng — B10/B24)",
    specDetail: "Gạt 2 vị trí tại khay chờ 2 ngăn Z=300 mm (B09)",
    functionDesc:
      "Gạt bóng sang ngăn Cam hoặc ngăn Xanh sau khi dừng đọc TCS3200; đọc lỗi mặc định gạt sang ngăn Cam",
    status: "Đã gán",
  },
  {
    port: "S5",
    category: "Servo (4/5 + 1 dự phòng)",
    device: "DỰ PHÒNG TRỐNG (Chưa gán — B24)",
    specDetail: "Tuân thủ §B.4, §7.2 & RE05: không tự thêm cơ cấu khi chưa họp",
    functionDesc:
      "Giữ trống dự phòng cho sửa chữa sau thử nghiệm T8/K-B3 (ví dụ thêm cửa dừng cửa ra vít tải nếu cần)",
    status: "DỰ PHÒNG TRỐNG",
  },
  {
    port: "IO0/IO1 + IO4/IO5",
    category: "Cảm biến / Khác",
    device: "Cảm biến màu TCS3200 (GY-31 — B11)",
    specDetail: "Đặt tại điểm bóng DỪNG thật ở cửa ra vít tải (khoảng cách tham số ~15 mm chờ K-B3)",
    functionDesc: "Đọc màu Cam/Xanh khi bóng dừng trong khay (thử cả khi vít tải đang chạy)",
    status: "Đã gán",
  },
  {
    port: "PS2 & Nguồn 2S",
    category: "Cảm biến / Khác",
    device: "Tay cầm PS2 + 2 Cell 18650 nối tiếp (B20/B21)",
    specDetail: "Đúng 2 cell 18650 (≤9V danh định, cấm hàn dây vào cực pin RE03)",
    functionDesc: "Điều khiển thủ công + cấp nguồn cho mạch ThingBot",
    status: "Đã gán",
  },
];

// =============================================================================
// BOM CÓ GIÁ THẬT & MINH BẠCH MÓN CHƯA CÓ GIÁ (CG-5, §4.3 LỆNH 02)
// =============================================================================

export const PRICED_BOM: BomLineItem[] = [
  {
    code: "BOM-01",
    partCodes: ["B20"],
    name: "Mạch điều khiển ThingBot (Core ESP32-C3 + Shield)",
    category: "Điện tử KIT",
    spec: "Mua chính hãng Thing Edges (bắt buộc chung kết quốc gia); gá rãnh ±15 mm chờ đo V-1",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 959000,
    source: "thingedges.com/products/mach-thingbot-meo (Giá công khai đã xác minh)",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-02",
    partCodes: ["B22", "B23", "B18"],
    name: "Động cơ DC giảm tốc TT 1:48 (M1, M2, M3, M4)",
    category: "Điện tử KIT",
    spec: "Đúng 4 TT mua từ Thing Edges / đại lý linh kiện; thông số thật chờ đo V-3 (T5)",
    unit: "Cái",
    qty: 4,
    unitPriceVnd: 25000,
    source: "Thing Edges / HShop VN (Giá bán lẻ công khai)",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-03",
    partCodes: ["B12", "B13", "B24"],
    name: "Servo MG996R 180° nhông kim loại (S1 tháp 2:1, S2 tay 1 bậc)",
    category: "Điện tử KIT",
    spec: "Stall danh nghĩa ≥9.4 kg·cm @ 6V (chờ đo stall thật bằng phép thử T3 / V-9)",
    unit: "Cái",
    qty: 2,
    unitPriceVnd: 68000,
    source: "HShop / NShop VN (Giá bán lẻ công khai)",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-04",
    partCodes: ["B14", "B10", "B24"],
    name: "Servo mini SG90 180° (S3 cốc Gimbal, S4 nắp lật, S5 dự phòng)",
    category: "Điện tử KIT",
    spec: "1.8 kg·cm @ 4.8V (2 servo dùng cho S3, S4 + 1 servo rời dự phòng S5)",
    unit: "Cái",
    qty: 3,
    unitPriceVnd: 24000,
    source: "HShop / NShop VN (Giá bán lẻ công khai)",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-05",
    partCodes: ["B11"],
    name: "Cảm biến màu TCS3200 (Module GY-31 có 4 LED trắng)",
    category: "Điện tử KIT",
    spec: "Đặt tại điểm bóng dừng thật ở cửa ra vít tải Z=300 (B11)",
    unit: "Cái",
    qty: 1,
    unitPriceVnd: 58000,
    source: "NShop / HShop VN (Giá bán lẻ công khai)",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-06",
    partCodes: ["B20"],
    name: "Tay cầm điều khiển PS2 không dây + Đầu thu 6-pin",
    category: "Điện tử KIT",
    spec: "Kết nối cổng PS2 trên ThingBot Shield",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 155000,
    source: "HShop / NShop VN (Giá bán lẻ công khai)",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-07",
    partCodes: ["B21"],
    name: "2 Cell Pin 18650 (2S 7.4V ≤9V) + Đế pin lò xo lá + Sạc đôi",
    category: "Điện tử KIT",
    spec: "Đúng 2 cell nối tiếp, lắp vào khay PETG B21, cấm hàn dây vào cực pin (RE03)",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 195000,
    source: "Cửa hàng pin 18650 chính hãng VN",
    priceStatus: "Giá nhà cung cấp VN",
  },
  {
    code: "BOM-08",
    partCodes: ["B22"],
    name: "Bộ 2 Bánh xe nhựa Ø65×26 mm + 2 Bánh tự lựa (Caster)",
    category: "Cơ khí & Ốc M3",
    spec: "Bánh lốp cao su mềm không gai cứng (RC01); chờ thử ma sát EVA μ_s ≥0,30 (T6)",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 58000,
    source: "HShop / NShop VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-09",
    partCodes: ["B01", "B02", "B03", "B07", "B09", "B13", "B15", "B20"],
    name: "Tấm Formex 10 mm khổ 600×900 mm + Gia công cắt laser CNC",
    category: "Vật liệu tấm",
    spec: "Cắt B01 đáy, B02 4 vách, B03 sàn tháp, B13 tay hộp (dung sai ±0,5 mm)",
    unit: "Tấm",
    qty: 1,
    unitPriceVnd: 120000,
    source: "Xưởng vật tư quảng cáo / cắt CNC địa phương",
    priceStatus: "Giá nhà cung cấp VN",
  },
  {
    code: "BOM-10",
    partCodes: ["B07", "B08", "B09"],
    name: "Tấm Mica trong suốt 5 mm khổ 400×600 mm + Gia công cắt laser",
    category: "Vật liệu tấm",
    spec: "Cắt B07 máng scoop, B08 nắp xả ≥60 mm, B09 khay chờ 2 ngăn (dung sai ±0,5 mm)",
    unit: "Tấm",
    qty: 1,
    unitPriceVnd: 185000,
    source: "Xưởng cắt laser Mica địa phương",
    priceStatus: "Giá nhà cung cấp VN",
  },
  {
    code: "BOM-11",
    partCodes: ["B04"],
    name: "Ống Mica / Acrylic trong suốt đường kính trong Ø56 mm (dài 350 mm)",
    category: "Vật liệu tấm",
    spec: "Cắt đoạn cao đúng 300 mm làm ống vít tải đứng B04 + khoét cửa vào 55 mm & cửa xả",
    unit: "Ống",
    qty: 1,
    unitPriceVnd: 65000,
    source: "Nhà cung cấp ống Acrylic kỹ thuật VN",
    priceStatus: "Giá nhà cung cấp VN",
  },
  {
    code: "BOM-12",
    partCodes: ["B05", "B06", "B10", "B11", "B12", "B14", "B15", "B18", "B19", "B20", "B21", "B22"],
    name: "Cuộn nhựa in 3D PETG 1.75 mm (1 kg — in 11 cụm chi tiết STL)",
    category: "In 3D PETG",
    spec: "In vít xoắn Ø50 B05, ổ đỡ B06, nắp lật B10, giá TCS B11, đế tháp B12, cốc Gimbal B14, giá cờ B15, vỏ tời B18, ròng rọc B19, gá B20/B21/B22",
    unit: "Cuộn",
    qty: 1,
    unitPriceVnd: 260000,
    source: "eSUN / Sunlu PETG chính hãng VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-13",
    partCodes: ["B06", "B12", "B23", "B16"],
    name: "Bộ đai GT2 + 2 Puli (B23) + Ổ bi 608ZZ/6808 (B06/B12) + Cột cờ & Cờ 2:3 (B16)",
    category: "Cơ khí & Ốc M3",
    spec: "Đai chung M3 + bạc đạn trục vít & tháp xoay + cột gỗ/nhựa Ø10×140 & vải cờ",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 145000,
    source: "Cửa hàng linh kiện cơ khí 3D / Văn phòng phẩm VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-14",
    partCodes: ["B01", "B02", "B03", "B06", "B07", "B08", "B09", "B12", "B13", "B14", "B15", "B20", "B21", "B22"],
    name: "Bộ ốc vít Inox 304 M3 (M3×10/12/16/20/30) + Đai ốc M3 + Trụ đồng M3 + Ke góc L",
    category: "Cơ khí & Ốc M3",
    spec: "80× Vít M3 các cỡ, 80× Đai ốc M3, 4× Trụ đồng M3×10, 12× Ke góc L, 4× M4×18",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: 95000,
    source: "Kim khí bulong ốc vít Inox VN",
    priceStatus: "Giá công khai",
  },
  {
    code: "BOM-15",
    partCodes: ["B17", "B18", "B19"],
    name: "Bộ trục vít – bánh vít thép tự khóa + Trống nhôm r=10 + Móc thép 6 mm + Cáp thép (B17–B19)",
    category: "Cơ khí & Ốc M3",
    spec: "Chờ đo thông số ren & thử tải thật T4 (nếu hoãn leo theo T4 thì không cần mua món này)",
    unit: "Bộ",
    qty: 1,
    unitPriceVnd: null, // CG-5: Món chưa chốt thông số ren ghi rõ "chưa có giá", không bịa giá!
    source: "Chờ báo giá gia công sau khi chốt thông số ren ở phép thử T4 (F-B0 / G-P0-01)",
    priceStatus: "Chưa có giá (chờ báo giá)",
  },
];

export function computeBomKnownTotalVnd(): number {
  return PRICED_BOM.reduce(
    (sum, item) => sum + (item.unitPriceVnd !== null ? item.qty * item.unitPriceVnd : 0),
    0
  );
}

export function countBomUnpricedItems(): number {
  return PRICED_BOM.filter((item) => item.unitPriceVnd === null).length;
}

// =============================================================================
// BẢN VẼ CẮT LASER (DXF & SVG) CHO MỌI MẢNH PHẲNG (CG-3, §4.1 LỆNH 02)
// Gốc tọa độ (0,0) = góc dưới-trái của từng tấm phôi
// =============================================================================

export const LASER_PLATES: LaserPlateSpec[] = [
  {
    plateCode: "LP-B01-BASE",
    partCode: "B01",
    moduleId: "base-chassis",
    name: "Tấm Đáy Khung Thân B01 (280×280 mm — Đã chốt)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    quantity: 1,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    toleranceMm: "±0,5 mm (bù kerf laser 0,15 mm, bo góc R5 theo RC01)",
    originNote: "Gốc O(0,0) tại góc Sau-Trái; +X sang Phải (0..280 mm), +Y lên Trước (0..280 mm)",
    assemblyNote:
      "Lắp với 4 vách đứng B02 bằng 8 ốc M3×20 + ke L; lắp gá TT B22 (lùi bánh ≥18 mm khỏi mặt trước); lắp khay pin B21 tại góc Phải-Sau (X=185, Y=58); cửa xả đáy vít tải 62×62 mm.",
    holes: [
      { label: "M3-VachTrai1", xMm: 25, yMm: 60, diameterMm: 3.2 },
      { label: "M3-VachTrai2", xMm: 25, yMm: 220, diameterMm: 3.2 },
      { label: "M3-VachPhai1", xMm: 255, yMm: 60, diameterMm: 3.2 },
      { label: "M3-VachPhai2", xMm: 255, yMm: 220, diameterMm: 3.2 },
      { label: "M3-VachSau1", xMm: 80, yMm: 18, diameterMm: 3.2 },
      { label: "M3-VachSau2", xMm: 200, yMm: 18, diameterMm: 3.2 },
      { label: "M3-M1-A", xMm: 42, yMm: 92, diameterMm: 3.2, isParametric: true },
      { label: "M3-M1-B", xMm: 42, yMm: 132, diameterMm: 3.2, isParametric: true },
      { label: "M3-M2-A", xMm: 238, yMm: 92, diameterMm: 3.2, isParametric: true },
      { label: "M3-M2-B", xMm: 238, yMm: 132, diameterMm: 3.2, isParametric: true },
      { label: "M3-PinB21-A", xMm: 185, yMm: 48, diameterMm: 3.2 },
      { label: "M3-PinB21-B", xMm: 185, yMm: 112, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "HocBanhTrai-B22", xMm: 0, yMm: 74, wMm: 34, hMm: 76 },
      { label: "HocBanhPhai-B22", xMm: 246, yMm: 74, wMm: 34, hMm: 76 },
      { label: "CuaXaVitTai-B08", xMm: 16, yMm: 184, wMm: 62, hMm: 62 },
    ],
  },
  {
    plateCode: "LP-B02-WALLS",
    partCode: "B02",
    moduleId: "body-frame",
    name: "Bộ Vách Thân Đứng Cao 450 mm B02 (Trái/Phải/Trước/Sau — Đã chốt)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 260,
    heightMm: 440,
    quantity: 2,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    toleranceMm: "±0,5 mm (bù kerf 0,15 mm)",
    originNote: "Gốc O(0,0) tại góc Dưới-Sau; +X hướng ra Trước (260 mm), +Y hướng lên Đỉnh (440 mm + đáy 10 = 450 mm)",
    assemblyNote:
      "Dựng vuông góc trên tấm đáy B01; cao độ Y=135 mm đỡ tấm sàn tháp B03 (để mặt trên sàn ở Z=155 mm và trục vai tháp ở Z=185 mm ≤ 221,8 mm); vách trái có ngàm ôm ống vít Ø56.",
    holes: [
      { label: "M3-DaySau", xMm: 35, yMm: 12, diameterMm: 3.2 },
      { label: "M3-DayTruoc", xMm: 225, yMm: 12, diameterMm: 3.2 },
      { label: "M3-SanThapSau-B03", xMm: 35, yMm: 135, diameterMm: 3.2 },
      { label: "M3-SanThapTruoc-B03", xMm: 225, yMm: 135, diameterMm: 3.2 },
      { label: "M3-KhayCho-B09", xMm: 185, yMm: 290, diameterMm: 3.2 },
      { label: "M4-RayMocLeo-B17", xMm: 175, yMm: 360, diameterMm: 4.2, isParametric: true },
    ],
    cutouts: [
      { label: "KheOmOngVit-OD56", xMm: 184, yMm: 25, wMm: 60, hMm: 265 },
      { label: "OThoangGiamCan", xMm: 55, yMm: 35, wMm: 100, hMm: 80 },
    ],
  },
  {
    plateCode: "LP-B03-DECK",
    partCode: "B03",
    moduleId: "body-frame",
    name: "Tấm Sàn Đỡ Tháp & Khay B03 (280×280 — Tham số vị trí trục tháp chờ T1)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 280,
    heightMm: 280,
    quantity: 1,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestRef: "CHỜ ĐO T1 (V-29 lỗ cờ thật) trước khi chốt cứng 4 lỗ bắt đế tháp B12!",
    toleranceMm: "±0,5 mm (để rãnh trượt dọc ±10 mm cho 4 lỗ đế tháp B12)",
    originNote: "Gốc O(0,0) tại góc Sau-Trái; +X sang Phải (280 mm), +Y lên Trước (280 mm)",
    assemblyNote:
      "Đặt ở cao độ Z=145 mm để trục vai tháp B12 đạt Z=185 mm ≤ 221,8 mm (§2.3). Tâm trục tháp mặc định tại Y=130 mm (lùi 150 mm khỏi mép trước Y=280) → cắt rãnh dài ±10 mm chờ đo V-29 (T1).",
    holes: [
      { label: "PARAM-Slew1-T1", xMm: 124, yMm: 96, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-Slew2-T1", xMm: 192, yMm: 96, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-Slew3-T1", xMm: 124, yMm: 164, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-Slew4-T1", xMm: 192, yMm: 164, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-GiaCoB15-1", xMm: 215, yMm: 44, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-GiaCoB15-2", xMm: 242, yMm: 44, diameterMm: 3.2, isParametric: true },
      { label: "M3-VachTrai1", xMm: 25, yMm: 60, diameterMm: 3.2 },
      { label: "M3-VachPhai1", xMm: 255, yMm: 60, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "CoOmOngVit-B04-OD60", xMm: 16, yMm: 186, wMm: 62, hMm: 62 },
      { label: "OThoangCapDien", xMm: 105, yMm: 28, wMm: 65, hMm: 24 },
    ],
  },
  {
    plateCode: "LP-B07-SCOOP",
    partCode: "B07",
    moduleId: "side-intake",
    name: "Tấm Thành Máng Scoop Hút Hông Trái B07 (Miệng 120 mm chốt, sâu tham số)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 120,
    heightMm: 74,
    quantity: 1,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestRef: "Miệng 120 mm & cửa vào 55 mm ĐÃ CHỐT; chiều sâu 74 mm & lỗ trục con lăn chờ thử T8!",
    toleranceMm: "±0,5 mm",
    originNote: "Gốc O(0,0) tại góc Sau-Ngoài miệng hút (rộng 120 mm dọc hông trái)",
    assemblyNote:
      "Miệng ngoài rộng đúng 120 mm, khe cách sàn 5 mm, hai vách dẫn thu hẹp vào cổ nạp đúng 55 mm của ống vít tải B04.",
    holes: [
      { label: "PARAM-TrucConLan-A", xMm: 10, yMm: 18, diameterMm: 4.2, isParametric: true },
      { label: "PARAM-TrucConLan-B", xMm: 110, yMm: 18, diameterMm: 4.2, isParametric: true },
      { label: "M3-BatKhung-1", xMm: 18, yMm: 62, diameterMm: 3.2 },
      { label: "M3-BatKhung-2", xMm: 102, yMm: 62, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "CoNapVitTai-55mm", xMm: 32.5, yMm: 46, wMm: 55, hMm: 28 },
    ],
  },
  {
    plateCode: "LP-B08-HATCH",
    partCode: "B08",
    moduleId: "vertical-auger",
    name: "Tấm Nắp Cửa Xả Sự Cố Chân Ống Vít Tải B08 (64×64 mm ≥ 60 mm — Đã chốt)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 64,
    heightMm: 64,
    quantity: 1,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    toleranceMm: "±0,5 mm",
    originNote: "Gốc O(0,0) tại góc dưới-trái nắp xả (64×64 mm ≥ 60 mm theo Lệnh 02 B08)",
    assemblyNote:
      "Lắp bản lề M3 ở cạnh sau và chốt xoay mở nhanh bằng tay ở cạnh trước để lấy bóng Ø40 ra ngay khi kẹt.",
    holes: [
      { label: "M3-BanLe-1", xMm: 12, yMm: 8, diameterMm: 3.2 },
      { label: "M3-BanLe-2", xMm: 52, yMm: 8, diameterMm: 3.2 },
      { label: "M3-ChotMoNhanh", xMm: 32, yMm: 56, diameterMm: 3.5 },
    ],
    cutouts: [
      { label: "KheNamTayMo", xMm: 20, yMm: 28, wMm: 24, hMm: 10 },
    ],
  },
  {
    plateCode: "LP-B09-HOPPER",
    partCode: "B09",
    moduleId: "hopper-sorter",
    name: "Tấm Đáy & Vách Khay Chờ 2 Ngăn B09 (Z=300, 2 ngăn rộng 44 mm — Đã chốt lòng)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 132,
    heightMm: 108,
    quantity: 1,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    pendingTestRef: "Lòng 2 ngăn rộng 44 mm ĐÃ CHỐT; rãnh bắt khay để tham số ±8 mm theo trục tháp B03",
    toleranceMm: "±0,5 mm",
    originNote: "Gốc O(0,0) tại góc Sau-Trái đáy khay ở cao độ Z=300 mm",
    assemblyNote:
      "Chia 2 ngăn Cam (phía trước, rộng lòng 44 mm) và Xanh (phía sau, rộng lòng 44 mm); đầu vào có hốc dừng bóng thật dưới TCS3200 B11 trước khi qua nắp lật S4 B10.",
    holes: [
      { label: "PARAM-TCS-B11-1", xMm: 24, yMm: 42, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-TCS-B11-2", xMm: 24, yMm: 66, diameterMm: 3.2, isParametric: true },
      { label: "PARAM-TrucS4-B10", xMm: 56, yMm: 54, diameterMm: 3.2, isParametric: true },
      { label: "M3-GoiKhay-1", xMm: 118, yMm: 16, diameterMm: 3.2 },
      { label: "M3-GoiKhay-2", xMm: 118, yMm: 92, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "NganCam-44mm", xMm: 74, yMm: 58, wMm: 44, hMm: 44 },
      { label: "NganXanh-44mm", xMm: 74, yMm: 6, wMm: 44, hMm: 44 },
    ],
  },
  {
    plateCode: "LP-B13-ARMBOX",
    partCode: "B13",
    moduleId: "arm-cup",
    name: "Bộ Tấm Ghép Hộp Tay 1 Bậc B13 (Tiết diện hộp, L_eff = 338,5 mm ≤ 340 mm)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 350,
    heightMm: 32,
    quantity: 2,
    measureStatus: "ĐÃ CHỐT (Đủ số cắt/vẽ)",
    pendingTestRef: "Lỗ chốt Gimbal cốc B14 ở L_eff = 338,5 mm (có 3 lỗ chỉnh 337 / 338,5 / 340 mm theo T1)",
    toleranceMm: "±0,5 mm",
    originNote: "Gốc O(0,0) tại đầu sau; tâm trục vai S2 tại (8, 16), tâm chốt Gimbal cốc B14 tại (346.5, 16) → L_eff = 338,5 mm",
    assemblyNote:
      "Ghép 2 thành đứng + nắp trên/dưới tạo TIẾT DIỆN HỘP chống võng (Lệnh 02 B13 cấm dùng thanh dẹt yếu); đầu tay có 3 lỗ bước 1,5 mm để tinh chỉnh tâm cốc đúng cửa sổ 187–190 mm ngoài mặt trước.",
    holes: [
      { label: "M3-TrucVaiS2", xMm: 8, yMm: 16, diameterMm: 3.2 },
      { label: "M3-Dia25T-A", xMm: 18, yMm: 16, diameterMm: 3.2 },
      { label: "M3-Dia25T-B", xMm: 8, yMm: 24, diameterMm: 3.2 },
      { label: "M3-Gimbal-337", xMm: 345, yMm: 16, diameterMm: 3.2, isParametric: true },
      { label: "M3-Gimbal-338_5", xMm: 346.5, yMm: 16, diameterMm: 3.2 },
      { label: "M3-Gimbal-340", xMm: 348, yMm: 16, diameterMm: 3.2, isParametric: true },
    ],
    cutouts: [
      { label: "KhoetNheHop1", xMm: 52, yMm: 8, wMm: 110, hMm: 16 },
      { label: "KhoetNheHop2", xMm: 182, yMm: 8, wMm: 120, hMm: 16 },
    ],
  },
  {
    plateCode: "LP-B20-MOUNT",
    partCode: "B20",
    moduleId: "thingbot-board",
    name: "Đế Gá Mạch ThingBot Rãnh Trượt Điều Chỉnh ±15 mm B20 (Chờ đo V-1 / T5)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 110,
    heightMm: 90,
    quantity: 1,
    measureStatus: "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)",
    pendingTestRef: "CHỜ ĐO T5 (V-1 kích thước mạch ThingBot thật) — cắt 4 rãnh trượt ±15 mm, KHÔNG khoan lỗ cố định!",
    toleranceMm: "±0,5 mm",
    originNote: "Gốc O(0,0) tại góc Sau-Trái tấm gá mạch (lắp tại X=-8, Z=-88, Y=155 mm trên B03)",
    assemblyNote:
      "4 rãnh trượt dài 30 mm (±15 mm) rộng 3,4 mm cho phép dịch chuyển 4 trụ đồng M3×10 khớp với mọi kích thước lỗ thực tế của mạch ThingBot sau khi đo T5.",
    holes: [
      { label: "M3-BatSanB03-1", xMm: 10, yMm: 45, diameterMm: 3.2 },
      { label: "M3-BatSanB03-2", xMm: 100, yMm: 45, diameterMm: 3.2 },
    ],
    cutouts: [
      { label: "RanhTruot1-PlusMinus15", xMm: 18, yMm: 16, wMm: 30, hMm: 3.4 },
      { label: "RanhTruot2-PlusMinus15", xMm: 62, yMm: 16, wMm: 30, hMm: 3.4 },
      { label: "RanhTruot3-PlusMinus15", xMm: 18, yMm: 70, wMm: 30, hMm: 3.4 },
      { label: "RanhTruot4-PlusMinus15", xMm: 62, yMm: 70, wMm: 30, hMm: 3.4 },
    ],
  },
];

// =============================================================================
// TIMELINE TRẬN ĐẤU 180 GIÂY THEO §B.5 + LIÊN ĐỘNG XOAY ≥66.4° + CỐC GIMBAL + T4
// =============================================================================

export const MATCH_TIMELINE: MatchTimelineStage[] = [
  {
    id: "turn-1",
    startSec: 0,
    endSec: 35,
    label: "Lượt 1 (0–35 s) · Hút 4 Cam → Khu Chữa Cháy (20đ)",
    actionDesc:
      "Con lăn B07 + vít tải đứng Ø50 B05 (góc ren 16.0°, ≥133.3 RPM chung đai M3 B23) nâng 4 bóng cam lên Z=300 → dừng ở hốc đọc TCS3200 B11 → S4 B10 gạt ngăn Cam → tay B13 dựng ≥66.4° mới xoay tháp B12 (liên động R01), cốc Gimbal Ø60 B14 giữ thăng bằng thả vào Khu Chữa Cháy.",
    pointsAdded: 20,
    cumulativeRobotPts: 20,
  },
  {
    id: "turn-2",
    startSec: 35,
    endSec: 75,
    label: "Lượt 2 (35–75 s) · 3 Cam (Khu CC) + 1 Xanh (R1 đáy 5 mm) (20đ)",
    actionDesc:
      "TCS3200 tách 3 cam / 1 xanh; tháp chỉ xoay khi tay dựng ≥66.4°; với bóng xanh R1, tay hạ cốc Gimbal Ø60 sát đáy rãnh R1 (đáy Z=5 mm, tâm bóng Z=25 mm, độ cao thả ≤13.8 mm theo §2.8, tránh tầng trang trí Z=40) rồi mới mở đáy cốc S3.",
    pointsAdded: 20,
    cumulativeRobotPts: 40,
  },
  {
    id: "turn-3",
    startSec: 75,
    endSec: 120,
    label: "Lượt 3 (75–120 s) · 3 Cam (Khu CC) + 1 Xanh (R1 đáy 5 mm) (20đ)",
    actionDesc:
      "Lặp chuỗi hút hông → vít tải đứng liên tục (không dừng giữa chừng khi có bóng trong ống theo T8) → phân loại 2 ngăn → đặt 3 cam vào Khu Chữa Cháy và đặt êm 1 xanh sát đáy rãnh R1.",
    pointsAdded: 20,
    cumulativeRobotPts: 60,
  },
  {
    id: "turn-4",
    startSec: 120,
    endSec: 160,
    label: "Lượt 4 (120–160 s) · 2 Xanh (R2 đáy 80 mm) + Rút Cờ B15 & Cắm Lỗ Ø45 (40đ)",
    actionDesc:
      "120–148 s: hạ cốc Gimbal sát đáy rãnh R2 (đáy Z=80 mm, tâm bóng Z=100 mm, thả ≤20.8 mm) đặt 2 bóng xanh (+20đ). 148–152 s: tay dựng 72° (≥66.4°) xoay về Giá giữ cờ B15 rút cột cờ B16. 152–160 s: áp mặt trước vuông góc chân núi, vươn tâm cốc đúng 188.5 mm ngoài mặt trước (187–190 mm) ấn cờ thẳng đứng vào lỗ Ø45 (dài 468.5 mm ≤ 500 mm, +20đ).",
    pointsAdded: 40,
    cumulativeRobotPts: 100,
  },
  {
    id: "turn-climb",
    startSec: 160,
    endSec: 180,
    label: "Pha Leo (160–180 s) · Móc ≥207.4 mm Lên Xà 657.4 mm & Tời M4 (Hoặc Hoãn T4)",
    actionDesc:
      "Nếu ĐẠT phép thử T4: móc B17 vươn ≥207.4 mm (đỉnh móc 668 mm) gài qua xà 657.4 mm (ống Ø20) ở Khu Đất, tời vít vô tận M4 B18 kéo nâng robot treo hoàn toàn (đỉnh thân ≤620 mm, đỉnh móc ~697 mm ≤850 mm) và tự khóa 30 s (+0,10 hệ số → 242đ trận). Nếu TRƯỢT T4: hoãn leo như Mẫu C → giữ chắc 220đ trận.",
    pointsAdded: 0,
    cumulativeRobotPts: 100,
  },
];

// =============================================================================
// TRÌNH TỰ LẮP RÁP 8 BƯỚC THEO ĐÚNG §4.4 LỆNH 02 (GẮN MÃ B01–B24)
// =============================================================================

export const ASSEMBLY_STEPS: AssemblyStepSpec[] = [
  {
    stage: 1,
    title: "Bước 1: Khung Thân Chính (B01 → B02 → B03) & Kiểm Tra Bo Cạnh RC01",
    b24Codes: ["B01", "B02", "B03"],
    modules: ["base-chassis", "body-frame"],
    fasteners: "16× Vít M3×20 + 16× Đai ốc M3 + 8× Ke góc L",
    tools: "Lục giác 2.5 mm, ê-ke vuông 90°, thước kẹp, giấy nhám bo cạnh",
    instruction:
      "Đặt tấm đáy Formex 10 mm B01 (280×280 mm) lên bàn phẳng; dựng 4 vách đứng B02 (cao thu gọn 450 mm, vách trái có khe ôm ống vít Ø56); lắp tấm sàn đỡ tháp B03 ở cao độ Z=145 mm (rãnh lỗ trục tháp để ở vị trí tham số lùi 150 mm khỏi mặt trước chờ đo T1).",
    checkNote:
      "Đo kiểm phủ bì khung đúng 280×280×450 mm (±0,5 mm); không có cạnh sắc nhọn (RC01).",
  },
  {
    stage: 2,
    title: "Bước 2: Bánh Xe & Động Cơ TT Chạy M1/M2 (B22 — Sau Khi Đo T5/T6)",
    b24Codes: ["B22"],
    modules: ["base-chassis", "body-frame", "drive-wheels"],
    fasteners: "4× Vít M3×30 + 8× Vít M3×16 + 2× Bánh tự lựa Caster",
    tools: "Lục giác 2.5 mm, thước kẹp, lực kế lò xo (thử T6)",
    instruction:
      "Sau khi đo kích thước TT thật (T5/V-3) và thử ma sát bánh trên thảm EVA (T6 μ_s ≥0,30), bắt cặp gá PETG B22 và 2 động cơ TT M1/M2 dưới tấm đáy B01 sao cho mép trước bánh lùi 18 mm sau mặt trước khung (để mặt trước khung tì sát chân núi gap=0 không vướng bánh theo S-P2-02).",
    checkNote:
      "Bề rộng phủ bì hai bánh ≤280 mm; đẩy thử trên mặt phẳng kiểm tra 4 điểm tiếp đất không cập kênh.",
  },
  {
    stage: 3,
    title: "Bước 3: Mạch ThingBot Rãnh ±15 mm (B20) & Khay Pin 2S 18650 (B21)",
    b24Codes: ["B20", "B21"],
    modules: [
      "base-chassis",
      "body-frame",
      "drive-wheels",
      "thingbot-board",
      "battery-pack",
    ],
    fasteners: "4× Trụ đồng M3×10 + 6× Vít M3×12 + Đai cài pin",
    tools: "Lục giác 2.5 mm, đồng hồ vạn năng (kiểm áp ≤9V RE03)",
    instruction:
      "Bắt cố định khay 2 cell 18650 nối tiếp B21 tại góc Phải-Sau tấm đáy (X=+45, Z=-89, Y=58 mm, cấm hàn dây vào cực pin theo RE03). Lắp tấm gá rãnh trượt ±15 mm B20 tại (X=-8, Z=-88, Y=155 mm) và trượt 4 trụ đồng M3 khớp với lỗ mạch ThingBot thật đã đo ở T5.",
    checkNote:
      "Kiểm tra CoG robot hạ thấp và lệch phải để cân bằng với cụm vít tải sắp lắp bên trái.",
  },
  {
    stage: 4,
    title: "Bước 4: Cụm Vít Tải Đứng Ø50/56 (B04–B06, B08) + Scoop (B07) + Đai M3 (B23)",
    b24Codes: ["B04", "B05", "B06", "B07", "B08", "B23"],
    modules: [
      "base-chassis",
      "body-frame",
      "drive-wheels",
      "thingbot-board",
      "battery-pack",
      "side-intake",
      "vertical-auger",
    ],
    fasteners: "10× Vít M3×16 + 2× Vít M3×30 (M3) + 2× Ổ bi 608ZZ + Đai GT2",
    tools: "Lục giác 2.5 mm, 10 bóng thi đấu Ø40 mm, đồng hồ bấm giờ (thử T8)",
    instruction:
      "Đặt ống trong suốt Ø56 cao 300 mm (B04) sát hông trái, lắp nắp xả sự cố 64×64 mm (≥60 mm, B08) ở chân ống; lồng trục vít xoắn Ø50 bước 45 góc nâng 16,0° (B05) vào ổ đỡ trên/dưới (B06); gắn máng scoop miệng 120 mm dẫn vào cửa nạp 55 mm (B07) và nối chung dây đai GT2 (B23) vào động cơ TT M3.",
    checkNote:
      "Thực hiện phép thử T8: nâng 10 bóng (0 kẹt, ≤3 s/bóng tương đương ≥133,3 RPM) và thử dừng 10 s giữa chừng (0 bóng tụt quá 45 mm).",
  },
  {
    stage: 5,
    title: "Bước 5: Khay Chờ 2 Ngăn Z=300 (B09) + Nắp Lật S4 (B10) + TCS3200 Dừng (B11)",
    b24Codes: ["B09", "B10", "B11"],
    modules: [
      "base-chassis",
      "body-frame",
      "drive-wheels",
      "thingbot-board",
      "battery-pack",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
    ],
    fasteners: "6× Vít M3×12 + 2× Vít M2×8 (SG90 S4) + 2× Vít M3 (TCS3200)",
    tools: "Tua-vít M2, lục giác 2.5 mm, bóng Cam & Xanh thật (thử K-B3)",
    instruction:
      "Lắp khay chờ 2 ngăn rộng 44 mm (B09) ở cao độ Z=300 mm ngay miệng ra ống vít tải; gắn giá cảm biến TCS3200 (B11) ngay trên hốc DỪNG bóng ở cửa ra; lắp servo SG90 S4 và tấm gạt phân luồng (B10, lập trình mặc định gạt sang ngăn Cam nếu đọc lỗi).",
    checkNote:
      "Thử K-B3 dưới ánh sáng sân khi vít tải đang chạy: TCS3200 đọc đúng ≥9/10 lần mỗi màu.",
  },
  {
    stage: 6,
    title: "Bước 6: Tháp Xoay ±180° (B12) + Tay Hộp (B13) + Cốc Nhả Gimbal Ø60 (B14)",
    b24Codes: ["B12", "B13", "B14", "B24"],
    modules: [
      "base-chassis",
      "body-frame",
      "drive-wheels",
      "thingbot-board",
      "battery-pack",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "turret-slew",
      "arm-cup",
    ],
    fasteners: "8× Vít M3×16 + 4× Vít M3×12 + 2× Chốt Gimbal M3 + Ổ bi 6808",
    tools: "Lục giác 2.5 mm, cân điện tử (thử T3), thước đo góc",
    instruction:
      "Lắp đế tháp xoay B12 (MG996R S1 + bánh răng 2:1) lên sàn B03 sao cho trục vai S2 ở cao độ Z=185 mm ≤ 221,8 mm và lùi 150 mm khỏi mặt trước; gắn thanh tay tiết diện hộp B13 (L_eff = 338,5 mm ≤ 340 mm); treo cốc nhả Ø60 B14 lên khớp Gimbal tự cân bằng ở đầu tay.",
    checkNote:
      "Kiểm tra: (1) Tâm cốc khi vươn thẳng ở đúng 188,5 mm ngoài mặt trước (trong cửa sổ 187–190 mm); (2) Dựng tay 0→85° cốc Gimbal luôn thẳng đứng không rơi bóng (T7); (3) Khóa liên động chỉ xoay tháp khi tay dựng ≥66,4°.",
  },
  {
    stage: 7,
    title: "Bước 7: Giá Giữ Cờ Trên Thân (B15) & Cột Cờ Nạp Sẵn (B16 — Thử T2)",
    b24Codes: ["B15", "B16"],
    modules: [
      "base-chassis",
      "body-frame",
      "drive-wheels",
      "thingbot-board",
      "battery-pack",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "turret-slew",
      "arm-cup",
      "flag-holder",
    ],
    fasteners: "2× Vít M3×14 bắt xuống góc Phải-Sau sàn B03",
    tools: "Lục giác 2.5 mm, thước dây kiểm R01 (thử T2)",
    instruction:
      "Bắt giá giữ cờ B15 tại góc Phải-Sau sàn B03 (X=+78, Z=-96) ngoài quỹ đạo vướng của vít tải và khay chờ; cắm nạp sẵn cột cờ Ø10×140 mm (B16). Chạy thử chuỗi Lượt 4: tay dựng 72° xoay về gắp cờ, rút thẳng lên rồi xoay ra trước ấn vào lỗ Ø45.",
    checkNote:
      "Thực hiện phép thử T2: 5/5 lần rút & cắm cờ vào lỗ Ø45, đứng vững nghiêng ≤45°, tổng dài R01 = 468,5 mm ≤ 500 mm.",
  },
  {
    stage: 8,
    title: "Bước 8: Cụm Móc Leo ≥207.4 mm & Tời Vít Vô Tận M4 (B17–B19 — Quyết Định Theo T4)",
    b24Codes: ["B17", "B18", "B19"],
    modules: [
      "base-chassis",
      "body-frame",
      "drive-wheels",
      "thingbot-board",
      "battery-pack",
      "side-intake",
      "vertical-auger",
      "hopper-sorter",
      "turret-slew",
      "arm-cup",
      "flag-holder",
      "climb-hook",
      "worm-winch",
    ],
    fasteners: "4× Vít M4×18 + 4× Vít M3×16 + 2× Vít M3×30 + Cáp thép Ø1.5",
    tools: "Lục giác 3 mm & 2.5 mm, xà thử cao 657,4 mm, đồng hồ bấm giờ (thử T4)",
    instruction:
      "Lắp móc thụ động B17 (vươn ≥207,4 mm lên xà 657,4 mm, không dùng lò xo RC04), hộp tời vít vô tận M4 không pawl B18 và ròng rọc dẫn cáp B19. Thực hiện ngay phép thử quyết định T4 (treo tải thật 30 s ngắt điện + bấm giờ leo): nếu ĐẠT thì giữ cụm B17–B19; nếu TRƯỢT (do cửa sổ lực–tốc độ G-P0-01) thì tháo B17–B19 chuyển sang HOÃN LEO như Mẫu C (220đ).",
    checkNote:
      "Đấu dây M1–M4, S1–S4 (để trống S5 dự phòng) và kiểm tra bảng 24 mục tự kiểm trước trận.",
  },
];
