# TRÌNH TỰ LẮP RÁP — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-bot2` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn:** `concepts_3_mau.md` §B; `docs/lenh-cai-tien-02.md` §4.4 (thứ tự gợi ý) + bảng B01–B24; `tham-dinh-moi-truong-bot2-mau-b.md`.
- **LỆNH 03 (02/12/2026) — NHÁNH HOÃN LEO ĐÃ CHỐT (ông chủ quyết):** Bot 2 lấy **220đ**, không leo đợt này — bước leo (bước 12) **KHÔNG LẮP** (B17–B19 không lên robot). Hướng chính **máng trượt gập + giá cờ gập đã DUYỆT** — thêm bước 9 (lắp máng + giá gập) + bước kiểm tra liên động DR-3 (bước 14).
- **Đồng bộ Lệnh 03 (02/12/2026, kiểm chứng độc lập vòng Lệnh 03):** trục tháp (140, 140, Z=318) — **O-1 ĐÃ GIẢI** (cửa sổ [315,3; 320,8]); cốc **gimbal đã chốt trong code** (`TURRET.cupMount: 'gimbal'`); điểm chờ máng/giá chung **(Y=−188,5, Z=200)**; hình học máng **ĐÃ CÓ SỐ MỚI (Lệnh 04)** — A 81,9 mm @12,5° + B 123,2 mm @8°, đầu máng (Y=−122, Z=260,2) — xem bước 9.
- **Quy tắc:** lỗ bắt phải khớp nhau; bước nào chưa lắp được thì ghi rõ, không giấu. Số lượng ốc M3 từng bước chỉ ghi được sau khi chốt tọa độ lỗ (xem `ban-ve-laser.md` §3) — trong file này ghi "ốc M3 × n (đếm theo bản vẽ sau khi chốt lỗ)".

## 0. Chuẩn bị (trước khi lắp)

| Dụng cụ | Dùng cho bước |
|---|---|
| Tua vít bake (+, −), cờ lê M3, kìm | Toàn bộ |
| Thước kẹp / thước lá (±0,5 mm), thước dây | Kiểm tra kích thước tấm sau cắt; đo V-1/V-3/V-9 |
| Cân điện tử nhà bếp (±1 g) | Cân tay + cụm (T3), cân robot (M-m) |
| Bóng thi đấu Ø40 mm × 10 (cam + xanh) | Thử K-B2/K-B3/K-B5/T8 |
| Máy khoan tay / mũi khoan Ø3 mm (cho lỗ M3) | Chỉ khoan sau khi chốt tọa độ lỗ |
| Keo nến / keo dán mica (nếu cần cố định tạm) | Giữ ống B04, khay B09 khi căn chỉnh |

**Kiểm tra trước khi lắp:** mọi tấm cắt xong phải đo lại đường bao ngoài khớp bản vẽ ±0,5 mm; tấm nào lệch thì cắt lại, không "lắp cố". **Không lắp bước nào dùng mảnh "chưa đo" trước khi đo xong phép đo tương ứng.**

## 1. Trình tự lắp (15 bước)

| Bước | Làm gì (mảnh + ốc + dụng cụ) | Lắp với mảnh nào | Trạng thái |
|---|---|---|---|
| 1 | **Khung thân:** đặt tấm đáy B01 (280×280, Formex 10 mm) lên mặt phẳng; dựng 4 vách B02 (cao 450 mm) quanh đáy, bắt ốc M3 × n (đếm theo bản vẽ sau khi chốt lỗ); vách trái có khe ôm ống Ø56 hướng vào trong | B01 ↔ B02 | **LẮP ĐƯỢC** (đường bao đã chốt). Lỗ M3: chờ chốt tọa độ — tạm giữ bằng kẹp/gá, chưa bắt ốc cố định nếu lỗ chưa chốt |
| 2 | **Bánh xe + động cơ TT:** gắn 2 TT M1/M2 + 2 bánh xe (B22) vào 2 bên thân; gá động cơ bắt ốc M3 | B22 ↔ B01/B02 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — kích thước TT thật chưa đo (V-3: stall, RPM có tải, kích thước, mẫu lỗ gá). Vị trí bánh theo Y chưa đo (S-P2-02: bánh chìa trước khung làm lệch "mặt trước tì sát chân núi, gap=0" vài mm). Chỉ lắp thử sau V-3 |
| 3 | **Mạch + pin:** gắn gá mạch B20 (rãnh trượt ±15 mm) + mạch ThingBot; gắn khay pin B21 + 2 cell 18650 nối tiếp; đi dây theo mạch thật. Ghi tọa độ pin/mạch vào bản vẽ (G-P2-06) | B20/B21 ↔ B01/B03 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — kích thước mạch thật chưa đo (V-1). Gá rãnh ±15 mm cho phép lắp tạm để đo; không khoan lỗ cố định. Cấm hàn dây trực tiếp vào cực pin (RE03) |
| 4 | **Ống vít tải:** dựng ống B04 (Ø56, cao 300, mica 5 mm) sát hông trái, trong bao 280; chân ống khớp cửa vào B08; đỉnh ống khớp khay B09 | B04 ↔ B02 trái, B08, B09 | **LẮP ĐƯỢC MỘT PHẦN** — ống + chiều cao đã chốt; vị trí khe ôm ống trên vách trái còn THAM SỐ (chờ chốt vị trí ống). Mối nối cuộn ống THAM SỐ |
| 5 | **Vít tải + trục + ổ đỡ:** lắp vít B05 (Ø50, bước 45 mm) vào trong ống B04; lắp trục vít + ổ đỡ trên/dưới B06; nối puli + đai chung M3 (B23) tới con lăn hút B07 | B05/B06 ↔ B04; B23 ↔ M3 | **CHƯA LẮP ĐƯỢC** — B06 (Ø trục, vị trí ổ đỡ) chưa đo; B23 (tỉ số đai) chưa đo — phải đo tốc độ vít có tải thật (K-B2) trước. Vít phải quay trơn trong ống, khe hở 3 mm/bên còn nguyên, không lắc ngang >0,5 mm |
| 6 | **Scoop hút + con lăn:** gắn scoop B07 (miệng ~120 mm, khe ~5 mm) vào hông trái, sát sàn; gắn con lăn cao su + nối đai chung M3 với vít tải | B07 ↔ B02 trái, B23 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — chiều dài/rộng scoop, vị trí dọc hông trái, Ø con lăn chưa đo (S-P1-11). Chỉ có miệng 120 mm + khe ~5 mm là chốt. Thử scoop thật với đống bóng (10/10 vào cửa, 0 kẹt) trước khi bắt cố định |
| 7 | **Cửa vào + cửa xả + cửa dừng:** gắn cửa vào B08 (~55 mm) ở chân ống; gắn nắp xả sự cố (≥60 mm, mở được bằng tay) ở chân ống; **lắp cửa dừng ở cửa ra** (yêu cầu Lệnh 03 — cửa dừng ở cửa ra HOẶC giữ bóng khi dừng, xem `bang-cong.md` L4 + `mo-phong-180s.md` B-THU-05) | B08 ↔ B04 | **LẮP ĐƯỢC MỘT PHẦN** — cửa vào 55 mm đã chốt; kích thước tấm + vị trí nắp xả THAM SỐ; **cửa dừng CHƯA CÓ THIẾT KẾ** — phải thử T8 trước (dừng 10 s, 0 bóng tụt quá 45 mm); nếu tụt thì cửa dừng là bắt buộc, nếu không tụt thì chạy vít liên tục vẫn được |
| 8 | **Khay chờ + phân loại:** gắn khay B09 (2 ngăn, Z~300) ở đỉnh ống; gắn nắp lật S4 (B10) giữa cửa ra vít và 2 ngăn; gắn giá cảm biến + TCS3200 (B11) ở cửa ra vít tải | B09/B10/B11 ↔ B03/B04 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — tọa độ khay so với trục tháp chưa đo; B10 (kích thước tấm gạt, góc gạt, trục lật) chưa đo; B11 (khoảng cách đọc) chưa đo. Điểm đọc phải là điểm bóng DỪNG thật trong khay (K-B3) |
| 9 | **Máng trượt gập + giá cờ gập (Lệnh 03 — HƯỚNG CHÍNH ĐÃ DUYỆT):** lắp máng trượt gập từ khay B09 ra mặt trước + giá giữ cờ gập B15 ở mặt trước, **chung điểm chờ (Y=−188,5, Z=200)** — tay 350 mm không với tới khay/cờ trên thân nên bắt buộc có máng trượt. Khi cất: cả hai gập sát mặt trước (không tính vào R01 cất); khi thi đấu: mở ra, khóa chắc, bóng lăn từ khay qua máng ra điểm chờ **(Lệnh 04: A 81,9 mm @12,5° + B 123,2 mm @8°, đầu máng Y=−122, Z=260,2)**, cốc đón ở đó; cột cờ đứng ở điểm chờ để cốc kẹp giữa cột | B09 (máng) + B15/B16 ↔ mặt trước B02 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN — HƯỚNG ĐÃ DUYỆT, KÍCH THƯỚC CHỜ ĐO.** Đường bao ngoài đã có trong SVG phác (`svg/B09-mang-truot-gap.svg`, `svg/B15-gia-co-gap.svg`); điểm chờ (Y=−188,5, Z=200) lấy từ code Lệnh 03 — lưu ý điểm chờ có thể đổi nếu Lệnh 04 chọn phương án hạ cốc lúc đón. **CHỜ ĐO:** chiều rộng máng, vị trí + kích thước giá cờ, cách khóa khi mở, cách giữ cờ không rơi khi chạy/va chạm (R-B-01). **ĐÃ CÓ SỐ MỚI (Lệnh 04):** hình học máng 2 đoạn đã chốt theo phương án (a) nâng đầu máng lên trên mép cốc — A 81,9 mm @12,5° + B 123,2 mm @8°, đầu máng (Y=−122, Z=260,2); SVG B09 đã vẽ lại theo số mới. (Phương án (b) hạ cốc lúc đón và (c) khía thành cốc đã loại — xem `docs/lenh-cai-tien-04.md` §1.) **Phép đo mở khóa:** thử lăn bóng Ø40 qua máng thật 10 lần (10/10 tới điểm chờ, 0 kẹt, 0 rơi); thử giữ cờ 5/5 khi xe chạy 2 m + phanh gấp + quay 180° ×5. Không bắt cố định trước khi thử |
| 10 | **Tháp xoay + tay + cốc:** gắn đế tháp B12 (slew S1, ±180°) lên tấm nóc B03; gắn tay 1 bậc B13 (~350 mm, 0–85°) lên tháp; gắn cốc nhả B14 (Ø~60 mm) vào đầu tay | B12/B13/B14 ↔ B03 | **CHƯA LẮP ĐƯỢC HOÀN TOÀN** — vị trí trục tháp THAM SỐ (chờ V-29); cao độ trục tháp **ĐÃ CHỐT Z=318** (cửa sổ [315,3; 320,8], O-1 đã giải — xem `bang-r01.md` §3); hai giới hạn ≤221,8 / ≤276,6 **VOID** (tiền đề sai); loại servo S1 (180°/360°/bánh răng 2:1) chưa chốt; cốc **gimbal đã chốt trong code** (`TURRET.cupMount: 'gimbal'`) — còn chờ thử mang bóng 0→85°, 10/10 không rơi (F-B3). **Kiểm tra va chạm:** tay 350 mm quét vòng Ø700 — kiểm tra tay không chạm ống vít Ø56 (Z 0–300) ở mọi góc làm việc; khi quét qua khu vực ống trái phải nâng tay (KC-P1-14) |
| 11 | **Giá giữ cờ — nạp cờ:** đặt cờ B16 (cột Ø10×140, cờ 90×60) vào giá gập B15 đã lắp ở bước 9; kiểm tra kẹp đàn hồi giữ cột cờ | B15/B16 ↔ bước 9 | **LẮP ĐƯỢC MỘT PHẦN** — giá gập lắp ở bước 9 (hướng đã duyệt, kích thước CHỜ ĐO); cờ nạp sẵn theo luật (FAQ Câu 40: cờ nạp sẵn không tính vào R01 lúc cất). Cách giữ cờ không rơi khi chạy/va chạm phải mô tả rõ (R-B-01) — thử giữ cờ 5/5 trước khi chốt |
| 12 | **Cụm leo — KHÔNG LẮP (nhánh hoãn leo đã chốt, Lệnh 03):** **BỎ** móc leo B17 + tời vít vô tận M4 B18 + cáp/ròng rọc B19 khỏi robot; M4 bỏ trống, không giao việc khác | B17/B18/B19 — không lắp | **KHÔNG LẮP TRONG ĐỢT NÀY.** Móc/tời **CHƯA CHỨNG MINH ĐƯỢC** (móc phải vươn ≥207,4 mm lên xà 657,4 mm — S-P0-07; thông số ren tời chưa đo — F-B0; cửa sổ lực–tốc độ không có nghiệm — G-P0-01). Chỉ lắp lại nếu T4 ĐẠT **và** ông chủ quyết quay lại leo (xem `bang-r01.md` §5). Không mang khối lượng chết của cụm leo lên robot |
| 13 | **Điện + servo:** gắn servo S1–S4 (+ S5 dự phòng) theo `bang-cong.md`; nối TCS3200; đi dây gọn, không vướng tháp xoay/vít tải | B24 ↔ B12/B13/B14/B10 | **LẮP ĐƯỢC MỘT PHẦN** — vị trí servo theo mô hình 3D; loại S1 + stall thật chưa đo (V-9); S2 nhiều khả năng cần giảm tốc ≥2:1 (chờ V-9 + M-m, chưa chốt). Không tự thêm cổng/cảm biến/công tắc (RE05) |
| 14 | **Kiểm tra R01 + liên động DR-3 + chạy thử khô:** đo bao hình ở mọi tư thế theo `bang-r01.md` (thu gọn 297,5 mm, tay vươn cắm cờ 498,5 mm, tay vươn đặt R2 436,7 mm, tháp xoay các góc); quay tay/tháp/vít bằng tay kiểm tra kẹt/va chạm; **kiểm tra liên động DR-3 (Lệnh 03):** thử xoay tháp ở elev làm việc (−19,8°) ở các yaw 23,3°–66,7° và 113,3°–156,7° — **phải bị khóa, không xoay được** (được xoay ở 66,7°–113,3°); thử xoay khi tay dựng ≥66,4° và khi tay thu đúng −59,0° — phải xoay được; thử dựng tay 0→85° mang bóng — bóng không rơi (gimbal/nắp giữ bóng); thử dừng vít 10 s — 0 bóng tụt quá 45 mm (T8) | Toàn bộ | **KIỂM TRA BẮT BUỘC, chưa làm được đủ** — chỉ đo được tư thế thu gọn khi các bước 2/5/6/8/9/10 còn thiếu. Tháp CHỈ xoay khi tay dựng ≥66,4° hoặc tay đã thu đúng −59,0° — vi phạm là FAIL R01 |
| 15 | **Chạy thử có bóng + mô phỏng 180 s (nhánh 220đ, không leo):** chạy đủ chuỗi theo `mo-phong-180s.md` (hút → vít → phân loại → tay → vào khu → cắm cờ; 20 s cuối dùng cho lượt bóng, **không nâng robot**) | Toàn bộ | **CHƯA CHẠY ĐƯỢC** — phụ thuộc K-B2/K-B3/K-B5/T8 (không còn phụ thuộc T4 — leo đã hoãn). Video quay sẵn không thay thế phép thử (CG-7) |

## 2. Thứ tự phân rã / lắp lại (đối chiếu Lệnh 01 P1-05 — phân rã 13 mảnh)

Phân rã 13 mảnh phải liệt kê đủ 13 mảnh gồm những mảnh nào — **danh sách này do Studio chốt trên mô hình 3D** (hiện chưa có vì mô hình vòng 1 CHƯA ĐẠT, preview kẹt). Đề xuất 13 mảnh phân rã (để Studio đối chiếu, không phải danh sách chốt): B01, B02 (gộp 4 vách = 1 cụm), B03, B04, B05, B07, B08, B09, B12, B13, B14, B20, B22. Kéo thanh trượt phân rã 0% → 50% → 100% và lắp lại được; quét va chạm ở vị trí lắp ráp + 3 mức phân rã trung gian 25%/50%/75%, **0 cặp xuyên nhau** (bài học v2: 43 cặp xuyên nhau chỉ lộ ở vị trí trung gian).

## 3. Các bước chưa lắp được — tóm tắt

| Bước | Vì sao chưa lắp được | Mở khóa bằng phép đo/thử nào |
|---|---|---|
| 2 (B22) | Kích thước TT thật + vị trí bánh chưa đo | V-3; S-P2-02 |
| 3 (B20/B21) | Kích thước mạch thật chưa đo | V-1 |
| 5 (B05/B06/B23) | Ø trục, ổ đỡ, tỉ số đai chưa đo | V-3; K-B2 (tốc độ vít có tải ≥133 rpm) |
| 6 (B07) | Scoop + con lăn chưa đủ số | Thử scoop thật S-P1-11 |
| 7 (B08) | Cửa dừng chưa có thiết kế | T8 (dừng 10 s, 0 bóng tụt quá 45 mm) |
| 8 (B09/B10/B11) | Tọa độ khay, tấm gạt, khoảng cách đọc chưa đo | Chốt trục tháp (V-29); K-B3 |
| 9 (máng + B15) | Máng trượt gập + giá cờ gập: hướng chính đã duyệt (Lệnh 03), hình học máng đã chốt Lệnh 04 (A 81,9 mm @12,5° + B 123,2 mm @8°); chiều rộng máng chờ đo | Thử lăn bóng qua máng thật 10 lần; thử giữ cờ 5/5 |
| 10 (B12/B13/B14) | Trục tháp, cao độ trục ĐÃ CHỐT Z=318 (O-1 đã giải; ≤221,8/≤276,6 VOID), loại S1 chưa chốt; cốc gimbal đã chốt trong code, còn chờ thử mang bóng | V-29; §2.6 Lệnh 02; thử mang bóng 0→85° |
| 12 (B17/B18/B19) | **KHÔNG LẮP — nhánh hoãn leo đã chốt (Lệnh 03).** Móc/tời chưa chứng minh được | Chỉ lắp lại nếu T4 ĐẠT + ông chủ quyết lại |
| 14 | Kiểm tra liên động DR-3 + T8 chưa làm được (phụ thuộc các bước trên) | Đo bao hình + thử khóa xoay + thử dừng vít |

## 4. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-6 LẮP ĐƯỢC | **CHƯA QUA** | Trình tự 15 bước đầy đủ mảnh + ốc M3 + dụng cụ + thứ tự (Lệnh 03: thêm bước 9 máng/giá gập, bước 12 leo đổi thành KHÔNG LẮP, bước 14 thêm kiểm tra liên động DR-3 + T8); nhưng 9/15 bước chưa lắp được hoàn toàn (ghi rõ lý do + phép đo mở khóa, không giấu). Số lượng ốc M3 từng bước chờ chốt tọa độ lỗ |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | Như `ban-ve-laser.md` §3 |
| CG-1/CG-3/CG-4/CG-5/CG-7/CG-8 | Xem các file tương ứng | |
