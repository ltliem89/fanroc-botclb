# Báo Cáo Kiểm Định Bot 2 — Mẫu B (FANROC 2026–2027 · CYAN FLAMES · Luật V4)

- **Tỷ lệ 3D chuẩn**: 1 Three.js unit = 1.0 mm
- **Tổng số mảnh ghép phân rã**: 13 cụm (`B2-01` .. `B2-13`)
- **Tổng dự toán BOM (đã cộng khớp)**: 2.568.000 ₫
- **P12 Compliance**: Robot chỉ móc vào thanh thang 650 mm trong Khu Đất, tuyệt đối không trèo lên núi.

## 1. Kiểm định tỷ lệ 1:1 mm (3 phép đo trực tiếp trên Box3 Three.js)
- **Khung Đáy Formex B2-01 (Dài × Rộng × Dày)**: kỳ vọng `280 × 280 × 10 mm` · đo thực tế `280.0 × 280.0 × 11.5 mm` → **ĐẠT**
- **Bóng bàn thi đấu FANROC (Ø40 mm)**: kỳ vọng `40.0 × 40.0 × 40.0 mm` · đo thực tế `40.0 × 40.0 × 39.6 mm` → **ĐẠT**
- **Ống Vít Tải Đứng Trong Suốt (Ø56 mm)**: kỳ vọng `Ø56.0 mm (X × Z)` · đo thực tế `56.0 × 56.0 mm` → **ĐẠT**

## 2. Kết quả quét va chạm AABB (0% / 25% / 50% / 75% phân rã)
- **Phân rã 0%**: kiểm 78 cặp mảnh → **ĐẠT** (0 va chạm ngoài ý muốn)
- **Phân rã 25%**: kiểm 78 cặp mảnh → **ĐẠT** (0 va chạm ngoài ý muốn)
- **Phân rã 50%**: kiểm 78 cặp mảnh → **ĐẠT** (0 va chạm ngoài ý muốn)
- **Phân rã 75%**: kiểm 78 cặp mảnh → **ĐẠT** (0 va chạm ngoài ý muốn)

## 3. Bảng kiểm R01 mọi tư thế (Worst-Case + Dung sai)
- **1. Tư thế xuất phát (Thu gọn hoàn toàn, cờ nạp sẵn)**: Danh nghĩa `280×280×450 mm`, Worst-case `283×283×454 mm` (Luật: ≤ 300 × 300 × 850 mm, biên 17 mm) → **ĐẠT**
- **2. Tay vươn cắm cờ (L=335 mm, tháp lùi 155 mm khỏi mép trước)**: Danh nghĩa `465×280×445 mm`, Worst-case `472×283×450 mm` (Luật: ≤ 500 mm (1 chiều) × 300 × 850 mm, biên 28 mm) → **ĐẠT**
- **3. Tay vươn đặt bóng xanh vào rãnh R2 (góc nâng 28°)**: Danh nghĩa `438×280×420 mm`, Worst-case `444×283×425 mm` (Luật: ≤ 500 mm (1 chiều) × 300 × 850 mm, biên 56 mm) → **ĐẠT**
- **4. Đang leo (Treo hoàn toàn dưới thanh thang 650 mm trong Khu Đất)**: Danh nghĩa `280×280×620 mm`, Worst-case `284×284×626 mm` (Luật: Cao ≤ 850 mm (R01 + luật leo V4), biên 224 mm) → **ĐẠT**

## 4. Ngân sách cổng ThingBot (4/4 TT · 4/5 Servo · S5 Dự Phòng Trống)
- **M1**: Động cơ DC TT 1:48 (Trái) — Di chuyển dẫn động vi sai bánh trái (**Đã gán**)
- **M2**: Động cơ DC TT 1:48 (Phải) — Di chuyển dẫn động vi sai bánh phải (**Đã gán**)
- **M3**: Động cơ DC TT 1:48 (CHUNG ĐAI GT2) — Quay con lăn hút hông trái + trục vít tải đứng đồng nhịp (chống 2 bóng chui cùng lúc) (**Đã gán**)
- **M4**: Động cơ DC TT 1:48 (Tời vít vô tận) — Kéo tời leo thanh 650 mm, tự khóa 100% khi ngắt điện (KHÔNG dùng pawl) (**Đã gán**)
- **S1**: MG996R 180° + Bánh răng tăng tốc 2:1 (32T/16T) — Xoay tháp Slew giữa Khay chờ, Núi, Khu Chữa Cháy và Giá giữ cờ (**Đã gán**)
- **S2**: MG996R 180° (Tay 1 bậc tự do) — Nâng/hạ tay đặt bóng R1/R2, thả Khu CC và rút/ấn cờ thẳng đứng (**Đã gán**)
- **S3**: SG90 180° (Cốc nhả Ø60 mm) — Giữ/nhả 1 bóng Ø40 (tha sai số ±10 mm) và kẹp/nhả cột cờ Ø10 (**Đã gán**)
- **S4**: SG90 180° (Nắp lật phân luồng) — Phân loại bóng Cam / bóng Xanh sau khi TCS3200 đọc dừng (**Đã gán**)
- **S5**: DỰ PHÒNG (Trống) — Giữ trống cho sửa chữa sau thử nghiệm (ví dụ cửa dừng vít tải nếu K-B3 yêu cầu) (**DỰ PHÒNG TRỐNG**)
- **IO0/IO1 + IO4/IO5**: Cảm biến màu TCS3200 (GY-31) — Phân biệt bóng Cam / Xanh khi bóng dừng hẳn trước khi S4 gạt (**Đã gán**)
- **PS2 (6-pin) & 2S**: Tay cầm PS2 + 2 Cell 18650 (7.4V) — Điều khiển thủ công + cấp nguồn 7.4V cho mạch ThingBot (**Đã gán**)

## 5. Danh sách file STL PETG đã xuất (10 file)
- `stl/B2-03_drive-wheels.stl` — Hệ Truyền Động 2 Bánh Lái (M1/M2) + 2 Caster (260×276×65 mm, 1952 tam giác)
- `stl/B2-04_side-intake.stl` — Cụm Hút Hông Trái (Con Lăn + Scoop 120 mm, M3) (120×74×78 mm, 424 tam giác)
- `stl/B2-05_vertical-auger.stl` — Vít Tải Đứng Ø50 / Ống Ø56 (Bước 45, Cao 300) (68×68×300 mm, 1732 tam giác)
- `stl/B2-06_hopper-sorter.stl` — Khay Chờ 2 Ngăn (Z=300) + TCS3200 + Nắp Lật S4 (132×108×68 mm, 204 tam giác)
- `stl/B2-07_turret-slew.stl` — Tháp Xoay ±180° (S1 MG996R + Bánh Răng 2:1) (98×98×86 mm, 2328 tam giác)
- `stl/B2-08_arm-cup.stl` — Tay 1 Bậc Tự Do (S2, 335 mm) + Cốc Nhả Ø60 (S3) (335×66×74 mm, 1156 tam giác)
- `stl/B2-09_flag-holder.stl` — Giá Giữ Cờ Trên Thân & Cờ Nạp Sẵn (Lượt 4) (48×44×195 mm, 256 tam giác)
- `stl/B2-10_climb-hook.stl` — Móc Leo Thụ Động Gập Sát Thân (Thanh 650 mm) (58×42×390 mm, 48 tam giác)
- `stl/B2-11_worm-winch.stl` — Tời Leo Vít Vô Tận Tự Khóa (M4 — Không Pawl) (78×58×56 mm, 1256 tam giác)
- `stl/B2-13_battery-pack.stl` — Khay 2 Cell Pin 18650 (7.4V) Đối Trọng Trượt Nhanh (84×48×26 mm, 212 tam giác)

## 6. Ghi chú kiểm thử thực tế bắt buộc
- **K-B2 (Vít tải đứng)**: Yêu cầu tốc độ có tải ≥ 133 RPM để nâng 1 bóng cao 300 mm trong ≤ 3 s (bước vít 45 mm).
- **K-B4 / P0-09 (Tời leo M4)**: Bộ truyền trục vít – bánh vít 20:1 tự khóa 100% (không pawl), lực kéo 3.21 kgf (2.17× tải 1.48 kg). Dùng tang cáp Ø24 mm cho tổng thời gian leo 19.5 s ≤ 20 s (cảnh báo: tang Ø18 mm mất ~25 s; nếu quãng tiếp cận > 1 m phải báo nhóm thiết kế chỉnh chiến thuật).
- **V-1 & V-29**: Mạch ThingBot lắp trên 4 rãnh trượt ±15 mm chờ đo lỗ thực tế; biên R01 cắm cờ đạt 28 mm với điều kiện lỗ cờ cách chân núi ≤ 200 mm.