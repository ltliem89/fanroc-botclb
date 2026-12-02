# DANH MỤC CHI TIẾT PETG IN 3D — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **LỆNH 03 (02/12/2026) — NHÁNH HOÃN LEO ĐÃ CHỐT (ông chủ quyết):** Bot 2 lấy **220đ**, không leo đợt này — chi tiết leo B18/B19 **không in trong đợt này** (xem bảng §2); cốc B14 **gimbal đã chốt trong code**; giá cờ B15 có SVG phác đường bao ngoài (hướng chính đã duyệt), kích thước chi tiết vẫn CHỜ ĐO.
- **Nguồn số:** `concepts_3_mau.md` §B + §0 + §7; `docs/lenh-cai-tien-02.md` (bảng B01–B24); `tham-dinh-moi-truong-bot2-mau-b.md`.
- **Đồng bộ Lệnh 03 (02/12/2026, kiểm chứng độc lập vòng Lệnh 03):** trục tháp Z=318 — **O-1 ĐÃ GIẢI** (cửa sổ [315,3; 320,8]); cốc `cupMount: 'gimbal'`; điểm chờ máng/giá (Y=−169,2, Z=207,0) (Lệnh 07 §2 — cũ (Y=−188,5, Z=200) VOID).
- **Đồng bộ Lệnh 06 (02/12/2026, đường triển khai P8f\* — SAT G1/G2 0 cặp):** giá cờ B15 mới — **2 khối bản lề PETG 12×13×28 (Z 140–153, đỉnh PHẢI Z 153)** + **ống lót S-D Ø14×30 gắn chặt vào cột cờ B16** + kẹp C-clip mềm (0,29 N); 2 trụ ray hẹp 12×140 là Formex cắt laser (xem `ban-ve-laser.md`), KHÔNG phải STL; tấm giá 60×180 (Lệnh 03) **VOID**; ổ cắm cố định Ø14×40 **VOID** (S-D thay thế). **Đồng bộ Lệnh 07 (02/12/2026):** tay B13 rút 350 → **328,5 mm** + điểm chờ **(Y=−169,2, Z=207,0)** + máng B **107,0 mm** (chốt sau quét roll test — §12) + đĩa cốc B14 khoét rãnh **17×30 mm** (**⛔ N-P0-19 DỪNG** — rãnh theo lệnh không chứa được cột/ống ở điểm chờ mới, xem báo cáo xây dựng Lệnh 07) + cờ B16 **BỎ đế Ø42** + S5 bộ nhân cam 4 nấc **ĐÃ DUYỆT 19:11 — IN 1 BỘ THỬ** (đĩa cam Ø45×3 PETG + gá S5; chỉ in thử 1 bộ sau CG-2 + CG-4 + CG-7, KHÔNG in hàng loạt). **Đồng bộ Lệnh 08 (02/12/2026):** trục tháp hạ **Z 318 → 315 mm** (cửa sổ O-1 mới Z ≤ 318,27; cột B12 180 → 177 mm); đĩa cốc B14 khoét rãnh **(B) mở mép TRƯỚC [−26..+9,60], 17×35,6 mm** — **N-P0-19 ĐÓNG ở mức mô hình** (D5 / cắm / lùi 22 mm đều SẠCH, SAT Z=315); rãnh kín (A) [−21,82..+9,60] VOID ở cắm cờ (xuyên 1,57 mm ở α=0°); gốc `assembledCenter` B15/B22 đã sửa theo Lệnh 08 §4 (xem `bang-goc-local.md`); khe máng 2 nới X 149–163.

## 1. KẾT LUẬN TRUNG THỰC — CHƯA CÓ FILE STL NÀO

> **Chưa có file STL — cần xuất từ CAD.**
>
> Trong đợt hồ sơ này **không tạo được file STL thật nào** (không có file `.stl` nào trong thư mục `che-tao/`), và **không tuyên bố đã có**. Lý do: không một chi tiết PETG nào trong bảng B01–B24 có đủ kích thước đầy đủ để xuất STL thật — mọi chi tiết đều thiếu ít nhất một kích thước chốt (xem cột "Thiếu gì" ở §2), và xuất STL theo số bịa sẽ vi phạm CG-2/CG-4. File STL chỉ được xuất sau khi Studio chốt mô hình 3D theo Lệnh 01 + 02 và sau khi đo thật các phép đo T1–T8. Khi đó mỗi chi tiết phải có 1 file `.stl` đúng tên trong bảng §2, đặt trong thư mục `che-tao/stl/`.

## 2. Danh sách chi tiết PETG (13 chi tiết — Lệnh 06 thêm khối bản lề B15 ×2 + ống lót S-D B16 + kẹp C-clip ×2, thay hàng B15 cũ; Lệnh 07 thêm đĩa cam S5 B24 ×1 + gá S5 ×1)

| File STL (đích — chưa có) | Mã | Chi tiết | SL | Kích thước đã biết (nguồn) | Thiếu gì — phải đo/chốt trước khi xuất STL |
|---|---|---|---|---|---|
| `stl/B05-vit-tai.stl` | B05 | Vít tải (trục xoắn ốc đứng) | 1 | Ø50 mm; bước vít ~45 mm; cao ~300 mm; góc nâng ren 16,0°; khe hở vít–ống 3 mm/bên (§B.3; F-B1) | Ø trục vít + chiều dài trục (B06 — chờ V-3 + tỉ số đai B23); chiều dày cánh vít; đầu nối trục–puli. **Lưu ý F-B1:** góc nâng 16,0° cho gia tốc lăn ngược 1,93 m/s² khi vít dừng — khẳng định "dừng vẫn giữ bóng" nhiều khả năng sai; phải thử T8 trước khi chốt cánh vít |
| `stl/B06-o-do-vit.stl` | B06 | Ổ đỡ trục vít trên/dưới | 2 | — (chỉ biết: trục quay trơn, không lắc ngang >0,5 mm) | Toàn bộ: Ø trục, chiều dài trục, vị trí ổ đỡ — **chưa đo — phải đo thật** (V-3 + tỉ số đai M3) |
| `stl/B10-nap-lat-S4.stl` | B10 | Nắp lật phân luồng S4 | 1 | Gạt 2 vị trí cam/xanh; mặc định gạt sang ngăn cam khi đọc lỗi (§B.6 R-B2) | Toàn bộ: kích thước tấm gạt, góc gạt, vị trí trục lật — **chưa đo** (phụ thuộc khay B09 thật; thử bóng thật 10 lần/màu) |
| `stl/B11-gia-cam-bien.stl` | B11 | Giá cảm biến TCS3200 ở cửa ra vít tải | 1 | Đặt ở cửa ra vít tải; điểm đọc là điểm bóng DỪNG thật trong khay | Khoảng cách đọc + thời gian ổn định — **chưa đo** (K-B3: đúng ≥9/10 mỗi màu, thử cả khi vít đang chạy) |
| `stl/B12-de-thap.stl` | B12 | Đế tháp xoay (slew S1) + vòng bi xoay | 1 | Xoay ±180° (§B.3/B.4); trục tháp ở tâm thân, cách mép trước ~140 mm | Cao độ trục tháp **ĐÃ CHỐT Z=315** (cửa sổ mới Z ≤ 318,27, O-1 tính lại — Lệnh 08 §5; Z=318 + [315,3; 320,8] cũ VOID); cột tháp 180 → **177 mm** (Z 150–327); **≤221,8 mm / ≤276,6 mm VOID** (tiền đề sai) — xem `bang-r01.md` §3; loại servo S1 (180° hay 360° hay bánh răng 2:1 — chưa chốt, §2.6 Lệnh 02); Ø đế tháp; vị trí trục tháp sau V-29 |
| `stl/B14-coc-nha-S3.stl` | B14 | Cốc nhả S3 (ôm bóng Ø40) | 1 | Ø~60 mm (tha sai số ±10 mm); cao độ thả ≤30 mm trên đáy rãnh (§B.3; Lệnh 02 §2.7); **gimbal tự giữ thăng bằng — ĐÃ CHỐT trong code** (`TURRET.cupMount: 'gimbal'`, Lệnh 02 §2.5 — không gắn cứng); **đĩa đáy khoét rãnh (B) 17×35,6 mm (X ±8,5; Y −26..+9,60, mở mép TRƯỚC — Lệnh 08 §1)** | Còn chờ thử mang bóng 0→85°, 10/10 không rơi (F-B3); chiều cao cốc; Ø khớp nối với tay. **N-P0-19 ĐÓNG ở mức mô hình (Lệnh 08): rãnh (B) D5 / cắm / lùi 22 mm đều SẠCH (SAT Z=315); rãnh kín (A) [−21,82..+9,60] VOID ở cắm cờ (xuyên 1,57 mm ở α=0°) — chỉ dùng kèm nâng-trước-khi-cắm tới elev −4,0°. Bench C-11 (cắm cờ thật 20 lần) quyết định cuối** |
| `stl/B15-khoi-ban-le-co.stl` | B15 | Khối bản lề giá cờ (Lệnh 06 P8f\*) | 2 | 12×13×28 mm; Z 140–153 (**đỉnh PHẢI Z 153**, không phải 155 — Z 155 còn chạm đuôi máng 0,93 mm); chốt bản lề Ø3 ở (X=90/190, Y=−10, Z=150); bắt vào trụ ray hẹp 12×140 (Formex, xem `ban-ve-laser.md`); **Lệnh 08 §4: gốc local B15 đã sửa (khối local z −10 → Y thật 0; trụ +0 → Y 10; chốt −20 → Y −10)** | Thử lắp khối lên trụ thật: khối không cạ đuôi máng B khi tay hạ (thử hạ tay qua khối bằng tay, 0 chạm); lỗ chốt Ø3 khoan sau khi đo (CG-2) |
| `stl/B16-ong-lot-co-SD.stl` | B16 | Ống lót ổ cắm cờ S-D (Lệnh 06 §4 — thuộc về lá cờ) | 1 | PETG Ø14×30 mm; gắn chặt vào cột cờ Ø10 (keo + ốc M2); khi cắm: Z 120–150 (ống dài ≤35 mm, khuyên 30 mm); kéo dài 10 mm dưới đáy cột (Z=130). **Đế cờ Ø42 BỎ theo Lệnh 07 §3 — KHÔNG in đế** (cờ chỉ còn cột Ø10 + ống lót Ø14; nghiêng sau nhả ~7,4°, bench C-9 20 lần quyết) | Thử kéo 5 N không tuột khỏi cột; thử trượt ống qua rãnh V (khe 0,5–1 mm) 20/20 không kẹt — **cổng CG-8 (S-D trial 20/20)**; bench C-9 (cờ không đế 20/20 đứng vững) |
| `stl/B15-kep-C-clip.stl` | B15 | Kẹp C-clip mềm giữ cột cờ (Lệnh 06 §4) | 2 | Lực kẹp ~0,29 N; kẹp vào rãnh V ở 2 tay cờ (X=90/190) | Đo lực kẹp thật sau khi in (cân lò xo — CHƯA ĐO); kẹp phải nhả khi cốc kéo cột (thử 20/20) |
| `stl/B18-banh-vit-trong-toi.stl` | B18 | Bánh vít + trống tời leo (vít vô tận M4) | 1 | Trống r=10 mm (dùng trong tính G-P0-01); tự khóa, không pawl | **KHÔNG IN TRONG ĐỢT NÀY — nhánh hoãn leo đã chốt (Lệnh 03).** Toàn bộ thông số ren: chưa đo — phải đo thật (góc nâng, tỉ số, mô-đun — F-B0: không có thì không tính được tự khóa). Cửa sổ lực–tốc độ hiện **không có nghiệm** (cần ≥18,8:1 để đủ lực, chỉ cho phép ≤6,4:1 trong 20 s) — xem `bang-r01.md` §5. Chỉ in lại nếu T4 ĐẠT + ông chủ quyết quay lại leo |
| `stl/B19-rong-roc.stl` | B19 | Ròng rọc dẫn cáp tời | 1 | — | **KHÔNG IN TRONG ĐỢT NÀY — nhánh hoãn leo đã chốt (Lệnh 03).** Toàn bộ: Ø ròng rọc, góc ôm cáp, vật liệu móc, hình dạng móc — **chưa đo** (F-B5: không tính được lực giữ cáp theo công thức capstan khi chưa có số). Chỉ in lại nếu T4 ĐẠT + ông chủ quyết quay lại leo |
| `stl/B24-dia-cam-S5.stl` | B24 | Đĩa cam S5 — bộ nhân cam 4 nấc (Lệnh 07 §4 — **ĐÃ DUYỆT 19:11**) | 1 | PETG Ø45×3 mm; 4 nấc cách 45° (cờ → máng A → máng B → chốt tiếp cận); S5 SG90 trên gá deck (200, 60, 440) | **IN 1 BỘ THỬ sau CG-2 + CG-4 + CG-7 — KHÔNG in hàng loạt.** Thử cam C-6/C-7 (20/20 mỗi nấc); cáp cam ~306/158/183/306 mm là ƯỚC LƯỢNG — đo lại trên mô hình trước khi cắt cáp; 3 lò xo xoắn (cờ 1,47 / máng A 0,52 / máng B 0,32 kg·cm) là chi tiết MUA, không in. S5 chỉ kéo chốt (~0,03–0,115 kg·cm) — **CẤM lái trực tiếp cờ** (0,85 > 0,72 kg·cm) |
| `stl/B24-ga-S5.stl` | B24 | Gá S5 trên deck (Lệnh 07 §4 — **ĐÃ DUYỆT 19:11**) | 1 | Gá 60×60×5 mm tại (200, 60, 440); S5 SG90 (23×29×12 mm) bắt trên gá | **IN 1 BỘ THỬ sau CG-2 + CG-4 + CG-7.** Vị trí gá theo code; đo lại trên mô hình thật trước khi in hàng loạt |
| `stl/B21-khay-pin.stl` | B21 | Khay/gá pin 2 cell 18650 | 1 | Đúng 2 cell 18650 nối tiếp (≤9 V danh định); cấm hàn dây trực tiếp vào cực pin (RE03) | Vị trí pin trên thân (ghi tọa độ sau khi đo — G-P2-06); kích thước khay theo cell thật |

**Các chi tiết PETG khác Studio vẽ thêm** (nếu có) phải được thêm vào bảng này với đủ: tên file, mã mảnh, số lượng, kích thước, vị trí lắp — không để chi tiết nào chỉ có trong mô hình mà không có trong danh sách (Lệnh 01 P1-05: bấm từng mảnh phải hiện đủ mã + vật liệu + độ dày + kích thước).

**Không thuộc danh sách PETG:** B04 ống vít tải (mica 5 mm trong suốt — xem `ban-ve-laser.md`, hoặc in 3D trong suốt nếu mica không cuộn được — quyết định sau khi thử); B20 gá mạch (Formex 10 mm / PETG — đã có SVG rãnh trượt); B09 khay chờ (Formex 10 mm / mica 5 mm — đã có SVG mặt bằng).

## 3. Thông số in (khuyến nghị chung — KHÔNG phải số đo)

Áp dụng khi đã có file STL thật. Đây là thông số in PETG thông dụng, ghi để học sinh in thử; **không phải số đã kiểm chứng trên máy in của đội** — in thử 1 chi tiết nhỏ trước, đo lại kích thước sau in rồi mới in hàng loạt.

| Hạng mục | Khuyến nghị |
|---|---|
| Vật liệu | PETG, sợi 1,75 mm (xem giá trong `bom-gia-that.md`: 155.000–210.000đ/cuộn 1 kg) |
| Đầu in / bàn in | Đầu 230–240 °C; bàn 70–80 °C |
| Lớp in | 0,2 mm (chi tiết chịu lực: 0,16 mm) |
| Infill | ≥40% cho B05/B12/B14/B18 (chịu lực); 20–30% cho B10/B11/B15/B21 |
| Thành / đáy | ≥3 lớp thành, ≥4 lớp đáy |
| Hỗ trợ (support) | Bật cho phần nhô ngang (cánh vít B05, cốc B14, bánh vít B18); gỡ support rồi đo lại |
| Dung sai in | Kiểm tra sau in: Ø trong/Ø ngoài lệch ≤0,5 mm so với CAD mới dùng được; lệch hơn thì hiệu chỉnh flow/lớp in, không sửa CAD theo số in sai |
| Kiểm tra sau in | B05 quay trơn trong ống Ø56 (khe 3 mm/bên còn nguyên); B14 ôm bóng Ø40 không rơi ở góc 85°; B12 xoay ±180° không kẹt; B18/B19 treo tải ~3 kg, ngắt điện 30 s không tụt (T4) |

## 4. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-4 IN ĐƯỢC | **CHƯA QUA** | Danh sách 13 chi tiết đầy đủ tên/số lượng/kích thước đã biết/thiếu gì; nhưng **0 file STL thật** — cần xuất từ CAD sau khi chốt số đo. Lệnh 03: B18/B19 **không in đợt này** (hoãn leo); B14 gimbal đã chốt trong code (còn chờ thử mang bóng) + rãnh đĩa **(B) 17×35,6 mở mép TRƯỚC — N-P0-19 ĐÓNG ở mức mô hình (Lệnh 08, SAT Z=315)**; B15 có SVG phác mới theo Lệnh 06 P8f\* (khối bản lề Z 140–153 + ống lót S-D Ø14×30 + kẹp C-clip), còn CHỜ ĐO rãnh V + thử kéo 5 N + S-D trial 20/20. S5 đĩa cam + gá **ĐÃ DUYỆT 19:11 (Lệnh 07 §4) — IN 1 BỘ THỬ sau CG-2 + CG-4 + CG-7, KHÔNG in hàng loạt**. Chi tiết nào in không được → đổi phương án, ghi rõ lý do (chưa có trường hợp nào) |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | Mọi chi tiết đều thiếu ít nhất 1 kích thước chốt (B15/B18/B19/B06 thiếu toàn bộ) |
| CG-1/CG-3/CG-5/CG-6/CG-7/CG-8 | Xem các file tương ứng | Đặc biệt CG-7: B05 phải qua T8 (dừng giữa chừng, 0 bóng tụt quá 45 mm + ≤3 s/bóng) và B14 phải qua thử mang bóng 0→85° trước khi chốt STL |
