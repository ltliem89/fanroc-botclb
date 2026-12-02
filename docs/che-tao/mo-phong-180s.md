# MÔ PHỎNG TƯƠNG TÁC 180 S — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày lập:** 02/12/2026. **Người lập:** Agent Hồ sơ chế tạo (Đội Bot 2).
- **Nguồn:** `concepts_3_mau.md` §B.5 (timeline) + §B.2 (chuỗi cơ cấu) + §B.6 (rủi ro); `docs/lenh-cai-tien-01.md` P0-06 (13 điểm kiểm tra tương tác B-THU-01…05, B-THA-01…06, B-TIME-01/02); `docs/lenh-cai-tien-02.md` §5.
- **Mục đích:** kịch bản để **agent xây dựng** làm mô phỏng tương tác chạy thật trên preview và để **hội đồng (chuyên viên mặt 4)** đối chiếu khi chạy mô phỏng — bóng phải di chuyển liên tục, không kẹt, có đồng hồ 180 s, nút chạy/tạm dừng/chạy chậm. Video quay màn hình chỉ là bản ghi bổ sung — mặt vận hành chấm bằng mô phỏng tương tác, không chấm bằng video.
- **LỆNH 03 (02/12/2026) — NHÁNH HOÃN LEO ĐÃ CHỐT (ông chủ quyết):** kịch bản dưới đây chạy theo **nhánh 220đ (×1,00), không nâng robot**; 10 s cuối (170–180 s, Lệnh 08 — cũ 18 s 162–180 s) là dự phòng / lượt bóng hoặc kết thúc sớm. Mọi chỗ ghi /242đ đã sửa thành 220đ — nhánh giữ leo 242đ chỉ còn là phương án dự phòng (xem §4), chỉ quay lại khi T4 ĐẠT **và** ông chủ quyết lại.
- **Trạng thái:** đây là **kịch bản trên giấy** — mô phỏng tương tác thật do agent xây dựng/Studio làm theo kịch bản này; hồ sơ chế tạo không tự chạy mô phỏng.
- **Đồng bộ Lệnh 03 (02/12/2026, kiểm chứng độc lập vòng Lệnh 03; hiệu chỉnh Lệnh 04):** liên động DR-3 trong code (`TURRET.interlockMinRaisedElevDeg: 66,4°`, `interlockFoldedElevDeg: −59,0°`, dải vi phạm hai dải (23,3°–66,7°) + (113,3°–156,7°); quét bước 0,1° trong `buildRobot.ts`: elev làm việc −19,8° vi phạm hai dải, giữa 66,7°–113,3° an toàn; elev 66,4° = 0 vi phạm; gập −59,0° = 0 vi phạm); T8: dừng 10 s, 0 bóng tụt quá 45 mm. **(Lịch sử Lệnh 03 — `interlockFoldedElevDeg` và tư thế cất −59,0° đã VOID dưới Lệnh 06, xem bullet Lệnh 06 ngay dưới.)**
- **Đồng bộ Lệnh 06 (02/12/2026, P8f\* — SAT G1/G2 0 cặp):** liên động DR-3 MỚI — tháp CHỈ xoay khi tay dựng **≥66,4°**; tư thế cất cũ (45°, −59,0°) **VOID** (yaw ở −59,0° → Tay×Vách 57,58 mm) — `interlockFoldedElevDeg` đã XÓA khỏi code, tư thế cất mặc định là **STOW_UP (45°, +66,4°)**; chuyển cất ↔ chờ TUẦN TỰ (nâng lên +66,4° ở yaw 45° → yaw ở +66,4° → hạ ở yaw 0°); R2 **−39,0°** (rơi vật lý +3,3 mm); WAIT_POINT **Z=205,5** (tâm cốc + 5,5); thứ tự mở **cờ → máng A → máng B → chốt tiếp cận α=13°**; lái **16 mm TRƯỚC khi cắm cờ** (sim Lệnh 06: lái 148–150 s, cắm 150–152 s — Lượt 4 **+2 s**). **Đồng bộ Lệnh 07 (02/12/2026):** tay 328,5 mm + điểm chờ **(Y=−169,2, Z=207,0)** + máng B **107,0 mm** (chốt sau quét roll test — §12) + góc đặt bộ **(C)** R1 −60,61° / R2 −41,85° / FIRE −59,01° + **CẮM CỜ SỚM 10–30 s (BẮT BUỘC hình học) — bóng 30–162 s** + BỎ đế cờ Ø42 + S5 bộ nhân cam 4 nấc **ĐÃ DUYỆT 19:11 — sim CÓ cam thật** (4 bước 45°: cờ 10–12 s → máng A 26–27 s → máng B 27–28 s → chốt tiếp cận 28–30 s) + bao D5 max **498,5 mm — ĐẠT R01** + ⛔ N-P0-19 DỪNG (rãnh đĩa B14 17×30 không chứa được cột/ống ở điểm chờ mới — xem báo cáo xây dựng Lệnh 07) + ⛔ DỪNG MỚI (audit TS Lệnh 07: tư thế đặt bộ (C) R1 −60,61° / FIRE −59,01° làm ray tay B13 xuyên dải dưới vách trước B02 (Z 15–70): R1 danh nghĩa 12,3 mm, FIRE danh nghĩa 4,3 mm; R2/WAIT sạch — chờ hội đồng/nghiên cứu quyết, KHÔNG tự sửa). **Đồng bộ Lệnh 08 (02/12/2026 — ĐÓNG cả 2 DỪNG):** trục tháp hạ Z 318 → **315 mm** + góc đặt bộ **(C')** R1 −60,35° / R2 −41,46° / FIRE −58,74°; **WAIT cố định (Y −169,08, Z 207,0)** — elev chờ **−19,26°**, tâm cốc Z 207,0 / bóng nghỉ 212,5 / mép cốc Z 224 (không đổi khi hạ trục); **14 bóng, timeline bóng 30–170 s ở ~10 s/bóng** (11 s/bóng → 184 s VƯỢT 180 s — N-P2-08); **lùi 22 mm ở WAIT 30–32 s** sau khi cắm (cột thoát qua mép TRƯỚC rãnh (B)); rãnh đĩa **(B) 17×35,6 mở mép TRƯỚC — N-P0-19 ĐÓNG ở mức mô hình** (SAT Z=315); dải vách **BẬC THANG — N-P0-22 ĐÓNG** (SAT Z=315 0 cặp); bao cất **280×297×654,2 mm**.

## 1. Timeline tổng (180 s — §B.5, đã kiểm chứng: 10+20+25+45+45+25+10 = 180 s — Lệnh 07 §5.2: cắm cờ SỚM 10–30 s (20 s) dời bóng +20 s; Lệnh 08: **14 bóng 30–170 s ở ~10 s/bóng + 10 s dự phòng**; Lượt 4 còn 25 s vì cờ đã cắm)

| Lượt | Thời gian | Việc làm | Điểm | Ghi chú |
|---|---|---|---|---|
| Setup | −10–0 s | Nạp cờ sẵn vào giá giữ cờ B15 (không mang bóng lúc bắt đầu — luật); robot ở tư thế cất **STOW_UP (45°, +66,4°), bao 280×297×654,2 mm** (Lệnh 06/07/08 — tư thế cất cũ (45°, −59,0°) VOID; số cũ 657,2 ở Z=318; số cũ hơn 655,7 thiếu boss đầu Ø28) | — | Cờ ở giá B15; cờ mở **trước** máng (thứ tự: cờ → máng A → máng B → chốt tiếp cận) |
| Cắm cờ | 10–30 s | **CẮM CỜ SỚM — BẮT BUỘC hình học (Lệnh 07 §5.2):** mở cờ 10–12 s (giá B15 mở tới chốt tiếp cận α=13°, đáy cột Z 170,2 mm; cam S5 bước 1/4 0°→45°) → hạ D5 12–14 s (tay +66,4° → −19,26°, cốc hạ quanh cột qua rãnh đĩa B14 **(B) 17×35,6 mở mép TRƯỚC — N-P0-19 ĐÓNG ở mức mô hình, Lệnh 08**) → lái + cắm 14–30 s (cờ theo giá B15, rãnh V + C-clip giữ cột — cốc KHÔNG kẹp cột; lái 16 mm 27–28 s; cam S5 bước 2/4 máng A 26–27 s, bước 3/4 máng B 27–28 s, bước 4/4 chốt tiếp cận 28–30 s; cắm 28–30 s, đáy cột 165 → 130 mm) → **lùi 22 mm ở WAIT 30–32 s (cột thoát qua mép TRƯỚC rãnh (B) — Lệnh 08 §1.3; xong mới bắt đầu lượt bóng)** | 20 | Cắm muộn thì hạ D5 sẽ VA CỘT (N-P0-19) và không thể cắm cờ (điểm chờ bị cốc chiếm). Cờ KHÔNG đế Ø42 (Lệnh 07 §3); nghiêng sau nhả ~7,4° (luật cho 45°), bench C-9 20 lần quyết |
| 1 | 30–55 s | Hút 4 cam → thả Khu Chữa Cháy | 4×5 = 20 | Hút hông trái, vít tải nâng lên khay, nắp lật S4 gạt ngăn cam, tay đặt vào Khu Chữa Cháy (góc đặt bộ (C'): lửa −58,74°) |
| 2 | 55–100 s | Hút 3 cam + 1 xanh → 3 cam vào Khu CC, 1 xanh R1 | 15 + 5 = 20 | Bóng xanh đầu tiên — kiểm tra đọc màu + phân luồng lần đầu (góc đặt bộ (C'): R1 −60,35°) |
| 3 | 100–145 s | Như lượt 2 (3 cam + 1 xanh R1) | 15 + 5 = 20 | Lượt dài nhất (45 s) — đệm mỏng nhất |
| 4 | 145–170 s | Hút 2 xanh → R2 (**elev −41,46°**, bộ (C') Lệnh 08 — cũ (C) −41,85° VOID); cờ đã cắm 10–30 s | 2×10 = 20 | Không còn bước lấy/cắm cờ ở Lượt 4 (đã cắm sớm) |
| Leo | 170–180 s | **KHÔNG LEO (nhánh hoãn đã chốt — Lệnh 03):** 10 s cuối là **dự phòng** (hoặc lượt bóng bổ sung / kết thúc sớm); **không nâng robot, không móc/tời** | — | Móc/tời **CHƯA CHỨNG MINH** — xem §4 nhánh hoãn |
| **Tổng robot** | | **10 cam + 4 xanh (2 R1, 2 R2) + cờ (cắm 10–30 s)** | **100đ** | Điểm trận: nhiệm vụ = robot 100 + 2 đồng đội mỗi lượt ~60đ = 220đ; hệ số **×1,00 (hoãn leo)** → **220đ**. Cờ chỉ 20đ vì chỉ R1/R2 có bóng xanh (R3 trống), không đủ điều kiện 40đ |

**Ngân sách thời gian mỗi bóng: ~10 s** (hút + nâng + đọc + phân luồng + tay đặt). 14 bóng × 10 s = 140 s (30–170 s) + 10 s dự phòng = 180 s; **11 s/bóng → 154 s + 30 s = 184 s VƯỢT 180 s** (Lệnh 08, N-P2-08) — phải giữ ≤ 10 s/bóng. Vít chậm (>3 s/bóng, K-B2) thì timeline giãn ra — báo lại đội ý tưởng, không tự sửa timeline. Các lượt vừa đủ, đệm mỏng — không có thời gian cho kẹt vít hay đọc màu sai phải làm lại.

## 2. Kịch bản từng khâu (chuỗi hút → truyền → phân loại → thả → cắm cờ; 10 s cuối: dự phòng, không leo — Lệnh 08)

### 2.1. Hút (hông trái — con lăn + scoop B07, M3)

| Thời điểm trong lượt | Hành động | Điểm kiểm tra |
|---|---|---|
| Đầu lượt | Robot quay/áp hông trái vào đống bóng (dẫn động vi sai không đi ngang được — phải có thao tác quay/áp hông trong kế hoạch lái, S-P1-11) | B-THU-01: miệng scoop ~120 mm áp sát đống, khe ~5 mm sát sàn |
| Hút | Con lăn quay (M3) cuốn bóng vào miệng; bóng vào cửa vít ~55 mm, 1 bóng/nhịp | B-THU-02: chỉ 1 bóng vào mỗi nhịp; 2 bóng xếp dọc vẫn lọt — đai chung M3 đồng bộ nhịp phải thấy rõ (quay chậm tại cửa vào để thấy) |
| Kẹt | Nếu 2 bóng chui cùng lúc → mở cửa xả sự cố B08 ở chân ống, lấy bóng kẹt ra bằng tay | B-THU-03: cửa xả có mặt và mở được; sau khi xả, chuỗi chạy tiếp không kẹt lại |

### 2.2. Truyền (vít tải đứng B05 trong ống B04, M3 chung đai)

| Hành động | Điểm kiểm tra |
|---|---|
| Bóng xoắn ốc đi lên trong vít Ø50/ống Ø56 (khe hở 3 mm/bên), sàn → Z~300 | B-THU-04: bóng đi lên liên tục, không kẹt, vít không làm xước bóng; nâng 1 bóng ≤3 s (vít ≥133,3 rpm — K-B2: 10 bóng, 0 kẹt) |
| Vít dừng giữa chừng (khay đầy / đổi lượt) | B-THU-05: **bóng không tụt quá 45 mm (1 bước vít)** sau khi dừng 10 s (T8). **Yêu cầu cửa dừng (Lệnh 03): cửa dừng ở cửa ra HOẶC giữ bóng khi dừng** — nếu tụt thì thêm cửa dừng ở cửa ra (như Mẫu A) hoặc chạy vít liên tục (không dừng vít khi có bóng trong ống) — khẳng định "dừng vẫn giữ bóng" nhiều khả năng sai (F-B1: góc nâng 16,0°, gia tốc lăn ngược 1,93 m/s²). Yêu cầu cửa dừng ghi vào `ban-ve-laser.md` (B08) + `bang-cong.md` (L4) |
| Bóng tới cửa ra vít tải, vào khay chờ | B-THA-01: bóng dừng hẳn trong khay (điểm đọc là điểm DỪNG thật) rồi mới đọc màu |

### 2.3. Phân loại (TCS3200 B11 + nắp lật S4 + khay 2 ngăn B09)

| Hành động | Điểm kiểm tra |
|---|---|
| TCS3200 đọc màu khi bóng dừng trong khay; thử cả khi vít tải đang chạy | B-THA-02: đọc đúng ≥9/10 mỗi màu (K-B3). Đọc lỗi → S4 mặc định gạt sang ngăn cam |
| Nắp lật S4 gạt bóng sang ngăn cam hoặc ngăn xanh | B-THA-03: gạt đúng ngăn 10 lần/màu; bóng không kẹt ở nắp lật |
| Tay lấy bóng từ khay | B-THA-04: cốc Ø60 lọt vào khay, gắp được bóng, khe hở cốc–vách khay ≥2 mm. **ĐÃ CÓ SỐ MỚI (Lệnh 07 §2 + §12):** điểm lấy bóng là điểm chờ (Y=−169,2, Z=207,0); hình học máng/cốc đã chốt — A 81,9 mm @12,5° + B 107,0 mm @8° (chốt sau quét roll test; ~103,7 mm nghiên cứu TRƯỢT 9/10 + 43/50), đầu máng (Y=−106,0, Z=262,4); mô phỏng lăn vật lý Lệnh 07: 10/10 danh nghĩa + 50/50 Monte Carlo ±10 mm (hở mép nhỏ nhất 0,3 mm — BIÊN MỎNG, bench M-1/M-2 quyết định cuối) |

### 2.4. Thả (tháp xoay S1 + tay 1 bậc S2 + cốc nhả S3)

| Hành động | Điểm kiểm tra |
|---|---|
| Tháp xoay tới góc làm việc — **CHỈ xoay khi tay dựng ≥66,4° (Lệnh 06 — tư thế cất cũ (45°, −59,0°) VOID, KHÔNG xoay ở −59,0°)** | B-THA-05: không xoay khi tay vươn ngang ở hai dải 25°–65° + 115°–155° (vi phạm R01 — S-P0-05, Lệnh 08, tay 328,5 mm, elev −19,26°; dải không đổi so với Lệnh 07); được xoay ở 65°–115°; tay không chạm ống vít Ø56 (Z 0–300) ở mọi góc; S1 phanh giữ vị trí khi dừng |
| **Kiểm tra liên động DR-3 (Lệnh 06 — điểm mới B-THA-07)** | B-THA-07: thử xoay tháp ở elev làm việc (−19,26°, Lệnh 08) quét yaw 0–180° — **phải bị khóa, không xoay được ở 25°–65° và 115°–155°** (được xoay ở 65°–115°; quét trong code bước 1°, tay 328,5 mm, Lệnh 08); thử xoay khi tay dựng ≥66,4° — phải xoay được; thử xoay ở tư thế cất cũ −59,0° — **phải bị khóa (VOID — yaw ở −59,0° → Tay×Vách 57,58 mm)**; chuyển cất ↔ chờ TUẦN TỰ (nâng +66,4° ở yaw 45° → yaw ở +66,4° → hạ ở yaw 0°); thử dựng tay 0→85° mang bóng — bóng không rơi (cốc gimbal tự giữ thăng bằng, hoặc nắp giữ bóng nếu có); thử xoay ở elev −50° — **vẫn phải bị khóa** ("thu" không có nghĩa elev ≤ −50° chung chung) |
| Tay nâng/hạ 0–85° mang bóng; cốc ôm chắc không rơi | B-THA-06: cốc giữ bóng 10/10 khi tay nâng 0→85° (gắn cứng hay gimbal phải ghi rõ — F-B3); đặt bóng chậm, dừng 1 s cho hết rung mới mở cốc |
| Hạ cốc tới sát đáy rãnh rồi mở (ĐẶT, không thả rơi — ≤30 mm trên đáy) | B-TIME-01: bóng xanh đúng rãnh R1/R2 ≥9/10 (K-B5), không bóng sai vị trí (−3đ); bóng cam đúng Khu Chữa Cháy; không thả nhầm lên tầng trang trí (bóng xanh ở đó 0đ) |

### 2.5. Cắm cờ SỚM (10–30 s — giá giữ cờ B15 + cam S5; Lệnh 07 §5.2)

| Hành động | Điểm kiểm tra |
|---|---|
| Giá cờ B15 mở tới chốt tiếp cận **α=13° (đáy cột Z 170,2 mm)** 10–12 s; cam S5 bước 1/4 (0°→45°) nhả chốt cờ | B-TIME-02 (một phần): cờ mở TRƯỚC máng (thứ tự: cờ → máng A → máng B → chốt tiếp cận); cờ không rơi khi mở; **cốc KHÔNG kẹp cột — cờ do rãnh V + C-clip giữ** |
| Hạ D5 12–14 s (tay +66,4° → −19,26°); cốc hạ quanh cột cờ qua rãnh đĩa B14 **(B) 17×35,6 mở mép TRƯỚC** | **N-P0-19 ĐÓNG ở mức mô hình (Lệnh 08):** rãnh (B) D5 / cắm / lùi đều SẠCH (SAT Z=315); hạ D5 trên mô hình thật phải thử C-11 (20/20) — rãnh kín (A) VOID ở cắm cờ |
| Robot căn mặt trước **vuông góc** với mép chân núi, mặt trước tì sát chân núi (gap=0) | Quy tắc lái bắt buộc (G-P1-03): tiếp cận lệch → lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với |
| **Lái 16 mm TRƯỚC khi cắm cờ** (cột giữ cao, đáy ≥165 mm), rồi mới hạ tay cắm cờ | Sim: lái 27–28 s (flagDriveMm 0→16 mm), cắm 28–30 s (đáy cột 165 → 130 mm); cam S5 bước 2/4 (máng A) 26–27 s, bước 3/4 (máng B) 27–28 s, bước 4/4 (chốt tiếp cận) 28–30 s; **không cắm khi chưa lái đủ 16 mm** |
| Cột cờ ở spec Y=−183,9 mm (sau lái → −199,9 mm), tâm lỗ −204,5 mm — chênh 4,6 mm trong lỗ Ø45 (datum = cột cờ, KHÔNG phải tâm cốc — Lệnh 07 §1.4); ấn cờ thẳng đứng vào lỗ Ø45 | Cắm 5/5 trên núi thật (T2): cờ vào lỗ, đứng vững nghiêng ≤45° sau khi nhả (thực tế ~7,4° vì KHÔNG đế Ø42), R01 ≤500 mm lúc cắm (479,2 mm ở điểm chờ) |
| Cờ đứng vững sau khi nhả | Cờ nghiêng ≤45°; không đổ trong 5 s sau khi nhả |

### 2.6. 10 s cuối (170–180 s — nhánh hoãn leo đã chốt, Lệnh 03; Lệnh 08 rút còn 10 s dự phòng)

| Hành động | Điểm kiểm tra |
|---|---|
| **KHÔNG LEO:** 10 s cuối là **dự phòng** (hoặc lượt bóng bổ sung / kết thúc sớm); **không nâng robot, không móc/tời** | Không có điểm leo nào trong nhánh hoãn — móc/tời (B17–B19) không lắp lên robot; M4 bỏ trống |
| (Tham khảo — nhánh giữ leo dự phòng, chỉ quay lại khi T4 ĐẠT + ông chủ quyết lại) Robot chạy từ khu bóng tới thanh thang (thời gian di chuyển CHƯA tính trong ngân sách 20 s — phải đo); móc thụ động vươn lên thanh 657,4 mm (≥207,4 mm trên đỉnh robot 450 mm); tời vít vô tận M4 kéo robot lên; tự khóa khi ngắt điện | Treo tải thật 30 s không tụt (T4); leo 650 mm ≤20 s (chưa kể di chuyển); đỉnh móc khi treo ~697 mm <850 mm; di chuyển Đất→Nước 436 mm; thời gian di chuyển + móc + tời phải đo toàn trình |

## 3. Kiểm tra kẹt / rơi / va chạm (chạy trong mô phỏng, ghi kết quả từng lượt)

| Loại | Điểm kiểm tra trong mô phỏng | Tiêu chí đạt |
|---|---|---|
| Kẹt | Vít tải (2 bóng cùng lúc, bóng xoay theo vít, bóng mài/xước thành ống — F-B4); nắp lật S4; cốc kẹt khay; tháp quét chạm ống vít | 0 kẹt trong 14 bóng/lượt đấu (10 cam + 4 xanh); cửa xả sự cố mở được khi cần |
| Rơi | Bóng rơi khỏi cốc khi tay nâng 0→85° (F-B3); bóng rơi khi tháp xoay lúc tay dựng; cờ rơi khỏi giá khi robot chạy/va chạm | 0 rơi trong 14 bóng; cờ giữ 5/5 khi xe chạy 2 m + phanh gấp + quay 180° ×5 (chuẩn V-C7 mẫu C, áp dụng tương tự) |
| Va chạm | Tay 328,5 mm quét vòng Ø657 chạm ống Ø56/khay/thân; bánh xe chạm chân núi khi tì sát (gap=0); 2 robot cùng làm 1 núi (chân núi 414 mm < 600 mm cần cho 2 mặt — làm tuần tự, S-P2-07) | 0 cặp xuyên nhau ở vị trí lắp ráp + 3 mức phân rã trung gian 25%/50%/75% (Lệnh 01 P1-06); tay–ống va chạm = 0 ở mọi góc làm việc |
| R01 | Mọi tư thế trong mô phỏng (xem `bang-r01.md`) | Không tư thế nào vượt 500 mm một chiều / 300 mm chiều còn lại / 850 mm cao; riêng hai dải xoay 25°–65° + 115°–155° khi tay vươn ngang là FAIL (Lệnh 08 — dải không đổi so với Lệnh 07) — mô phỏng phải khóa liên động L1 |

## 4. Hai nhánh leo trong mô phỏng

**Nhánh đã chốt — hoãn leo (mặc định trong kịch bản trên, Lệnh 03):** mô phỏng chạy phiên bản không leo: bỏ móc/tời khỏi mô hình, 10 s cuối (170–180 s, Lệnh 08 — cũ 18 s 162–180 s) là dự phòng (hoặc lượt bóng / kết thúc sớm); **không nâng robot**; điểm trận **220đ** (×1,00).

**Nhánh dự phòng — giữ leo:** chỉ chạy khi T4 ĐẠT **và** ông chủ quyết quay lại leo: mô phỏng chạy đủ móc → tời → treo hoàn toàn trong Khu Đất, có đồng hồ đo thời gian leo; nếu leo ≤20 s (chưa kể di chuyển) + treo 30 s không tụt (T4) thì giữ leo, điểm trận 242đ. Mô phỏng phải có công tắc chọn nhánh hoãn/giữ để hội đồng đối chiếu cả hai — không giấu nhánh nào.

## 5. Yêu cầu kỹ thuật của mô phỏng (để agent xây dựng đối chiếu)

- Chạy được trên preview trong ≤10 s; có **đồng hồ 180 s** hiển thị; nút chạy/tạm dừng/chạy chậm; bóng di chuyển liên tục không kẹt qua đủ chuỗi hút → vít tải → phân loại → tay/tháp → vào khu → cắm cờ (nhánh hoãn leo: **không nâng robot**).
- Chuyên viên mặt 4 chạy trực tiếp trên preview và xem bóng đi qua đủ 14 điểm kiểm tra tương tác: B-THU-01…05, B-THA-01…07 (B-THA-07 liên động DR-3 mới — Lệnh 03), B-TIME-01/02 (báo cáo vòng 1 §7).
- Phân rã 13 mảnh 0% → 50% → 100% + lắp lại đúng (video màn hình); bấm từng mảnh hiện mã + vật liệu + độ dày + kích thước; tỉ lệ 1 unit = 1 mm (3 số đo đối chiếu); quét xuyên nhau = 0 cặp.
- Sau khi sửa xong: `commit + push` toàn bộ code app + file giao lên repo `fanroc-botclb` (việc của Studio/agent xây dựng — **agent hồ sơ chế tạo không push git**).

## 6. Cổng CG — tự đánh giá

| Cổng | Trạng thái | Ghi chú |
|---|---|---|
| CG-7 CHẠY ĐƯỢC | **CHƯA QUA** | Kịch bản mô phỏng đầy đủ (timeline, từng khâu, 14 điểm kiểm tra — Lệnh 03 thêm B-THA-07 liên động DR-3, kiểm tra kẹt/rơi/va chạm, nhánh hoãn leo mặc định + nhánh giữ leo dự phòng); nhưng **mô phỏng tương tác thật chưa có** — do agent xây dựng/Studio làm theo kịch bản này. Các phép thử vật lý K-B2/K-B3/K-B5/T8 cũng chưa làm (chưa có bóng/vít thật); T4 không còn chặn (leo đã hoãn) |
| CG-1/CG-8 | QUA (một phần) | Timeline + điểm khớp §B.5; R01 mọi tư thế viện dẫn trong `bang-r01.md` |
