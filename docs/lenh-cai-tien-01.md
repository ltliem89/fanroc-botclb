# LỆNH CẢI TIẾN 01 — BOT 2 (MẪU B) — VÒNG 1

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: clbkhkthimlam@gmail.com
- **Mẫu:** Mẫu B — Vít tải đứng + tháp xoay (`concepts_3_mau.md` §B + §7)
- **Ngày lệnh:** 01/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 9 P0 / 8 P1 / 5 P2** (hợp nhất từ 51 phát hiện thô của 5 mặt độc lập)
- **Báo cáo vòng 1:** `danh-gia-bot1-bot2-vong1.md` (§4: bảng U2-B2-…)

## NGUYÊN NHÂN GỐC (sửa trước mọi thứ khác)

Workspace của Studio **không có 2 file brief** (`docs/concepts_3_mau.md`, `docs/HUONG_DAN_GG_STUDIO.md`) nên mô hình đang dùng thông số chuẩn Bảng D2 ThingBot + hiệu chỉnh trực tiếp — chưa đồng bộ §B + §7. **Ông chủ sẽ đính kèm 2 file brief + chính file lệnh này vào phiên Studio.** Studio không tự đọc được file trong repo (workspace thiếu thư mục `docs/`).

## BƯỚC 0 — NẠP BRIEF (bắt buộc, làm trước)

1. Đọc `docs/concepts_3_mau.md` §B (toàn bộ: nguyên lý, chuỗi cơ cấu, bao hình, cổng, điểm, rủi ro, kiểm chứng) và §7 (sản phẩm phải giao + ràng buộc chung).
2. Đọc `docs/HUONG_DAN_GG_STUDIO.md` toàn bộ (đặc biệt mục 2 sản phẩm phải giao, mục 3 ràng buộc, mục 4 bài học v1–v3, mục 5 hồ sơ giao kèm).
3. Xác nhận trong chat: đã đọc đủ 2 file + file lệnh này. Nếu có mâu thuẫn giữa các file, báo lại đội ý tưởng, KHÔNG tự sửa số liệu.

---

## PHẦN 1 — LỖI P0 (chặn: sửa hết mới qua vòng 2)

### P0-01 — Preview kẹt ở "App is loading" (U2-B2-P0-01)
- **Cách sửa:** sửa build cho preview chạy được — cài lại **Three.js + GenAI SDK**, Preview phải hiện mô hình 3D trong **≤10 s** sau khi tải lại trang, không lỗi console chặn hiển thị.

### P0-02 — Sai nguồn số liệu, chưa đồng bộ §B + §7 (U2-B2-P0-02)
- **Cách sửa:** bỏ thông số Bảng D2; đồng bộ **toàn bộ** số theo §B + §7 (một nguồn sự thật duy nhất):
  - Thân 280×280×450; vít tải Ø50 trong ống Ø56, bước vít ~45 mm, cao ~300, nâng bóng sàn → Z~300; khay chờ 2 ngăn Z~300; tháp xoay ±180°, trục ở tâm thân, tay ~350 mm; tầm với ≤200 mm; móc leo + tời; cao khi leo ≤~620 mm.
  - Cổng theo §B.4; timeline theo §B.5 (4 lượt + leo = 180 s; robot 100đ; điểm trận ⌈220×1,10⌉ = 242đ).

### P0-03 — Không có bản vẽ cắt laser (U2-B2-P0-03)
- **Cách sửa:** xuất **file DXF/SVG cho mọi mảnh phẳng** (Formex 10 mm / mica 5 mm) theo §7.1 mục 3: mỗi tấm ghi mã mảnh, kích thước, **tọa độ từng lỗ bắt ốc M3**, dung sai cắt **±0,5 mm**, ghi chú lắp ráp từng tấm.

### P0-04 — Không có file in 3D (U2-B2-P0-04)
- **Cách sửa:** xuất **file STL cho mọi chi tiết PETG in 3D** + danh sách chi tiết PETG (tên, mã, số lượng, kích thước, vị trí lắp).

### P0-05 — Không có BOM có giá thật (U2-B2-P0-05)
- **Cách sửa:** làm **BOM có giá thật** (CSV/JSON + bảng trong app): từng mảnh/vật tư + số lượng + kích thước + vật liệu + ốc M3 và phụ kiện + **đơn giá thật + tổng tiền**.

### P0-06 — Không có video mô phỏng cơ cấu chạy (U2-B2-P0-06)
- **Cách sửa:** làm **mô phỏng tương tác chạy được trên preview** (bắt buộc) + video quay màn hình (bản ghi bổ sung) theo §7.1 mục 4: chạy đủ chuỗi hút → vít tải → phân loại → tay/tháp → vào khu → cắm cờ → leo, đồng hồ 180 s.

### P0-07 — Không có bảng kiểm R01 + bảng cổng (U2-B2-P0-07)
- **Cách sửa:** Bảng kiểm R01 mọi tư thế + Bảng cổng 4 TT + 5 servo (S5 dự phòng trống).

### P0-08 — Thiếu giá giữ cờ + bước lấy cờ (U2-B2-P0-08)
- **Cách sửa:** thiết kế giá giữ cờ trên thân + bước lấy cờ vào timeline lượt 4.

### P0-09 — Cơ cấu leo chưa chứng minh được, thiếu thiết kế móc (U2-B2-P0-09)
- **Cách sửa:** thiết kế móc thụ động gập sát thân + tời vít vô tận M4 tự khóa (bỏ tên "càng giữ leo chống lật SG90"), đo thời gian leo ≤20 s hoặc hoãn leo như Mẫu C.
