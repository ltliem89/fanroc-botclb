# Báo Cáo Kiểm Định Bot 1 — Mẫu A (FANROC 2026–2027 · CYAN FLAMES · Luật V4)

- **Tỷ lệ 3D chuẩn**: 1 Three.js unit = 1.0 mm
- **Tổng số mảnh ghép**: 23 mảnh (12 CHỐT + 11 CHƯA ĐO)
- **Tổng các món BOM đã có giá thật**: 3.958.000 ₫ (CHƯA CHỐT tổng tuyệt đối — còn món chưa có giá)
- **Mô phỏng 180 s**: điểm robot 90/110đ, 8/12 bóng đã đặt, cờ đã cắm (R1 KHÔNG TỚI — tay 300 mm, điểm đích cách vai 316,8 mm — nên 4 bóng R1 không được cộng điểm; tổng thật 90đ)

## 0. MÂU THUẪN CẦN QUYẾT — Mâu thuẫn: băng 420 mm @ 35° không vừa hộp cất 300×300
- Bao nhỏ nhất khi đặt băng chéo 45° vẫn ≈328 mm > hộp cất 300 mm.
- (a) Rút băng ≤300 mm @ 35° → nâng 172 mm, khay hạ Z~212 (sửa §A.3, kiểm tra lại tầm với tay).
- (b) Băng 45°, dài ~339 mm → vẫn nâng 240 mm, khay giữ Z~280; thử lại K-A2 ở 45°.
- (c) Băng 2 tầng — không có trong brief, cần thiết kế mới.

## 1. Kiểm định tỷ lệ 1:1 mm (3 phép đo trực tiếp trên Box3 Three.js)
- **Chiều dài khung (A01)**: kỳ vọng `280` · đo thực tế `280` → **ĐẠT**
- **Bóng thi đấu Ø**: kỳ vọng `40` · đo thực tế `40` → **ĐẠT**
- **Độ dày Formex (A01)**: kỳ vọng `10` · đo thực tế `10` → **ĐẠT**

## 2. Kết quả quét va chạm OBB–SAT theo từng mesh (lắp ráp + phân rã 25/50/75%)
- **Phân rã 0%**: kiểm 253 cặp mảnh → **CẦN SỬA** (A01 ↔ C01 (28.5 mm); A01 ↔ C03 (1.6 mm); A01 ↔ C04 (4.8 mm); A02 ↔ E01 (0.1 mm); B01 ↔ C01 (30 mm); B01 ↔ C02 (29.3 mm); B01 ↔ C03 (30 mm); B01 ↔ C05 (31.7 mm); B02 ↔ C01 (5 mm); B02 ↔ C02 (4.3 mm); B02 ↔ C03 (5 mm); B02 ↔ C04 (9 mm); C01 ↔ D01 (2.1 mm); C01 ↔ G01 (24 mm); C02 ↔ C03 (0.3 mm); C02 ↔ C05 (6 mm); C02 ↔ D01 (10.5 mm); C02 ↔ D02 (5.5 mm); C02 ↔ D03 (1.3 mm); C05 ↔ G01 (1.6 mm); E04 ↔ F01 (3 mm))
- **Phân rã 25%**: kiểm 253 cặp mảnh → **CẦN SỬA** (A01 ↔ C01 (3.9 mm); A01 ↔ C03 (11 mm); A02 ↔ D03 (2 mm); A02 ↔ E01 (7.6 mm); B01 ↔ C01 (15 mm); B01 ↔ C03 (21.4 mm); B01 ↔ C04 (14 mm); B01 ↔ C05 (36.2 mm); B02 ↔ C03 (11 mm); C01 ↔ D01 (2.1 mm); C01 ↔ D02 (0.5 mm); C01 ↔ D03 (1.9 mm); C01 ↔ G01 (30.1 mm); C02 ↔ C04 (12.5 mm); C02 ↔ D01 (15.8 mm); C02 ↔ D02 (6.6 mm); C02 ↔ D03 (3 mm); C03 ↔ C05 (2 mm); C04 ↔ C05 (9.2 mm))
- **Phân rã 50%**: kiểm 253 cặp mảnh → **CẦN SỬA** (A02 ↔ D03 (5 mm); A02 ↔ E01 (15.1 mm); B01 ↔ C03 (6.4 mm); B01 ↔ C04 (16.6 mm); B01 ↔ C05 (35.2 mm); B02 ↔ C03 (1.4 mm); C01 ↔ D01 (2.1 mm); C01 ↔ D02 (3 mm); C01 ↔ D03 (4.3 mm); C01 ↔ G01 (29.3 mm); C02 ↔ D01 (15.8 mm); C02 ↔ D02 (5.7 mm); C02 ↔ D03 (10.3 mm); C03 ↔ C05 (9 mm); C04 ↔ C05 (1.7 mm))
- **Phân rã 75%**: kiểm 253 cặp mảnh → **CẦN SỬA** (A02 ↔ C02 (5 mm); A02 ↔ D03 (8 mm); A02 ↔ E01 (22.6 mm); B01 ↔ C04 (4.3 mm); B01 ↔ C05 (27.7 mm); C01 ↔ D01 (2.1 mm); C01 ↔ D02 (5.4 mm); C01 ↔ D03 (6.8 mm); C01 ↔ G01 (23.6 mm); C02 ↔ D01 (27.7 mm); C02 ↔ D02 (7.2 mm); C02 ↔ D03 (21.2 mm); C04 ↔ D03 (1 mm))

## 3. Đo bao hình R01 trên mô hình 3D (mọi tư thế)
- **Thu gọn (cất)**: X 485.6 × Y 282 × Z 464.3 mm (X -266.6…219)
- **Cắm cờ**: X 701.1 × Y 282 × Z 333 mm (X -266.6…434.5)
- **Đặt bóng R1**: X 536.7 × Y 282 × Z 333 mm (X -266.6…270.1)
- **Đặt bóng R2**: X 576.6 × Y 282 × Z 333 mm (X -266.6…310)
- **Đặt bóng R3**: X 606.6 × Y 282 × Z 333 mm (X -266.6…340)

## 4. Bảng kiểm R01 (số brief + số đo trên mô hình + verdict)
- **Thu gọn (cất) — Dài X (trước–sau)**: brief `≤295 mm`, mô hình đo `485.6 mm`, giới hạn 300 mm → **KHÔNG ĐẠT** (Mép ngoài bánh xe / đầu tay gập / đầu cờ / puli băng sau (datum xấu nhất))
- **Thu gọn (cất) — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `485.6 mm`, giới hạn 300 mm → **KHÔNG ĐẠT** (Puli băng sau (X=−266,6) → mép lá cờ (X=+219,0))
- **Thu gọn (cất) — Rộng Y**: brief `280 mm`, mô hình đo `282 mm`, giới hạn 300 mm → **ĐẠT** (Mép ngoài 2 vành bánh xe (Y ±141))
- **Thu gọn (cất) — Cao Z**: brief `≤~650 mm`, mô hình đo `464.3 mm`, giới hạn 850 mm → **ĐẠT** (Khuỷu tay khi gập Z 464,3 (đầu cờ Z 440))
- **Cắm cờ — Dài X (mặt sau → lỗ cờ)**: brief `484,5 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm lỗ cờ (lỗ cách mép chân núi 204,5 mm — CAD TiFa))
- **Cắm cờ — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `701.1 mm`, giới hạn 500 mm → **KHÔNG ĐẠT** (Puli băng sau (X=−266,6) → mép lá cờ (X=+434,5))
- **Đặt bóng R3 — Dài X (mặt sau → tâm bóng)**: brief `~470 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm bóng R3 (X=330, Z=130))
- **Đặt bóng R3 — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `606.6 mm`, giới hạn 500 mm → **KHÔNG ĐẠT** (Puli băng sau (X=−266,6) → kẹp tại R3 (X≈+340))
- **Đặt bóng R2 — Dài X (mặt sau → tâm bóng)**: brief `~440 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm bóng R2 (X=300, Z=100))
- **Đặt bóng R2 — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `576.6 mm`, giới hạn 500 mm → **KHÔNG ĐẠT** (Puli băng sau (X=−266,6) → kẹp tại R2 (X≈+310))
- **Đặt bóng R1 — Dài X (mặt sau → tâm bóng)**: brief `~410 mm`, mô hình đo `—`, giới hạn 500 mm → **ĐẠT** (Mặt sau robot → tâm bóng R1 (X=270, Z=25))
- **Đặt bóng R1 — Dài X — datum XẤU NHẤT THẬT**: brief `— mm`, mô hình đo `536.7 mm`, giới hạn 500 mm → **KHÔNG ĐẠT** (Puli băng sau (X=−266,6) → kẹp tại R1 (X≈+270))

## 5. Ngân sách cổng ThingBot (4/4 TT · 5/5 servo — dùng hết)
- **M1**: Động cơ TT — trái — Chạy (Bánh trái H01)
- **M2**: Động cơ TT — phải — Chạy (Bánh phải H01)
- **M3**: Động cơ TT — con lăn hút — Hút bóng phía trước (Con lăn B01, quay liên tục khi hút)
- **M4**: Động cơ TT — băng tải — Truyền bóng lên khay (Băng C01; DỪNG khi khay đầy (liên động dừng-khi-đầy: kỷ luật lái + cữ cơ khí))
- **S1**: MG996R — vai — Nâng/hạ tay (0–120°; stall 9,4 kg·cm @ 6 V (số datasheet — đo thật V-9))
- **S2**: MG996R — khuỷu — Duỗi/gập tay (0–135°)
- **S3**: SG90 — kẹp — Đóng/mở kẹp (Chỉ kẹp, không chịu tải nâng; mở ≥40 mm, khép tới Ø10)
- **S4**: Servo — cửa phân luồng — Gạt cam/xanh sau khi đọc (Xoay ~45°; đọc không chắc → mặc định cam)
- **S5**: Servo — cửa đọc — Chặn/mở bóng tại vị trí đọc (Đóng/mở 90°; bóng dừng ~0,5 s rồi TCS3200 đọc)

## 6. Danh sách file STL PETG đã xuất (9 file)
- `stl/B1_A04.stl` — Thanh giằng góc (4 góc) (SL 4, 48 tam giác)
- `stl/B1_B01.stl` — Con lăn hút (SL 1, 192 tam giác)
- `stl/B1_C03.stl` — Puli chủ động + bị động + trục băng (SL 1, 272 tam giác)
- `stl/B1_D02.stl` — Cửa đọc S5 + gá TCS3200 (SL 1, 64 tam giác)
- `stl/B1_E03.stl` — Kẹp 2 ngón S3 (SL 1, 76 tam giác)
- `stl/B1_E04.stl` — Đế vai + gá servo S1/S2 (SL 1, 36 tam giác)
- `stl/B1_G01.stl` — Mạch ThingBot + gá trượt (SL 1, 152 tam giác)
- `stl/B1_G02.stl` — Pin 2S (2 cell 18650) + khay pin (SL 1, 140 tam giác)
- `stl/B1_H01.stl` — Bánh xe dẫn động + động cơ TT + gá TT (×2) (SL 2, 408 tam giác)

## 7. Phép đo / phép thử phải làm trước khi cắt (CG-2)
- **V-29 — Lỗ cờ núi thật**: CHƯA ĐO — CHẶN (chặn: E01, E02, F01, vị trí vai s, tư thế cờ 484,5 mm)
- **V-1 — Kích thước mạch ThingBot thật**: CHƯA ĐO (chặn: G01)
- **V-3 — Kích thước TT thật**: CHƯA ĐO (chặn: H01, C03)
- **V-9 — Stall + kích thước servo thật**: CHƯA ĐO (chặn: E03, E04, D02, D03)
- **M-m — Cân tay + robot thật**: CHƯA ĐO — CHẶN (chặn: E01, E02, E03, G01, G02)
- **M-μ1 — μ EVA–bánh xe**: CHƯA ĐO (chặn: H01)
- **M-μ3 — μ ngón kẹp–bóng**: KHÔNG CẦN (đã chọn mở ≥40 mm) (chặn: E03)
- **K-A2 — Băng nghiêng với bóng thật**: CHƯA THỬ (chặn: B01, C01, C02, C05, D01)
- **K-A3 — Đọc màu tại cửa dừng**: CHƯA THỬ (chặn: D02)
- **K-A4 — Mô-men tay ở tư thế vươn xa**: CHƯA THỬ (chặn: E01, E02, E04)
- **K-A5 — Kẹp giữ bóng**: CHƯA THỬ (chặn: E03)
- **T7 — Thả bóng vào rãnh mockup**: CHƯA THỬ (chặn: E03, §2.6)
- **T2 — Cắm cờ 5/5 trên núi thật**: CHƯA THỬ (chặn: E01, E02, F01)
- **K-A6 — R01 3 tư thế trên mô hình thật**: CHƯA ĐO (chặn: Toàn robot (§3.5))