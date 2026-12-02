# BẢN VẼ LASER — BOT 2 / MẪU B (Vít tải đứng + tháp xoay + tay 1 bậc + leo)

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập hồ sơ:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn số duy nhất:** `concepts_3_mau.md` §B + §0 + §7; `docs/lenh-cai-tien-02.md` (bảng B01–B24); `docs/lenh-cai-tien-01.md`; `tham-dinh-moi-truong-bot2-mau-b.md` (6 P0); `nghien-cuu-cai-tien-nen-tang.md` (R-B-01..05). Số sân thật từ CAD TiFa (`gia-lap-kiem-dinh-simulator.md` §4).
- **Quy tắc cứng:** số nào chưa đo thật thì ghi **"chưa đo — phải đo thật"**, để tham số, KHÔNG bịa tọa độ lỗ để cắt. Không súng. Cắm cờ phụ thuộc V-29. Leo chưa chứng minh được — hồ sơ ghi cả 2 nhánh (giữ leo / hoãn leo).
- **LỆNH 03 (02/12/2026) — NHÁNH HOÃN LEO ĐÃ CHỐT (ông chủ quyết):** Bot 2 lấy **220đ**, không leo đợt này; móc/tời **CHƯA CHỨNG MINH**. Hướng chính **máng trượt gập + giá cờ gập đã DUYỆT** — thêm 2 file SVG phác đường bao ngoài (`svg/B09-mang-truot-gap.svg`, `svg/B15-gia-co-gap.svg`); B03 đồng bộ cao độ trục tháp theo code Lệnh 03 (O-1 đã giải); B08 thêm yêu cầu cửa dừng T8.
- **Đồng bộ Lệnh 03 (02/12/2026, kiểm chứng độc lập vòng Lệnh 03):** trục tháp (140, 140, Z=318) — **O-1 ĐÃ GIẢI** (cửa sổ [315,3; 320,8]); điểm chờ máng/giá chung (Y=−188,5, Z=200); vít tải cần ≥133,3 rpm; T8: 0 bóng tụt quá 45 mm sau dừng 10 s.
- **Đồng bộ Lệnh 04 (02/12/2026):** hình học máng **ĐÃ CÓ SỐ MỚI** — A 81,9 mm @12,5° + B 123,2 mm @8° (gập nhẹ 4,5° so với A), đầu máng (Y=−122, Z=260,2), cao hơn mép cốc (Z=217) 43,2 mm; bóng rời đầu máng ~0,70 m/s, hở mép 7,0 mm; mô phỏng lăn vật lý 10 lần: 10/10 vào cốc. SVG `B09-mang-truot-gap.svg` đã vẽ lại theo số mới (gập: đầu B Z~253,7). Cửa sổ trục tháp hiệu chỉnh [315,3; 320,8] (biên dưới thật 315,33 mm); đáy cốc lúc cất 0,49 mm.
- **Đồng bộ Lệnh 06 (02/12/2026, đường triển khai P8f\* — SAT G1/G2 0 cặp):** vách TRƯỚC thành khung **frame85** (2 vách hông X 0–76/204–280 suốt cao + dải dưới X 76–204 × Z 15–70, 128×55 — **CHỐT Z 70** theo audit TS 02/12/2026: dải Z 85 còn Tay×Vách 2,82 mm ở R1 dung sai elev ±2°, vi phạm yêu cầu 0 cặp Lệnh 06 §1.2 dòng 59; vách SAU vẫn tấm đặc 280×440 (Lệnh 07 N-P1-20/N-P1-21); giá cờ B15 mới (2 trụ ray hẹp 12×140 + 2 khối bản lề PETG Z 140–153 + 2 tay cờ 12×6×178,5, KHÔNG thanh ngang, KHÔNG tấm giá 60×180); đuôi máng B xẻ rãnh TOÀN CHIỀU DÀI tới s=123,2 (3 dải X 80–118/130–150/162–200); tư thế cất mới **STOW_UP (45°, +66,4°)**, bao 280×297×655,7 mm; ổ cắm cờ **S-D** (ống lót PETG Ø14×30 gắn chặt vào cột cờ, thuộc về lá cờ); S5 bộ nhân cam 4 nấc **CHỜ QUYẾT ĐỊNH — KHÔNG chế tạo đĩa cam**.
- **Đồng bộ Lệnh 07 (02/12/2026):** vách B02 vẽ lại **440 mm** (Z 15–455; N-P1-20/N-P1-21 — vách trước khung frame85 + vách sau tấm đặc 280×440; khía B15 12×4); tay B13 rút 350 → **328,5 mm**; máng B **107,0 mm** (chốt sau quét roll test — §12; đuôi B xẻ rãnh tới s=107,0, 3 dải X 80–117/131–150/162–200, rãnh X 117–131/150–162); điểm chờ **(Y=−169,2, Z=207,0)**; bao cất **280×297×657,2 mm** (số cũ 655,7 thiếu boss đầu Ø28); bao D5 max **498,5 mm — ĐẠT R01**; S5 bộ nhân cam 4 nấc **ĐÃ DUYỆT 19:11 — ĐƯỢC CHẾ TẠO** (đĩa cam Ø45×3 PETG + gá S5 + 4 chốt + 3 lò xo — xem `danh-muc-stl.md` + `bang-cong.md`); cờ B16 **BỎ đế Ø42**. SVG `B02-vach-truoc-sau.svg` đã vẽ lại thành khung frame85; SVG `B15-gia-co-gap.svg` đã vẽ lại theo P8f\*; SVG `B09-mang-truot-gap.svg` thêm ghi chú đuôi xẻ rãnh.
- **Không push git, không sửa Lệnh 01/02, brief, điều lệ, không sửa code trong `src/`.**

## 1. Quy ước chung cho mọi file SVG

| Hạng mục | Quy ước |
|---|---|
| Tỉ lệ | **1 unit = 1 mm** (đúng Lệnh 01 P0-03 / Lệnh 02 §4.1). Kiểm chứng tỉ lệ bằng 3 số đo đối chiếu: thân 280 mm, bóng Ø40 mm, Formex 10 mm |
| Gốc tọa độ | Góc dưới–trái của tấm = (0, 0); X sang phải, Y lên trên; ghi rõ trên từng bản vẽ |
| Dung sai cắt | **±0,5 mm** (laser); dung sai lắp ráp ±1 mm (tính vào biên R01 worst-case — xem `bang-r01.md`) |
| Vật liệu / độ dày | Formex 10 mm hoặc mica 5 mm (ghi trên từng tấm); không mảnh nào "chưa rõ vật liệu" |
| Lỗ M3 | Lỗ bắt ốc M3. **Tình trạng thật (xem §3): trong các nguồn chuẩn KHÔNG có bất kỳ tọa độ lỗ M3 nào.** Vì vậy mọi file SVG trong đợt này chỉ chốt được **đường bao ngoài + kích thước đã chốt**; tọa độ lỗ để ở trạng thái **CHỜ ĐO** và KHÔNG được khoan/cắt lỗ theo bản vẽ này cho tới khi đo xong phép đo tương ứng |

## 2. Danh sách file SVG (thư mục `svg/`)

| File SVG | Mảnh | Vật liệu | Kích thước đã chốt (mm) | Trạng thái |
|---|---|---|---|---|
| `svg/B01-tam-day.svg` | B01 — tấm đáy khung thân | Formex 10 mm | 280 × 280 | Đường bao CHỐT; lỗ M3 CHỜ ĐO |
| `svg/B02-vach-truoc-sau.svg` | B02 — vách TRƯỚC khung frame85 (3 mảnh) + vách SAU tấm đặc | Formex 10 mm | Trước: 2 vách hông 76×440 + dải dưới 128×55 (Z 15–70); sau: 280×440 đặc | Đường bao CHỐT (Lệnh 06 — dải dưới CHỐT Z 70, audit TS 02/12/2026; Lệnh 07 N-P1-20/N-P1-21 vẽ lại 440 mm, y = 455−Z, khía B15 12×4); lỗ M3 CHỜ ĐO; **vách trước tấm đặc 280×440 VOID** |
| `svg/B02-vach-trai.svg` | B02 — vách trái | Formex 10 mm | 280 × 440; khe ôm ống Ø56 | Đường bao CHỐT (Lệnh 07 N-P1-20/N-P1-21: 450 → 440 mm); vị trí khe ôm ống THAM SỐ |
| `svg/B02-vach-phai.svg` | B02 — vách phải | Formex 10 mm | 280 × 440 | Đường bao CHỐT (Lệnh 07 N-P1-20/N-P1-21: 450 → 440 mm); lỗ M3 CHỜ ĐO |
| `svg/B03-tam-noc.svg` | B03 — tấm nóc / sàn đỡ tháp + khay | Formex 10 mm | 280 × 280 | Đường bao CHỐT; vị trí trục tháp + lỗ M3 CHỜ ĐO. **Cao độ trục tháp ĐÃ CHỐT Z=318 (cửa sổ [315,3; 320,8], O-1 đã giải — Lệnh 03 + kiểm chứng độc lập); ≤221,8 / ≤276,6 VOID (tiền đề sai) — xem `bang-r01.md` §3. KHÔNG cắt lỗ trục cho tới khi V-29 đo xong** |
| `svg/B04-ong-vit-tai.svg` | B04 — ống vít tải (tấm phẳng cuộn thành ống) | Mica 5 mm trong | 176 (chu vi = π × 56 = 175,9) × 300 (cao) | Kích thước CHỐT (suy ra từ Ø56 × 300); mối nối chồng THAM SỐ |
| `svg/B05-vit-tai-tham-chieu.svg` | B05 — vít tải, mặt cắt dọc THAM CHIẾU | PETG in 3D | Ø50, bước 45 mm, cao ~300, góc nâng ren 16,0° | **Không phải file cắt laser** — vít in 3D (xem `danh-muc-stl.md`) |
| `svg/B07-scoop-hut.svg` | B07 — scoop hút hông + con lăn | Scoop Formex 10 mm / mica 5 mm | Miệng scoop ~120 mm; khe sát sàn ~5 mm | Miệng CHỐT; chiều dài/rộng scoop, vị trí dọc hông, Ø con lăn CHỜ ĐO |
| `svg/B08-cua-vao-xa.svg` | B08 — cửa vào vít tải + cửa xả sự cố | Mica 5 mm (nắp xả) | Cửa vào ~55 mm; nắp xả ≥60 mm | Cửa vào CHỐT; kích thước tấm + vị trí nắp xả THAM SỐ. **Yêu cầu cửa dừng (Lệnh 03 — T8): cửa dừng ở cửa ra HOẶC giữ bóng khi dừng; tiêu chí: dừng 10 s, 0 bóng tụt quá 45 mm (1 bước vít) — xem `bang-cong.md` L4** |
| `svg/B09-khay-cho.svg` | B09 — khay chờ 2 ngăn (mặt bằng) | Formex 10 mm / mica 5 mm | Mỗi ngăn ~44 mm; cao độ Z~300; rộng ngoài suy ra 118 mm (= 2×44 + 3×10) | Ngăn + cao độ CHỐT; tọa độ khay so với trục tháp CHỜ ĐO |
| `svg/B09-mang-truot-gap.svg` | **B09 — máng trượt gập (BẢN PHÁC đường bao ngoài, Lệnh 04 — hướng chính đã duyệt; Lệnh 07 §2 + §12 — SỐ MỚI)** | Formex 10 mm / mica 5 mm | Điểm chờ (Y=−169,2, Z=207,0); hình học máng 2 đoạn — A 81,9 mm @12,5° + B 107,0 mm @8° (chốt sau quét roll test), đầu máng (Y=−106,0, Z=262,4); **đuôi B xẻ rãnh TOÀN CHIỀU DÀI tới s=107,0 (3 dải X 80–117/131–150/162–200; rãnh X 117–131/150–162 — MỞ-2)**; roll test ±10 mm Lệnh 07 ĐẠT 10/10 + 50/50 MC (hở mép nhỏ nhất 0,3 mm — BIÊN MỎNG) | **SƠ ĐỒ PHÁC — KHÔNG CẮT THEO.** Điểm chờ lấy từ code Lệnh 07; chiều rộng máng **CHỜ ĐO** (suy ra ≥44 mm vừa bóng Ø40 + 2 mm/bên) |
| `svg/B15-gia-co-gap.svg` | **B15 — giá giữ cờ (Lệnh 06 P8f\* — vẽ lại, thay phác Lệnh 03)** | Formex 10 mm (trụ) / PETG (khối bản lề, ống lót) | 2 trụ ray hẹp 12×140 (X 84–96/184–196, Y 6–14, Z 0–140) + 2 khối bản lề Z 140–153 (đỉnh PHẢI Z 153) + 2 tay cờ 12×6×178,5 (X=90/190) + ống lót S-D Ø14×30 trên cột cờ; điểm chờ (Y=−169,2, Z=207,0) (Lệnh 07 §2); cột cờ Ø10 × 140 (KHÔNG đế Ø42 — Lệnh 07 §3) | **SƠ ĐỒ PHÁC — KHÔNG CẮT THEO.** KHÔNG thanh ngang, KHÔNG tấm giá 60×180 (Lệnh 03 VOID); vị trí bản lề đã chốt (Y=−10, Z=150, chốt Ø3); rãnh V dẫn lỏng (khe 0,5–1 mm) + thử giữ cờ 5/5 **CHỜ ĐO** (xem file SVG) |
| `svg/B20-ga-mach.svg` | B20 — gá mạch ThingBot dạng rãnh trượt | Formex 10 mm / PETG | Rãnh trượt ±15 mm (dài rãnh 30 mm) | Rãnh CHỐT; kích thước mạch thật + kích thước tấm gá CHỜ ĐO (V-1) |

**Các mảnh phẳng còn lại trong bảng B01–B24 CHƯA có file SVG — và vì sao:**

| Mảnh | Vì sao chưa có SVG |
|---|---|
| B15 — giá giữ cờ | **ĐÃ CÓ SVG PHÁC mới theo Lệnh 06 P8f\*** (`svg/B15-gia-co-gap.svg`): 2 trụ ray hẹp 12×140 (cắt laser Formex — xem §2) + 2 khối bản lề PETG Z 140–153 (xem `danh-muc-stl.md`) + 2 tay cờ 12×6×178,5; tấm giá 60×180 (Lệnh 03) **VOID**; vị trí bản lề đã chốt (Y=−10, Z=150, chốt Ø3); rãnh V + thử giữ cờ **CHỜ ĐO** — xem file SVG, không cắt theo phác |
| B13 — tay 1 bậc | Tay là thanh nhôm hộp / Formex tiết diện hộp, dài 328,5 mm (Lệnh 07 §2 — cũ ~350 mm VOID), góc 0–85° — mặt cắt ngang + chiều dài cần chốt sau khi đo khối lượng tay (V-9/T3) và cao độ trục tháp (trục tháp ĐÃ CHỐT Z=318, O-1 đã giải; ≤221,8 / ≤276,6 VOID — xem `bang-r01.md` §3). Chưa có tiết diện hộp (rộng × cao thành) trong nguồn nào |
| B16 — cột cờ + cờ | Cột Ø~10 mm, cao 120–150 mm; cờ dài 70–100 mm, tỉ lệ 2:3 — là chi tiết mua/làm thủ công, không phải tấm cắt laser; kích thước chi tiết chờ chốt sau V-29 |
| B22 — gá động cơ TT | Kích thước TT thật chưa đo (V-3) — không có mẫu lỗ bắt để vẽ |
| B23 — đai + puli | Tỉ số truyền đai chưa đo — phải đo tốc độ vít có tải thật (K-B2) trước |
| B06, B10, B11, B12, B14, B17, B18, B19, B21, B24 | Không phải mảnh phẳng cắt laser (chi tiết PETG in 3D / mua sẵn / thép) — xem `danh-muc-stl.md` và `bom-gia-that.md` |

## 3. Bảng tọa độ lỗ M3 — TÌNH TRẠNG THẬT

> **Kết luận trung thực:** không có tọa độ lỗ M3 đầy đủ cho bất kỳ tấm nào trong đợt hồ sơ này, vì **không một nguồn chuẩn nào (brief §B, Lệnh 01/02, thẩm định môi trường, nghiên cứu nền tảng) ghi tọa độ lỗ**. Lệnh 02 §4.1 yêu cầu "tọa độ từng lỗ bắt ốc M3 (gốc tọa độ ghi rõ trên bản vẽ)" — yêu cầu này **chưa thể đáp ứng bằng số thật**; đáp ứng bằng số bịa sẽ vi phạm CG-2 và làm học sinh cắt sai. Bảng dưới ghi rõ từng tấm: lỗ nào, chờ phép đo nào, tiêu chí nào thì được chốt tọa độ.

| Tấm | Lỗ M3 cần có | Chờ phép đo | Tiêu chí để chốt tọa độ lỗ |
|---|---|---|---|
| B01 — tấm đáy | Lỗ bắt 4 vách B02; lỗ bắt gá TT M1/M2 (B22); lỗ bắt chân ống B04; lỗ bắt gá mạch/pin (B20/B21) | V-3 (kích thước TT thật + mẫu lỗ gá TT); V-1 (kích thước mạch thật); mô hình 3D chốt vị trí ống/khay | Gá TT khớp lỗ bắt TT thật; lỗ vách cách mép ≥10 mm (vách dày 10 mm); đo lại trên mô hình 3D trước khi cắt |
| B02 — 4 vách | Lỗ bắt tấm đáy B01; lỗ bắt tấm nóc B03; lỗ bắt gá TT; vách trái: lỗ/khe ôm ống Ø56; **vách trước nay là khung frame85 (Lệnh 06): 2 vách hông 76×440 + dải dưới 128×55 (Z 15–70) — lỗ bắt riêng từng mảnh, dải dưới có khía 12×4 mm ở mặt sau (2 chỗ X 84–96/184–196) cho trụ B15 bắt xuyên** | V-3; vị trí ống vít sau khi chốt (ống sát hông trái, trong bao 280) | Lỗ vách–đáy–nóc thẳng hàng theo phương đứng; khe ôm ống vừa Ø56, không kẹp ống |
| B03 — tấm nóc | Lỗ trục tháp S1 (B12); lỗ bắt khay B09; lỗ bắt 4 vách | V-29 (vị trí lỗ cờ → vị trí trục tháp); cao độ trục tháp ĐÃ CHỐT Z=318 (Lệnh 03 + kiểm chứng độc lập: cửa sổ [315,3; 320,8], O-1 đã giải; **≤221,8 mm / ≤276,6 mm VOID** (tiền đề sai) — cách tính xem `bang-r01.md` §3) | Trục tháp ở vị trí đã tính lại theo V-29; lỗ trục không trùng lỗ khay; **KHÔNG cắt lỗ trục cho tới khi V-29 đo xong** |
| B07 — scoop | Lỗ bắt trục con lăn; lỗ bắt vào vách trái | Thử scoop thật với đống bóng (S-P1-11: 10/10 bóng vào cửa, 0 kẹt) | Trục con lăn song song mặt sàn, khe ~5 mm giữ nguyên sau khi bắt |
| B08 — cửa vào/xả | Lỗ bắt nắp xả vào chân ống; lỗ bản lề nắp (nếu có); **lỗ bắt cửa dừng ở cửa ra (Lệnh 03 — T8)** | K-B2 (vít tải thật, 10 bóng, 0 kẹt); **T8** (dừng 10 s, 0 bóng tụt quá 45 mm) | Nắp xả mở được bằng tay, lấy được bóng Ø40 ra (nắp ≥60 mm); **cửa dừng ở cửa ra HOẶC giữ bóng khi dừng** — nếu T8 trượt (bóng tụt) thì cửa dừng là bắt buộc |
| B09 — khay chờ | Lỗ bắt khay vào tấm nóc/thân; lỗ bắt nắp lật S4 (B10) | Chốt vị trí trục tháp → đo tọa độ khay trên mô hình 3D; cốc Ø60 lọt vào khay, khe hở cốc–vách khay ≥2 mm | Tay 328,5 mm (Lệnh 07 §2) với tới khay; nắp lật gạt đúng ngăn cam/xanh 10 lần/màu |
| B20 — gá mạch | Rãnh trượt ±15 mm (đã vẽ); lỗ bắt gá vào thân | V-1 (đo mạch thật bằng thước/kẹp) | Gá ôm chắc mạch, không rung khi chạy; không khoan lỗ cố định theo số chưa xác minh |

**Quy trình chốt lỗ (bắt buộc trước khi cắt lỗ):** đo thật (T1–T8 trong Lệnh 02 §3) → cập nhật tọa độ lỗ vào file SVG tương ứng → ghi ngày đo + dụng cụ đo vào file này → cắt thử 1 tấm → ráp thử khớp lỗ mới cắt hàng loạt. **Học sinh chỉ được cắt đường bao ngoài của các tấm đã chốt ở §2; không cắt lỗ theo bản vẽ này.**

## 4. Ghi chú lắp ráp từng tấm

- **B01 ↔ B02:** 4 vách đứng trên tấm đáy, thành hộp 280×280×440 (Lệnh 07 N-P1-20/N-P1-21); vách dày 10 mm nên mặt trong hộp còn 260×260 mm — kiểm tra ống Ø56 + khay 2 ngăn + tháp xoay Ø700 quét đều nằm trong hộp này (xem `bang-r01.md` §2.2 về tháp quét vi phạm R01).
- **B02 trái ↔ B04:** ống vít Ø56 đặt sát hông trái, trong bao 280 mm, cao 300 mm (sàn → Z~300); khe ôm ống trên vách trái chỉ cắt sau khi chốt vị trí ống.
- **B03 ↔ B12/B09:** tấm nóc đỡ tháp xoay + khay chờ 2 ngăn ở Z~300; vị trí trục tháp và tọa độ khay là 2 tham số liên quan nhau — chốt cùng lúc sau V-29.
- **B04 ↔ B05/B08:** ống mica trong suốt để nhìn bóng; vít Ø50 trong ống Ø56 (khe hở 3 mm/bên); cửa vào ~55 mm ở chân ống; cửa xả sự cố ở chân ống.
- **B09 ↔ B10/B11 + máng trượt gập (Lệnh 03):** cửa ra vít tải → ngăn qua nắp lật S4; TCS3200 ở cửa ra, điểm đọc phải là điểm bóng DỪNG thật trong khay. **Máng trượt gập (Lệnh 07 §2 + §12):** bóng lăn từ khay qua máng ra điểm chờ (Y=−169,2, Z=207,0) ở mặt trước — A 81,9 mm @12,5° + B 107,0 mm @8° (chốt sau quét roll test), đầu máng (Y=−106,0, Z=262,4); khi cất gập sát mặt trước (không tính vào R01 cất); khi thi đấu mở ra, khóa chắc — xem `svg/B09-mang-truot-gap.svg` (bản phác theo số mới Lệnh 07).
- **B02 trước ↔ khung frame85 (Lệnh 06):** vách trước KHÔNG còn tấm đặc — chỉ 2 vách hông 76×440 + dải dưới 128×55 (Z 15–70, CHỐT Z 70); khoảng trống X 76–204 × Z 70–455 là lỗ khung (tay 328,5 mm đi qua khi hạ — audit TS 02/12/2026: R1/R2/FIRE 0 cặp danh nghĩa + dung sai sau khi hạ dải xuống Z 70). Trụ B15 bắt vít xuyên dải dưới (khía 12×4 mm mặt sau dải, 2 chỗ).
- **B15 ↔ mặt trước + điểm chờ (Lệnh 06 P8f\*):** giá cờ mới — 2 trụ ray hẹp 12×140 bắt từ đáy (KHÔNG bắt vào vách — vách trước đã thành khung), 2 khối bản lề PETG Z 140–153 (đỉnh PHẢI Z 153) + chốt Ø3 ở (Y=−10, Z=150), 2 tay cờ độc lập 12×6×178,5 ở X=90/190 (KHÔNG thanh ngang); ống lót S-D Ø14×30 gắn chặt vào cột cờ (thuộc về lá cờ); rãnh V chỉ dẫn lỏng (khe 0,5–1 mm); cột cờ đứng ở điểm chờ (Y=−169,2, Z=207,0) (Lệnh 07 §2) khi mở; cột cờ đi qua rãnh đĩa cốc B14 khi hạ D5 — ⛔ N-P0-19 DỪNG (rãnh 17×30 theo lệnh không chứa được cột/ống ở điểm chờ mới — xem báo cáo xây dựng Lệnh 07); khi cất tay cờ gập lên dọc trụ, cột cờ gập lên mặt trước (giữa cột Z=378,5). Thứ tự mở: cờ → máng A → máng B → chốt tiếp cận α=13°. Xem `svg/B15-gia-co-gap.svg` (bản phác, CHỜ ĐO rãnh V + thử giữ cờ).
- **B20 ↔ mạch ThingBot:** gá rãnh ±15 mm, không khoan lỗ cố định; vị trí pin/mạch ghi tọa độ vào bản vẽ sau khi đo (G-P2-06: pin + mạch ~100 g quyết định CoG).

## 5. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-1 LUẬT | QUA | Mọi kích thước lấy từ §B + §7; R01, RC01, RC04, RE03, P12/P13 được viện dẫn trong `bang-r01.md` / `bang-cong.md` |
| CG-2 SỐ ĐO THẬT | **CHƯA QUA** | 12/24 mảnh còn "chưa đo"; tọa độ lỗ M3 chưa có tấm nào — chờ T1–T8 |
| CG-3 CẮT ĐƯỢC | **CHƯA QUA (một phần)** | 13 file SVG đúng tỉ lệ 1 unit = 1 mm, dung sai ±0,5 mm, vật liệu + độ dày đầy đủ (Lệnh 03 thêm 2 file phác đường bao ngoài: máng trượt gập B09 + giá cờ gập B15 — ghi rõ CHỜ ĐO, KHÔNG cắt theo); nhưng chỉ cắt được ĐƯỜNG BAO NGOÀI của tấm đã chốt — lỗ M3 và 5 tấm (B13, B16, B22, B23 + chi tiết khác) chưa vẽ được. Cần xuất thêm file DXF khi Studio chốt mô hình 3D |
| CG-4..CG-8 | Xem từng file tương ứng | `danh-muc-stl.md` (CG-4), `bom-gia-that.md` (CG-5), `trinh-tu-lap.md` (CG-6), `mo-phong-180s.md` (CG-7), `bang-r01.md` + `bang-cong.md` (CG-8) |
