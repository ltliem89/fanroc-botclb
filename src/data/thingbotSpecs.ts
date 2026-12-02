/**
 * THINGBOT SPECS — BOT 2 "ThingBot 02" · MẪU B (vít tải đứng + tháp xoay + tay 1 bậc + leo)
 * ================================================================================================
 * MỘT NGUỒN SỰ THẬT DUY NHẤT cho Bot 2 — mọi số trong app (3D, R01, cổng, timeline, BOM)
 * đều lấy từ file này, theo concepts_3_mau.md §B + §0 + §7 và Lệnh Cải Tiến 01/02.
 * KHÔNG dùng thông số chuẩn Bảng D2 (lỗi vòng 1 U2-B2-P0-02).
 * Số nào "chưa đo — phải đo thật" được ghi rõ + để dạng tham số, KHÔNG bịa số chốt.
 *
 * LỆNH 06 (02/12/2026) — ĐƯỜNG TRIỂN KHAI MỚI P8f\* (thay (b)+(d-mix) của Lệnh 05):
 * vách trước thành khung frame85 (2 vách hông X 0–76/204–280 + dải dưới Z 15–70 —
 * CHỐT Z 70 theo audit TS 02/12/2026: dải Z 85 còn Tay×Vách 2,82 mm ở R1 dung sai
 * elev ±2°, vi phạm yêu cầu 0 cặp Lệnh 06 §1.2 dòng 59); giá cờ 2 ray hẹp 12 mm +
 * khối bản lề Z 140–153 (đỉnh PHẢI Z 153, không phải 155) + trụ Y 6–14, Z 0–140 gắn
 * từ đáy; đuôi máng B xẻ rãnh toàn chiều dài; giằng tay chẻ 2 mảnh; tư thế cất mới
 * STOW_UP (45°, +66,4°) — bao 280×297×655,7 mm, vừa R01 (tư thế cất cũ (45°, −59,0°)
 * VOID — cốc thò ra ngoài thân, xuyên 2 vách 27,47 mm); ổ cắm cờ S-D (ống lót PETG
 * thuộc về lá cờ; ổ gập về trước BỊ BÁC bằng SAT 10,88/3,08 mm; ổ tháo rời rơi sàn
 * BỊ LOẠI R05); chốt tiếp cận cờ α=13° (đáy cột Z 170,2 mm) khi lái tới núi, tới
 * núi mới hạ α=0° để cắm; thứ tự mở cờ → máng A → máng B → chốt tiếp cận.
 * LỆNH 07 (02/12/2026): S5 ĐÃ ĐƯỢC DUYỆT (ông chủ, 19:11) làm bộ nhân cam 4 nấc —
 * đĩa cam Ø45×3 + gá S5 + 4 chốt nhả + 3 lò xo xoắn + cáp ĐƯA VÀO THIẾT KẾ (xem
 * CAM_S5); sim nay CÓ cam thật. Tay B13 rút 350 → 328,5 mm + điểm chờ dời về
 * (Y −169,2, Z 207,0) + máng B rút 123,2 → 107,0 mm (chốt sau quét roll test —
 * Lệnh 07 §12; nghiên cứu cho ~103,7 mm là số gần đúng và TRƯỢT roll test); đĩa cốc B14
 * khoét rãnh 17×30 mm (Lệnh 07 §1 — ⚠️ DỪNG: rãnh này KHÔNG chứa được cột/ống ở
 * điểm chờ MỚI, xem CUP_SLOT + báo cáo xây dựng Lệnh 07); cờ B16 BỎ ĐẾ Ø42
 * (Lệnh 07 §3); góc đặt dùng bộ KẾT HỢP (C) R1 −60,61° / R2 −41,85° / FIRE
 * −59,01° (bộ C CHƯA được script sat_lenh07_bot2.py tính lại — kiểm chứng độc
 * lập phải tính lại trước khi chốt); cắm cờ SỚM 12–30 s (Lệnh 07 §5.2).
 * R2 −39,0° (rơi vật lý +3,3 mm) ĐÃ ÁP DỤNG trong sim (Lệnh 06 §6.1);
 * WAIT_POINT Z=205,5 (tâm cốc + 5,5); lái 16 mm TRƯỚC khi cắm cờ vào sim;
 * beltRatioM3=1,25 nối vào code (không hardcode 13,96 rad/s nữa); roll test ±10 mm.
 *
 * HÌNH HỌC TRỤC THÁP — O-1 ĐÃ GIẢI (Lệnh 03, hiệu chỉnh Lệnh 04, 02/12/2026):
 * Trục tháp ở tâm thân (140, 140), tay cứng 328,5 mm (Lệnh 07 §2 — cũ 350 mm VOID:
 * bao D5 520 mm > R01 500 mm). Cửa sổ khả thi Z_trục ∈ [315,3; 320,8] mm,
 * tính từ 4 điều kiện đồng thời (V-29 chưa đo → tâm lỗ danh nghĩa 204,5 mm, giữ tham số):
 *   (a) Cờ: ⚠️ CỬA SỔ O-1 [315,3; 320,8] TÍNH CHO TAY 350 mm CŨ — với tay 328,5 mm
 *       cửa sổ này CHƯA tính lại (nghiên cứu Lệnh 07 giữ Z=318, không tính lại
 *       O-1). Số gốc: √(328,5²+(Z−200)²) ≤ 350 → Z ≤ 320,8 (tâm cốc d=188,5,
 *       Z=200). Với tay mới, điểm chờ (Y −169,2, Z 207) cách gốc đúng 328,5 mm
 *       (đúng tầm với tối đa — biên 0) và tâm cốc lệch trục cột 14,7 mm theo Y
 *       (xem CUP_SLOT) — điều kiện (a) "tâm cốc với tới được cột" phải tính lại
 *       dạng mới trước khi chốt. Z=318 GIỮ NGUYÊN theo nghiên cứu Lệnh 07.
 *   (b) R1 (tâm bóng Y=-65, Z=25): cốc tới gần nhất ≤10 mm (bóng Ø40 trong cốc Ø60):
 *       √(205²+(Z−25)²) ≤ 360 → Z ≤ 320,9.
 *   (c) R2 (tâm bóng Y=-120, Z=100): cốc tới được tâm: √(260²+(Z−100)²) ≤ 350 → Z ≤ 334,3.
 *   (d) Cất STOW_UP (Lệnh 06 — thay cất cũ): tay LÊN elev +66,4°, yaw 45° → cốc ở
 *       Z~639, bao 280×297×655,7 mm, vừa R01 (biên Y 5 mm do cột cờ, X 20 mm).
 *       Cất cũ (45°, −59,0°) VOID — cốc thò ra ngoài thân, xuyên 2 vách 27,47 mm
 *       (N-P0-16). Ràng buộc cũ "bao ≤300 cần |elev| ≥ 58,3°; đáy cốc ≥ sàn cần
 *       Z ≥ 315,3" chỉ áp cho cất cũ; với STOW_UP không còn ràng buộc đáy cốc,
 *       cửa sổ trục vẫn giữ [315,3; 320,8] theo (a)–(c) + biên cũ.
 *   + R01 cắm cờ: 280 + 169,2 + 30 (bán kính cốc) = 479,2 ≤ 500 mm (biên 20,8 mm)
 *     ở điểm chờ MỚI (Lệnh 07 §2); bao D5 mới max 498,5 mm ở elev 0° (biên 1,5 mm).
 * Hai giới hạn Lệnh 02 §2.3 (≤221,8 tới tâm lỗ; ≤276,6 tới cửa sổ cốc) giả định CỐC HẠ
 * TỚI miệng lỗ Z=160 — tiền đề sai (thiết kế kẹp GIỮA cột: cốc ở Z=200, chỉ ĐẦU CỘT
 * xuống Z=160/130) và tư thế đó VI PHẠM R01 (mép cốc 514,5 mm). Hai số đó KHÔNG áp dụng.
 * Z=321 cũ nằm NGOÀI cửa sổ 0,2 mm (cờ cần 350,08 mm > tay 350 cũ; R1 cần 360,06 > 360).
 * CHỐT Z=318 mm (giữa cửa sổ): cờ 328,5 (tầm với chờ; biên 0 mm theo WAIT mới —
 * điểm chờ (Y −169,2, Z 207) cách gốc đúng 328,5 mm); R1 326,9 / R2 327,2 (tầm với
 * góc đặt bộ (C), biên 1,6 / 1,3 mm — Lệnh 07 §0.1/§9.2); cất STOW_UP (45°, +66,4°)
 * → bao 280×297×657,2 mm (Lệnh 07 §3/§7 — số cũ 655,7 thiếu boss đầu Ø28 1,5 mm;
 * bao cất CÓ đế Ø42 là 280×311×657,2 mm, VI PHẠM R01 — đế đã BỎ).
 *
 * HÌNH HỌC KHAY — O-2 ĐÃ CHỐT HƯỚNG CHÍNH (ông chủ duyệt, Lệnh 03; sửa hình học Lệnh 04):
 * Tay cứng 328,5 mm từ trục tâm thân KHÔNG với tới bất kỳ điểm nào trên thân ở Z~300
 * (mặt cầu R=328,5 chỉ cắt cột thân ở Z ≳ 600). Khay chờ B09 ở Z~300 theo §B.3 vì vậy
 * KHÔNG gắp trực tiếp được: mô hình dùng MÁNG TRƯỢT GẬP 2 đoạn ở mặt trước + GIÁ CỜ
 * GẬP chung điểm chờ (Y=-169,2, Z=207,0 — Lệnh 07 §2; cũ (Y=-188,5, Z=200) VOID).
 * Máng (Lệnh 04 — sửa handoff P0-1/P0-2, xem CHUTE): đoạn A 81,9 mm dốc 12,5°
 * trong thân (từ mép khay Y=80, Z=295 tới bản lề mặt trước Y=0, Z=277,3) + đoạn B
 * 107,0 mm dốc 8° ngoài thân (gập nhẹ 4,5° so với A tại bản lề; Lệnh 07 §2 + §12 —
 * cũ 123,2 mm VOID) tới đầu máng (Y=-106,0, Z=262,4) — đầu máng kết thúc TRƯỚC thành
 * gần cốc 33,2 mm và CAO HƠN mép cốc (Z=224) 38,4 mm; bóng rời đầu máng ở 0,676 m/s,
 * bay tự do qua mép
 * cốc (qua mặt phẳng mép chỉ lệch tâm 0,6 mm, hở mép 5,5 mm — tức tâm bóng cách vòng
 * mép 25,5 mm, trừ bán kính bóng 20 mm) rồi rơi vào cốc, thành xa
 * cốc giữ bóng lại. Dốc 12,5° ĐỀU trên cả quãng là SAI (cần 451 mm chạy, chỉ có
 * 329 mm) — đã sửa thành 2 đoạn (Lệnh 03) rồi sửa lại đầu máng (Lệnh 04).
 * Giá cờ (Lệnh 06 — P8f\*): 2 ray hẹp 12 mm (X 84–96 / 184–196) + khối bản lề
 * Z 140–153 (đỉnh khối PHẢI ở Z 153, không phải 155 — Z 155 còn chạm đuôi máng
 * 0,93 mm) + trụ đứng Y 6–14, Z 0–140 gắn từ đáy (KHÔNG gắn vách — vách trước
 * đã thành khung frame85, không còn vách để khoét lỗ); 2 tay cờ độc lập
 * 12×6×178,5 ở X=90/190, KHÔNG thanh ngang; bản lề ở (Y=-10, Z=150), chốt Ø3
 * ở (X 90/190, Y −10, Z 150). Rãnh V trên 2 tay chỉ DẪN LỎNG (khe 0,5–1 mm).
 * Ổ cắm S-D: ống lót PETG Ø14×30 gắn chặt vào chân cột cờ, thuộc về lá cờ
 * (Z 120–150 khi cắm, ôm đáy cột; robot không còn gì ở vị trí ổ sau khi cắm).
 * Gập lên: cột đứng ở mặt trước, giữa cột Z=378,5 (đỉnh 448,5 < 450).
 * Chốt tiếp cận α=13° khi lái tới núi (đáy cột Z 170,2 mm); tới núi mới hạ
 * α=0° để cắm. Thứ tự mở: cờ → máng A → máng B → chốt tiếp cận.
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
  repo: 'ltliem89/fanroc-botclb',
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
  /** TỈ SỐ DÂY ĐAI M3 (Lệnh 05, §3 — THAM SỐ TỰ DO, CHƯA ĐO, chờ bench B-2):
   * tỉ số (tốc độ vít / tốc độ động cơ) = 1,25:1 — puli động cơ lớn hơn puli vít
   * 25% (puli in 3D / mua). Với TT có tải 120 rpm → vít 150 rpm (2,67 s/bóng,
   * biên 12% trên tiêu chí 133,3 rpm); với 160 rpm → vít 200 rpm (2,00 s/bóng).
   * Mô-men vít giảm 1/1,25 = 0,8× — tải vít chỉ là ma sát + nâng ~6 bóng × 2,7 g
   * ≈ 16 g, rất nhỏ so với stall TT 0,8 kg·cm → đủ. Chiều AN TOÀN: tăng tốc vít
   * (không giảm) — vít nhanh hơn con lăn chỉ làm vít chạy khô lúc chờ bóng, còn
   * vít chậm hơn con lăn mới gây ùn bóng ở cửa vào (R-B1). Bench B-2 PHẢI ĐO
   * đường kính puli thật bằng thước kẹp trước khi chốt tỉ số này; nếu bench đạt
   * ≥133,3 rpm ở tỉ số hiện tại thì giữ tỉ số đó, không đổi. Con lăn hút CHUNG
   * đai M3 nên cũng nhanh lên 1,25× — chạy K-B2 đủ 10 bóng để xác nhận không ùn
   * ở cửa vào (B-5). KHÔNG đổi động cơ (P-4 đã loại — đai rẻ và đủ). */
  beltRatioM3: 1.25,
  /** Góc nâng ren 16,0°; gia tốc lăn ngược khi vít dừng 1,93 m/s² (F-B1) — KHÔNG dừng vít
   * khi còn bóng trong ống nếu chưa có lá một chiều (xem antiRollbackFlaps). */
  leadAngleDeg: 16.0,
  rollbackAccelMps2: 1.93,
  /** LÁ MỘT CHIỀU CHỐNG TỤT — GIỮ BÓNG KHI DỪNG (T8, Lệnh 03, 02/12/2026):
   * 13 lá PETG 0,5 mm dán trong thành ống, cách nhau 22,5 mm (nửa bước vít), xếp xoắn
   * theo bước vít; bóng đi lên gạt lá ép sát thành, bóng tụt xuống bị lá kẹp lại.
   * Tụt tối đa 22,5 mm < 45 mm (1 bước vít) → T8 ĐẠT trên lý thuyết; phải thử thật
   * (lá tăng ma sát khi nâng — xem K-B2). Lệnh 05: GIỮ lá 0,5 mm — lá mỏng 0,3 mm
   * (P-2) CHỈ khi bench B-6 chứng minh cần (vít vẫn <133,3 rpm sau khi đổi tỉ số
   * đai); không làm bây giờ. Đổi đai (P-1, beltRatioM3) làm TRƯỚC lá mỏng. */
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
 * Tay cứng 328,5 mm (LỆNH 07 §2 — cũ 350 mm VOID: bao D5 520 mm > R01 500 mm),
 * góc 0–85° so với phương ngang (làm việc); cốc nhả Ø60, GIMBAL tự giữ thăng bằng
 * (quyết định theo Lệnh 02 §2.5 — cốc gắn cứng sẽ làm rơi bóng ở góc cao; gimbal
 * giữ cốc luôn đứng). Góc chờ ở điểm chờ: elev −19,8° (Z=318; cũ −20,2° ở Z=321).
 * Góc đặt bóng (yaw 0°) — LỆNH 07 §0.1: đội xây CHỈ dùng bộ KẾT HỢP (C):
 * lửa −59,01° · R1 −60,61° · R2 −41,85° (tầm với 326,9 / 327,2 / 326,9 mm
 * ≤ 328,5 ✓; vị trí cốc (Y −20,4, Z 33,2) / (−103,7, 99,7) / (−28,3, 37,8)).
 * Bộ (A) tay ngắn chưa bù rãnh (−60,78° / −42,12° / −59,18°) và bộ (B) bù rãnh
 * trên tay 350 mm cũ (−54,46° / −38,60° / −53,18°) CHỈ để phân tích — KHÔNG TRỘN.
 * ⚠️ Bộ (C) CHƯA được script sat_lenh07_bot2.py tính lại (script chỉ in bộ (A)
 * qua placement_new_arm và bộ (B) qua elev_correction) — kiểm chứng độc lập PHẢI
 * tính lại bộ (C) từ vị trí cốc + tầm với trước khi chốt (Lệnh 07 §12).
 * Góc cũ (trước Lệnh 07): lửa −53,70° / R1 −55,00° / R2 −39,00°. Rơi vật lý
 * sau bù lún rãnh 1,90 mm: R1 11,8 mm (< 13,8, biên 2,0 mm) · R2 +3,3 mm ·
 * lửa 21,4 mm (CHƯA CÓ giới hạn rơi cho Vùng lửa).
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
  armLengthMm: 328.5, // LỆNH 07 §2: 350 → 328,5 mm (tay 350 VOID — bao D5 520 mm > R01 500 mm).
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
  /** Điểm chờ/đón ở mặt trước (LỆNH 07 §2): dời 20,55 mm về phía gốc tay dọc
   * đường −19,8° — (Y −188,5, Z 200) → (Y −169,2, Z 207,0), cách gốc 328,5 mm.
   * Vị trí nghỉ thật của bóng trong cốc = tâm cốc + 5,5 mm Z → Z=212,5 (Lệnh 06
   * §6.2 — WAIT_POINT trong sim; tâm cốc Z=207,0). Điểm chờ CŨ (Y −188,5, Z 200)
   * VOID (tay 350 mm cũ). */
  waitPoint: { x: 140, y: -169.2, z: 207 } as const,
  /** Góc đặt bóng — bộ KẾT HỢP (C), Lệnh 07 §0.1 (đội xây CHỈ dùng bộ này).
   * Bộ (A)/(B) chỉ để phân tích, ghi ở chú thích đầu TURRET — KHÔNG TRỘN. */
  placeElevDeg: { fire: -59.01, R1: -60.61, R2: -41.85 } as const,
  /** Chặn cứng yaw ±0,5° ở tháp xoay S1 (MỞ-2, Lệnh 07 §6.1 — cữ cơ khí):
   * các cặp dung sai WAIT chỉ xuất hiện ở yaw ±1°; ở ±0,5° + nới khe máng
   * 1 mm/bên → sạch. Quét dung sai trong audit dùng ±0,5° (không còn ±1°). */
  yawStopDeg: 0.5,
  /** Liên động R01 (S-P0-05): tháp quét vi phạm R01 ở góc yaw 25°–65° +
   * 115°–155° khi tay ở elev làm việc thấp (−19,8°); giữa 65°–115° là AN TOÀN
   * (LỆNH 07, tay 328,5 mm, audit TS bước 1°: 82/181 mẫu; dải cũ 23,3°–66,7° +
   * 113,3°–156,7° tay 350 mm VOID).
   * CHỈ xoay khi tay dựng ≥66,4° (tư thế cất STOW_UP cũng ở +66,4° — Lệnh 06:
   * cất cũ (45°, −59,0°) VOID, không còn là tư thế thu cho phép xoay).
   * NGUỒN GỐC 66,4° (Lệnh 04): 66,4° vốn là BIÊN YAW của dải vi phạm cũ (23,6°–66,4°),
   * bị dùng lại làm ngưỡng elev — sai nguồn gốc nhưng KHÔNG sai an toàn: ngưỡng elev
   * thật nay là 56,0° (tay 328,5 mm, quét bước 1°: 56,0° cho 0 vi phạm/181 mẫu;
   * ngưỡng cũ 58,3° tay 350 mm, quét bước 0,1°, VOID), code GIỮ 66,4° (biên dự
   * phòng 10,4° so với ngưỡng thật). Audit quét đúng 66,4°
   * (xem buildRobot.ts runCollisionAndScaleAudit — Lệnh 03 chỉ quét 70°).
   * Đường chuyển cất ↔ chờ (DR-3, Lệnh 06): nâng tay lên +66,4° ở yaw 45°, yaw ở
   * +66,4°, hạ ở yaw 0° — KHÔNG yaw ở −59° (yaw ở −59° → Tay×Vách 57,58 mm). */
  interlockMinRaisedElevDeg: 66.4,
  /** Tư thế cất STOW_UP (Lệnh 06 §3.3): yaw 45°, elev +66,4° — tay LÊN, cốc ở
   * trong thân; bao 280×297×657,2 mm, vừa R01 (min X 0, Y −17 do ống lót S-D).
   * Số cũ 655,7 mm là mô hình KHÔNG đế nhưng thiếu boss đầu Ø28 (chênh 1,5 mm,
   * không ảnh hưởng verdict — Lệnh 07 §7); bao cất CÓ đế Ø42 là 280×311×657,2 mm
   * (VI PHẠM R01 — N-P0-21, Lệnh 07 §3: đế đã BỎ).
   * Tư thế cất cũ (45°, −59,0°) VOID: cốc thò ra ngoài thân, xuyên 2 vách 27,47 mm. */
  stowUpYawDeg: 45,
  stowUpElevDeg: 66.4,
  /** Ngưỡng elev thật để xoay an toàn là 56,0° (LỆNH 07, tay 328,5 mm — xem trên);
   * 66,4° là giá trị liên động trong code (giữ, biên 10,4°). Ngưỡng cũ 58,3° là
   * của tay 350 mm (quét bước 0,1°), VOID. */
  interlockTrueMinElevDeg: 56.0,
  /** Quét đầy đủ yaw 0–180° ở elev làm việc −19,8° (LỆNH 07, tay 328,5 mm, audit TS
   * bước 1°): 82/181 mẫu vi phạm, HAI dải (25°–65°) + (115°–155°), giữa 65°–115° là
   * AN TOÀN (Lệnh 04 — Lệnh 03 ghi gộp [24,156] là min–max, che mất dải an toàn
   * giữa). Nửa sau 115°–155° vi phạm phía sau thân (cốc vươn quá mép sau). Dải cũ
   * (23,3°–66,7° + 113,3°–156,7°, quét bước 0,1° tay 350 mm) VOID. Ngoại lệ: yaw 90°
   * ở elev làm việc cho bao 479,1 mm — cách giới hạn 500 mm 20,9 mm (tay 350 cũ:
   * 499,3 mm, chỉ 0,7 mm — tay ngắn đã nới biên; tư thế này không xuất hiện trong
   * vận hành). Đường chuyển tuần tự cất ↔ chờ: 0 vi phạm (tay 350 cũ: 90/402 mẫu —
   * đã giải bằng tay 328,5 mm, N-P0-20). */
  sweepViolationRangeDeg: [25, 155] as [number, number],
  /** Dải vi phạm thật (hai dải, xem trên) — dùng cho hiển thị/audit thay cho min–max. */
  sweepViolationBandsDeg: [[25, 65], [115, 155]] as [number, number][],
  /** Góc chờ ở điểm chờ (cốc đón bóng/kẹp cờ): elev −19,8° (trục Z=318). */
  waitElevDeg: -19.8,
  /** ⚠️ DỪNG — VA CHẠM TAY × VÁCH Ở TƯ THẾ ĐẶT BỘ (C) (phát hiện audit TS Lệnh 07:
   * 13 cặp Tay B13 × Vách trước B02 ở tư thế dung sai R1/FIRE; kiểm chứng độc lập
   * bằng SAT 15 trục Python — hai phương pháp khớp ≤0,2 mm): ray tay B13
   * (8×24×328,5) cắt mép trên dải dưới vách trước B02 (Z 15–70) ở tư thế đặt bộ (C):
   * R1 danh nghĩa −60,61° xuyên 12,3 mm (dung sai elev ±2°: 2,3–22,4 mm — cả 9 mẫu
   * dung sai đều xuyên); FIRE danh nghĩa −59,01° xuyên 4,3 mm (dung sai −2°: 14,3 mm;
   * +2°: sạch). R2 −41,85° và WAIT −19,8° sạch. Nguyên nhân: góc đặt bộ (C) dốc hơn
   * góc cũ (R1 −60,61° vs −55,0°) nên ray cắt mặt phẳng vách ở Z thấp hơn, chạm dải
   * Z 70 (dải này chốt vì góc cũ chỉ còn Tay×Vách 2,82 mm). KHÔNG tự sửa: không hạ
   * dải, không đổi góc, không đổi đường đi — chờ hội đồng/nghiên cứu quyết. */
  placePoseWallCollision: {
    status: 'DỪNG',
    r1NominalMm: 12.3,
    r1ToleranceMm: [2.3, 22.4],
    fireNominalMm: 4.3,
    fireToleranceMm: [0, 14.3],
    r2Clean: true,
    waitClean: true,
  },
} as const;

/**
 * Máng trượt gập 2 đoạn B09 (Lệnh 03 — giải mâu thuẫn dốc 12,5° đều; Lệnh 04 — sửa handoff P0-1/P0-2).
 * Trục quay đoạn A ở mép khay (Y=80, Z=295, mặt phẳng giữa máng); bản lề đoạn B ở mặt
 * trước (Y=0, Z=277,3); đầu máng ở (Y=-106,0, Z=262,4) — kết thúc TRƯỚC thành gần cốc
 * 33,2 mm và CAO HƠN mép cốc mới (Z=224) 38,4 mm nên máng KHÔNG xuyên cốc (P0-2 đã sửa
 * bằng hình học, không chỉ bằng audit). LỆNH 07 §2 + §12: đầu máng cũ (Y=-122, Z=260,2) VOID
 * (máng B 123,2 mm cũ); bóng rời đầu máng ở 0,676 m/s, bay tự do qua
 * mép cốc vào trong: qua mặt phẳng mép lệch tâm cốc 0,6 mm (tâm bóng cách vòng mép
 * 25,5 mm, trừ bán kính bóng còn hở 5,5 mm), chạm đáy trong cốc lệch tâm 7,6 mm; thành
 * xa cốc giữ bóng lại (xem chutePhysics.ts — mô phỏng lăn vật lý, Lệnh 07 làm lại:
 * 10/10 danh nghĩa vào cốc + 50/50 Monte Carlo ±10 mm, hở mép nhỏ nhất 0,3 mm,
 * chạm đáy lệch tối đa 7,8 mm — M-1/M-2; B=107,0 mm chốt sau quét, cửa sổ ĐẠT
 * [105,5; 109,0] mm — BIÊN MỎNG, bench lăn thật là quyết định cuối).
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
  /** Đoạn B ngoài thân (gập): 107,0 mm, dốc 8° — gập nhẹ 4,5° so với A tại bản lề
   * (Lệnh 07 §2 — cũ 123,2 mm VOID; tay rút 350 → 328,5 mm nên máng B rút 16,2 mm
   * để đầu máng dời theo cốc, giữ gần nguyên đường bay bóng: khe ngang đầu máng–tâm
   * cốc 63,2 mm (tới thành gần cốc 33,2 mm); rơi thẳng đứng 49,9 mm ≈ 50 mm).
   * ⚠️ 107,0 mm là số CHỐT SAU QUÉT ROLL TEST (Lệnh 07 §12 — nghiên cứu cho
   * ~103,7 mm là số GẦN ĐÚNG và TRƯỢT roll test: 9/10 danh nghĩa + 43/50 Monte
   * Carlo, toàn bộ hỏng CẤN MÉP, hở mép 0..−0,1 mm). Quét B 90–130 mm (bước 2,5)
   * + tinh 104–111 mm (bước 0,5), cùng hạt giống roll test chính thức: cửa sổ ĐẠT
   * (10/10 + 50/50) là B ∈ [105,5; 109,0] mm; B=107,0 mm ở giữa cửa sổ, biên tốt
   * nhất (MC hở mép nhỏ nhất +0,3 mm, danh nghĩa 5,5 mm). BIÊN MỎNG — Lệnh 06
   * (B 123,2, cốc cũ) có hở mép danh nghĩa 7,0 mm; bench lăn thật M-1/M-2 là
   * quyết định cuối (xem scripts/sweep-b.mjs + báo cáo xây dựng Lệnh 07).
   * Dốc 8° vẫn đủ lăn chắc (gia tốc lăn (5/7)·g·sin8° ≈ 0,98 m/s² >> ma sát lăn)
   * và cho bóng vào cốc DỐC HƠN nên hở mép 5,5 mm — B thẳng hàng với A (12,5°)
   * chỉ hở 2,3 mm (quá mỏng, xem lenh-cai-tien-04.md §1). */
  segmentBMm: 107.0,
  segmentBSlopeDeg: 8,
  /** Trục quay A: mép khay; bản lề B: mặt trước; đầu máng (tâm mặt trượt).
   * Lệnh 07 §2 + §12: đầu máng mới (Y=-106,0, Z=262,4) — cao hơn mép cốc mới (Z=224)
   * 38,4 mm; khe ngang đầu máng–thành gần cốc 33,2 mm. */
  pivotA: { x: 140, y: 80, z: 295 } as const,
  hingeB: { x: 140, y: 0, z: 277.3 } as const,
  tip: { x: 140, y: -106.0, z: 262.4 } as const,
  /** RÃNH CHO RAY TAY B13 — Lệnh 05 (phương án (b)+(d-mix), SAT 9/9 tổ hợp dung sai)
   * + Lệnh 06 §3.1 (đuôi B xẻ rãnh TOÀN CHIỀU DÀI — sửa N-P0-12):
   * 2 rãnh dọc X 117–131 và X 150–162 (rãnh 1 rộng 14 mm — MỞ-2, Lệnh 07 §6.1:
   * nới 1 mm/bên; rãnh 2 rộng 12 mm; đúng vị trí 2 ray tay X 120–128
   * và 152–160, hở mỗi bên 7 mm / 2 mm). Máng A: rãnh SUỐT 81,9 mm (từ pivot tới bản lề)
   * — ray tay gần song song tấm A (lệch 7,3°) nên rãnh ngắn không bao giờ đủ.
   * Máng B: rãnh từ bản lề (s=0) tới HẾT ĐUÔI s=107,0 mm (Lệnh 06 — đuôi đặc cũ
   * s=70–123,2 đâm ray tay 13,13 mm ở elev −13,8°; xẻ rãnh toàn chiều dài →
   * Mang B×Tay 13,13 → 0; Lệnh 07 §2 + §12: đuôi rút theo máng B 107,0 mm).
   * Sau xẻ, mỗi tấm thành 3 dải dọc X 80–117 / 131–150 /
   * 162–200; dải giữa rộng 19 mm là mặt lăn của bóng trên suốt chiều dài A và B.
   * NHƯNG bóng Ø40 lăn trên dải 20 mm thì tâm bóng lệch ngang ≤±10 mm (biên dải
   * giữa) — thử roll test ở ±10 mm (M-2) và bench đo lệch ngang thật ở cửa ra
   * khay (M-1, CHƯA ĐO — phải đo thật). */
  armRailSlots: {
    /** Vị trí rãnh theo X (spec): 2 rãnh — rãnh 1 NỚI 1 mm/bên (MỞ-2, Lệnh 07
     * §6.1: 118–130 → 117–131, ray tay X 124 hở mỗi bên 7 mm); rãnh 2 giữ 150–162. */
    xRanges: [[117, 131], [150, 162]] as [number, number][],
    /** Dải tấm còn lại sau khi xẻ (spec X): 3 dải dọc — dải giữa hẹp 20 → 19 mm
     * (vẫn trong dung sai lệch ngang ±10 mm, kiểm lại bằng roll test M-1). */
    stripsX: [[80, 117], [131, 150], [162, 200]] as [number, number][],
    /** Máng A: rãnh suốt chiều dài A (81,9 mm). */
    segmentASlotLengthMm: 81.9,
    /** Máng B: rãnh từ bản lề tới HẾT ĐUÔI s=107,0 mm (Lệnh 07 §2 + §12 — cũ s=123,2 VOID). */
    segmentBSlotLengthMm: 107.0,
    /** Lệch ngang tối đa cho phép của tâm bóng trên dải giữa 20 mm. */
    maxLateralOffsetMm: 10,
  },
  /** Bóng tới đầu máng ~0,70 m/s (rơi 34,6 mm từ khay); bay tự do vào cốc đang chờ ở
   * điểm chờ (thành xa cốc là cửa dừng). Thời gian lăn A+B ~0,53 s + bay ~0,11 s +
   * nằm yên sau ~0,81 s (mô phỏng chutePhysics.ts). */
  ballArrivalSpeedMps: 0.7,
  /** Cốc chờ: tâm (140,−169,2,207), cao 34 (mép Z=224, đáy trong Z=192,5, đáy ngoài
   * Z=189,5, Ø60); bóng Ø40. Khe hở Z giữa đáy máng B mở và mép cốc: ~39 mm.
   * Lệnh 07 §2: điểm chờ mới (Y −169,2, Z 207,0); cũ (Y −188,5, Z 200, mép Z=217,
   * đáy trong Z=185,5) VOID (tay 350 mm cũ). Vị trí nghỉ thật của bóng: Z=212,5. */
  cupWait: { x: 140, y: -169.2, z: 207, rimZ: 224, innerBottomZ: 192.5 } as const,
} as const;

/**
 * RÃNH ĐĨA ĐÁY CỐC B14 — LỆNH 07 §1 (sửa N-P0-19: đĩa đặc bị cột + ống lót xuyên).
 * Rãnh 17×30 mm (X ±8,5; Y −4..+26 tương đối tâm cốc, MỞ Ở MÉP SAU) — đĩa thành
 * hình chữ C; rãnh in sẵn trong STL (không cắt sau). Đế Ø42 KHÔNG cần lọt rãnh
 * (đế không chạm đĩa trong D5/WAIT — Lệnh 07 §1.1; đế đã BỎ theo §3).
 *
 * ⛔ DỪNG — RÃNH NÀY KHÔNG ĐÓNG ĐƯỢC N-P0-19 VỚI TAY 328,5 mm + ĐIỂM CHỜ MỚI
 * (phát hiện của đội xây dựng Lệnh 07, kiểm chứng bằng 2 cách độc lập — xem báo
 * cáo xây dựng Lệnh 07 + sat_lenh07_verify_l07.py): rãnh [−4,+26] được tính trên
 * tay 350 mm + điểm chờ CŨ (lúc chạm đầu, elev ≈ −1,0°, cột ở ΔY ≈ +26, mép
 * sau rãnh; ở WAIT cột ở ΔY +4,6). Với tay 328,5 mm + điểm chờ MỚI (Y −169,2), cột ở ΔY +4,5 khi đĩa
 * chạm đỉnh cột (elev −1,1°) rồi trượt về phía TRƯỚC tới ΔY −14,8 ở WAIT —
 * cột Ø10 (ΔY −19,8..−9,8) nằm HOÀN TOÀN ngoài rãnh (vùng đĩa đặc Y < −4) và
 * đỉnh ống lót Ø14 (Z tới 190,2, trong lát đĩa 189,2–192,2 ở WAIT) cũng kẹt
 * một lưỡi liềm Y −7,8..−4: đĩa VA CỘT từ elev ≈ −8,5° (mép gần cột chạm
 * thành trước rãnh y=−4) trở xuống tới WAIT.
 * Rãnh CẦN để chứa cột+ống trong toàn bộ cửa sổ tiếp xúc: Y [−21,7 .. +11,6]
 * (dài 33,3 mm, chưa kể biên) — tức rãnh phải dài hơn, mở ở MÉP TRƯỚC (cột thoát
 * qua mép trước khi robot lùi ~16 mm), KHÔNG phải mép sau như lệnh ghi; mô tả
 * "lùi ~22 mm thoát qua mép sau mở (ΔY +4,6 → +26)" cũng SAI DẤU (lùi làm ΔY
 * GIẢM, không tăng). Đội xây dựng GIỮ NGUYÊN rãnh theo lệnh (không tự sửa lén)
 * và DỪNG ở N-P0-19 — chờ nghiên cứu/hội đồng quyết lại rãnh + trình tự lùi.
 * Audit trong buildRobot.ts (cupColumnSlotCheck) quét cặp này và BÁO CẶP VI PHẠM
 * ở D5b/WAIT cho tới khi rãnh được quyết lại. */
export const CUP_SLOT = {
  widthMm: 17,
  xRange: [-8.5, 8.5] as [number, number],
  /** Y tương đối tâm cốc — THEO LỆNH (đang DỪNG, xem cảnh báo trên). */
  yRange: [-4, 26] as [number, number],
  lengthMm: 30,
  openEdge: 'mép sau (+Y, phía robot) — THEO LỆNH (đang DỪNG: chiều thoát thật là mép trước)',
  discDiaMm: 52,
  discThicknessMm: 3,
  /** Độ lún bóng trên 2 mép rãnh 17 mm: 20 − √(20² − 8,5²) = 1,90 mm (Lệnh 07 §1.2). */
  ballSinkMm: 1.9,
  /** Rãnh CẦN (tính lại độc lập, CHƯA được duyệt — chỉ để hội đồng quyết):
   * Y [−21,7 .. +11,6] (dài 33,3 mm) mới chứa cột Ø10 + ống Ø14 trong toàn bộ
   * cửa sổ tiếp xúc D5 với tay 328,5 mm + điểm chờ mới. */
  requiredYRangeUnapproved: [-21.7, 11.6] as [number, number],
  status: 'DỪNG — rãnh theo lệnh KHÔNG chứa được cột/ống ở điểm chờ mới (N-P0-19 chưa đóng)',
} as const;

/**
 * S5 + ĐĨA CAM + GÁ S5 — LỆNH 07 §4 (ông chủ ĐÃ DUYỆT 19:11 02/12/2026).
 * Đĩa cam Ø45×3 mm PETG, 4 nấc cách 45° (cờ→A→B→chốt tiếp cận), S5 SG90 trên gá
 * deck (200, 60, 440) + 4 chốt nhả kéo bằng cáp + lò xo xoắn. Dùng S5 phải BÁO
 * BTC theo RE05 lúc nộp (việc lúc nộp, không phải điều kiện thiết kế).
 * ⛔ CẤM lái trực tiếp cờ bằng S5 (cần 0,85 kg·cm > SG90 làm việc 0,72).
 * Ngân sách servo (tối đa 5 theo RE02): S1 tháp, S2 tay, S3 nhả cốc, S4 nắp lật,
 * S5 cam — đủ 5, không thêm servo thứ 6. */
export const CAM_S5 = {
  /** Đĩa cam: Ø45×3 mm, PETG, in 3D; 4 nấc (rãnh rộng 3 mm, sâu 5 mm) cách
   * nhau 45° trên cung quay 180°; tâm lệch 22,5 mm (cam lệch tâm). */
  discDiaMm: 45,
  discThicknessMm: 3,
  notchCount: 4,
  notchSpacingDeg: 45,
  notchWidthMm: 3,
  notchDepthMm: 5,
  camOffsetMm: 22.5,
  /** Thứ tự nhả theo góc quay S5: 0°→45° cờ → 45°→90° máng A → 90°→135° máng B
   * → 135°→180° chốt tiếp cận (hạ cờ α 13°→0° để cắm). Mỗi bước 45° mất 0,09 s
   * (SG90 0,12 s/60°); giữa các bước dừng chờ cơ cấu mở xong (cờ ~2 s; máng
   * A/B theo trọng lực). Liên động cơ khí dự phòng: chốt B bị chặn cho tới khi
   * A mở hết (chốt chặn cơ khí, không phụ thuộc code). */
  releaseOrder: ['co', 'mang A', 'mang B', 'chot tiep can'] as const,
  stepDeg: 45,
  stepTimeSec: 0.09,
  /** Gá S5: SG90 (23×12×29 mm) trên gá Formex 60×60×5 bắt vào deck B03 bằng
   * 4× vít M3; trục S5 đứng, đĩa cam nằm ngang trên deck tại (X 200, Y 60,
   * Z 440–443); thân S5 ở Z 411–440. */
  servoModel: 'SG90',
  servoSizeMm: [23, 12, 29] as [number, number, number],
  bracketMm: [60, 60, 5] as [number, number, number],
  position: { x: 200, y: 60, z: 440 } as const,
  /** Cáp kéo: 4 cáp Dyneema (hoặc Bowden) từ đĩa tới 4 chốt, qua 4 lỗ Ø4 trên
   * deck — ⚠️ SỐ ƯỚC LƯỢNG (đo từ (200,60,440) tới vị trí chốt): đo lại trên
   * mô hình trước khi cắt cáp, ghi rõ số đo thật (Lệnh 07 §12). */
  cableLengthsMmEstimate: { co: 306, mangA: 158, mangB: 183, chotTiepCan: 306 } as const,
  cableNote: 'ƯỚC LƯỢNG — đo lại trên mô hình trước khi cắt cáp',
  deckHoleDiaMm: 4,
  /** Lò xo xoắn làm việc (dây music wire, E = 200 GPa; T = E·d⁴·θ/(64·D·n),
   * D = 10 mm, n = 5 vòng, θ = 90°): lò xo chỉ KHỞI ĐỘNG chuyển động, trọng lực
   * làm tiếp. Số là cỡ KHỞI ĐIỂM — phải kiểm bằng bench (CG-7: đo mô-men thật
   * từng lò xo trước khi lắp; sai số cho phép ±15%, lệch thì đổi cỡ dây theo
   * bảng). Luật RC04: cấm lò xo CHỈ áp dụng cho leo — lò xo xoắn nhỏ cho
   * cờ/máng là HỢP LỆ; lò xo phải gắn chặt 2 đầu, có vỏ/bọc chống bung. */
  springs: {
    co: { needKgCm: 1.28, wireDiaMm: 1.1, torqueKgCm: 1.47 },
    mangA: { needKgCm: 0.5, wireDiaMm: 0.85, torqueKgCm: 0.52 },
    mangB: { needKgCm: 0.3, wireDiaMm: 0.75, torqueKgCm: 0.32 },
  },
  /** Mô-men S5 chỉ kéo chốt nhả: nghiên cứu cơ cấu ~0,03 kg·cm; kiểm độc lập
   * lò xo chốt 0,5 N × bán kính cam 22,5 mm = 0,115 kg·cm — biên 6,3× (xấu
   * nhất) tới 24× so với SG90 làm việc 0,72 kg·cm. CẤM lái trực tiếp cờ
   * (0,85 > 0,72 kg·cm, thiếu 0,13). */
  releaseTorqueKgCm: { mechanism: 0.03, independentCheck: 0.115 },
  servoWorkingTorqueKgCm: 0.72,
  directFlagTorqueKgCm: 0.85,
  approved: 'ĐÃ DUYỆT — ông chủ, 19:11 02/12/2026 (Lệnh 07 D-1)',
  reportToBTC: 'Báo BTC theo RE05 lúc nộp',
} as const;

/**
 * Giá giữ cờ gập B15 (Lệnh 03 — giải mâu thuẫn tấm 60×180 ngắn hơn 188,5 mm;
 * Lệnh 05 — rút ngắn ray: đỉnh Z=320 → Z=245).
 * LỆNH 06 (P8f\*) — VIẾT LẠI: vách trước đã thành khung frame85 nên giá cờ
 * KHÔNG còn gắn vách; 2 ray hẹp 12 mm (X 84–96 / 184–196) + 2 khối bản lề
 * Z 140–153 + 2 trụ đứng Y 6–14, Z 0–140 gắn từ đáy. Đỉnh khối bản lề PHẢI ở
 * Z 153, KHÔNG phải 155 (Z 155 còn chạm đuôi máng B 0,93 mm — C1b/C4).
 * 2 tay cờ độc lập 12×6×178,5 ở X=90/190, KHÔNG thanh ngang (thanh ngang chặn
 * tay/cốc ở mọi vị trí). Rãnh V trên 2 tay chỉ DẪN LỎNG (khe 0,5–1 mm).
 * Ổ cắm S-D: ống lót PETG Ø14×30 gắn chặt vào cột cờ, thuộc về lá cờ
 * (Z 120–150 khi cắm) — robot không còn ổ cố định Ø14×40 ở (140,−188,5,130–170)
 * (ổ cũ chạm cốc 14,80 mm — N-P0-18). Ổ gập về trước BỊ BÁC bằng SAT
 * (10,88 / 3,08 mm); ổ tháo rời rơi sàn BỊ LOẠI (R05).
 * Bản lề ở (Y=-10, Z=150); tay dài 178,5 mm → ổ giữ tới điểm chờ.
 * Mở: ổ giữ ở (Y=-188,5, Z=150), giữa cột Z=200. Gập lên (tay dựng đứng):
 * giữa cột Z=378,5 (đỉnh 448,5). Chốt tiếp cận α=13° khi lái tới núi
 * (đáy cột Z 170,2 mm); tới núi mới hạ α=0° để cắm.
 * LỆNH 07 — VỊ TRÍ CỘT THẬT (theo script sat_lenh07_bot2.py dòng 360 + viewport
 * 'approach' (0, 240,1, −323,9)): trục cột/ống/đế ở (140, −183,9) — lệch +4,6 mm
 * (về phía robot) so với đầu tay −188,5 do nghiêng α=13°; tâm cột khi MỞ ở
 * Z=240,1 (đáy 170,2 · đỉnh 310,2), KHÔNG phải Z=200 — "giữa cột Z=200" là khi
 * ĐÃ CẮM (đáy 130 · đỉnh 270). Điểm chờ MỚI (Y −169,2) cách trục cột 14,7 mm —
 * xem CUP_SLOT (N-P0-19 DỪNG). Bước lái tới lỗ: 16 mm (Lệnh 06 §6.3, giữ nguyên
 * trong sim; số CHÍNH XÁC tính lại từ cột −183,9 là 20,6 mm tới tâm lỗ −204,5 —
 * chênh 4,6 mm vẫn trong lỗ Ø45, chờ V-29 đo thật rồi chốt). */
export const FLAG_HOLDER = {
  /** 2 ray hẹp / trụ đứng (Lệnh 06): 12 mm (X 84–96 / 184–196), Y 6–14, Z 0–140. */
  railMm: [12, 140] as [number, number],
  /** Khối bản lề (2 cái, PETG in 3D hoặc Formex 10 mm xếp 2 lớp): X 84–96 / 184–196,
   * Y −14–14, Z 140–153 (cao 13 mm). Đỉnh khối PHẢI ở Z 153 — Z 155 còn chạm
   * đuôi máng 0,93 mm. Lỗ chốt bản lề Ø3 ở (X 90/190, Y −10, Z 150). */
  hingeBlock: {
    xRanges: [[84, 96], [184, 196]] as [number, number][],
    yRange: [-14, 14] as [number, number],
    zRange: [140, 153] as [number, number],
    hingePinDiaMm: 3,
    hingePinAt: { x: [90, 190], y: -10, z: 150 } as const,
  },
  /** Trụ đứng (2 cái, Formex 10 mm): X 84–96 / 184–196, Y 6–14, Z 0–140 (dài
   * 140 mm), đứng trên tấm đáy thân, gắn bằng 2 vít M3 + ke góc (1 ke ở chân trụ,
   * 1 ke ở đỉnh trụ nối khối bản lề). Khối bản lề đua ra trước khỏi trụ 24 mm
   * (Y −14–14) để tới trục bản lề Y −10. */
  pillar: {
    xRanges: [[84, 96], [184, 196]] as [number, number][],
    yRange: [6, 14] as [number, number],
    zRange: [0, 140] as [number, number],
  },
  /** Bản lề tay cờ (Y=-10, Z=150); tay dài 178,5 mm → đầu tay tới điểm chờ. */
  hinge: { x: 140, y: -10, z: 150 } as const,
  armLengthMm: 178.5,
  /** 2 tay cờ độc lập (12×6×178,5) ở X=90/190, KHÔNG thanh ngang; rãnh V dẫn lỏng
   * (khe 0,5–1 mm) ở Z ~150 giữ cột. */
  armWidthMm: 12,
  armThicknessMm: 6,
  armX: [90, 190] as [number, number],
  vGrooveGapMm: [0.5, 1] as [number, number],
  /** Ổ cắm S-D (CHỌN, Lệnh 06 §4.1): ống lót PETG Ø14 (ngoài) × Ø10,5 (trong) ×
   * 30 mm, gắn chặt vào chân cột cờ (ép nóng + keo, hoặc 1 vít M2 xuyên) — thuộc
   * về lá cờ, không thuộc về robot. Khi cắm: ống ở Z 120–150 (đáy ổ cao hơn đáy
   * lỗ Z=115 là 5 mm); robot lùi → cột tuột khỏi rãnh V → ống theo cờ. */
  socketDiaMm: 14,
  socketHeightMm: 30,
  socketZRange: [120, 150] as [number, number],
  /** Mở: đầu tay ở (Y=-188,5, Z=150) — trục cột ở Y≈−183,9 do α=13° (xem chú
   * thích đầu FLAG_HOLDER); giữa cột khi MỞ Z=240,1 (đáy 170,2 · đỉnh 310,2).
   * Gập lên (tay dựng đứng): giữa cột Z=378,5 (đỉnh 448,5). "Giữa cột Z=200"
   * là khi ĐÃ CẮM (đáy 130 · đỉnh 270), không phải khi mở. */
  poleCenterZOpen: 200,
  poleCenterZFolded: 378.5,
  /** Chốt tiếp cận cờ α=13° (Lệnh 06 §5.1): đáy cột Z 170,2 mm khi lái tới núi;
   * α=14° chạm 0,28 mm; α=15° chạm 0,68 mm. Tới núi mới hạ α=0° để cắm. */
  approachAngleDeg: 13,
  approachPoleBottomZMm: 170.2,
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
  /** Cờ do RÃNH V + C-CLIP trên giá B15 giữ (Lệnh 07 §1.4) — "cốc kẹp cột" là
   * SAI hình học: cốc KHÔNG kẹp cột; cột đi qua rãnh đĩa B14, giá B15 giữ cờ
   * bằng rãnh V (khe 0,5–1 mm) + C-clip. Khi cắm, đáy cột ở Z=130, đỉnh cột Z=270. */
  gripStyle: 'rãnh V + C-clip trên giá B15 giữ cột (đáy cột Z=130 · đỉnh cột Z=270 khi cắm); cốc KHÔNG kẹp cột — cột đi qua rãnh đĩa B14',
  /** N-P0-21 (Lệnh 07 §3): BỎ ĐẾ Ø42 — cờ chỉ còn cột Ø10 + ống lót Ø14 trong
   * lỗ; nghiêng sau nhả ~7,4° (luật cho 45°); bench C-9 20 lần quyết. Dự phòng:
   * dời giá B15 lui 13 mm CHỈ khi bench C-9 trượt. */
  flagBaseRemoved: true,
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
  { port: 'S5', device: 'Servo cam SG90 — BỘ NHÂN CAM 4 NẤC (Lệnh 07 §4, ĐÃ DUYỆT 19:11 02/12/2026)', task: 'ĐÃ DUYỆT (ông chủ, 19:11): S5 chỉ kéo chốt nhả qua đĩa cam Ø45×3 PETG (4 nấc cách 45° — cờ → máng A → máng B → chốt tiếp cận; ~0,03–0,115 kg·cm, biên 6–24× so với SG90 làm việc 0,72 kg·cm). CẤM lái TRỰC TIẾP cờ (0,85 > 0,72 kg·cm). Đĩa cam + gá S5 (200, 60, 440) + 4 chốt + 3 lò xo xoắn + cáp ĐƯA VÀO THIẾT KẾ (xem CAM_S5). Dùng S5 phải BÁO BTC theo RE05 lúc nộp.' },
] as const;

/** Timeline §B.5 (180 s): robot 100đ (10 cam + 4 xanh: 2 R1, 2 R2 + cờ); trận 220đ
 * nhánh HOÃN LEO đã chốt (×1,00, Lệnh 03). LỆNH 07 §5.2: CẮM CỜ SỚM (xong trước
 * ~30 s) là BẮT BUỘC hình học — hạ D5 (12–14 s) + lái/cắm (14–30 s) phải xong
 * trước khi đặt bóng; nếu cắm muộn, hạ D5 sẽ VA CỘT (N-P0-19) và không thể cắm
 * cờ (điểm chờ bị cốc chiếm). 18 s cuối (162–180 s): lượt bóng bổ sung hoặc
 * kết thúc sớm — KHÔNG leo, không nâng robot. (Dự phòng giữ leo: ×1,10 → 242đ,
 * chỉ khi T4 ĐẠT và ông chủ quyết lại.) */
export const TIMELINE = [
  { phase: 'setup', start: 0, end: 10, label: 'Thiết lập 10 s', score: 0 },
  { phase: 'flag', start: 10, end: 30, label: 'Cắm cờ SỚM (bắt buộc hình học): mở 10–12 s → hạ D5 12–14 s → lái + cắm 14–30 s', score: 20 },
  { phase: 'round1', start: 30, end: 55, label: 'Lượt 1: 4 cam → Khu Chữa Cháy', score: 20 },
  { phase: 'round2', start: 55, end: 95, label: 'Lượt 2: 3 cam + 1 xanh R1', score: 20 },
  { phase: 'round3', start: 95, end: 140, label: 'Lượt 3: 3 cam + 1 xanh R1', score: 20 },
  { phase: 'round4', start: 140, end: 162, label: 'Lượt 4: 2 xanh R2 (cờ đã cắm 10–30 s)', score: 20 },
  { phase: 'climb', start: 162, end: 180, label: 'Hoãn leo: lượt bóng bổ sung / kết thúc sớm (không nâng robot)', score: 0 },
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

/** Cao độ rãnh thật (CAD TiFa): đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm; gờ 10/15 mm.
 * TÂM BÓNG ĐÚNG = đáy + 20 mm (25/100/130). Brief §C.3 ghi 35/115/150 (gờ + 20) là
 * SAI 10/15/20 mm — brief sai, không phải code (ghi chú ở đây, KHÔNG sửa file brief).
 * ĐỊNH NGHĨA maxDropMm — Lệnh 05 (sửa P1-4): RƠI VẬT LÝ = (tâm cốc Z + 5,5 mm) −
 * (tâm bóng đích Z), vì bóng ngồi trong cốc cao hơn tâm cốc 5,5 mm (đáy trong cốc =
 * tâm cốc −14,5 mm; + bán kính bóng 20 mm). Quy ước cũ "chênh tâm cốc–tâm bóng"
 * thiếu 5,5 mm: R1 ở −55,0° là 6,3 mm theo quy ước cũ nhưng RƠI THẬT 11,8 mm
 * (biên 2,0 mm, không phải 7,5 mm); R2 ở −40,0° rơi thật −1,5 mm (ÂM — cốc thấp
 * hơn tâm bóng đích) nên Lệnh 05 đổi R2 sang −39,0° (rơi thật +3,3 mm). GIỚI HẠN
 * 13,8 / 20,8 mm GIỮ NGUYÊN cho tới khi đo hệ số nảy e thật (D-1): hai số này khớp
 * công thức sâu rãnh / e² với e≈0,85 (tái cấu trúc, CHƯA XÁC NHẬN — không dùng làm
 * số chốt, không tự ý đổi giới hạn). Vùng lửa rơi thật 21,4 mm — CHƯA CÓ giới hạn. */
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
 * O-7 (Lệnh 06 — STOW_UP thay cất cũ; Lệnh 07 §7 hiệu chỉnh số đo): tư thế cất
 *   elev −58° cho bao 301,1×301,1 mm — VI PHẠM R01 1,1 mm (cốc Ø60 tính tới mép
 *   thật); Lệnh 03 đổi thành −59,0° → bao 297,5 mm, biên 2,5 mm, đáy cốc cách sàn
 *   0,49 mm — NHƯNG cất −59,0° vẫn xuyên 2 vách 27,47 mm (cốc thò ra ngoài thân —
 *   N-P0-16, kiểm chứng Lệnh 05) nên Lệnh 06 đổi sang STOW_UP (45°, +66,4°): bao
 *   280×297×657,2 mm, vừa R01 (số cũ 655,7 thiếu boss đầu Ø28 1,5 mm; bao cất CÓ
 *   đế Ø42 là 280×311×657,2 mm — VI PHẠM R01, đế đã BỎ theo Lệnh 07 §3).
 *   "Thu" trong DR-3 KHÔNG có nghĩa elev ≤ −50° chung chung (ở −50° cửa sổ vi
 *   phạm vẫn rộng 35–55°) — chỉ đúng STOW_UP (+66,4°) mới quét 0 vi phạm ở mọi yaw.
 * O-8 (Lệnh 04; Lệnh 07 §2 + §6.1 + §12): handoff máng–cốc ĐÃ SỬA — B 107,0 mm @8°
 *   (cũ 123,2 mm VOID), đầu máng (Y=-106,0, Z=262,4), điểm chờ mới (Y −169,2,
 *   Z 207,0); thử lăn vật lý Lệnh 07 làm lại: 10/10 danh nghĩa + 50/50 Monte Carlo
 *   ±10 mm vào cốc, hở mép nhỏ nhất 0,3 mm (xem chutePhysics.ts + roll test M-2).
 *   B=107,0 mm chốt sau quét (cửa sổ ĐẠT [105,5; 109,0] mm; ~103,7 mm nghiên cứu
 *   TRƯỢT 9/10 + 43/50) — BIÊN MỎNG, bench lăn thật M-1/M-2 là quyết định cuối.
 *   Khe máng X 117–131 (MỞ-2: nới 1 mm/bên) + chặn cứng yaw ±0,5°.
 * O-9 (Lệnh 05 — DỪNG GIỮA CHỪNG, kiểm chứng 02/12; Lệnh 06 ĐÃ LÀM LẠI ĐƯỜNG ĐI;
 *   Lệnh 07 §5.2 ĐỔI TRÌNH TỰ: cắm cờ SỚM 10–30 s, bóng 30–162 s):
 * O-9 (Lệnh 05 — DỪNG GIỮA CHỪNG, kiểm chứng 02/12; Lệnh 06 ĐÃ LÀM LẠI ĐƯỜNG ĐI):
 *   4 cặp xuyên tư thế mở N-P0-07..10 ĐÃ SỬA ở tư thế MỞ danh nghĩa bằng
 *   (b)+(d-mix): ray B15 đỉnh Z=245 + máng A xẻ rãnh suốt + máng B xẻ rãnh tới
 *   s=70 + khe vách X 76–204 × Z 245–306 → audit 0 cặp ở tư thế MỞ danh nghĩa
 *   (9/9 tổ hợp dung sai 0 cặp). NHƯNG audit mở rộng phát hiện 18 cặp xuyên
 *   THẬT ở vị trí trung gian (TG1–TG6) + trạng thái mặc định khi build đã kẹt
 *   (tay cất × vách trái 18,88 mm) → (b)+(d-mix) chỉ cứu được tư thế cuối,
 *   KHÔNG cứu được đường triển khai; Lệnh 05 dừng giữa chừng. LỆNH 06 THAY
 *   ĐƯỜNG TRIỂN KHAI BẰNG P8f\* (khung frame85 + giá cờ ray hẹp + khối Z 140–153
 *   + đuôi B xẻ rãnh toàn chiều dài + giằng chẻ + STOW_UP + ổ S-D): SAT 0 cặp
 *   toàn đường (G1/G2 trong sat_co_cau_lenh06.py). Định nghĩa maxDropMm sửa
 *   sang rơi vật lý (+5,5 mm): R1 rơi thật 11,8 mm; R2 đổi −40,0° → −39,0°
 *   ĐÃ ÁP DỤNG trong sim (Lệnh 06 §6.1 — rơi vật lý +3,3 mm).
 * O-10 (Lệnh 05): trình tự cắm cờ LÁI-TRƯỚC-HẠ-SAU — robot lái tiến 16 mm với cột
 *   giữ cao (đáy cột ≥165 mm) rồi mới hạ cột xuống Z=130 tại Y=−204,5 (sim lượt 4
 *   +2 s). LỆNH 06 §6.3: bước lái 16 mm ĐÃ VÀO SIM (lái 148–150 s, hạ 150–152 s;
 *   telemetry: flagDriveMm 0→16, flagPoleBottomZMm ≥165 trong lúc lái; chỉ hạ
 *   xuống 130 khi Y=−204,5) + chốt tiếp cận cờ α=13° (đáy cột Z 170,2 mm) khi lái
 *   tới núi. LỆNH 07 §5.2 ĐỔI: cắm cờ SỚM — mở 10–12 s → hạ D5 12–14 s → lái +
 *   cắm 14–30 s (sim mới; bước lái 16 mm + hạ giữ nguyên, chỉ dời thời gian).
 *   Còn CHƯA ĐO: V-29 (vị trí/sâu lỗ cờ, góc tiếp cận vuông góc ±5°), lệch
 *   ngang bóng ở cửa ra khay M-1, hệ số nảy e D-1, stall S1/S2 V-9, mạch/TT V-1/V-3,
 *   bench vít tải B-1..B-5 — không cắt/in loạt tới khi đo xong.
 */
export const OPEN_ITEMS = [
  {
    id: 'O-1',
    title: 'Cao độ trục tháp — ĐÃ GIẢI (Lệnh 03, hiệu chỉnh Lệnh 04): cửa sổ [315,3; 320,8], chốt Z=318 mm',
    detail:
      'Cửa sổ tính từ 4 điều kiện đồng thời (tay 350 mm, tâm lỗ danh nghĩa 204,5 mm — V-29 chưa đo): cờ (tâm cốc d=188,5, Z=200) Z ≤ 320,8; R1 (cốc tới gần nhất ≤10 mm) Z ≤ 320,9; R2 Z ≤ 334,3; cất (bao ≤300 + đáy cốc ≥ sàn) Z ≥ 315,3 (kiểm chứng tính lại 315,33 mm — Lệnh 03 ghi 314,9 vì quên đĩa đáy cốc −17,5 mm); R01 cắm cờ 498,5 ≤ 500 mm. Hai giới hạn Lệnh 02 §2.3 (≤221,8; ≤276,6) giả định cốc hạ tới miệng lỗ Z=160 — tiền đề sai (kẹp giữa cột, cốc ở Z=200), KHÔNG áp dụng. Z=321 cũ nằm ngoài cửa sổ 0,2 mm. Chốt Z=318 (giữa cửa sổ): cờ 349,05 (biên 0,95); R1 357,6 (7,6 < 10); R2 339,3 (biên 10,7); cất STOW_UP (45°, +66,4°) → bao 280×297×657,2 mm (Lệnh 06; Lệnh 07 §7 hiệu chỉnh 655,7 → 657,2 do boss đầu Ø28; cất cũ −59,0° → bao 297,5, đáy cốc cách sàn 0,49 mm, VOID — xuyên 2 vách 27,47 mm). Còn chờ V-29: nếu lỗ thật lệch khỏi 204,5 mm quá 17,5 mm thì tính lại d và Z. ⚠️ LỆNH 07: cửa sổ O-1 tính cho TAY 350 mm CŨ; với tay 328,5 mm + điểm chờ mới (Y −169,2, Z 207) cửa sổ CHƯA tính lại — Z=318 giữ nguyên theo nghiên cứu; góc đặt dùng bộ (C) R1 −60,61° / R2 −41,85° / FIRE −59,01° (tầm với 326,9 / 327,2 / 326,9 mm ≤ 328,5).',
  },
  {
    id: 'O-2',
    title: 'Máng trượt gập + giá cờ gập — HƯỚNG CHÍNH ĐÃ DUYỆT (Lệnh 03), handoff máng–cốc ĐÃ SỬA (Lệnh 04)',
    detail:
      'Ông chủ đã duyệt máng trượt gập + giá cờ gập làm hướng chính (không còn "đề xuất chờ duyệt"). Máng 2 đoạn (Lệnh 04 — sửa handoff P0-1/P0-2 trong hướng O-2 đã duyệt, Mi na duyệt đổi hình học máng/cốc): A 81,9 mm dốc 12,5° trong thân (mép khay Y=80, Z=295 → bản lề mặt trước Y=0, Z=277,3) + B 107,0 mm dốc 8° ngoài thân (gập nhẹ 4,5° so với A; Lệnh 07 §2 + §12 — cũ 123,2 mm VOID) → đầu máng (Y=-106,0, Z=262,4), kết thúc trước thành gần cốc 33,2 mm và cao hơn mép cốc mới (Z=224) 38,4 mm; bóng rời đầu máng ở 0,676 m/s, bay tự do qua mép cốc (qua mặt phẳng mép lệch tâm 0,6 mm, hở mép 5,5 mm — tâm bóng cách vòng mép 25,5 mm, trừ bán kính còn hở 5,5 mm) rồi rơi vào cốc, thành xa cốc giữ bóng lại — mô phỏng lăn vật lý (chutePhysics.ts) thử Lệnh 07 làm lại: 10/10 danh nghĩa + 50/50 Monte Carlo ±10 mm, hở mép nhỏ nhất 0,3 mm. Hình học cũ (B 227,6 mm @28,5°, đầu máng Y=-200, Z=168,7) nằm dưới đáy cốc, bóng đập vào mặt bên thành cốc, không vào được — đã bỏ. Dốc 12,5° đều trên cả quãng là sai (cần 451 mm chạy, chỉ có 329 mm). LỆNH 06 (P8f\*): giá cờ 2 ray hẹp 12 mm (X 84–96 / 184–196) + khối bản lề Z 140–153 (đỉnh PHẢI Z 153) + trụ Y 6–14, Z 0–140 gắn từ đáy, 2 tay cờ độc lập 12×6×178,5 ở X=90/190, KHÔNG thanh ngang; bản lề (Y=-10, Z=150); ổ cắm S-D (ống lót PETG Ø14×30 gắn chặt vào cột cờ, thuộc về lá cờ; Z 120–150 khi cắm); rãnh V dẫn lỏng (khe 0,5–1 mm); chốt tiếp cận α=13° (đáy cột Z 170,2 mm). Máng Lệnh 06 xẻ 2 rãnh X 118–130 / 150–162 (A suốt 81,9 mm; B xẻ rãnh TOÀN CHIỀU DÀI tới s=123,2 mm — đuôi đặc cũ s=70–123,2 VOID); vách trước B02 thành khung frame85 (2 vách hông X 0–76/204–280 + dải dưới Z 15–70 — CHỐT Z 70 theo audit TS 02/12/2026; KHÔNG còn khe Z 245–306). Dải giữa máng rộng 20 mm là mặt lăn của bóng — tâm bóng lệch ngang ≤±10 mm (thử roll test ±10 mm, M-2; bench đo lệch ngang thật ở cửa ra khay M-1 CHƯA ĐO). LỆNH 07 §2 + §6.1 + §12: máng B 107,0 mm (chốt sau quét roll test — cửa sổ ĐẠT [105,5; 109,0] mm; ~103,7 mm nghiên cứu TRƯỢT 9/10 + 43/50); khe máng X 117–131 (nới 1 mm/bên, MỞ-2) + chặn cứng yaw ±0,5°; điểm chờ mới (Y −169,2, Z 207,0).',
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
      'Kiểm tra lại (Lệnh 03): nhu cầu GÓC thực chỉ ±90° (khay → Khu Chữa Cháy/R1/R2/cờ đều ở nửa trước; không tư thế nào trong trận cần tay quay ra sau) — servo 180° cho đủ ±90° mà không cần bánh răng; muốn đủ ±180° theo brief thì phải dùng servo 360° (mất giữ vị trí tuyệt đối) hoặc bánh răng 2:1 (giảm nửa mô-men). Loại servo vì vậy GIỮ "CHƯA CHỐT": chưa tính được mô-men vì thiếu 2 đầu vào — (1) V-9: mô-men stall THẬT của servo S1 (đo bằng cách treo tải tăng dần ở đầu tay 328,5 mm (Lệnh 07 §2 — cũ 350 mm) tới khi servo không giữ được vị trí, ghi số kg·cm đo được — không dùng số datasheet 9,4 kg·cm làm số chốt); (2) M-m: cân khối lượng thật tay + tháp + cốc + bóng (cân điện tử, ghi từng mảnh). Có 2 số đó mới tính được mô-men làm việc (tải × tay đòn) và chốt 180° hay 360° hay 2:1.',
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
      'Góc nâng ren 16,0° → gia tốc lăn ngược 1,93 m/s² khi vít dừng (F-B1): không có cơ cấu giữ thì mọi lần dừng >0,41 s đều làm bóng tụt ≥45 mm. Lệnh 03 thêm 13 lá một chiều PETG 0,5 mm trong thành ống (cách nhau 22,5 mm, nửa bước vít): bóng đi lên gạt lá ép sát thành, bóng tụt bị lá kẹp lại — tụt tối đa 22,5 mm < 45 mm. Mô phỏng có chế độ thử T8 (dừng vít 10 s, 3 bóng giữa ống). Còn phải thử trên cụm thật: T8 (0 bóng tụt quá 45 mm) + K-B2 (10 bóng, 0 kẹt, ≤3 s/bóng, vít ≥133,3 rpm — lá tăng ma sát, có tải ước 120–160 rpm, đầu dưới 120 rpm → 3,33 s/bóng đã TRƯỢT). Lệnh 05: đòn bẩy hiệu quả nhất là TỈ SỐ ĐAI M3 = 1,25:1 (SCREW.beltRatioM3 — tham số tự do, CHƯA ĐO, chờ bench B-2 đo đường kính puli thật; mục tiêu vít 150 rpm ở tải 120 rpm, 2,67 s/bóng). Lá T8 GIỮ 0,5 mm — lá mỏng 0,3 mm chỉ khi bench B-6 chứng minh cần, không làm bây giờ. Bench B-1..B-5 (rpm không tải/có tải, s/bóng, tụt T8, đồng bộ cấp–nâng) CHƯA LÀM.',
  },
  {
    id: 'O-7',
    title: 'Tư thế cất: STOW_UP (45°, +66,4°) — Lệnh 06 (cất cũ (45°, −59,0°) VOID)',
    detail:
      'LỆNH 06 §3.3: tư thế cất mới STOW_UP (yaw 45°, elev +66,4°) — tay LÊN, cốc ở trong thân; bao 280×297×657,2 mm, vừa R01 (min X 0, Y −17 do ống lót S-D; biên Y 5 mm, X 20 mm; số cũ 655,7 thiếu boss đầu Ø28 1,5 mm — Lệnh 07 §7; bao cất CÓ đế Ø42 là 280×311×657,2 mm, VI PHẠM R01 — đế đã BỎ theo Lệnh 07 §3). Cất cũ (45°, −59,0°) VOID: cốc Ø60 tính tới mép thật thò ra ngoài thân — xuyên vách trước-trái 27,47 mm và vách hông-trái 27,47 mm (N-P0-16); ray tay xuyên cả 2 vách 18,88 mm. Lịch sử: ở elev −58°, yaw 45°, bao cất là 301,1×301,1 mm (vượt 300 mm); Lệnh 03 đổi thành −59,0° → bao 297,5×297,5 mm, biên 2,5 mm, đáy cốc cách sàn 0,49 mm (ở −59,5° đáy cốc chạm sàn −1,07 mm) — nhưng số đó đo bao mà không tính cốc thò ra ngoài thân theo Y; kiểm chứng Lệnh 05 phát hiện xuyên vách thật nên Lệnh 06 đổi sang STOW_UP. Chỉ đổi tư thế cất mà không đổi vách thì chưa đủ (Tay×Vách 52 ở R1 vẫn còn); chỉ đổi vách mà không đổi tư thế cất thì chưa đủ (cốc vẫn thò ra ngoài thân) — phải đổi cả hai.',
  },
  {
    id: 'O-8',
    title: 'Lệnh 05 — 4 cặp xuyên tư thế mở N-P0-07..10 ĐÃ SỬA ở tư thế MỞ danh nghĩa, DỪNG GIỮA CHỪNG vì đường triển khai còn kẹt',
    detail:
      'Ray B15 rút đỉnh xuống Z=245 (tấm 60×105, đáy giữ Z=140, bản lề Z=150 giữ nguyên) + máng A xẻ 2 rãnh X 118–130 / 150–162 suốt 81,9 mm + máng B xẻ 2 rãnh cùng vị trí tới s=70 mm + vách trước B02 khoét khe X 76–204 × Z 245–306 → audit 0 cặp ở tư thế MỞ danh nghĩa (SAT 9/9 tổ hợp dung sai elev tay ±2°, góc máng ±1° đều 0 cặp). NHƯNG kiểm chứng độc lập phát hiện 18 cặp xuyên THẬT ở vị trí trung gian (TG1–TG6) + trạng thái mặc định khi build đã kẹt (tay cất × vách trái 18,88 mm) + mọi đường transit đều kẹt → (b)+(d-mix) chỉ cứu được tư thế cuối, KHÔNG cứu được đường triển khai; Lệnh 05 dừng giữa chừng, phải nghiên cứu lại đường triển khai. LỆNH 06 ĐÃ THAY ĐƯỜNG TRIỂN KHAI BẰNG P8f\* (khung frame85 + giá cờ ray hẹp + khối bản lề Z 140–153 + đuôi B xẻ rãnh toàn chiều dài + giằng chẻ + STOW_UP + ổ S-D): SAT 0 cặp toàn đường (G1/G2). Định nghĩa maxDropMm sửa sang rơi vật lý (+5,5 mm): R1 rơi thật 11,8 mm (biên 2,0 mm); R2 đổi −40,0° → −39,0° ĐÃ ÁP DỤNG trong sim (Lệnh 06 §6.1 — rơi vật lý +3,3 mm). LỆNH 07 §2 + §12: tay rút 350 → 328,5 mm + điểm chờ (Y −169,2, Z 207,0) + máng B 107,0 mm (chốt sau quét roll test; ~103,7 mm nghiên cứu TRƯỢT) + góc đặt bộ (C) R1 −60,61° / R2 −41,85° / FIRE −59,01°; khe máng X 117–131 (MỞ-2) + chặn cứng yaw ±0,5°. Dự phòng (b)+(e)+(d-ngắn) vẫn còn A×Tay 4,22 mm — KHÔNG dùng khi chưa có lệnh ông chủ.',
  },
  {
    id: 'O-9',
    title: 'Lệnh 05 — trình tự cắm cờ LÁI-TRƯỚC-HẠ-SAU + các gate đo thật còn mở',
    detail:
      'Trình tự cũ (hạ cờ rồi mới lái) là KHÔNG THỂ: đáy cột Z=130 thấp hơn mặt núi Z≈160 tại điểm chờ Y=−188,5. Trình tự bắt buộc: cốc giữ cột CAO (đáy cột ≥165 mm) trong lúc tiếp cận + robot lái tiến 16 mm (tới Y=−204,5) rồi mới hạ cột xuống Z=130; sim lượt 4 +2 s (lái 148–150 s, hạ 150–152 s), R01 không đổi — LỆNH 06 §6.3 ĐÃ ĐƯA VÀO SIM (telemetry flagDriveMm + flagPoleBottomZMm). Chốt tiếp cận α=13° (đáy cột Z 170,2 mm) khi lái tới núi (Lệnh 06 §5.1). LỆNH 07 §5.2 ĐỔI TRÌNH TỰ: cắm cờ SỚM — mở 10–12 s → hạ D5 12–14 s → lái + cắm 14–30 s (bước lái 16 mm + hạ giữ nguyên, chỉ dời thời gian; bóng 30–162 s). ⛔ N-P0-19 DỪNG (Lệnh 07): rãnh đĩa B14 17×30 theo lệnh KHÔNG chứa được cột/ống ở điểm chờ mới (tay 328,5 mm) — đĩa va cột từ elev ≈ −8,5° tới WAIT; rãnh cần Y [−21,7..+11,6] (dài 33,3 mm), mở mép TRƯỚC — chờ nghiên cứu/hội đồng quyết lại, KHÔNG tự sửa lén. Còn CHƯA ĐO — phải đo thật: V-29 (vị trí + sâu lỗ cờ + góc tiếp cận vuông góc ±5° + tư thế sau cắm có khóa không), M-1 (lệch ngang bóng ở cửa ra khay, tiêu chí ≤±10 mm), D-1 (hệ số nảy e — quyết giới hạn maxDropMm 13,8/20,8), V-9 + M-m (stall S1/S2 + khối lượng tay), V-1/V-3 (mạch ThingBot, động cơ TT, tỉ số đai M3), bench vít tải B-1..B-5. Cấm cắt/in loạt tới khi đo xong.',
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
    rule: 'CHỈ xoay tháp khi tay dựng ≥66,4° (tư thế cất STOW_UP cũng ở +66,4° — Lệnh 06; cất cũ (45°, −59,0°) VOID, không còn là tư thế thu cho phép xoay). Xoay khi tay ở elev làm việc thấp ở góc 23,3°–66,7° hoặc 113,3°–156,7° làm cả 2 chiều bao hình >300 mm → VI PHẠM R01 (giữa 66,7°–113,3° là AN TOÀN). Ngưỡng elev thật là 58,3°; 66,4° là giá trị liên động trong code (giữ, biên 8,1° — 66,4° vốn là biên yaw của dải vi phạm cũ, không phải ngưỡng elev tính ra). Chuyển tư thế cất ↔ chờ phải TUẦN TỰ (Lệnh 06): nâng tay lên +66,4° ở yaw 45°, yaw ở +66,4°, hạ ở yaw 0° — KHÔNG yaw ở −59° (yaw ở −59° → Tay×Vách 57,58 mm). Cốc gimbal giữ bóng không rơi khi dựng tay.',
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
  {
    id: 'DR-6',
    title: 'Cắm cờ: LÁI TRƯỚC (cột giữ cao) rồi mới HẠ SAU (Lệnh 05)',
    rule: 'KHÔNG hạ cột cờ khi robot còn ở điểm chờ (cột ở Y=−183,9, đáy cột Z=170,2 với α=13°): đáy cột Z=130 thấp hơn mặt núi Z≈160 tại đó, cột sẽ cắm vào núi. Trình tự bắt buộc: (1) cốc giữ cột CAO — đáy cột ≥165 mm (cao hơn mặt núi 160 ít nhất 5 mm) — trong suốt lúc tiếp cận; (2) robot lái tiến thẳng 16 mm (vuông góc mép chân núi ±5°, lệch ngang ≤1,5 mm, ~2 s) từ Y=−183,9 tới Y≈−199,9, rồi hạ cột vào lỗ (tâm lỗ Y=−204,5 — chênh 4,6 mm vẫn trong lỗ Ø45; số lái CHÍNH XÁC tới tâm lỗ là 20,6 mm, chờ V-29 đo thật rồi chốt, sim giữ 16 mm theo Lệnh 06); (3) chỉ khi đã ở trên lỗ mới hạ cột thẳng xuống (đáy tới Z=130), cốc mở, tay rút. Sim kiểm tra: đáy cột ≥165 trong lúc lái; chỉ hạ khi ở trên lỗ. R01 không đổi (lái xe không đổi bao robot). LỆNH 07 §5.2: cắm cờ SỚM 10–30 s (mở 10–12 s → hạ D5 12–14 s → lái + cắm 14–30 s).',
  },
] as const;
