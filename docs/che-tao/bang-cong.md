# BẢNG CỔNG — BOT 2 / MẪU B (4 TT + 5 servo)

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **LỆNH 03 (02/12/2026) — NHÁNH HOÃN LEO ĐÃ CHỐT (ông chủ quyết):** Bot 2 lấy **220đ** (×1,00), không leo đợt này; M4 **bỏ trống** (xem M4 dưới đây); móc/tời **CHƯA CHỨNG MINH**.
- **Đồng bộ Lệnh 03 (02/12/2026, kiểm chứng độc lập vòng Lệnh 03):** `src/data/robotSpec.ts` (`PORT_BUDGET_ROWS`) + `src/data/thingbotSpecs.ts` (`PORTS`, `TURRET.servoS1Type`). Loại servo S1 trong code Lệnh 03 vẫn là **CHƯA CHỐT**; S2 MG996R 180° (stall datasheet 9,4 kg·cm — chưa đo V-9); S3/S4 SG90; S5 dự phòng trống.
- **Đồng bộ Lệnh 06 (02/12/2026, P8f\*):** S5 làm **bộ nhân cam 4 nấc** (chỉ kéo chốt nhả, ~0,03 kg·cm) là phương án **KHUYẾN NGHỊ nhưng CHỜ QUYẾT ĐỊNH** (xem hàng S5 dưới đây); S5 kéo trực tiếp cờ **BỊ BÁC** (cần 0,85 > 0,72 kg·cm); liên động DR-3 mới — tháp CHỈ xoay khi tay dựng **≥66,4°** (tư thế cất cũ −59,0° VOID — xem L1); beltRatioM3=**1,25** nối vào code (vít 150 rpm, 2,67 s/bóng — xem M3). **Đồng bộ Lệnh 07 (02/12/2026):** S5 **ĐÃ DUYỆT 19:11 (ông chủ) — ĐƯỢC CHẾ TẠO** (đĩa cam Ø45×3 PETG, 4 nấc cách 45°; gá deck (200, 60, 440); 4 chốt nhả kéo bằng cáp ~306/158/183/306 mm ƯỚC LƯỢNG + 3 lò xo xoắn 1,47/0,52/0,32 kg·cm — xem hàng S5); tay S2 rút 350 → **328,5 mm** (mô-men ngang xấu nhất mang cờ 7,49 → 7,03 kg·cm; mang bóng 5,52 → 5,18 kg·cm — vẫn VƯỢT 3,76 kg·cm, S2 vẫn cần giảm tốc ≥2:1, CHƯA CHỐT).
- **Nguồn:** `concepts_3_mau.md` §B.4 + §0 + §7.2; `docs/lenh-cai-tien-02.md` §2.6 + §4.5; luật V4 (RE01–RE05, RC01, RC04).
- **Giới hạn luật:** tối đa **4 động cơ TT + 5 servo**; 1 mạch ThingBot; 1 tay PS2; đúng 2 cell 18650; cấm camera/AI/Bluetooth/Wi-Fi/điện thoại. Không tự thêm cổng, cảm biến hay công tắc khi chưa họp — mọi thay đổi linh kiện điện tử phải báo BTC phê duyệt (RE05).

## 1. Bảng cổng động cơ TT (3/4 đang dùng + M4 bỏ trống do hoãn leo)

| Cổng | Thiết bị | Nhiệm vụ | Ghi chú |
|---|---|---|---|
| M1 | Động cơ TT — bánh trái | Chạy | TT 1:48 (theo KIT ThingBot — nội dung KIT chưa xác minh); kích thước thật + stall + RPM có tải: **chưa đo — phải đo thật** (V-3) |
| M2 | Động cơ TT — bánh phải | Chạy | Như M1. Bánh nhựa (cấm bánh gai cứng/bám cao — RC01). Vị trí bánh theo Y chưa đo (S-P2-02); bán kính quay đầu chưa đo (S-P2-03) |
| M3 | Động cơ TT — con lăn hút + vít tải đứng | Hút + truyền (CHUNG qua dây đai, đồng bộ nhịp cấp–nâng) | Đai chung giải phóng đúng 1 cổng TT (M4 dành cho tời leo); khóa nhịp hút–nâng thành một tốc độ duy nhất nên bóng vào vít cách nhịp, giảm nguy cơ 2 bóng chui cùng lúc. Giá phải trả: không chỉnh độc lập tốc độ hút và vít. **Tỉ số truyền đai B23: 1,25:1 (Lệnh 06 §6.1 — beltRatioM3=1,25 nối vào code; vít 150 rpm, 2,67 s/bóng)** — đo tốc độ vít có tải thật K-B2 để xác nhận (cần ≥133,3 rpm để ≤3 s/bóng; nếu vít có tải <133 rpm thì báo lại đội ý tưởng, không tự sửa tỉ số) |
| M4 | Động cơ TT — tời leo (vít vô tận) | **NHÁNH HOÃN LEO ĐÃ CHỐT (Lệnh 03): M4 BỎ TRỐNG trong đợt này** — không giao việc khác khi chưa họp. Tời leo **CHƯA CHỨNG MINH** (thông số ren chưa đo — F-B0; cửa sổ lực–tốc độ không có nghiệm — G-P0-01; xem `bang-r01.md` §5). Chỉ dùng lại M4 cho tời khi T4 ĐẠT **và** ông chủ quyết quay lại leo. Lưu ý đồng bộ: `robotSpec.ts:1133` (PORTS M4) trong code Lệnh 03 vẫn ghi `status: 'Đang dùng'` — agent xây dựng sửa thành bỏ trống ở Lệnh 04 (kiểm chứng §5 P2-4); hồ sơ ghi theo quyết định Lệnh 03 (BỎ TRỐNG) |

## 2. Bảng cổng servo (5/5 — 4 đã gán + S5 dự phòng)

| Cổng | Thiết bị | Loại | Nhiệm vụ | Góc / hành trình | Ghi chú |
|---|---|---|---|---|---|
| S1 | Tháp xoay (slew) | **CHƯA CHỐT — code cuối vẫn ghi "CHƯA CHỐT: 180° hay 360° hay bánh răng 2:1"** (`thingbotSpecs.ts` `servoS1Type`; `robotSpec.ts` `PORT_BUDGET_ROWS` S1 = "CHƯA CHỐT") | Xoay tháp ±180° | ±180° (tổng 360°) theo §B.3/B.4 | **Vấn đề (§2.6 Lệnh 02):** servo positional 180° chỉ cho tổng 180° (±90°) — mà ±90° là ĐỦ cho nhu cầu thực (khay trái −90° → khu phải +90° = 180° tổng). Nếu brief giữ ±180° thì S1 phải là servo 360° liên tục hoặc bánh răng 2:1 (giảm nửa mô-men — tính lại mô-men tháp). **Agent xây dựng chốt loại S1 sau khi tính lại, ghi loại + tỉ số truyền vào đây và vào BOM.** Kích thước thật + stall thật: **chưa đo** (V-9: stall MG996R ≥9,4 kg·cm ghi số thật; nếu <9,4 thì tính lại mô-men tháp + tay) |
| S2 | Tay 1 bậc tự do | MG996R (180°) | Nâng/hạ tay | 0–85° so với phương ngang | Tay 328,5 mm (Lệnh 07 §2 — cũ ~350 mm VOID); tay hiệu dụng ≤340 mm nếu tháp ở tâm thân — ĐÃ THỎA (328,5 mm). Mô-men ngang ước tính ~5,18 kg·cm (mang bóng) / ~7,03 kg·cm (mang cờ) **VƯỢT 3,76 kg·cm (40% stall MG996R datasheet 9,4 kg·cm)** — S2 **nhiều khả năng cần giảm tốc ≥2:1, CHƯA CHỐT** (chờ V-9 đo stall thật + M-m cân tay/cốc thật rồi mới chốt tỉ số; không tự đổi servo — RE05). Khối lượng tay + cốc: **chưa đo — phải đo thật** (cân thật, T3). Ở tư thế làm việc bộ (C) −41,9°…−60,6° (cos 0,49–0,74) mô-men còn ~3,4–5,2 kg·cm — vẫn sát/vượt giới hạn. Mô-men tháp + tay **không tính được** nếu thiếu: loại S1, khối lượng tay + tháp, cao độ trục tháp, tọa độ khay (G-P1-05) — tính theo **tải làm việc, không theo stall** |
| S3 | Cốc nhả | SG90 (180°) | Mở/đóng cốc nhả Ø~60 mm | Mở/đóng | Chỉ nhả bóng, không chịu tải nâng. **Gắn cứng hay gimbal: phải ghi rõ** (F-B3 — xem `danh-muc-stl.md` B14). Cao độ thả ≤30 mm trên đáy rãnh (đặt, không thả rơi) |
| S4 | Nắp lật khay chờ | SG90 (180°) | Phân luồng cam/xanh | Gạt 2 vị trí | Gạt theo kết quả đọc TCS3200; nếu đọc lỗi thì **mặc định gạt sang ngăn cam** (sai vị trí −3đ còn hơn kẹt chuỗi — R-B2) |
| S5 | **BỘ NHÂN CAM 4 NẤC — ĐÃ DUYỆT 19:11 (Lệnh 07 §4)** | SG90 | Kéo 4 chốt nhả qua đĩa cam Ø45×3 | 4 nấc cam cách 45° (cờ → máng A → máng B → chốt tiếp cận), tổng 180° | **ĐÃ DUYỆT — ĐƯỢC CHẾ TẠO:** đĩa cam Ø45×3 PETG + gá S5 60×60×5 tại (200, 60, 440) + 4 chốt nhả kéo bằng cáp (~306/158/183/306 mm — **ƯỚC LƯỢNG, đo lại trên mô hình trước khi cắt cáp**) + 3 lò xo xoắn (cờ d=1,1 → 1,47; máng A d=0,85 → 0,52; máng B d=0,75 → 0,32 kg·cm). S5 chỉ kéo chốt (~0,03–0,115 kg·cm, biên 6–24× so với stall SG90 0,72 kg·cm). S5 kéo trực tiếp cờ **BỊ BÁC** (cần 0,85 kg·cm > 0,72 kg·cm). **Báo BTC theo RE05 lúc nộp.** Thử cam C-6/C-7 (20/20 mỗi nấc) sau khi lắp |

**Tổng cổng:** TT 4/4 (M4 **bỏ trống trong nhánh hoãn leo** — Lệnh 03), servo 5/5 (S1–S2 MG996R — S1 chờ chốt loại; S3–S4 SG90; S5 SG90 **bộ nhân cam 4 nấc ĐÃ DUYỆT — Lệnh 07 §4, 19:11**). **Không còn cổng trống (M4 trống do hoãn leo — không tự giao việc khác).**

## 3. Cảm biến + tín hiệu (không chiếm cổng TT/servo)

| Kênh | Thiết bị | Nối vào | Ghi chú |
|---|---|---|---|
| TCS3200 (GY-31) | Cảm biến màu ở cửa ra vít tải (B11) | Chân IO trên mạch ThingBot — **số chân cụ thể chưa ghi trong brief §B; chờ đo mạch thật (V-1)** | Điểm đọc phải là điểm bóng DỪNG thật trong khay; thử cả khi vít tải đang chạy (K-B3: đúng ≥9/10 mỗi màu). Nếu trượt thì thêm cửa dừng ở cửa ra (như Mẫu A) — không đọc trên bóng đang bị vít đẩy. **Không tự thêm cảm biến/công tắc khác** (RE05) |
| Tay PS2 | Tay điều khiển PS2 (theo KIT) | Mạch ThingBot | 1 tay PS2 duy nhất; lái bằng tay PS2 + kỷ luật lái (liên động dừng vít khi khay đầy bằng kỷ luật lái + cữ cơ khí — đã hết cổng servo, không thêm cảm biến tự ý) |

## 4. Liên động bắt buộc (ghi vào code điều khiển — việc của agent xây dựng, hồ sơ ghi yêu cầu)

| # | Liên động | Vì sao |
|---|---|---|
| L1 | **Tháp S1 chỉ xoay khi tay S2 đã dựng ≥66,4°** — LIÊN ĐỘNG DR-3 BẮT BUỘC (Lệnh 06 — tư thế cất cũ (elev −59,0°, yaw 45°) **VOID**: xoay ở −59,0° → Tay×Vách 57,58 mm) | Xoay ở hai dải 25°–65° + 115°–155° khi tay vươn ngang = vi phạm R01 cả 2 chiều >300 mm (S-P0-05, Lệnh 07, tay 328,5 mm, audit TS bước 1°: 82/181 mẫu; dải cũ 23,3°–66,7° + 113,3°–156,7° tay 350 mm VOID); giữa 65°–115° là AN TOÀN (quét trong code `buildRobot.ts`; elev 66,4° = 0 vi phạm). "Thu" KHÔNG có nghĩa elev ≤ −50° chung chung (ở −50° cửa sổ vi phạm vẫn rộng 38°–142°). **Giải pháp giữ bóng khi dựng tay: cốc gimbal tự giữ thăng bằng (đã chốt trong code — `TURRET.cupMount: 'gimbal'`)**; nếu dùng thêm nắp giữ bóng thì nắp phải mở được trước khi thả — không ghi "lái cẩn thận" thay cho thiết kế |
| L2 | **S3 chỉ mở cốc khi tay đã hạ tới cao độ thả ≤30 mm trên đáy rãnh** | Thả rơi từ cao → bóng nảy ra khỏi rãnh (G-P2-03) |
| L3 | **S4 mặc định gạt sang ngăn cam khi TCS3200 đọc lỗi/không chắc chắn** | Sai vị trí −3đ còn hơn kẹt chuỗi (R-B2) |
| L4 | **Vít tải M3 dừng khi khay chờ đầy (2 bóng)** — bằng kỷ luật lái + cữ cơ khí — **VÀ cửa dừng T8 bắt buộc (Lệnh 03): cửa dừng ở cửa ra HOẶC giữ bóng khi dừng** | Khay chỉ chứa 2 bóng; **lưu ý F-B1:** dừng vít giữa chừng có thể làm bóng tụt (gia tốc lăn ngược 1,93 m/s²) — phải thử T8 (dừng 10 s, **0 bóng tụt quá 45 mm** = 1 bước vít, + ≤3 s/bóng); nếu tụt thì **thêm cửa dừng ở cửa ra** (như Mẫu A) hoặc chạy vít liên tục, không dừng khi có bóng trong ống. Yêu cầu cửa dừng ghi vào `ban-ve-laser.md` (B08) + điểm kiểm tra B-THU-05 trong `mo-phong-180s.md` |
| L5 | **M4 tời leo chỉ chạy khi móc đã bám chắc thanh + robot ở Khu Đất** | Leo bắt đầu từ Khu Đất, đi sang Khu Nước (P13); không leo lên núi (P12). **KHÔNG ÁP DỤNG trong nhánh hoãn leo (Lệnh 03 — M4 bỏ trống); chỉ áp dụng nếu quay lại leo sau T4 ĐẠT + ông chủ quyết lại** |

## 5. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-8 KIỂM ĐƯỢC | **CHƯA QUA (một phần)** | Bảng cổng đủ 4 TT + 5 servo, ghi rõ S5 dự phòng trống + M4 bỏ trống do hoãn leo (Lệnh 03); liên động L1–L5 đã cập nhật DR-3 (hai dải vi phạm 25°–65° + 115°–155°, Lệnh 07; giữa 65°–115° an toàn) + cửa dừng T8 (L4); nhưng **loại servo S1 chưa chốt** (code cuối vẫn "CHƯA CHỐT"), chân IO của TCS3200 chưa ghi, stall thật servo/TT chưa đo (V-3/V-9), tỉ số giảm tốc S2 chưa chốt (chờ V-9 + M-m). Bảng tự kiểm tra 24 mục (phụ lục luật V4) chưa lập — chờ Studio giao mô hình vòng 2 |
| CG-1 LUẬT | QUA | Đúng giới hạn 4 TT + 5 servo; 1 ThingBot; 2 cell 18650; RE05 được viện dẫn |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | V-3/V-9 chưa đo; tỉ số đai M3 chưa đo |
