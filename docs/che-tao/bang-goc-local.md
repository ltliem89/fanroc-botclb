# BẢNG ĐỐI CHIẾU GỐC – LOCAL B01–B24 — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026 (Lệnh 08 §4, N-P1-22/N-P1-23). **Người lập:** Agent Xây dựng (Đội Bot 2).
- **Nguồn:** `src/data/robotSpec.ts` (gốc `assembledCenter` từng mảnh) + `src/three/buildRobot.ts` (local từng chi tiết trong nhóm) + `src/data/thingbotSpecs.ts`.

## 0. Quy ước tọa độ (bắt buộc — mọi local phải theo đúng công thức này)

- Tọa độ spec: **X 0–280, Y 0–280 (Y=0 là mặt trước), Z = cao so với sàn**.
- Three.js: `x = X−140, y = Z, z = Y−140` (`specToThree`).
- Trong nhóm của một mảnh, mesh local `(lx, ly, lz) = (X−Xc, Z−Zc, Y−Yc)`, với `(Xc, Yc, Zc) = assembledCenter` của mảnh đó.
- **Mẫu lỗi đã gặp (N-P1-22/N-P1-23):** local z bị tính theo `Y−140` thay vì `Y−Yc` — tức "double-count" gốc Y: ví dụ B15 (Yc=10) dùng `z = Y−140` làm mọi chi tiết lệch **−130 mm** theo Y; B22 (Yc=208) dùng `z = Y−140` làm bánh lệch **+68 mm** theo Y. Kiểm tra bằng probe vị trí thế giới (xem §3): local đúng ⇔ vị trí thế giới = spec đúng.

## 1. Bảng đối chiếu (gốc + công thức local + trạng thái kiểm tra)

| Mã | Chi tiết | `assembledCenter` (spec X, Y, Z) | Công thức local đúng | Trạng thái |
|---|---|---|---|---|
| B01 | Tấm đáy khung thân | (140, 140, 15) | lx = X−140; ly = Z−15; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B02 | 4 vách (khung frame85 + tấm đặc) | (140, 140, 235) | lx = X−140; ly = Z−235; lz = Y−140 | ✅ ĐÃ KIỂM — đúng (dải bậc thang Lệnh 08: đoạn giữa X 116–164 Z 15–17, 2 đoạn bên Z 15–70 — probe thế giới khớp) |
| B03 | Tấm nóc / sàn đỡ tháp + khay | (140, 140, 440) | lx = X−140; ly = Z−440; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B04 | Ống vít tải | (28, 140, 150) | lx = X−28; ly = Z−150; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B05 | Vít tải | (28, 140, 150) | lx = X−28; ly = Z−150; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B06 | Ổ đỡ trục vít | (28, 140, 150) | lx = X−28; ly = Z−150; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B07 | Scoop hút hông + con lăn | (14, 140, 25) | lx = X−14; ly = Z−25; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B08 | Cửa vào / cửa xả vít tải | (28, 140, 25) | lx = X−28; ly = Z−25; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B09 | Máng trượt gập + khay chờ | (90, 140, 310) | lx = X−90; ly = Z−310; lz = Y−140 | ✅ ĐÃ KIỂM — đúng (chutePivot local (50,−15,−60) → spec (140, 80, 295) = pivot A, khớp; dải máng X 80–117/131–149/163–200 probe khớp) |
| B10 | Nắp lật phân luồng S4 | (90, 140, 300) | lx = X−90; ly = Z−300; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B11 | Giá cảm biến TCS3200 | (60, 140, 320) | lx = X−60; ly = Z−320; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B12 | Đế tháp xoay (slew S1) + cột | (140, 140, 240) | lx = X−140; ly = Z−240; lz = Y−140 | ✅ ĐÃ KIỂM — đúng (cột 177 mm, Z 150–327, probe khớp — Lệnh 08) |
| B13 | Tay 1 bậc 328,5 mm | (75, 75, 172) | **Nhóm động:** gốc nhóm = trục tháp (theo thiết kế, KHÔNG phải `assembledCenter` tĩnh); rail/boss/giằng tính theo trục tay | ✅ ĐÃ KIỂM — đúng theo thiết kế (gốc động; boss trục Ø44 tại gốc, boss đầu Ø28 tại aZ −328,5, giằng 4×8×80 tại aZ −150) |
| B14 | Cốc nhả S3 | (10, 10, 30) | **Nhóm động:** gốc nhóm = tâm cốc (theo thiết kế); rãnh đĩa (B) tính theo tâm cốc | ✅ ĐÃ KIỂM — đúng theo thiết kế (gốc động; rãnh (B) 17×35,6 mở mép TRƯỚC, probe STOW_UP (−93,0, 616,0, −93,0) khớp) |
| B15 | Giá giữ cờ | (140, 10, 230) | **lz = Y−10** (lx = X−140; ly = Z−230) | ✅ **ĐÃ SỬA Lệnh 08 §4 (N-P1-22)** — trụ local z +0 → Y 10; khối −10 → Y 0; chốt −20 → Y −10; flagArmPivot −20 → Y −10 (giữ). Gốc `assembledCenter` vốn đã đúng, lỗi chỉ ở local (cũ: z = Y−140 → lệch −130 mm). Probe thế giới 02/12/2026 khớp bảng §4 Lệnh 08. ⚠️ SVG `B15-gia-co-gap.svg` vẽ theo gốc cũ — **KHÔNG CẮT THEO**, vẽ lại sau |
| B16 | Cột cờ + ống lót S-D | (140, −10, 230) | lx = X−140; ly = Z−230; lz = Y+10 | ✅ ĐÃ KIỂM — đúng (ống lót local y −65 đúng; cột cờ ở điểm chờ (Y −169,2, Z 207,0)) |
| B17 | Móc leo | (140, 260, 430) | lx = X−140; ly = Z−430; lz = Y−260 | ⚠️ **CHƯA KIỂM KỸ — nhánh leo HOÃN, chỉ sơ đồ** (thân móc local z 0..230 khớp Yc=260; không dùng trong đợt này — để nguyên, không sửa) |
| B18 | Tời vít vô tận M4 | (140, 140, 420) | lx = X−140; ly = Z−420; lz = Y−140 | ⚠️ **CHƯA KIỂM KỸ — nhánh leo HOÃN, chỉ sơ đồ** (không dùng trong đợt này — để nguyên, không sửa) |
| B19 | Cáp / ròng rọc tời | (140, 200, 450) | lx = X−140; ly = Z−450; lz = Y−200 | ✅ ĐÃ KIỂM — đúng (theo thiết kế sơ đồ) |
| B20 | Gá mạch ThingBot | (140, 215, 178) | lx = X−140; ly = Z−178; lz = Y−215 | ✅ ĐÃ KIỂM — đúng |
| B21 | Khay pin 2 cell 18650 | (140, 230, 56) | lx = X−140; ly = Z−56; lz = Y−230 | ✅ ĐÃ KIỂM — đúng (cell ±11 khớp Yc=230) |
| B22 | Gá động cơ TT + bánh xe | (140, 208, 32) | **lz = Y−208; ly = Z−32** (lx = X−140) | ✅ **ĐÃ SỬA Lệnh 08 §4 (N-P1-23)** — bánh ∓120/+0,5/+0 → (X 20/260, Y 208, Z 32,5); M1/M2 ∓84/0/+0 → (X 56/224, Y 208, Z 32); thụ động trước (0,−23,−168) → (X 140, Y 40, Z 9); thụ động sau (0,−23,+32) → (X 140, Y 240, Z 9). Gốc `assembledCenter` vốn đã đúng, lỗi chỉ ở local (cũ: bánh ở Y 276, chìm dưới sàn 9,5 mm). Probe thế giới 02/12/2026 khớp bảng §4 Lệnh 08 |
| B23 | Đai + puli | (20, 140, 150) | lx = X−20; ly = Z−150; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |
| B24 | Servo S1/S5 + đĩa cam | (140, 140, 300) | lx = X−140; ly = Z−300; lz = Y−140 | ✅ ĐÃ KIỂM — đúng |

## 2. Kết quả quét mẫu lỗi (Lệnh 08, 02/12/2026)

- **Chỉ B15 và B22 sai** (cùng mẫu lỗi: local z tính theo `Y−140` thay vì `Y−Yc`).
- Đã quét lại toàn bộ B01–B24: B01–B14, B16, B19–B21, B23, B24 đều đúng; B17/B18 chỉ là sơ đồ nhánh leo hoãn (không sửa, không dùng).
- **B13/B14/B16 là nhóm động theo thiết kế** (gốc nhóm không phải `assembledCenter` tĩnh): B13 gốc = trục tháp; B14 gốc = tâm cốc; B16 ống lót local y −65 đúng. Không được "sửa" chúng về `assembledCenter`.

## 3. Probe vị trí thế giới (02/12/2026, bundle esbuild trong `/tmp`, không để lại file trong repo)

| Chi tiết | Vị trí thế giới đo được (spec) | Đúng theo Lệnh 08 §4 |
|---|---|---|
| B15 trụ (×2) | (X 90/190, Y 10, Z 70) | ✅ Y 10 |
| B15 khối bản lề (×2) | (X 90/190, Y 0, Z 146,5) | ✅ Y 0 |
| B15 chốt Ø3 (×2) | (X 90/190, Y −10, Z 150) | ✅ Y −10 |
| B15 tay cờ (×2, gập) | (X 90/190, Y −10, Z 239,3) | ✅ pivot Y −10 |
| B22 bánh trái / phải | (X 20/260, Y 208, Z 32,5) | ✅ |
| B22 M1 / M2 | (X 56/224, Y 208, Z 32) | ✅ |
| B22 thụ động trước / sau | (X 140, Y 40/240, Z 9) | ✅ |
| B12 cột tháp | r26/30, cao 177 mm, Z 150–327 | ✅ |
| B02 dải bậc thang | trái X 76–116 Z 15–70; giữa X 116–164 Z 15–17; phải X 164–204 Z 15–70 | ✅ |
| B09 dải máng | X 80–117 / 131–149 / 163–200 (khe 117–131 / 149–163) | ✅ |
| B14 cốc (STOW_UP) | three (−93,0, 616,0, −93,0) | ✅ |

## 4. Quy tắc cho mọi lần sửa sau này

1. **Mọi local mới phải viết theo công thức §0** (`lx = X−Xc; ly = Z−Zc; lz = Y−Yc`) — không dùng `Y−140` trừ khi Yc đúng bằng 140.
2. **Sau mỗi lần đổi gốc/local: probe vị trí thế giới** (bundle esbuild trong `/tmp`, in vị trí spec của từng chi tiết) trước khi báo xong.
3. Nhóm động (B13/B14/B16) giữ nguyên tắc gốc theo thiết kế — ghi rõ trong bảng, không "chuẩn hóa" về `assembledCenter`.
4. B17/B18 (nhánh leo hoãn) không sửa cho tới khi ông chủ quyết quay lại leo.
