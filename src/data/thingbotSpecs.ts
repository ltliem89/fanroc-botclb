export type ModuleId =
  | "chassis-base"
  | "motor-pod-left"
  | "motor-pod-right"
  | "tt-motors-4x"
  | "wheels-4x"
  | "battery-bay"
  | "vertical-ribs"
  | "upper-deck"
  | "thingbot-stack"
  | "front-servo-mount";

export type FabricationMethod =
  | "Cắt Laser CNC (Mica)"
  | "In 3D FDM (PETG / PLA+)"
  | "Linh kiện KIT ThingBot";

export type VerificationStatus = "verified" | "standard" | "parametric";

export interface CalibrationParams {
  // 6 thông số đo tay từ Mục 5 Báo cáo kỹ thuật ThingBot
  shieldLengthMm: number; // Mặc định tạm 78mm (cần đo thực tế)
  shieldWidthMm: number; // Mặc định tạm 58mm (cần đo thực tế)
  holePitchXMm: number; // Khoảng cách tâm lỗ vít theo chiều rộng
  holePitchZMm: number; // Khoảng cách tâm lỗ vít theo chiều dài
  stackHeightMm: number; // Chiều cao chồng Core + Shield
  batteryLengthMm: number; // Chiều dài khay 2 pin 18650
  batteryWidthMm: number; // Chiều rộng khay 2 pin 18650
  batteryHeightMm: number; // Chiều cao khay 2 pin 18650
  // Dung sai gia công thực tế
  micaThicknessMm: number; // Độ dày tấm Mica (3.0 / 4.0 / 5.0 mm)
  laserKerfMm: number; // Bù mạch cắt laser (0.12 - 0.20 mm)
  fdmClearanceMm: number; // Khe hở khớp trượt in 3D (0.15 - 0.35 mm)
}

export const DEFAULT_CALIBRATION: CalibrationParams = {
  shieldLengthMm: 78,
  shieldWidthMm: 58,
  holePitchXMm: 50,
  holePitchZMm: 70,
  stackHeightMm: 26,
  batteryLengthMm: 77,
  batteryWidthMm: 41,
  batteryHeightMm: 21,
  micaThicknessMm: 4.0,
  laserKerfMm: 0.15,
  fdmClearanceMm: 0.22,
};

export interface JointSpecification {
  name: string;
  mechanism: string;
  nominalGeometry: string;
  tolerance: string;
  fastener: string;
}

export interface ModuleSpec {
  id: ModuleId;
  code: string;
  name: string;
  quantity: number;
  category: "Khung kết cấu" | "Truyền động" | "Điện tử & Nguồn" | "Cơ cấu công tác";
  method: FabricationMethod;
  material: string;
  dimensionsMm: {
    length: number;
    width: number;
    height: number;
  };
  massGramsEach: number;
  verification: VerificationStatus;
  verificationNote: string;
  joint: JointSpecification;
  fabricationNotes: string[];
  explodeOffsetMm: [number, number, number];
  assemblyStage: number; // 1..7
}

export interface FastenerItem {
  code: string;
  name: string;
  spec: string;
  quantity: number;
  usage: string;
}

export interface AssemblyStep {
  stage: number;
  title: string;
  modules: ModuleId[];
  jointUsed: string;
  fasteners: string;
  instruction: string;
  toleranceTip: string;
}

export interface AssemblySummary {
  totalLengthMm: number;
  totalWidthMm: number;
  totalHeightMm: number;
  groundClearanceMm: number;
  wheelbaseMm: number;
  trackWidthMm: number;
  estimatedMassGrams: number;
  withinGreenStemLimit: boolean;
  limitNote: string;
}

export function computeModules(cal: CalibrationParams): ModuleSpec[] {
  const t = cal.micaThicknessMm;
  const k = cal.laserKerfMm;
  const c = cal.fdmClearanceMm;
  const batHousingL = Number((cal.batteryLengthMm + 7.0).toFixed(1));
  const batHousingW = Number((cal.batteryWidthMm + 5.0).toFixed(1));
  const batHousingH = Number((cal.batteryHeightMm + 3.5).toFixed(1));

  return [
    {
      id: "chassis-base",
      code: "TB-01",
      name: "Tấm Khung Đáy Chính",
      quantity: 1,
      category: "Khung kết cấu",
      method: "Cắt Laser CNC (Mica)",
      material: `Mica đen đúc ${t.toFixed(1)} mm`,
      dimensionsMm: { length: 196.0, width: 132.0, height: t },
      massGramsEach: Math.round(196 * 132 * t * 0.00095),
      verification: "standard",
      verificationNote:
        "Thiết kế chuẩn hóa theo khung giới hạn Green STEM ≤ 300×300 mm, tương thích động cơ TT 1:48.",
      joint: {
        name: "Mộng Đuôi Én 60° + Rãnh Xuyên Chữ T",
        mechanism:
          "4 rãnh đuôi én 60° hai bên hông ăn khớp cụm gá động cơ, 1 rãnh đuôi én mũi cho cụm servo, 4 lỗ mộng chữ nhật khóa vách đứng.",
        nominalGeometry: `Đuôi én đáy 16.0 mm / miệng 11.4 mm / sâu 4.0 mm; lỗ mộng 14.0 × ${t.toFixed(1)} mm`,
        tolerance: `Bù kerf laser +${k.toFixed(2)} mm để lắp khít không rơ`,
        fastener: "4× Vít M3×12 + 4× Đai ốc M3 chữ T khóa vách đứng",
      },
      fabricationNotes: [
        `Cắt laser tấm Mica dày ${t.toFixed(1)} mm, đặt kerf offset ${k.toFixed(2)} mm.`,
        "Bo góc R3.0 mm tại tất cả các đỉnh rãnh đuôi én và lỗ thoát dây để tránh nứt tập trung ứng suất.",
        "2 khe luồn dây trung tâm 24 × 10 mm cho cáp động cơ M1–M4 đi gọn lên tầng trên.",
      ],
      explodeOffsetMm: [0, -18, 0],
      assemblyStage: 1,
    },
    {
      id: "motor-pod-left",
      code: "TB-02L",
      name: "Cụm Gá 2 Động Cơ TT (Bên Trái)",
      quantity: 1,
      category: "Khung kết cấu",
      method: "In 3D FDM (PETG / PLA+)",
      material: "PETG xám công nghiệp (Infill 35%, 4 walls)",
      dimensionsMm: { length: 162.0, width: 32.0, height: 40.5 },
      massGramsEach: 48,
      verification: "standard",
      verificationNote:
        "Khoang ôm thiết kế theo kích thước hộp số TT chuẩn 70×22.3×18 mm và vòm thoát mô-tơ 130 cao 36.9 mm.",
      joint: {
        name: "Ngàm Đuôi Én 60° Trượt + Chốt Định Vị Ø3.0",
        mechanism:
          "2 vấu mộng đuôi én 60° trượt dọc vào tấm khung đáy; bên trong tích hợp khoang ôm C-Clamp và chốt định vị ăn khớp lỗ thân động cơ TT.",
        nominalGeometry: `Vấu đuôi én 15.6 × 3.8 mm; khoảng hở khoang TT 22.6 × 18.4 mm; vòm cao 37.5 mm`,
        tolerance: `Khe hở trượt FDM +${c.toFixed(2)} mm mỗi mặt`,
        fastener: "2× Vít M3×10 khóa chống trượt + 4× Vít M3×30 xuyên động cơ TT",
      },
      fabricationNotes: [
        "Đặt nằm ngang mặt ngoài áp bàn in để các lớp nhựa vuông góc với lực cắt mộng đuôi én.",
        `Chừa khe hở in 3D ${c.toFixed(2)} mm cho khoang hộp số TT (đo lại động cơ thật trước khi in hàng loạt vì sai số ±1 mm).`,
        "Lỗ thoát trục chữ D đường kính Ø9.0 mm giúp trục bánh xe quay tự do không ma sát.",
      ],
      explodeOffsetMm: [-52, -4, 0],
      assemblyStage: 2,
    },
    {
      id: "motor-pod-right",
      code: "TB-02R",
      name: "Cụm Gá 2 Động Cơ TT (Bên Phải)",
      quantity: 1,
      category: "Khung kết cấu",
      method: "In 3D FDM (PETG / PLA+)",
      material: "PETG xám công nghiệp (Infill 35%, 4 walls)",
      dimensionsMm: { length: 162.0, width: 32.0, height: 40.5 },
      massGramsEach: 48,
      verification: "standard",
      verificationNote:
        "Đối xứng gương 100% với cụm TB-02L, giữ trục bánh trái/phải đồng trục chuẩn 180°.",
      joint: {
        name: "Ngàm Đuôi Én 60° Trượt + Chốt Định Vị Ø3.0",
        mechanism:
          "Trượt đồng bộ vào 2 rãnh đuôi én cạnh phải tấm khung đáy và khóa chốt định vị.",
        nominalGeometry: `Vấu đuôi én 15.6 × 3.8 mm; tâm 2 trục cách nhau 106.0 mm`,
        tolerance: `Khe hở trượt FDM +${c.toFixed(2)} mm mỗi mặt`,
        fastener: "2× Vít M3×10 khóa chống trượt + 4× Vít M3×30 xuyên động cơ TT",
      },
      fabricationNotes: [
        "In cùng một mẻ và cùng chiều lớp nhựa với TB-02L để đảm bảo độ co ngót đồng đều.",
        "Khoảng cách tâm 2 trục trước-sau = 106.0 mm đảm bảo 2 bánh Ø65 mm cách nhau 41.0 mm, không cạ lốp.",
      ],
      explodeOffsetMm: [52, -4, 0],
      assemblyStage: 2,
    },
    {
      id: "tt-motors-4x",
      code: "KIT-TT48",
      name: "Bộ 4 Động Cơ Giảm Tốc TT 1:48",
      quantity: 4,
      category: "Truyền động",
      method: "Linh kiện KIT ThingBot",
      material: "Hộp số nhựa ABS vàng + Mô-tơ 130 vỏ thép",
      dimensionsMm: { length: 70.0, width: 22.3, height: 36.9 },
      massGramsEach: 30.6,
      verification: "verified",
      verificationNote:
        "Số chuẩn SunFounder/Adafruit: hộp số 70×22×18 mm, bao tổng 70×22.3×36.9 mm, 200 RPM @ 6V, stall 0.8 kg·cm, dây XH2.54-2P.",
      joint: {
        name: "Khớp Kẹp Ngàm + Trục Ra Chữ D Đôi",
        mechanism:
          "Thân hộp số định vị bằng 2 lỗ Ø3.0 mm vào gá pod; đầu ra trục kép Ø5.4 mm vát 2 mặt phẳng song song 3.7 mm.",
        nominalGeometry: "Trục Ø5.4 mm, dày mặt vát 3.7 mm, thò ra mỗi bên 8.5 mm",
        tolerance: "Đo kiểm lại động cơ thật trong KIT (sai số nhà sản xuất ±1.0 mm)",
        fastener: "8× Vít M3×30 + Đai ốc chống trôi (2 vít/động cơ)",
      },
      fabricationNotes: [
        "Chiều cao tổng bao gồm mô-tơ 130 là 36.9 mm — tuyệt đối dùng số này khi kiểm tra khoảng trống gầm/tầng trên.",
        "Đầu dây XH2.54-2P dài 200–250 mm cắm trực tiếp vào cổng M1–M2 (phía trước) và M3–M4 (phía sau) trên ThingBotShield.",
      ],
      explodeOffsetMm: [0, -14, 0],
      assemblyStage: 3,
    },
    {
      id: "wheels-4x",
      code: "KIT-WH65",
      name: "Bộ 4 Bánh Xe TT Ø65 mm",
      quantity: 4,
      category: "Truyền động",
      method: "Linh kiện KIT ThingBot",
      material: "Lốp cao su gai đen + La-zăng nhựa vàng 6 chấu",
      dimensionsMm: { length: 65.0, width: 26.0, height: 65.0 },
      massGramsEach: 34,
      verification: "standard",
      verificationNote:
        "Đường kính chuẩn chung bộ bánh TT Ø65 × 26 mm (cần kiểm tra xác nhận trên bánh KIT thật theo Mục 5 báo cáo).",
      joint: {
        name: "Khớp Trục Chữ D Đôi (Double-D Press Fit)",
        mechanism:
          "Lỗ moay-ơ hình chữ D đôi ăn khớp chính xác với 2 mặt phẳng vát 3.7 mm của trục TT chống trượt mô-men.",
        nominalGeometry: "Lỗ khớp Ø5.55 mm × phẳng 3.85 mm, sâu 9.5 mm",
        tolerance: "Lắp ép trung gian H7/k6 (+0.10 đến +0.15 mm), chốt thêm vít đầu trục M2.5",
        fastener: "4× Vít tự ren M2.5×8 bắt tâm trục nhựa",
      },
      fabricationNotes: [
        "Lắp bánh vào trục trước khi siết vít tâm để đảm bảo mặt trong bánh cách thành gá động cơ 3.0 mm.",
        "Tổng bề rộng phủ bì 2 bên mép lốp đạt 210.0 mm (còn dư 90.0 mm so với giới hạn 300 mm).",
      ],
      explodeOffsetMm: [0, 0, 0], // Exploded radially along ±X inside 3D builder
      assemblyStage: 4,
    },
    {
      id: "battery-bay",
      code: "TB-03",
      name: "Khay Pin 2S 18650 & Ray Trượt Khóa Nhanh",
      quantity: 1,
      category: "Điện tử & Nguồn",
      method: "In 3D FDM (PETG / PLA+)",
      material: "Khung PETG đen + Khay 2 cell 18650 (7.4V)",
      dimensionsMm: {
        length: batHousingL,
        width: batHousingW,
        height: batHousingH,
      },
      massGramsEach: 118, // bao gồm 2 cell 18650 (~92g) + khay in 3D (~26g)
      verification: "parametric",
      verificationNote: `Kích thước khay pin nội bộ đang hiệu chỉnh ở ${cal.batteryLengthMm}×${cal.batteryWidthMm}×${cal.batteryHeightMm} mm (có thể chỉnh ngay trong bảng Hiệu chỉnh).`,
      joint: {
        name: "Ray Đuôi Én Trượt Sau + Lẫy Gài Đàn Hồi",
        mechanism:
          "Trượt theo rãnh đuôi én trục Z ở tâm khung đáy, tự khóa bằng lẫy gài đàn hồi (cantilever snap-fit) giúp thay pin 2S trong 3 giây.",
        nominalGeometry: `Ray trượt rộng 28.0 mm, góc vát 60°, lẫy gài dày 2.2 mm hành trình 1.5 mm`,
        tolerance: `Khe hở trượt FDM +${c.toFixed(2)} mm`,
        fastener: "Không cần vít tháo lắp (lẫy cài nhanh + tùy chọn 1 vít M3 chốt an toàn thi đấu)",
      },
      fabricationNotes: [
        "Đặt giữa 2 cụm động cơ ngay trên tấm đáy để hạ trọng tâm thấp (~36 mm) và bảo vệ pin khỏi va chạm gầm.",
        "Chừa khe thoát dây nguồn phía trước hướng thẳng lên jack 5V–9V trên ThingBotShield.",
      ],
      explodeOffsetMm: [0, 12, -78],
      assemblyStage: 5,
    },
    {
      id: "vertical-ribs",
      code: "TB-04",
      name: "Bộ 4 Vách Trụ Liên Kết Tầng (T-Slot Risers)",
      quantity: 4,
      category: "Khung kết cấu",
      method: "Cắt Laser CNC (Mica)",
      material: `Mica đen đúc ${t.toFixed(1)} mm`,
      dimensionsMm: { length: 32.0, width: t, height: Number((46.0 + t * 2).toFixed(1)) },
      massGramsEach: 9,
      verification: "standard",
      verificationNote:
        "Chiều cao thông thủy giữa 2 tầng = 46.0 mm, dư 9.1 mm phía trên đỉnh mô-tơ 130 (36.9 mm) để đi dây thoáng.",
      joint: {
        name: "Mộng Răng Lược Xuyên + Rãnh Đai Ốc Chữ T (T-Slot)",
        mechanism:
          "Đầu trên và đầu dưới có mộng xuyên (tab) lọt khít vào khe tấm đáy/tấm trên; giữa vách cắt rãnh chữ T ngậm đai ốc M3 chống xoay.",
        nominalGeometry: `Chiều dài mộng ${t.toFixed(1)} mm × rộng 14.0 mm; hốc đai ốc M3 5.6 × 2.6 mm`,
        tolerance: `Bù kerf laser +${k.toFixed(2)} mm cho khe lắp khít`,
        fastener: "8× Vít M3×12 + 8× Đai ốc M3 lục giác",
      },
      fabricationNotes: [
        "Vách trụ chịu tải thẳng đứng và chống xoắn cho tầng mạch phía trên — lắp đối xứng 4 góc khung.",
        "Hốc chữ T giữ đai ốc M3 chặt bên trong rãnh cắt laser, chỉ cần vặn vít từ mặt ngoài tấm khung.",
      ],
      explodeOffsetMm: [0, 30, 0],
      assemblyStage: 6,
    },
    {
      id: "upper-deck",
      code: "TB-05",
      name: "Tấm Tầng Trên & Ray Trượt Điều Chỉnh Mạch",
      quantity: 1,
      category: "Khung kết cấu",
      method: "Cắt Laser CNC (Mica)",
      material: `Mica trong suốt / khói ${t.toFixed(1)} mm`,
      dimensionsMm: { length: 186.0, width: 126.0, height: t },
      massGramsEach: Math.round(186 * 126 * t * 0.00088),
      verification: "parametric",
      verificationNote:
        "Giải pháp bắt buộc theo Mục 4 Báo cáo: dùng 4 rãnh trượt chữ thập M3 thay cho lỗ cố định vì ThingEdu chưa công bố tọa độ lỗ mạch ThingBot.",
      joint: {
        name: "Khớp Mộng Xuyên 4 Góc + 4 Rãnh Trượt Chữ Thập M3",
        mechanism:
          "Khóa cứng vào 4 vách trụ TB-04 bằng mộng chữ T; mặt tấm khoét 4 rãnh trượt chữ thập dài 22 mm cho phép dịch chuyển trụ đồng đỡ mọi kích thước Shield từ 60–95 × 45–75 mm.",
        nominalGeometry: "4 rãnh trượt M3 rộng 3.3 mm × dài 22.0 mm; 2 khe cáp M1-M4 rộng 18.0 × 8.0 mm",
        tolerance: `Bù kerf laser +${k.toFixed(2)} mm`,
        fastener: "4× Vít M3×12 (vách đứng) + 4× Trụ đồng M3×8 trượt kèm long đền phẳng",
      },
      fabricationNotes: [
        "Dùng Mica trong suốt giúp quan sát trạng thái LED pin và kiểm tra dây động cơ bên dưới mà không cần tháo tầng.",
        "Bố trí 2 khe thoáng hai đầu trước/sau ngay sát vị trí cổng M1–M2 và M3–M4 của mạch ThingBotShield.",
      ],
      explodeOffsetMm: [0, 62, 0],
      assemblyStage: 6,
    },
    {
      id: "thingbot-stack",
      code: "KIT-TB",
      name: "Cụm Mạch ThingBot (Shield + Core ESP32-C3)",
      quantity: 1,
      category: "Điện tử & Nguồn",
      method: "Linh kiện KIT ThingBot",
      material: "PCB FR4 2 tầng chồng + 4 Trụ đồng M3 trượt",
      dimensionsMm: {
        length: cal.shieldLengthMm,
        width: cal.shieldWidthMm,
        height: cal.stackHeightMm,
      },
      massGramsEach: 62,
      verification: "parametric",
      verificationNote:
        "CHƯA CÓ SỐ ĐO CÔNG KHAI từ ThingEdu (xem Báo cáo Mục 2 & 4). Đang dùng kích thước tham số để thiết kế gá điều chỉnh — hãy nhập số đo tay thực tế tại tab Hiệu chỉnh!",
      joint: {
        name: "Trụ Đồng M3 Trượt Trên Ray Chữ Thập + Header Chồng Core",
        mechanism:
          "4 trụ đồng lục giác M3×8 trượt tự do dọc rãnh tấm tầng trên để khớp 4 lỗ góc mạch Shield; ThingBotCore ESP32-C3 cắm chồng lên Shield qua hàng rào header chuẩn Raspberry Pi.",
        nominalGeometry: `Tâm lỗ vít hiện tại: ${cal.holePitchZMm.toFixed(1)} × ${cal.holePitchXMm.toFixed(1)} mm; cao chồng ${cal.stackHeightMm.toFixed(1)} mm`,
        tolerance: "Biên độ điều chỉnh rãnh ±11.0 mm mỗi chiều (bù hoàn toàn sai số đo tay)",
        fastener: "4× Trụ đồng M3×8 (đực-cái) + 4× Vít M3×6 + 4× Long đền nhựa cách điện",
      },
      fabricationNotes: [
        "Cổng M1–M2 hướng mũi trước, M3–M4 hướng đuôi sau; dãy 5 cổng servo S1–S5 & Receiver PS2 6 chân nằm dọc cạnh phải thoáng hoàn toàn.",
        "Cổng USB Type-C (trên Core) và Jack nguồn 5–9V + công tắc ON/OFF (trên Shield) hướng ra mép ngoài dễ thao tác nạp code & bật/tắt khi thi.",
      ],
      explodeOffsetMm: [0, 96, 0],
      assemblyStage: 7,
    },
    {
      id: "front-servo-mount",
      code: "TB-06",
      name: "Cụm Ngàm Servo Mặt Trước (MG996R + SG92R)",
      quantity: 1,
      category: "Cơ cấu công tác",
      method: "In 3D FDM (PETG / PLA+)",
      material: "PETG cam kỹ thuật + 1× MG996R + 1× SG92R",
      dimensionsMm: { length: 42.0, width: 76.0, height: 46.0 },
      massGramsEach: 94, // Ngàm in 3D (28g) + MG996R (55g) + SG92R (11g)
      verification: "standard",
      verificationNote:
        "Thiết kế theo servo đi kèm KIT Green STEM (MG996R 40.7×19.7×42.9 mm & SG92R 22.4×12.5×22.8 mm).",
      joint: {
        name: "Khớp Mộng Đuôi Én Mũi 60° + Chốt Khóa Rút Nhanh",
        mechanism:
          "Trượt ngang/dọc khớp đuôi én 60° ở đầu mũi khung đáy TB-01, cho phép tháo đổi nhanh các đầu công tác (tay gắp, gầu xúc, thanh đẩy) giữa các lượt thi.",
        nominalGeometry: "Đuôi én mũi rộng 26.0 mm, sâu 5.5 mm, góc vát 60°; khoang MG996R 41.2 × 20.2 mm",
        tolerance: `Khe hở lắp trượt FDM +${c.toFixed(2)} mm`,
        fastener: "2× Vít M3×10 khóa chốt mũi + 4× Vít M3×10 (MG996R) + 2× Vít M2×8 (SG92R)",
      },
      fabricationNotes: [
        "In 3D với 4 lớp vỏ ngoài (perimeters) và 40% infill gyroid để chịu tải mô-men xoắn khi MG996R nâng vật.",
        "Dây tín hiệu 3 chân (GND-5V-S) cắm trực tiếp vào cổng S1 và S2 trên ThingBotShield.",
      ],
      explodeOffsetMm: [0, 6, 72],
      assemblyStage: 7,
    },
  ];
}

export function computeAssemblySummary(
  cal: CalibrationParams,
  modules: ModuleSpec[]
): AssemblySummary {
  const totalLengthMm = 232.0; // Rear plate (-98) to front servo bay horn (+134)
  const totalWidthMm = 210.0; // Outer tire to outer tire (2 × 105mm)
  const baseTopY = 20.0 + cal.micaThicknessMm;
  const upperTopY = baseTopY + 46.0 + cal.micaThicknessMm;
  const totalHeightMm = Number((upperTopY + 8.0 + cal.stackHeightMm).toFixed(1));
  const groundClearanceMm = 18.3;
  const wheelbaseMm = 106.0;
  const trackWidthMm = 184.0; // Center-to-center of left & right tires

  const estimatedMassGrams = Math.round(
    modules.reduce((acc, m) => acc + m.massGramsEach * m.quantity, 0) + 45 // +45g ốc vít & dây dẫn
  );

  const withinGreenStemLimit =
    totalLengthMm <= 300 && totalWidthMm <= 300 && totalHeightMm < 850;

  return {
    totalLengthMm,
    totalWidthMm,
    totalHeightMm,
    groundClearanceMm,
    wheelbaseMm,
    trackWidthMm,
    estimatedMassGrams,
    withinGreenStemLimit,
    limitNote: withinGreenStemLimit
      ? `Đạt chuẩn Bảng D2-GreenRobot (≤ 300 × 300 × 850 mm)`
      : `Vượt giới hạn kích thước thi đấu 300 × 300 × 850 mm`,
  };
}

export const FASTENER_BOM: FastenerItem[] = [
  {
    code: "SCR-M3-30",
    name: "Vít máy đầu trụ lục giác M3×30",
    spec: "Inox 304, DIN 912",
    quantity: 8,
    usage: "Bắt xuyên 4 động cơ TT vào cụm gá TB-02L / TB-02R",
  },
  {
    code: "SCR-M3-12",
    name: "Vít máy đầu dù / trụ M3×12",
    spec: "Inox 304, ren suốt",
    quantity: 8,
    usage: "Khóa khớp chữ T (T-Slot) cho 4 vách trụ đứng TB-04 vào 2 tấm khung",
  },
  {
    code: "SCR-M3-10",
    name: "Vít máy M3×10",
    spec: "Inox 304",
    quantity: 10,
    usage: "Khóa chống trượt mộng đuôi én (2 pod + mũi servo) & bắt MG996R",
  },
  {
    code: "SCR-M3-06",
    name: "Vít máy M3×6",
    spec: "Inox 304 + long đền nhựa cách điện",
    quantity: 4,
    usage: "Cố định mạch ThingBotShield lên 4 trụ đồng trượt",
  },
  {
    code: "NUT-M3",
    name: "Đai ốc lục giác M3 (5.5 mm)",
    spec: "Inox 304, dày 2.4 mm",
    quantity: 22,
    usage: "8 cái đặt hốc T-Slot vách trụ + 8 cái động cơ TT + 6 cái dự phòng/khóa",
  },
  {
    code: "STD-M3-08",
    name: "Trụ đồng lục giác M3×8 (đực-cái)",
    spec: "Đồng thau, ren M3×6 chân dưới",
    quantity: 4,
    usage: "Trượt trong 4 rãnh chữ thập tầng trên để đỡ mạch ThingBot",
  },
  {
    code: "SCR-M25-08",
    name: "Vít tự ren tâm trục M2.5×8",
    spec: "Thép mạ niken",
    quantity: 4,
    usage: "Chốt đầu trục chữ D giữ chặt 4 bánh xe Ø65 mm",
  },
  {
    code: "SCR-M2-08",
    name: "Vít M2×8 + đai ốc M2",
    spec: "Inox 304",
    quantity: 2,
    usage: "Cố định servo SG92R trên cụm mũi công tác TB-06",
  },
];

export const ASSEMBLY_STEPS: AssemblyStep[] = [
  {
    stage: 1,
    title: "Chuẩn bị Tấm Khung Đáy Chính (TB-01)",
    modules: ["chassis-base"],
    jointUsed: "Mặt chuẩn lắp ráp (Datum Plane)",
    fasteners: "Chưa cần ốc vít",
    instruction:
      "Đặt tấm khung đáy Mica trên mặt phẳng. Kiểm tra sạch ba-via tại 4 rãnh đuôi én hai bên, rãnh đuôi én mũi trước và 4 lỗ mộng chữ nhật.",
    toleranceTip:
      "Thử ướm nhẹ vách đứng TB-04 vào khe mộng trước; nếu quá chặt do kerf laser nhỏ hơn 0.15 mm, giũa mịn mép khe bằng giấy nhám 400.",
  },
  {
    stage: 2,
    title: "Trượt 2 Cụm Gá Động Cơ TT Trái & Phải",
    modules: ["chassis-base", "motor-pod-left", "motor-pod-right"],
    jointUsed: "Khớp Mộng Đuôi Én 60° (Sliding Dovetail)",
    fasteners: "4× Vít M3×10 khóa chống trượt",
    instruction:
      "Trượt cụm TB-02L (trái) và TB-02R (phải) theo phương dọc vào các rãnh đuôi én 60° ở hai mép khung đáy cho đến khi chạm cữ chặn cuối hành trình, sau đó siết vít M3×10 chốt vị trí.",
    toleranceTip:
      "Khe hở in 3D tiêu chuẩn 0.22 mm giúp trượt mượt bằng tay mà không bị rơ lắc khi robot phanh gấp.",
  },
  {
    stage: 3,
    title: "Lắp 4 Động Cơ TT 1:48 Vào Khoang Ngàm",
    modules: ["chassis-base", "motor-pod-left", "motor-pod-right", "tt-motors-4x"],
    jointUsed: "Ngàm C-Clamp + Chốt định vị Ø3.0 mm",
    fasteners: "8× Vít M3×30 + 8× Đai ốc M3",
    instruction:
      "Đặt 4 động cơ TT vào 4 khoang ôm (phần mô-tơ tròn 130 hướng vào tâm đối xứng, trục chữ D xuyên qua lỗ Ø9 mm). Luồn dây XH2.54-2P lên khe giữa và siết cặp vít M3×30.",
    toleranceTip:
      "Không siết quá lực làm móp vỏ hộp số nhựa ABS vàng; siết vừa tay khi đai ốc chạm sát thành gá nhựa.",
  },
  {
    stage: 4,
    title: "Gắn 4 Bánh Xe Ø65 mm Qua Khớp Trục Chữ D",
    modules: [
      "chassis-base",
      "motor-pod-left",
      "motor-pod-right",
      "tt-motors-4x",
      "wheels-4x",
    ],
    jointUsed: "Khớp Trục Chữ D Đôi (Ø5.4 / 3.7 mm)",
    fasteners: "4× Vít tâm trục M2.5×8",
    instruction:
      "Xoay 2 mặt phẳng vát trên lỗ moay-ơ bánh xe thẳng hàng với trục chữ D của động cơ TT, ấn dọc trục đến cữ cách thành gá 3 mm rồi bắt vít M2.5×8 vào tâm trục.",
    toleranceTip:
      "Đặt khung lên mặt bàn kiểm tra cả 4 lốp tiếp xúc đều (độ vênh < 0.5 mm) và khoảng sáng gầm đạt ~18.3 mm.",
  },
  {
    stage: 5,
    title: "Trượt Khay Pin 2S 18650 & Khóa Lẫy Đàn Hồi",
    modules: [
      "chassis-base",
      "motor-pod-left",
      "motor-pod-right",
      "tt-motors-4x",
      "wheels-4x",
      "battery-bay",
    ],
    jointUsed: "Ray Đuôi Én Trục Z + Lẫy Cài Nhanh",
    fasteners: "Lẫy gài không cần dụng cụ (tùy chọn 1 vít M3 chốt)",
    instruction:
      "Lắp 2 cell pin 18650 (7.4V) vào khay, trượt cụm TB-03 từ phía đuôi (-Z) theo rãnh đuôi én trung tâm cho tới khi nghe tiếng 'tách' của lẫy cài.",
    toleranceTip:
      "Kiểm tra dây nguồn đi gọn về phía trước không cọ vào trục bánh xe; có thể rút khay pin từ phía sau mà không cần mở tầng trên.",
  },
  {
    stage: 6,
    title: "Dựng 4 Vách Trụ T-Slot & Tấm Tầng Trên",
    modules: [
      "chassis-base",
      "motor-pod-left",
      "motor-pod-right",
      "tt-motors-4x",
      "wheels-4x",
      "battery-bay",
      "vertical-ribs",
      "upper-deck",
    ],
    jointUsed: "Mộng Răng Lược Xuyên + Đai Ốc Hốc Chữ T",
    fasteners: "8× Vít M3×12 + 8× Đai ốc M3",
    instruction:
      "Gài 4 vách đứng TB-04 vào lỗ mộng trên tấm đáy, nhét đai ốc M3 vào hốc chữ T rồi siết vít M3×12 từ mặt dưới. Đặt tấm tầng trên TB-05 khớp lên 4 mộng đỉnh và siết 4 vít trên.",
    toleranceTip:
      "Luồn sẵn 4 đầu dây động cơ M1–M4 và dây nguồn pin qua 2 khe cáp trên tấm tầng trên trước khi siết chặt hoàn toàn.",
  },
  {
    stage: 7,
    title: "Căn chỉnh Mạch ThingBot & Trượt Cụm Servo Mũi",
    modules: [
      "chassis-base",
      "motor-pod-left",
      "motor-pod-right",
      "tt-motors-4x",
      "wheels-4x",
      "battery-bay",
      "vertical-ribs",
      "upper-deck",
      "thingbot-stack",
      "front-servo-mount",
    ],
    jointUsed: "Ray Trượt Chữ Thập M3 + Đuôi Én Mũi 60°",
    fasteners: "4× Trụ đồng M3×8 + 4× Vít M3×6 + 2× Vít M3×10",
    instruction:
      "Lắp lỏng 4 trụ đồng M3×8 trong 4 rãnh trượt chữ thập của tầng trên, đặt mạch ThingBotShield lên cho khớp đúng 4 lỗ góc rồi siết cố định. Cắm chồng ThingBotCore ESP32-C3, nối M1–M4, S1–S2, nguồn và trượt cụm Servo mũi TB-06 vào đuôi én trước.",
    toleranceTip:
      "Chừa thoáng mép cổng USB-C và công tắc ON/OFF; kiểm tra tổng kích thước bao 232 × 210 × 108 mm đạt chuẩn thi đấu ≤ 300 × 300 mm.",
  },
];

export function exportBomCsv(
  cal: CalibrationParams,
  modules: ModuleSpec[],
  summary: AssemblySummary
): string {
  const header = [
    "Ma_Chi_Tiet",
    "Ten_Manh_Ghep",
    "So_Luong",
    "Phuong_Phap_Che_Tao",
    "Vat_Lieu",
    "Dai_mm",
    "Rong_mm",
    "Cao_mm",
    "Khoi_Luong_g",
    "Co_Che_Khop_Noi",
    "Dung_Sai",
    "Trang_Thai_So_Lieu",
  ];

  const rows = modules.map((m) => [
    m.code,
    `"${m.name}"`,
    String(m.quantity),
    `"${m.method}"`,
    `"${m.material}"`,
    m.dimensionsMm.length.toFixed(1),
    m.dimensionsMm.width.toFixed(1),
    m.dimensionsMm.height.toFixed(1),
    String(m.massGramsEach * m.quantity),
    `"${m.joint.name}"`,
    `"${m.joint.tolerance}"`,
    m.verification === "verified"
      ? "Da_kiem_chung"
      : m.verification === "standard"
      ? "Chuan_thiet_ke"
      : "Tham_so_can_do_tay",
  ]);

  const footer = [
    "",
    `"TONG_THE_ROBOT: ${summary.totalLengthMm} x ${summary.totalWidthMm} x ${summary.totalHeightMm} mm | Khoi luong uoc tinh: ${summary.estimatedMassGrams} g | Mica: ${cal.micaThicknessMm} mm | Kerf: ${cal.laserKerfMm} mm | Khe ho FDM: ${cal.fdmClearanceMm} mm"`,
  ];

  return [header.join(","), ...rows.map((r) => r.join(",")), ...footer].join("\n");
}
