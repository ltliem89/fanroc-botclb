# LỆNH CẢI TIẾN 02 — BOT 2 (MẪU B) — TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: clbkhkthimlam@gmail.com
- **Mẫu:** Mẫu B — Vít tải đứng + tháp xoay + tay 1 bậc + leo (`concepts_3_mau.md` §B + §0 + §7)
- **Ngày lệnh:** 02/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026 và thẩm định môi trường Bot 2 ngày 02/12/2026)
- **Bản đầy đủ đính kèm:** `public/assets/aistudio/bot2-lenh-cai-tien-02_aa29c3e9.md`

## TÓM TẮT CÁC MỤC ĐÃ ÁP DỤNG TRONG APP & REPO (CG-1..CG-8)

1. **Điều khoản tên Bot & Thứ tự áp dụng**:
   - Đã kiểm tra khớp 100%: Bot 2 ("ThingBot 02"), repo `ltliem89/fanroc-bot2`, tài khoản `clbkhkthimlam@gmail.com`, thiết kế Mẫu B (§B + §0 + §7).
   - Áp dụng Lệnh 01 trước, Lệnh 02 sau.

2. **Bảng 24 mảnh ghép `B01`–`B24` (`src/data/bot2ModelBSpecs.ts` & tab `24 Mảnh B01–B24`)**:
   - **12 mảnh đã chốt kích thước chính (`ĐÃ CHỐT`)**: `B01`, `B02`, `B04`, `B05`, `B07` (miệng scoop 120 mm), `B08`, `B09` (Z=300 + 2 ngăn 44 mm), `B12` (góc ±180°), `B13`, `B14`, `B16`, `B21`.
   - **12 mảnh còn `"chưa đo — phải đo thật"` / tham số (`CHƯA ĐO — PHẢI ĐO THẬT`)**: `B03` (vị trí trục tháp), `B06`, `B10`, `B11`, `B15`, `B17`, `B18`, `B19`, `B20` (kích thước mạch), `B22`, `B23` (tỉ số đai), `B24` (loại S1 + stall). Tất cả đều có thanh trượt chỉnh tham số trực tiếp trên mô hình 3D và gắn với phép thử `T1`–`T8`.

3. **Các yêu cầu kỹ thuật trọng tâm Phần 2 & Phần 3 (`T1`–`T8`)**:
   - **Vít tải đứng (`§2.1`, `T8`)**: Ống trong `Ø56 × 300 mm` (`B04`), ruột vít `Ø50 mm`, bước `45 mm`, góc nâng xoắn `16.0°` (`B05`), tốc độ có tải `≥ 133.3 RPM` (`≤ 3 s/bóng`), thử dừng giữa chừng 10 s (`0` bóng tụt quá `45 mm`), cửa nạp `55 mm` + nắp xả sự cố mở bằng tay `≥ 60 mm` (`64×64 mm`, `B08`), điểm dừng bóng thật ở cửa ra cho `TCS3200` (`B11`) và nắp lật `S4` (`B10`, mặc định gạt sang ngăn Cam nếu đọc lỗi).
   - **Liên động xoay tháp R01 (`§2.2`, `S-P0-05`)**: Khóa cứng chỉ xoay tháp khi tay dựng `≥ 66.4°` hoặc đã thu gọn để không quét vượt R01 ở góc `23.6°–66.4°`.
   - **Cao độ trục tháp, Datum tâm cốc nhả & Gimbal (`§2.3`, `§2.5`, `§2.6`, `§2.8`)**:
     - Cao độ trục vai tháp `185.0 mm ≤ 221.8 mm`.
     - Datum tâm cốc nhả `B14` ở **`188.5 mm`** ngoài mặt trước (nằm chính giữa cửa sổ khả thi duy nhất **`187–190 mm`**: trục tháp lùi `150.0 mm`, tầm với hiệu dụng `L_eff = 338.5 mm ≤ 340 mm`).
     - Cốc nhả `Ø60 mm` (`B14`) ghi rõ và vẽ rõ cơ cấu **Gimbal 1 trục tự giữ thăng bằng trọng lực** (có nút bật/tắt so sánh Gimbal vs Gắn cứng trên 3D), hạ sát đáy rãnh (`≤ 13.8 mm` R1 / `≤ 20.8 mm` R2, tránh tầng trang trí `40/50 mm` 0đ) rồi mới mở đáy.
     - Chốt `S1` dùng `MG996R 180° + cặp bánh răng PETG 2:1 (32T/16T)` đạt `±180°`.
   - **Giá giữ cờ (`B15`) & Cắm cờ Lượt 4 (`§2.4`)**: Đặt tại góc Phải-Sau sàn đỡ (`X=+78, Z=-96`, tham số chờ duyệt & thử `T2`), rút cờ ở `148–152 s` và cắm thẳng đứng vào lỗ `Ø45` (`204.5 mm` từ chân núi) ở `152–160 s`.
   - **Móc leo `≥ 207.4 mm` lên xà `657.4 mm` HOẶC Hoãn leo theo phép thử `T4` (`§2.7`, `G-P0-01`)**: Báo cáo rõ cửa sổ lực–tốc độ ở `3 kg` (`≥ 18.8:1` cho lực vs `≤ 6.4:1` cho `650 mm / 20 s`), kèm công tắc chuyển đổi trực tiếp giữa **Giữ leo (`242đ`)** và **Hoãn leo như Mẫu C (`220đ`, tháo `B17`–`B19`)**.
