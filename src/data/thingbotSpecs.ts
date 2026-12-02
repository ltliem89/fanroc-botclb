/**
 * THINGBOT SPECS — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * ================================================================================================
 * MỘT NGUỒN SỰ THẬT DUY NHẤT cho Bot 2 — mọi số trong app (3D, R01, cổng, timeline, BOM)
 * đều lấy từ file này, theo concepts_3_mau.md §B + §0 + §7 và Lệnh Cải Tiến 01/02.
 * KHÔNG dùng thông số chuẩn Bảng D2 (lỗi vòng 1 U2-B2-P0-02).
 * Số nào "chưa đo — phải đo thật" được ghi rõ + để dạng tham số, KHÔNG bịa số chốt.
 *
 * HÌNH HỌC TRỤC THÁP — O-1 ĐÃ GIẢI (Lệnh 03, hiệu chỉnh Lệnh 04, 02/12/2026):
 * Trục tháp ở tâm thân (140, 140), tay cứng 350 mm. Cửa sổ khả thi Z_trục ∈ [315,3; 320,8] mm,
 * tính từ 4 điều kiện đồng thời (V-29 chưa đo → tâm lỗ danh nghĩa 204,5 mm, giữ tham số):
 *   (a) Cờ: tâm cốc (d=188,5, Z=200) với tới được: √(328,5²+(Z−200)²) ≤ 350 → Z ≤ 320,8.
 *   (b) R1 (tâm bóng Y=-65, Z=25): cốc tới gần nhất ≤10 mm (bóng Ø40 trong cốc Ø60):
 *       √(205²+(Z−25)²) ≤ 360 → Z ≤ 320,9.
 *   (c) R2 (tâm bóng Y=-120, Z=100): cốc tới được tâm: √(260²+(Z−100)²) ≤ 350 → Z ≤ 334,3.
 *   (d) Cất: bao ≤300 mm cần |elev| ≥ 58,3°; đáy cốc cách sàn ≥0 cần Z ≥ 315,3 mm
 *       (kiểm chứng độc lập tính lại 315,33 mm — Lệnh 03 ghi 314,9 vì quên đĩa đáy cốc
 *       −17,5 mm; điểm thấp nhất lúc cất là đĩa đáy −17,5, không phải thành cốc −17).
 *   + R01 cắm cờ: 280 + 188,5 + 30 (bán kính cốc) = 498,5 ≤ 500 mm (biên 1,5 mm).
 * Hai giới hạn Lệnh 02 §2.3 (≤221,8 tới tâm lỗ; ≤276,6 tới cửa sổ cốc) giả định CỐC HẠ
 * TỚI miệng lỗ Z=160 — tiền đề sai (thiết kế kẹp GIỮA cột: cốc ở Z=200, chỉ ĐẦU CỘT
 * xuống Z=160/130) và tư thế đó VI PHẠM R01 (mép cốc 514,5 mm). Hai số đó KHÔNG áp dụng.
 * Z=321 cũ nằm NGOÀI cửa sổ 0,2 mm (cờ cần 350,08 mm > tay 350; R1 cần 360,06 > 360).
 * CHỐT Z=318 mm (giữa cửa sổ): cờ 349,05 (biên 0,95); R1 357,6 (tới gần 7,6 < 10);
 * R2 339,3 (biên 10,7); cất elev −59,0° → bao 297,5 mm, đáy cốc cách sàn 0,49 mm.
 *
 * HÌNH HỌC KHAY — O-2 ĐÃ CHỐT HƯỚNG CHÍNH (ông chủ duyệt, Lệnh 03; sửa hình học Lệnh 04):
 * Tay cứng 350 mm từ trục tâm thân KHÔNG với tới bất kỳ điểm nào trên thân ở Z~300
 * (mặt cầu R=350 chỉ cắt cột thân ở Z ≳ 600). Khay chờ B09 ở Z~300 theo §B.3 vì vậy
 * KHÔNG gắp trực tiếp được: mô hình dùng MÁNG TRƯỢT GẬP 2 đoạn ở mặt trước + GIÁ CỜ
 * GẬP chung điểm chờ (Y=-188,5, Z=200). Máng (Lệnh 04 — sửa handoff P0-1/P0-2, xem CHUTE):
 * đoạn A 81,9 mm dốc 12,5° trong thân (từ mép khay Y=80, Z=295 tới bản lề mặt trước
 * Y=0, Z=277,3) + đoạn B 123,2 mm dốc 8° ngoài thân (gập nhẹ 4,5° so với A tại bản lề)
 * tới đầu máng (Y=-122, Z=260,2) — đầu máng kết thúc TRƯỚC thành gần cốc 36,5 mm và
 * CAO HƠN mép cốc (Z=217) 43,2 mm; bóng rời đầu máng ở ~0,70 m/s, bay tự do qua mép
 * cốc (qua mặt phẳng mép chỉ lệch tâm 2,4 mm, hở mép 27 mm — tức tâm bóng cách vòng
 * mép 27 mm, trừ bán kính bóng 20 mm còn hở 7,0 mm) rồi rơi vào cốc, thành xa
 * cốc giữ bóng lại. Dốc 12,5° ĐỀU trên cả quãng là SAI (cần 451 mm chạy, chỉ có
 * 329 mm) — đã sửa thành 2 đoạn (Lệnh 03) rồi sửa lại đầu máng (Lệnh 04).
 * Giá cờ: tay gập BÌNH HÀNH 2 tay 178,5 mm (giữ ổ giữ luôn đứng khi gập), bản lề ở
 * mặt trước (Y=-10, Z=150), ổ giữ cột Ø14×40 ở đầu tay (ôm đáy cột Z=130–170,
 * cốc kẹp giữa cột ở Z=200 không vướng); gập lên: cột đứng ở mặt trước, giữa cột
 * Z=378,5 (đỉnh 448,5 < 450).
 *
 * LEO — HOÃN (ông chủ quyết, Lệnh 03, 02/12/2026; nhánh 220đ, hệ số ×1,00). Cửa sổ
 * lực–tốc độ không có nghiệm với số hiện tại (G-P0-01: cần tỉ số ≥18,8:1 để đủ lực,
 * nhưng leo 650 mm trong 20 s chỉ cho phép ≤6,4:1); tự khóa vít vô tận chưa chứng minh
 * (F-B0); móc lên xà chưa mô tả (S-P0-07). Móc + tời vẫn vẽ theo brief NHƯNG chỉ là
 * PHƯƠNG ÁN DỰ PHÒNG, mọi thông số ren để dạng tham số "chưa đo", mô phỏng KHÔNG chạy
 * pha leo (20 s cuối dùng cho lượt bóng/kết thúc sớm), robot KHÔNG nâng lên. Quay lại
 * leo chỉ khi phép thử T4 ĐẠT (treo 30 s không tụt + leo ≤20 s) VÀ ông chủ quyết lại.
 */

export const BOT_IDENTITY = {
  bot: 'Bot 2',
  appName: 'ThingBot 02',
  model: 'Mẫu B',
  modelFull: 'Hút hông + Vít tải đứng + Tháp xoay + Tay 1 bậc + Leo',
  repo: 'ltliem89/fanroc-bot2',
  studioAccount: 'clbkhkthimlam@gmail.com',
  competition: 'FANROC 2026–2027 · Bảng Robotics · Luật V4',
  brief: 'concepts_3_mau.md §B + §0 + §7 · Lệnh Cải Tiến 01 + 02 (Vòng 2)',
} as const;

/** Tỉ lệ mô hình: 1 unit Three.js = 1 mm (kiểm chứng bằng 3 số đo: thân 280, bóng Ø40, Formex 10). */
export const MM_PER_UNIT = 1;

/** Thân robot thu gọn 280 × 280 × 450 mm (R01 cất 300×300×850, biên 20/20/400). */
export const BODY = { lengthX: 280, widthY: 280, heightZ: 450 } as const;

/** Tọa độ gốc spec: X 0–280 (trái→phải nhìn từ sau), Y 0–280 (0 = mặt trước), Z 0 = mặt sàn. */
export const BODY_CENTER: [number, number] = [140, 140];

/** Vít tải đứng: vít Ø50, bước 45 mm, trong ống Ø56, cao 300 mm (sàn → Z~300), sát hông trái. */
export const SCREW = {
  diaMm: 50,
  tubeDiaMm: 56,
  tubeHeightMm: 300,
  pitchMm: 45,
  /** Khe hở vít–ống 3 mm/bên; bóng–ống ~8 mm/bên; tâm bóng đi trên quỹ đạo r=8 mm. */
  ballOrbitRadiusMm: 8,
  /** Nâng 300 mm cần 300/45 = 6,67 vòng/bóng. */
  revPerBall: 300 / 45,
  /** Để ≤3 s/bóng (K-B2) vít phải quay ≥ 6,67/3×60 = 133,3 rpm. TT không tải 200 rpm; */
  /** có tải thường còn 60–80% → 120–160 rpm ≈ 2,5–3,3 s/bóng — SÁT tiêu chí, đầu dưới TRƯỢT. */
  rpmRequired: (300 / 45 / 3) * 60,
  rpmNoLoad: 200,
  /** Góc nâng ren 16,0°; gia tốc lăn ngược khi vít dừng 1,93 m/s² (F-B1) — KHÔNG dừng vít
   * khi còn bóng trong ống nếu chưa có lá một chiều (xem antiRollbackFlaps). */
  leadAngleDeg: 16.0,
  rollbackAccelMps2: 1.93,
  /** LÁ MỘT CHIỀU CHỐNG TỤT — GIỮ BÓNG KHI DỪNG (T8, Lệnh 03, 02/12/2026):
   * 13 lá PETG 0,5 mm dán trong thành ống, cách nhau 22,5 mm (nửa bước vít), xếp xoắn
   * theo bước vít; bóng đi lên gạt lá ép sát thành, bóng tụt xuống bị lá kẹp lại.
   * Tụt tối đa 22,5 mm < 45 mm (1 bước vít) → T8 ĐẠT trên lý thuyết; phải thử thật
   * (lá tăng ma sát khi nâng — xem K-B2; nếu vít <133,3 rpm thì dùng lá mỏng hơn). */
  antiRollbackFlaps: {
    count: 13,
    spacingMm: 22.5,
    material: 'PETG 0,5 mm',
    maxDropMm: 22.5,
  },
  /** Cửa vào chỉ vừa 1 bóng (~55 mm); cửa xả sự cố ở chân ống, nắp ≥60 mm. */
  inletWidthMm: 55,
  /** Vị trí trục vít: sát hông trái, tâm X=28 (ống X 0–56), Y=140. */
  axisX: 28,
  axisY: 140,
} as const;

/** Hút hông trái: scoop miệng rộng ~120 mm, sát sàn, khe ~5 mm; con lăn cao su (Ø chưa đo). */
export const INTAKE = {
  mouthWidthMm: 120,
  floorGapMm: 5,
  side: 'left' as const,
} as const;

/** Khay chờ 2 ngăn ở Z~300, mỗi ngăn 1 bóng Ø40 (ngăn rộng ~44 mm, hở 2 mm/bên). */
export const TRAY = {
  zMm: 300,
  compartments: 2,
  laneWidthMm: 44,
  /** Tọa độ khay so với trục tháp: CHƯA ĐO — phải đo thật (B09). Khay đặt cạnh cửa ra vít tải. */
  center: [90, 140, 310] as [number, number, number],
} as const;

/**
 * Tháp xoay + tay 1 bậc + cốc nhả.
 * Trục tháp (140, 140, Z=318) — O-1 đã giải (Lệnh 03, hiệu chỉnh Lệnh 04): cửa sổ [315,3; 320,8], chốt 318.
 * Tay cứng 350 mm, góc 0–85° so với phương ngang (làm việc); cốc nhả Ø60, GIMBAL tự giữ
 * thăng bằng (quyết định theo Lệnh 02 §2.5 — cốc gắn cứng sẽ làm rơi bóng ở góc cao;
 * gimbal giữ cốc luôn đứng). Góc chờ ở điểm chờ: elev −19,8° (Z=318; cũ −20,2° ở Z=321).
 * Góc đặt bóng (yaw 0°, Lệnh 04): lửa −53,7° (thả rơi 15,9 mm xuống sàn — CHƯA CÓ giới
 * hạn rơi cho Vùng lửa) · R1 −55,0° (thật −55,02°; cốc cách tâm bóng 7,6 mm, thả rơi
 * 6,3 mm < 13,8 mm nên đặt được; góc cũ −53,9° cho 10,28 mm / rơi 10,2 mm — sai 1,1°)
 * · R2 −40,0°.
 */
export const TURRET = {
  axisX: 140,
  axisY: 140,
  /** Cao độ trục tháp — O-1 ĐÃ GIẢI (Lệnh 03, hiệu chỉnh Lệnh 04): cửa sổ [315,3; 320,8], chốt 318 mm.
   * Hai giới hạn Lệnh 02 §2.3 (≤221,8 tới tâm lỗ; ≤276,6 tới cửa sổ cốc) KHÔNG áp dụng
   * (giả định cốc hạ tới miệng lỗ Z=160 — tiền đề sai, xem ghi chú đầu file).
   * Biên dưới thật 315,33 mm (Lệnh 03 ghi 314,9 vì quên đĩa đáy cốc −17,5 mm). */
  axisZMm: 318,
  axisZMaxPerLenh02Mm: 221.8,
  yawRangeDeg: 180,
  yawRangeLabel: '±180° (tổng 360°)',
  /** Loại servo S1: CHƯA CHỐT — servo 180° chỉ cho ±90° (đủ nhu cầu thực khay→khu); */
  /** muốn ±180° thì dùng servo 360° hoặc bánh răng 2:1 (giảm nửa mô-men). Xem O-4. */
  servoS1Type: 'CHƯA CHỐT — 180° hay 360° hay bánh răng 2:1',
  armLengthMm: 350,
  /** Tay hiệu dụng ≤340 mm nếu tháp ở tâm thân (giữ biên trường hợp xấu ≥10 mm) — §B.3. */
  armEffectiveMaxMm: 340,
  armElevRangeDeg: [0, 85] as [number, number],
  /** Tầm với ngang tối đa khỏi mép thân ≤200 mm (cắm cờ / đặt bóng rãnh ngoài). */
  maxReachBeyondBodyMm: 200,
  cupDiaMm: 60,
  cupMount: 'gimbal — tự giữ thăng bằng (Lệnh 02 §2.5)',
  /** Cửa sổ khả thi duy nhất cho tâm cốc khi cắm cờ: 187–190 mm ngoài mặt trước (rộng 3 mm). */
  /** Đo theo mép cốc: tổng dài 497–500 mm, biên chỉ 0–3 mm — CÓ ĐIỀU KIỆN, xem R01. */
  flagCupCenterWindowMm: [187, 190] as [number, number],
  /** Điểm chờ/đón ở mặt trước: cốc đón bóng từ máng gập + kẹp cờ ở giá gập (O-2). */
  waitPoint: { x: 140, y: -188.5, z: 200 } as const,
  /** Liên động R01 (S-P0-05): tháp quét vi phạm R01 ở góc yaw 23,3°–66,7° + 113,3°–156,7°
   * khi tay ở elev làm việc thấp (−19,8°); giữa 66,7°–113,3° là AN TOÀN.
   * CHỈ xoay khi tay dựng ≥66,4° HOẶC tay đã thu đúng tư thế cất (elev ≈ −59,0°, yaw 45°).
   * NGUỒN GỐC 66,4° (Lệnh 04): 66,4° vốn là BIÊN YAW của dải vi phạm cũ (23,6°–66,4°),
   * bị dùng lại làm ngưỡng elev — sai nguồn gốc nhưng KHÔNG sai an toàn: ngưỡng elev
   * thật là 58,3° (quét bước 0,1°: 58,4° cho 0 vi phạm/1801 mẫu; 58,3° còn 2 vi phạm),
   * code GIỮ 66,4° (biên dự phòng 8,1° so với ngưỡng thật). Audit quét đúng 66,4°
   * (xem buildRobot.ts runCollisionAndScaleAudit — Lệnh 03 chỉ quét 70°).
   * HIỆU CHỈNH Lệnh 03: tư thế cất đổi −59,5° → −59,0° (trục hạ 321 → 318 mm; ở −59,5°
   * đáy cốc chạm sàn −1,07 mm). Ở −58° bao cất 301,1 mm còn VI PHẠM R01 1,1 mm. Chỉ đúng
   * tư thế cất −59,0° (bao 297,5 mm, đáy cốc cách sàn 0,49 mm) mới quét 0 vi phạm ở mọi yaw. */
  interlockMinRaisedElevDeg: 66.4,
  interlockFoldedElevDeg: -59.0,
  /** Ngưỡng elev thật để xoay an toàn là 58,3° (xem trên); 66,4° là giá trị liên động
   * trong code (giữ, biên 8,1°). */
  interlockTrueMinElevDeg: 58.3,
  /** Quét đầy đủ yaw 0–180° ở elev làm việc −19,8°: vi phạm HAI dải (23,3°–66,7°) +
   * (113,3°–156,7°), giữa 66,7°–113,3° là AN TOÀN (Lệnh 04 — Lệnh 03 ghi gộp [24,156]
   * là min–max, che mất dải an toàn giữa). Nửa sau 113,3°–156,7° vi phạm phía sau thân
   * (cốc vươn quá mép sau). Ngoại lệ: yaw 90° ở elev làm việc cho bao 499,3 mm — chỉ
   * cách giới hạn 500 mm có 0,7 mm (tư thế này không xuất hiện trong vận hành). */
  sweepViolationRangeDeg: [23.3, 156.7] as [number, number],
  /** Dải vi phạm thật (hai dải, xem trên) — dùng cho hiển thị/audit thay cho min–max. */
  sweepViolationBandsDeg: [[23.3, 66.7], [113.3, 156.7]] as [number, number][],
  /** Góc chờ ở điểm chờ (cốc đón bóng/kẹp cờ): elev −19,8° (trục Z=318). */
  waitElevDeg: -19.8,
} as const;

/**
 * Máng trượt gập 2 đoạn B09 (Lệnh 03 — giải mâu thuẫn dốc 12,5° đều; Lệnh 04 — sửa handoff P0-1/P0-2).
 * Trục quay đoạn A ở mép khay (Y=80, Z=295, mặt phẳng giữa máng); bản lề đoạn B ở mặt
 * trước (Y=0, Z=277,3); đầu máng ở (Y=-122, Z=260,2) — kết thúc TRƯỚC thành gần cốc
 * 36,5 mm và CAO HƠN mép cốc (Z=217) 43,2 mm nên máng KHÔNG xuyên cốc (P0-2 đã sửa
 * bằng hình học, không chỉ bằng audit). Bóng rời đầu máng ở ~0,70 m/s, bay tự do qua
 * mép cốc vào trong: qua mặt phẳng mép chỉ lệch tâm cốc 2,4 mm (tâm bóng cách vòng mép
 * 27 mm, trừ bán kính bóng còn hở 7,0 mm), chạm đáy trong cốc lệch tâm 9,3 mm; thành
 * xa cốc giữ bóng lại (xem chutePhysics.ts — mô phỏng lăn vật lý, thử 10 lần:
 * 10/10 vào cốc, 0 kẹt, 0 rơi; thử Monte Carlo 50 lần có nhiễu: 50/50, hở mép nhỏ
 * nhất 3,5 mm).
 * LỖI CŨ (Lệnh 03, đã sửa): B 227,6 mm @28,5° tới đầu máng (Y=-200, Z=168,7) — nằm
 * DƯỚI đáy cốc (182,5); tâm bóng chạm thành ngoài cốc lần đầu ở Z=214,3, thấp hơn mép
 * 2,7 mm → đập vào mặt bên thành cốc, không vào được; tâm bóng trong phạm vi cốc cao
 * nhất chỉ 203,5 mm < 217; bay tự do khỏi đầu máng cũ chạm sàn ở Y≈-340 mm, bay qua cốc
 * (kiểm chứng ghi ≈-468 mm — chênh do giả định vận tốc lúc rời máng, kết luận giống nhau).
 * PHƯƠNG ÁN ĐÃ CHỌN (Lệnh 04, trong hướng chính O-2 đã duyệt — Mi na duyệt đổi hình học
 * máng/cốc): (a) nâng đầu máng lên trên mép cốc — KHÔNG chọn (b) hạ cốc lúc đón (đổi tư
 * thế chờ −19,8° → −26,8°, phá cửa sổ O-1) hay (c) khía rãnh thành cốc (yếu thành Ø60,
 * rãnh phải rộng ≥40 mm cho bóng qua). B dốc 8° (gập nhẹ 4,5° so với A tại bản lề) —
 * dốc 8° cho bóng vào cốc DỐC HƠN (vào mép ở góc ~58°) nên hở mép 7,0 mm; phương án
 * B thẳng hàng với A (12,5°) chỉ hở 2,3 mm — quá mỏng nên không chọn (xem
 * lenh-cai-tien-04.md §1). Khớp nối giữa A–B vẫn cần để gập cất; gập: A dựng đứng
 * trong thân (đỉnh Z=376,9), B gập ngược xuống dọc A (đầu B Z~253,7, trong thân).
 */
export const CHUTE = {
  /** Đoạn A trong thân: 81,9 mm, dốc 12,5° (từ mép khay tới bản lề mặt trước). */
  segmentAMm: 81.9,
  segmentASlopeDeg: 12.5,
  /** Đoạn B ngoài thân (gập): 123,2 mm, dốc 8° — gập nhẹ 4,5° so với A tại bản lề
   * (Lệnh 04; cũ 227,6 mm @28,5° — đầu máng nằm dưới đáy cốc, xem ghi chú trên).
   * Dốc 8° vẫn đủ lăn chắc (gia tốc lăn (5/7)·g·sin8° ≈ 0,98 m/s² >> ma sát lăn)
   * và cho bóng vào cốc DỐC HƠN nên hở mép 7,0 mm — B thẳng hàng với A (12,5°)
   * chỉ hở 2,3 mm (quá mỏng, xem lenh-cai-tien-04.md §1). */
  segmentBMm: 123.2,
  segmentBSlopeDeg: 8,
  /** Trục quay A: mép khay; bản lề B: mặt trước; đầu máng (tâm mặt trượt). */
  pivotA: { x: 140, y: 80, z: 295 } as const,
  hingeB: { x: 140, y: 0, z: 277.3 } as const,
  tip: { x: 140, y: -122, z: 260.2 } as const,
  /** Bóng tới đầu máng ~0,70 m/s (rơi 34,6 mm từ khay); bay tự do vào cốc đang chờ ở
   * điểm chờ (thành xa cốc là cửa dừng). Thời gian lăn A+B ~0,53 s + bay ~0,11 s +
   * nằm yên sau ~0,81 s (mô phỏng chutePhysics.ts). */
  ballArrivalSpeedMps: 0.7,
  /** Cốc chờ: tâm (140,−188,5,200), cao 34 (mép Z=217, đáy trong Z=185,5, đáy ngoài
   * Z=182,5, Ø60); bóng Ø40. Khe hở Z giữa đáy máng B mở và mép cốc: ~41 mm. */
  cupWait: { x: 140, y: -188.5, z: 200, rimZ: 217, innerBottomZ: 185.5 } as const,
} as const;

/**
 * Giá giữ cờ gập B15 (Lệnh 03 — giải mâu thuẫn tấm 60×180 ngắn hơn 188,5 mm).
 * Tấm 60×180 CHỈ là ray đứng trên mặt trước (gắn bản lề + chốt gập); TAY GẬP mới là
 * phần vươn ra điểm chờ. Bản lề ở (Y=-10, Z=150) trên giá đỡ nhô khỏi mặt trước.
 */
export const FLAG_HOLDER = {
  /** Ray đứng trên mặt trước (theo code cũ): 60×180 mm, tâm (140, 10, 230). */
  railMm: [60, 180] as [number, number],
  /** Bản lề tay gập (Y=-10, Z=150); tay dài 178,5 mm → ổ giữ tới điểm chờ. */
  hinge: { x: 140, y: -10, z: 150 } as const,
  armLengthMm: 178.5,
  /** Ổ giữ cột Ø14×40 ở đầu tay, ôm đáy cột Z=130–170 (cốc kẹp giữa cột Z=200 không vướng). */
  socketDiaMm: 14,
  socketHeightMm: 40,
  /** Mở: ổ giữ ở (Y=-188,5, Z=150), giữa cột Z=200. Gập lên (bình hành giữ ổ đứng):
   * giữa cột Z=378,5 (đỉnh 448,5). */
  poleCenterZOpen: 200,
  poleCenterZFolded: 378.5,
} as const;

/** Cờ thi đấu: cột Ø10 × 120–150 mm, lá 70–100 mm (tỉ lệ 2:3), lỗ Ø45, sâu 30 mm CAD / 45 mm luật. */
export const FLAG = {
  poleDiaMm: 10,
  poleLengthMm: 140,
  clothMm: [90, 60] as [number, number],
  holeDiaMm: 45,
  holeDepthCadMm: 30,
  holeDepthRuleMm: 45,
  /** Lỗ cách mép chân núi 195–214 mm (danh nghĩa 204,5 mm, V-29 chưa đo); >237 mm → tính lại tay. */
  holeDistFromFootMm: 204.5,
  holeDistRangeMm: [195, 214] as [number, number],
  /** Cốc kẹp GIỮA cột cờ (không kẹp đầu): khi cắm, đáy cột ở Z=130, đỉnh cột Z=270. */
  gripStyle: 'kẹp giữa cột (đáy cột Z=130 · đỉnh cột Z=270 khi cắm)',
} as const;

/** Cụm leo — CHƯA CHỨNG MINH (O-3). Móc + tời vẽ theo brief, thông số ren để tham số. */
export const CLIMB = {
  barHeightRuleMm: 650,
  barHeightCadMm: 657.4,
  barDiaMm: 20,
  /** Móc phải vươn ≥207,4 mm trên đỉnh robot (450 mm) lên xà 657,4 mm + phần qua ống Ø20. */
  hookReachMinMm: 207.4,
  hookThroatMm: 30,
  /** Đỉnh móc khi giơ (robot còn trên sàn) tới ~667 mm; đỉnh khi treo ~697 mm (<850, biên ~150). */
  hookTopRaisedMm: 667,
  hookTopHungMm: 697,
  /** Tời vít vô tận M4, tự khóa, KHÔNG dùng chốt pawl (đã fail 2 lần ở v3). */
  winch: {
    type: 'vít vô tận + trống tời',
    drumRadiusMm: 10,
    /** Thông số ren đầy đủ: CHƯA ĐO — PHẢI ĐO THẬT (góc nâng, tỉ số, mô-đun). */
    gearRatio: 'CHƯA ĐO — phải đo thật',
    leadAngle: 'CHƯA ĐO — phải đo thật',
    module: 'CHƯA ĐO — phải đo thật',
    /** Cửa sổ lực–tốc độ KHÔNG có nghiệm với số hiện tại (G-P0-01): cần ≥18,8:1 để đủ */
    /** lực (robot ~3 kg → 29,43 N; trống r=10 cần 3,00 kg·cm) nhưng leo 650 mm trong */
    /** 20 s chỉ cho phép ≤6,4:1; ở 7,35:1 leo mất 22,8 s chưa kể móc + di chuyển. */
    forceSpeedWindow: 'KHÔNG CÓ NGHIỆM với số hiện tại — phải đo/tính lại, báo đội ý tưởng',
    timeBudgetSec: 20,
  },
  /** Leo bắt đầu ở Khu Đất, đi dọc xà sang Khu Nước; treo hoàn toàn +0,10 hệ số. */
  startZone: 'Khu Đất',
  endZone: 'Khu Nước',
  /** Phép thử T4 quyết định: treo 30 s không tụt + leo ≤20 s → giữ leo; trượt → hoãn leo. */
  testT4: 'treo tải thật 30 s không tụt + leo 650 mm ≤20 s (chưa kể di chuyển)',
} as const;

/** R01 — giới hạn luật V4: cất 300×300×850; trong trận mở rộng tối đa 500 mm MỘT chiều, chiều còn lại ≤300, cao ≤850. */
export const R01 = {
  stowed: [300, 300, 850] as [number, number, number],
  maxExtendedOneDirMm: 500,
  maxOtherDirMm: 300,
  maxHeightMm: 850,
  /** Dung sai sân R07 ±25 mm ăn hết biên cắm cờ (biên chỉ 0–3 mm tới mép cốc) — bắt buộc */
  /** căn mặt trước vuông góc mép chân núi trước khi cắm cờ/đặt bóng (DR-1). */
  fieldToleranceMm: 25,
} as const;

/** Bảng cổng §B.4: 4 TT + 5 servo — S5 dự phòng trống. */
export const PORTS = [
  { port: 'M1', device: 'Động cơ TT chạy trái', task: 'Dẫn động bánh trái' },
  { port: 'M2', device: 'Động cơ TT chạy phải', task: 'Dẫn động bánh phải' },
  { port: 'M3', device: 'Động cơ TT con lăn hút + vít tải đứng', task: 'CHUNG qua dây đai, đồng bộ nhịp cấp–nâng' },
  { port: 'M4', device: 'Động cơ TT tời leo (vít vô tận)', task: 'Tự khóa, không pawl — CHƯA CHỨNG MINH (O-3)' },
  { port: 'S1', device: 'Servo tháp xoay (slew)', task: '±90° đủ nhu cầu thực (khay→khu); ±180° cần 360°/2:1 — loại CHƯA CHỐT (O-4)' },
  { port: 'S2', device: 'Servo tay 1 bậc', task: 'Nâng/hạ tay 0–85°' },
  { port: 'S3', device: 'Servo cốc nhả', task: 'Mở/đóng cốc Ø60 (gimbal)' },
  { port: 'S4', device: 'Servo nắp lật khay chờ', task: 'Phân luồng cam/xanh; mặc định gạt cam nếu đọc lỗi' },
  { port: 'S5', device: '(DỰ PHÒNG — chưa gán)', task: 'Giữ trống cho sửa chữa sau thử nghiệm' },
] as const;

/** Timeline §B.5 (180 s): robot 100đ (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận 220đ
 * nhánh HOÃN LEO đã chốt (×1,00, Lệnh 03). 20 s cuối (160–180 s): lượt bóng bổ sung
 * hoặc kết thúc sớm — KHÔNG leo, không nâng robot. (Dự phòng giữ leo: ×1,10 → 242đ,
 * chỉ khi T4 ĐẠT và ông chủ quyết lại.) */
export const TIMELINE = [
  { phase: 'setup', start: 0, end: 10, label: 'Thiết lập 10 s', score: 0 },
  { phase: 'round1', start: 10, end: 35, label: 'Lượt 1: 4 cam → Khu Chữa Cháy', score: 20 },
  { phase: 'round2', start: 35, end: 75, label: 'Lượt 2: 3 cam + 1 xanh R1', score: 20 },
  { phase: 'round3', start: 75, end: 120, label: 'Lượt 3: 3 cam + 1 xanh R1', score: 20 },
  { phase: 'round4', start: 120, end: 160, label: 'Lượt 4: 2 xanh R2 + cắm cờ', score: 40 },
  { phase: 'climb', start: 160, end: 180, label: 'Hoãn leo: lượt bóng bổ sung / kết thúc sớm (không nâng robot)', score: 0 },
] as const;

export const SCORE = {
  robotPoints: 100,
  taskPointsWithAllies: 220,
  /** Hệ số nhánh đã chốt (hoãn leo, Lệnh 03): ×1,00 → trận 220đ. */
  climbFactorCurrent: 1.0,
  matchPointsCurrent: 220,
  /** Nhánh DỰ PHÒNG giữ leo (chỉ khi T4 ĐẠT và ông chủ quyết lại): ×1,10 → 242đ. */
  climbFactor: 1.1,
  matchPointsWithClimb: 242,
  matchPointsWithoutClimb: 220,
  ballsOrange: 10,
  ballsBlueR1: 2,
  ballsBlueR2: 2,
} as const;

/** Cao độ rãnh thật (CAD TiFa): đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm; gờ 10/15 mm. */
export const TRENCH = {
  R1: { bottomZ: 5, rimZ: 15, ballCenterZ: 25, maxDropMm: 13.8, frontDistMm: 65, score: 5 },
  R2: { bottomZ: 80, rimZ: 95, ballCenterZ: 100, maxDropMm: 20.8, frontDistMm: 120, score: 10 },
  R3: { bottomZ: 110, rimZ: 130, ballCenterZ: 130, maxDropMm: 20.8, frontDistMm: 165, score: 15 },
  PEAK: { mouthZ: 160, holeDepthMm: 30, holeDiaMm: 45, frontDistMm: 204.5, score: 20 },
  DECOR_TRAP: { bottomZ: 40, rimZ: 50, score: 0 },
} as const;

/**
 * ĐIỂM CÒN MỞ — ghi rõ trong app (tab kiểm tra) và báo cáo, KHÔNG giấu.
 * O-1: cao độ trục tháp — ĐÃ GIẢI (Lệnh 03, hiệu chỉnh Lệnh 04): cửa sổ [315,3; 320,8], chốt Z=318 mm.
 * O-2: máng trượt gập + giá cờ gập — ĐÃ CHỐT HƯỚNG CHÍNH (ông chủ duyệt, Lệnh 03).
 * O-3: leo HOÃN (ông chủ quyết, Lệnh 03) — nhánh 220đ; T4 là phép thử quay lại (dự phòng).
 * O-4: loại servo S1 chưa chốt (180°/360°/bánh răng 2:1) + mô-men tháp/tay chưa tính được (G-P1-05).
 * O-5: V-29 chưa đo — vị trí lỗ cờ thật chặn chốt tay cờ cả 3 mẫu.
 * O-6: vít tải: lá một chiều chống tụt ĐÃ THÊM (Lệnh 03) — thử T8/K-B2 trên cụm thật.
 * O-7 (PHÁT HIỆN MỚI 02/12): tư thế cất elev −58° cho bao 301,1×301,1 mm — VI PHẠM R01 1,1 mm
 *   (cốc Ø60 tính tới mép thật); Lệnh 03 đổi thành −59,0° → bao 297,5 mm, biên 2,5 mm,
 *   đáy cốc cách sàn 0,49 mm. "Thu" trong DR-3 KHÔNG có nghĩa elev ≤ −50° chung chung
 *   (ở −50° cửa sổ vi phạm vẫn rộng 35–55°) — chỉ đúng tư thế cất −59,0° mới quét
 *   0 vi phạm ở mọi yaw.
 * O-8 (Lệnh 04): handoff máng–cốc ĐÃ SỬA — B 123,2 mm @8°, đầu máng (Y=-122, Z=260,2);
 *   thử lăn vật lý 10 lần: 10/10 vào cốc, 0 kẹt, 0 rơi (xem chutePhysics.ts + lenh-cai-tien-04.md).
 */
export const OPEN_ITEMS = [
  {
    id: 'O-1',
    title: 'Cao độ trục tháp — ĐÃ GIẢI (Lệnh 03, hiệu chỉnh Lệnh 04): cửa sổ [315,3; 320,8], chốt Z=318 mm',
    detail:
      'Cửa sổ tính từ 4 điều kiện đồng thời (tay 350 mm, tâm lỗ danh nghĩa 204,5 mm — V-29 chưa đo): cờ (tâm cốc d=188,5, Z=200) Z ≤ 320,8; R1 (cốc tới gần nhất ≤10 mm) Z ≤ 320,9; R2 Z ≤ 334,3; cất (bao ≤300 + đáy cốc ≥ sàn) Z ≥ 315,3 (kiểm chứng tính lại 315,33 mm — Lệnh 03 ghi 314,9 vì quên đĩa đáy cốc −17,5 mm); R01 cắm cờ 498,5 ≤ 500 mm. Hai giới hạn Lệnh 02 §2.3 (≤221,8; ≤276,6) giả định cốc hạ tới miệng lỗ Z=160 — tiền đề sai (kẹp giữa cột, cốc ở Z=200), KHÔNG áp dụng. Z=321 cũ nằm ngoài cửa sổ 0,2 mm. Chốt Z=318 (giữa cửa sổ): cờ 349,05 (biên 0,95); R1 357,6 (7,6 < 10); R2 339,3 (biên 10,7); cất −59,0° → bao 297,5, đáy cốc cách sàn 0,49 mm (ở −59,5° đáy cốc −1,07 mm). Còn chờ V-29: nếu lỗ thật lệch khỏi 204,5 mm quá 17,5 mm thì tính lại d và Z.',
  },
  {
    id: 'O-2',
    title: 'Máng trượt gập + giá cờ gập — HƯỚNG CHÍNH ĐÃ DUYỆT (Lệnh 03), handoff máng–cốc ĐÃ SỬA (Lệnh 04)',
    detail:
      'Ông chủ đã duyệt máng trượt gập + giá cờ gập làm hướng chính (không còn "đề xuất chờ duyệt"). Máng 2 đoạn (Lệnh 04 — sửa handoff P0-1/P0-2 trong hướng O-2 đã duyệt, Mi na duyệt đổi hình học máng/cốc): A 81,9 mm dốc 12,5° trong thân (mép khay Y=80, Z=295 → bản lề mặt trước Y=0, Z=277,3) + B 123,2 mm dốc 8° ngoài thân (gập nhẹ 4,5° so với A) → đầu máng (Y=-122, Z=260,2), kết thúc trước thành gần cốc 36,5 mm và cao hơn mép cốc (Z=217) 43,2 mm; bóng rời đầu máng ở ~0,70 m/s, bay tự do qua mép cốc (qua mặt phẳng mép lệch tâm 2,4 mm, hở mép 27 mm — tâm bóng cách vòng mép 27 mm, trừ bán kính còn hở 7,0 mm) rồi rơi vào cốc, thành xa cốc giữ bóng lại — mô phỏng lăn vật lý (chutePhysics.ts) thử 10 lần: 10/10 vào cốc, 0 kẹt, 0 rơi. Hình học cũ (B 227,6 mm @28,5°, đầu máng Y=-200, Z=168,7) nằm dưới đáy cốc, bóng đập vào mặt bên thành cốc, không vào được — đã bỏ. Dốc 12,5° đều trên cả quãng là sai (cần 451 mm chạy, chỉ có 329 mm). Giá cờ: tay gập bình hành 2 tay 178,5 mm, bản lề (Y=-10, Z=150), ổ giữ cột Ø14×40 ôm đáy cột Z=130–170; gập lên giữa cột Z=378,5 (đỉnh 448,5). Tấm ray 60×180 chỉ là ray đứng gắn bản lề — không phải phần vươn ra điểm chờ.',
  },
  {
    id: 'O-3',
    title: 'Leo HOÃN (ông chủ quyết, Lệnh 03) — nhánh 220đ; T4 là phép thử quay lại',
    detail:
      'Cửa sổ lực–tốc độ không có nghiệm với số hiện tại; tự khóa vít vô tận chưa chứng minh (không có thông số ren); cơ cấu đưa móc lên xà 657,4 mm chưa mô tả (lò xo bị cấm RC04, servo hết cổng trừ S5). Mô phỏng KHÔNG chạy pha leo (20 s cuối: lượt bóng bổ sung/kết thúc sớm); robot KHÔNG nâng lên; điểm trận 220đ (×1,00). Móc/tời chỉ còn là phương án dự phòng. Quay lại leo chỉ khi T4 ĐẠT (treo 30 s không tụt + leo ≤20 s) VÀ ông chủ quyết lại — khi đó điểm trận 242đ (×1,10).',
  },
  {
    id: 'O-4',
    title: 'Loại servo S1 chưa chốt + mô-men tháp/tay chưa tính được (G-P1-05)',
    detail:
      'Kiểm tra lại (Lệnh 03): nhu cầu GÓC thực chỉ ±90° (khay → Khu Chữa Cháy/R1/R2/cờ đều ở nửa trước; không tư thế nào trong trận cần tay quay ra sau) — servo 180° cho đủ ±90° mà không cần bánh răng; muốn đủ ±180° theo brief thì phải dùng servo 360° (mất giữ vị trí tuyệt đối) hoặc bánh răng 2:1 (giảm nửa mô-men). Loại servo vì vậy GIỮ "CHƯA CHỐT": chưa tính được mô-men vì thiếu 2 đầu vào — (1) V-9: mô-men stall THẬT của servo S1 (đo bằng cách treo tải tăng dần ở đầu tay 350 mm tới khi servo không giữ được vị trí, ghi số kg·cm đo được — không dùng số datasheet 9,4 kg·cm làm số chốt); (2) M-m: cân khối lượng thật tay + tháp + cốc + bóng (cân điện tử, ghi từng mảnh). Có 2 số đó mới tính được mô-men làm việc (tải × tay đòn) và chốt 180° hay 360° hay 2:1.',
  },
  {
    id: 'O-5',
    title: 'V-29 chưa đo — vị trí lỗ cờ thật chặn chốt tay cờ',
    detail:
      'Lỗ >237 mm thì tay cờ cả 3 mẫu phải tính lại. Nếu lái không căn mặt trước vuông góc mép chân núi, lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của cả 3 mẫu.',
  },
  {
    id: 'O-6',
    title: 'Vít tải: lá một chiều chống tụt ĐÃ THÊM (Lệnh 03) — thử T8/K-B2 trên cụm thật',
    detail:
      'Góc nâng ren 16,0° → gia tốc lăn ngược 1,93 m/s² khi vít dừng (F-B1): không có cơ cấu giữ thì mọi lần dừng >0,41 s đều làm bóng tụt ≥45 mm. Lệnh 03 thêm 13 lá một chiều PETG 0,5 mm trong thành ống (cách nhau 22,5 mm, nửa bước vít): bóng đi lên gạt lá ép sát thành, bóng tụt bị lá kẹp lại — tụt tối đa 22,5 mm < 45 mm. Mô phỏng có chế độ thử T8 (dừng vít 10 s, 3 bóng giữa ống). Còn phải thử trên cụm thật: T8 (0 bóng tụt quá 45 mm) + K-B2 (10 bóng, 0 kẹt, ≤3 s/bóng, vít ≥133,3 rpm — lá tăng ma sát, có tải ước 120–160 rpm, đầu dưới 120 rpm → 3,33 s/bóng đã TRƯỢT).',
  },
  {
    id: 'O-7',
    title: 'Tư thế cất: elev −58° VI PHẠM R01 1,1 mm — Lệnh 03 đổi thành −59,0° (bao 297,5 mm)',
    detail:
      'Cốc Ø60 tính tới mép thật: ở elev −58°, yaw 45°, bao cất là 301,1×301,1 mm (vượt 300 mm). Lệnh 03 (trục hạ 321 → 318 mm) đổi tư thế cất thành elev −59,0° → bao 297,5×297,5 mm, biên 2,5 mm, đáy cốc cách sàn 0,49 mm (ở −59,5° đáy cốc chạm sàn −1,07 mm). Biên mỏng — bắt buộc giữ đúng elev −59,0° ±0,5° khi cất; nếu đội muốn biên rộng hơn thì phải đổi thiết kế (cốc tháo rời cất riêng, hoặc tay thò thụt).',
  },
] as const;

/** Quy tắc lái bắt buộc (liên động + vận hành). */
export const DRIVING_RULES_B = [
  {
    id: 'DR-1',
    title: 'Căn vuông góc chân núi trước khi cắm cờ/đặt bóng',
    rule: 'Luôn ép mặt trước robot vuông góc mép chân núi (biên cắm cờ tới mép cốc chỉ 0–3 mm; dung sai sân R07 ±25 mm; tiếp cận lệch góc khiến lỗ xa 230–262 mm, vượt tầm với tay).',
  },
  {
    id: 'DR-2',
    title: 'Không dừng vít tải khi còn bóng trong ống (F-B1)',
    rule: 'Góc nâng ren 16,0° → bóng lăn ngược 1,93 m/s² khi vít dừng; dừng giữa chừng là bóng tụt xuống đáy và phải nâng lại từ đầu. Chạy vít liên tục tới khi khay đầy 2/2 rồi mới ngắt M3.',
  },
  {
    id: 'DR-3',
    title: 'Liên động tháp xoay R01 (S-P0-05)',
    rule: 'CHỈ xoay tháp khi tay dựng ≥66,4° HOẶC tay đã thu đúng tư thế cất (elev ≈ −59,0°, yaw 45°). Xoay khi tay ở elev làm việc thấp ở góc 23,3°–66,7° hoặc 113,3°–156,7° làm cả 2 chiều bao hình >300 mm → VI PHẠM R01 (giữa 66,7°–113,3° là AN TOÀN). Ngưỡng elev thật là 58,3°; 66,4° là giá trị liên động trong code (giữ, biên 8,1° — 66,4° vốn là biên yaw của dải vi phạm cũ, không phải ngưỡng elev tính ra). "Thu" không có nghĩa elev ≤ −50° chung chung (ở −50° cửa sổ vi phạm vẫn rộng 36–144°; ở −58° bao cất còn 301,1 mm). Chuyển tư thế cất ↔ chờ phải TUẦN TỰ: xoay yaw xong ở tư thế gập rồi mới nâng tay (nội suy đồng thời vi phạm R01 0,2 mm — Lệnh 04). Cốc gimbal giữ bóng không rơi khi dựng tay.',
  },
  {
    id: 'DR-4',
    title: 'Đặt sát đáy rãnh — KHÔNG thả rơi (G-P2-03)',
    rule: 'Hạ cốc tới sát đáy rãnh (thả ≤13,8 mm R1 / ≤20,8 mm R2) rồi mới mở S3; tránh tầng trang trí đáy 40 mm (0đ, bóng cam −3đ). Đặt bóng chậm, đặt vào khoảng trống, không thả từ cao.',
  },
  {
    id: 'DR-5',
    title: 'Leo chỉ khi T4 đạt — không tự kéo dài timeline',
    rule: 'Leo ĐÃ HOÃN (ông chủ quyết, Lệnh 03) — nhánh 220đ (×1,00), 20 s cuối dùng cho lượt bóng/kết thúc sớm, robot KHÔNG nâng lên. Móc/tời chỉ là phương án dự phòng: quay lại leo chỉ khi T4 ĐẠT (treo 30 s không tụt + leo ≤20 s) VÀ ông chủ quyết lại. Không tự sửa timeline hay tỉ số tời.',
  },
] as const;
