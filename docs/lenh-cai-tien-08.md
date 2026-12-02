# LỆNH CẢI TIẾN 08 — Bot 2 "ThingBot 02" · Mẫu B (Vòng 2)

Ngày: 02/12/2026 · Repo: `ltliem89/fanroc-botclb` · App: "ThingBot 02" · AI Studio: `clbkhkthimlam@gmail.com`
Mẫu: **Mẫu B — vít tải đứng Ø50/Ø56 + tháp xoay ±180° + tay 1 bậc 328,5 mm, leo HOÃN** · Code local: `~/workspace/fanroc-bot2`
Xây tiếp trên Lệnh 07 (commit `ce0c2b0e`, vừa đẩy lên git) — KHÔNG sửa Lệnh 01/02/03/04/05/06/07, không sửa brief master (`research_notes/.../concepts_3_mau.md`), không sửa bản copy brief trong repo, không sửa điều lệ Hội đồng. KHÔNG push git (Mi na kiểm chứng rồi đẩy). KHÔNG cắt laser / in 3D hàng loạt cho tới khi gate đạt (§11).

**Căn cứ:** nghiên cứu Lệnh 08 (`research_notes/fanroc-robot-design/vong2-bot2/nghien-cuu-lenh08.md`, 370 dòng, §0–§10 + 2 phụ lục — script `sat_lenh08_bot2.py`, 640 dòng, stdlib only, exit 0, ~0,7 s, VERDICT ĐẠT + `sat_lenh08_out.txt`, 148 dòng — chạy lại độc lập khớp hệt) + kiểm chứng độc lập Lệnh 07 (`vong2-bot2/kiem-chung-doc-lap-lenh07.md`, 306 dòng — **CHƯA ĐẠT 2 P0 (1 còn mở + 1 mới) / 3 P1 (1 còn mở + 2 mới) / 4 P2 (1 còn mở + 3 mới), robot 0đ/100đ**) + định nghĩa agent nghiên cứu (`research_notes/fanroc-robot-design/agent-nghien-cuu-cai-tien.md`, 8 cổng CG-1..CG-8) + Brief §B + luật V4 (`fanroc_text.txt`).

**⛔ DỪNG GIỮA CHỪNG — LỆNH 07 (ghi lại ở đây vì KHÔNG được sửa file Lệnh 07):** Lệnh 07 sửa đúng 2 trong 3 P0 nó nhận, ở mức mô hình: N-P0-20 (bao D5) về 498,5 mm — xác nhận độc lập; N-P0-21 (bỏ đế cờ Ø42) đóng bằng bỏ đế — xác nhận độc lập; bộ góc (C) tính lại độc lập khớp ±0,01°; S5 vào thiết kế đúng số; SVG B02 + timeline cắm sớm đúng. **Nhưng đường triển khai vẫn bị chặn bởi 2 P0: N-P0-19 (CÒN MỞ, DỪNG 1 — rãnh đĩa 17×30 làm đúng như lệnh nhưng SAI hình học ở điểm chờ MỚI: trục cột Y=−183,9 nằm hoàn toàn trong đĩa đặc, ΔY −14,82; va chạm từ elev −8,50°; xuyên 15,82/17,82 mm ở WAIT; tay kẹt cách WAIT 11,3°) và N-P0-22 (MỚI, DỪNG 2 — Tay B13 × dải dưới vách trước ở tư thế đặt bộ (C): R1 xuyên danh nghĩa 12,3 mm, FIRE 4,3 mm)**. Hệ quả: tay không xuống được WAIT → không bóng nào vào được cốc (thu 0đ), không đặt được bóng nào (thả 0đ), không lấy/cắm được cờ (cờ 0đ). **Điểm thật: robot 0đ/100đ, trận 0đ/220đ** (phần robot). **Gate cắt thử §11 Lệnh 07: KHÔNG ĐẠT** — chưa cắt thử. Lệnh 08 này sửa đúng 2 P0 đó + N-P1-18 (còn mở) + N-P1-22/N-P1-23 (mới) + O-1 tính lại + đồng bộ hồ sơ. TUYỆT ĐỐI KHÔNG quay lại rãnh 17×30 mở mép sau hay dải Z 70 đều; đường triển khai vẫn là **P8f\***, nay sửa giao diện cốc–cột + dải vách bậc thang + khe máng 2 + gốc `assembledCenter` + hạ trục tháp.

## 0. Kiểm tra danh tính (Bước 0) + quyết định đã chốt (Mi na / ông chủ, 02/12/2026)

**Bước 0 — builder PHẢI kiểm tra trực tiếp file trước khi làm, DỪNG LẠI nếu tên không khớp (quy tắc tên bot, ông chủ dặn 01/12/2026):**
1. `index.html` title chứa "Bot 2 · Mẫu B" (theo Lệnh 06 §0: `Bot 2 · Mẫu B — Vít tải đứng Ø50 + Tháp xoay ±180° | ThingBot FANROC`) ✓
2. `metadata.json` name chứa "Bot 2" + "Mẫu B" (theo Lệnh 06 §0: `Bot 2 — ThingBot 02 · Mẫu B (Vít tải đứng Ø50 + Tháp xoay ±180°)`) ✓
3. File chính `src/data/robotSpec.ts` ("Mẫu B" 6 lần) + `src/three/buildRobot.ts` ("Mẫu B" 2 lần) là Mẫu B, không phải Mẫu A/C ✓
4. Đủ **24 mã mảnh B01–B24** (kiểm bằng grep, không thiếu mã nào) ✓
5. Repo chốt là `ltliem89/fanroc-botclb` (theo Lệnh 05 §0; thư mục local `~/workspace/fanroc-bot2` **không phải git repo** và chỉ là tên thư mục local, KHÔNG phải tên repo) ✓

| # | Quyết định | Ghi chú |
|---|---|---|
| D-1 | **N-P0-19 CHỌN: rãnh (B) mở mép TRƯỚC [−26..+9,60], dài 35,6 mm** — phương án duy nhất SẠCH cả 3 giai đoạn (D5 / cắm / lùi) mà không thêm thao tác. Dự phòng: rãnh kín (A) + nâng-trước-khi-cắm tới elev −4,0°. | Lệnh 07 §1.1 sai dấu (mở mép SAU + lùi thoát qua mép sau) — sửa thành mở mép TRƯỚC, lùi thoát qua mép TRƯỚC. Xem §1. |
| D-2 | **N-P0-22 CHỌN: dải BẬC THANG (a3)** — đoạn giữa X 116–164 hạ tới đỉnh Z 17, 2 đoạn bên giữ Z 70 (giữ trụ B15). LOẠI (b) đổi góc đặt nông hơn và (c) đổi đường đi — cả hai đều CHẾT theo SAT. | Giữ nguyên bộ góc (C)/(C') + tầm với + bù lún + khoảng lái gần núi. Xem §2. |
| D-3 | **N-P1-18 CHỌN: nới khe máng 2 X 150–162 → 149–163** + bench V9-5 đo sai số yaw thật; dư 0,44–0,45 mm ở góc dung sai là tiếp xúc góc, KHÔNG sửa được bằng nới khe — chỉ cữ yaw ±0,5° hoặc đo V9-5 mới đóng hẳn. | Cữ yaw CHỈ làm nếu V9-5 > ±0,5°. Xem §3. |
| D-4 | **N-P1-22/N-P1-23 CHỌN: sửa gốc `assembledCenter`** (B15: local z = Y−10; B22: local theo bảng §4) + quét lại TOÀN BỘ chi tiết khác cùng mẫu lỗi. | In bảng đối chiếu gốc–local cho mọi chi tiết B01–B24. Xem §4. |
| D-5 | **Hạ trục tháp Z 318 → 315 mm (bộ (C'))** — biên WAIT 0,09 → 1,09 mm. Đội xây phải chạy lại TOÀN BỘ SAT ở Z=315 trước khi cắt. | Hạ Z KHÔNG sửa N-P0-22 (FIRE −58,74° vẫn dốc hơn ngưỡng sạch −58,1°). Xem §5. |
| D-6 | **Máng B giữ 107,0 mm** (cửa sổ thật [105,5; ~108,5] với tiêu chí hở mép ≥ 0); **cửa sổ O-1 tính lại: Z ≤ 318,27 mm** (cận dưới cũ 315,3 VOID cho tay 328,5 mm). | Bench M-1/M-2 quyết (0 lần cấn mép). Xem §5. |
| D-7 | **Không cắt thử trước khi CG-2 + CG-4 + CG-7 qua** — chỉ cắt thử 1 bộ sau khi cổng qua. Khoảng trống trước núi ≥ 45 mm + V-29 MAX 4 núi vẫn CHƯA ĐO. | Xem §9, §11. |
| D-8 | Leo vẫn HOÃN, điểm **220đ**, trần sau Lệnh 08 là **100đ/220đ** (nếu sửa đúng + qua bench) — robot 100đ (cờ 20 + R1 20 + R2 20 + FIRE 20 + cam 20) + đồng đội 120đ; leo HOÃN nên không có ×1,8. | Rủi ro lớn nhất: biên bao D5 1,5 mm (worst-case 0,0) + biên WAIT 1,09 mm — đều mỏng, phụ thuộc dung sai chế tạo. |

### 0.1. ⚠️ BẢNG GÓC ĐẶT — 3 BỘ, KHÔNG TRỘN (đọc kỹ trước khi sửa góc)

Lệnh 08 đổi trục tháp (Z 318 → 315 mm) nên góc đặt có thêm một bộ mới. Ba bộ dưới đây đều đúng ở điều kiện của riêng chúng; trộn là sai số.

| Bộ góc | R1 | R2 | FIRE | Nguồn | Ai dùng |
|---|---|---|---|---|---|
| (C) Tay 328,5 mm, trục Z=318, đã bù lún rãnh 1,90 mm | **−60,61°** (tầm với 326,9 mm) | **−41,85°** (327,2 mm) | **−59,01°** (326,9 mm) | Lệnh 07 §0.1 — kiểm chứng độc lập khớp ±0,01° (R1 −60,62° / R2 −41,86° / FIRE −59,01°) | Chỉ để đối chiếu / bench D-2/D-4 cũ; **KHÔNG dùng làm góc đặt sau khi hạ trục** |
| **(C') KẾT HỢP — đội xây dùng (trục Z=315)** | **−60,35°** (324,3 mm) | **−41,46°** (325,2 mm) | **−58,74°** (324,3 mm) | Nghiên cứu Lệnh 08 §6 (K5) | **Đội xây CHỈ dùng bộ này** |
| (B) Bù rãnh trên tay 350 mm cũ | **−54,46°** | **−38,60°** | **−53,18°** | Lệnh 07 §1.2 — chỉ để phân tích | Không dùng làm góc đặt thật |

**Ghi rõ lệch giữa (C) và (C'):** hạ trục 3 mm làm góc nông hơn ~0,26° (R1 +0,26° / R2 +0,39° / FIRE +0,27°) và tầm với ngắn hơn ~2,6 mm. **Lưu ý xác minh:** bộ (C') **chỉ có trong nghiên cứu Lệnh 08 §6 (K5), script `sat_lenh08_bot2.py` chạy ở Z=318** (K0/K1/K3/K6) — đội xây PHẢI chạy lại toàn bộ SAT ở Z=315 (xem §5.3) và kiểm chứng độc lập PHẢI tính lại độc lập bộ (C') trước khi chốt. Góc đặt cũ (trước Lệnh 07): R1 −55,00° / R2 −39,00° / FIRE −53,70°.

**Ghi nhận mâu thuẫn (KHÔNG dừng lệnh — đã phân xử):** header nghiên cứu Lệnh 08 ghi `sat_lenh08_out.txt` 132 dòng, nhưng đo trực tiếp file là **148 dòng** — lệch số dòng ghi chú, nội dung output khớp hệt khi chạy lại (exit 0). Header Lệnh 04 vẫn ghi "Repo: `ltliem89/fanroc-bot2`" — đó là nhãn CŨ, từ trước lần đổi bản đồ repo. Lệnh 08 này ghi repo đúng là `fanroc-botclb`; KHÔNG sửa lén file Lệnh 04/05/06/07.

## 1. (a) Rãnh đĩa cốc B14 (B) mở mép TRƯỚC — sửa N-P0-19 (DỪNG 1, còn mở)

**Lỗi (kiểm chứng Lệnh 07 §4, N-P0-19):** rãnh 17×30 theo Lệnh 07 (X ±8,5; Y −4..+26, mở mép SAU) được đội xây làm **ĐÚNG như lệnh** trong mô hình + specs + docs — nhưng **SAI hình học ở WAIT MỚI** (tay 328,5 mm + điểm chờ (Y −169,2, Z 207,0)): trục cột Y=−183,9 nằm hoàn toàn trong đĩa đặc (ΔY −14,82), va chạm từ elev −8,50°, xuyên 15,82/17,82 mm ở WAIT. Rãnh cần thật Y **[−21,8..+9,6], dài 31,4 mm, mở mép TRƯỚC** (số kiểm chứng — đội xây báo [−21,7..+11,6] 33,3 mm: đầu −21,7 khớp, đầu +11,6 thừa 2,0 mm vì lấy từ ống ở WAIT tay 350 cũ; kết luận DỪNG không đổi). Nguyên nhân gốc: nghiên cứu Lệnh 07 §2.3 chỉ kiểm rãnh ở WAIT cũ (ΔY +4,6), không tính lại ở WAIT mới.

**Luật V4:** R01 (dòng 551): rãnh đĩa không chạm R01 (đĩa Ø52 nằm trong thân), nhưng D5 (hạ tay mang cờ) phải giữ bao R01 ≤ 500 mm — xem §7 (bao max 498,5 mm, biên 1,5 mm). R05 (dòng 557) + dòng 653: cấm chi tiết rời có thể rơi ra hoặc vướng robot khác; rãnh đĩa là cắt trên đĩa liền khối (không thêm chi tiết rời) — tuân thủ. Cấm dùng rãnh làm "khe bẫy" giữ cột bằng ma sát quá lớn: cột phải thoát tự do khi lùi (xem §1.2).

### 1.1. Số chốt — rãnh (B) mở mép TRƯỚC (phương án CHỌN, nghiên cứu §2)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Rãnh trên đĩa đáy cốc B14 | Khoét rãnh **rộng 17 mm (X ±8,5 so với trục cốc) × dài 35,6 mm theo Y từ −26 mm đến +9,60 mm** (tương đối tâm cốc), **mở ở mép TRƯỚC** của đĩa. **Rãnh in sẵn trong STL** (không cắt sau) — cắt trên đĩa B14 hiện có, không làm đĩa mới | **17×35,6 mm; X ±8,5; Y −26..+9,60** |
| D5 (hạ, elev +66,4° → −19,8°, α=13°) | Quét toàn đường: **SẠCH** (K3) | 0 cặp |
| Cắm cờ (α 13° → 0° ở WAIT) | **SẠCH** (K3) | 0 cặp |
| Nâng sau cắm (elev −19,8° → −5,0°/−4,0°) | **SẠCH** (K3/K8c, tới −4,0°) | 0 cặp |
| Lúc lùi khỏi cờ đã cắm | Robot lùi **22 mm ở WAIT** — cột ΔY −19,42 → −41,42, thoát qua mép TRƯỚC mở tới −26 (K3 xác nhận) | **Lùi 22 mm** |
| Độ bền đĩa | Đĩa Ø52 (diện tích 2123,7 mm²) mất rãnh (B) 599 mm² (**28,2%**); còn **1525 mm² (71,8%)** + thành cốc Ø52 đỡ quanh chu vi — đủ chắc. PETG 3 mm giữ bóng Ø40 (~2,7 g) + lực ngang cột trượt qua rãnh trong D5 — tải không đáng kể | Còn 71,8% |
| Bóng ngồi trên rãnh | Bóng Ø40 trên rãnh rộng 17 mm lún **1,90 mm** (20 − √(20² − 8,5²)) — bóng tựa lên 2 mép dài của rãnh + thành cốc, không rơi qua (rãnh 17 mm < bóng 40 mm). Lún đã bù trong bộ góc (C)/(C'). **Rơi R1 sau rãnh (bộ (C)): 11,8 mm** (giới hạn 13,8 mm — biên 2,0 mm) ✓ | Lún 1,90 mm; rơi 11,8 mm |
| Bóng lệch ngang | Bóng lệch ngang tối đa 6 mm trong cốc (Ø52 − Ø40) vẫn nằm trên rãnh, không thoát qua mép trước mở (bóng Ø40 > rãnh 17 mm) | — |

**Bằng chứng cần:** STL cốc mới có rãnh (B) + SAT toàn đường P8f\* với đĩa có rãnh (B) (0 cặp ở D5/WAIT/R1/R2/FIRE + dung sai) + bench D-2 (10/10 bóng ở lại rãnh R1) + bench C-11 (cắm cờ 20 lần qua rãnh, §9).

### 1.2. ⛔ SỬA SAI DẤU của Lệnh 07 §1.1 — đọc kỹ trước khi làm trình tự

- **Lệnh 07 §1.1 ghi "lùi ~22 mm thoát qua mép sau" là SAI DẤU.** Robot lùi (về phía −Y, ra xa núi) làm ΔY = Y_cột − Y_cốc GIẢM (cột ở xa hơn về phía trước so với cốc). Cột chỉ thoát qua mép TRƯỚC của rãnh (mép −Y), không phải mép sau. Thao tác đúng với rãnh (B): **sau khi cắm (α=0°), lùi robot 22 mm ở WAIT — cột ΔY −19,42 → −41,42, thoát qua mép trước mở tới −26** (K3 xác nhận). Không cần nâng tay. **Ghi chú cho đội xây: sửa Lệnh 07 §1.1 trong hồ sơ** (mở mép TRƯỚC, lùi thoát qua mép TRƯỚC) — không để sai dấu trong hồ sơ.
- **PHÁT HIỆN MỚI — rãnh kín (A) [−21,82..+9,60] KHÔNG cắm được cờ:** kiểm chứng Lệnh 07 §4 kết luận "[−21,8..+9,6] đủ cho cắm" là **SAI** — kiểm chứng chỉ xét ống lót (Ø14, ΔY −14,82 → mép ống −21,82, vừa đúng biên rãnh), không xét cột (Ø10) khi cắm: ở α=0° trục cột Y=−188,5, mép trước cột ΔY = −188,5 − (−169,08) − 5 = **−24,42**, vượt rãnh 2,60 mm. Cột cắm sâu hơn ống 4,6 mm về phía trước (trục cột dịch từ −183,9 ở α=13° sang −188,5 ở α=0°). Rãnh kín (A) chỉ dùng được kèm thao tác nâng-trước-khi-cắm (xem §1.3). **Bài học: mọi thay đổi hình học phải tính lại ở TƯ THẾ MỚI (bài học N-P0-19) — không dùng số tính ở tư thế cũ.**

### 1.3. Dự phòng (chỉ dùng khi phương án (B) trượt bench)

| Phương án | Khi nào dùng | Nội dung + số chốt |
|---|---|---|
| (A) kín [−21,82..+9,60] + nâng-trước-khi-cắm | Chỉ khi (B) thất bại bench | Rãnh kín dài 31,4 mm, cắt 534 mm² (25,2%), còn 1590 mm² (74,8%). Trình tự: hạ D5 tới WAIT → **nâng tay tới elev −4,0° TRƯỚC khi cắm** (đáy đĩa Z 277,6, hở 7,6 mm trên đỉnh cột đã cắm Z 270 — K3) → cắm cờ (α 13° → 0°) trong khi tay đang nâng → hạ tay về WAIT sau khi cắm. Thêm 1 thao tác + 1 điểm dừng. **KHÔNG dùng nâng tới −5,33° (hở 0,0 mm — biên 0) hay −5,0° (hở 1,9 mm — biên mỏng).** Lưu ý: (A) xuyên 0,03 mm ở WAIT trong D5/nâng (ống lót — artifact biên: trục cờ thật Y=−183,93 không phải −183,9, nên rãnh ở đúng biên 0 với ống); lùi ở WAIT với (A) KẸT mép trước (cột cần ΔY −24,42, rãnh chỉ tới −21,82) — vì vậy (A) BẮT BUỘC nâng trước khi cắm, không lùi được |
| (C) vành đỡ trong cốc | Chỉ khi bench C-9 cho thấy đĩa rãnh (B) võng > 1 mm hoặc bóng lún > 2,5 mm | Thêm vành đỡ PETG 2 mm dưới đĩa (vành Ø52, khoét lỗ Ø20 ở tâm cho cột đi qua) — vành đỡ không chạm cột (lỗ Ø20 > cột Ø10 + ống Ø14, hở 3 mm mỗi bên). Chỉ làm khi bench thất bại |
| (D) cốc kẹp bên | Chỉ khi cả (B) và (C) đều thất bại | Bỏ đĩa đáy, thay bằng 2 càng kẹp bên ôm bóng ở đường xích đạo (càng PETG 3 mm, ôm 120° mỗi bên, hở trước cho cột). Đây là thiết kế lại cốc — chỉ dùng khi (B)+(C) đều thất bại, vì đổi toàn bộ động học đặt bóng (góc đặt + rơi phải tính lại) |

**Đường nâng sau cắm (dự phòng chung):** K8c quét nâng elev −19,8° → −4,0° với dải bậc thang (mid_top=17) + rãnh (B): **0 cặp — SẠCH**. Đường nâng luôn sẵn sàng làm thao tác thoát dự phòng.

**Đổi trong code:** `buildRobot.ts` (đĩa đáy cốc B14: rãnh (B) 17×35,6 mm, X ±8,5, Y −26..+9,60, mở mép TRƯỚC — sửa đĩa chữ C cũ mở mép sau thành rãnh (B); STL cốc mới) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt rãnh (B) + chú thích; ghi rõ rãnh 17×30 mở mép sau của Lệnh 07 là SAI hình học ở WAIT mới, không dùng làm số hiện hành; ghi rõ (A) kín KHÔNG cắm được cờ nếu không nâng trước) · `docs/che-tao/ban-ve-laser.md` + `docs/che-tao/danh-muc-stl.md` (STL cốc mới có rãnh (B)) · `docs/che-tao/trinh-tu-lap.md` (bước 9 viết lại: trình tự D5 → lái tới → cắm → **lùi 22 mm ở WAIT thoát qua mép TRƯỚC** → đặt bóng; ghi rõ dự phòng (A) + nâng tới −4,0°) · `RobotViewport.tsx` (trình tự cắm + lùi theo rãnh (B)).

**Kiểm:** SAT toàn đường P8f\* với đĩa có rãnh (B): **0 cặp** ở D5/WAIT/R1/R2/FIRE + dung sai; bench D-2 10/10 ở góc (C'); bench C-11 20/20 cắm qua rãnh không kẹt (trượt tự do, lực < 1 N); lùi 22 mm thoát rãnh qua mép TRƯỚC (xem §9).

## 2. (b) Dải dưới vách trước thành BẬC THANG (a3) — sửa N-P0-22 (DỪNG 2, P0 mới)

**Lỗi (kiểm chứng Lệnh 07 §5, N-P0-22):** bộ góc đặt (C) (R1 −60,61° / R2 −41,85° / FIRE −59,01° — đã kiểm chứng độc lập khớp ±0,01°) dốc hơn góc cũ, nên ray tay cắt mặt phẳng vách ở Z thấp hơn: tâm ray ở vách R1 **Z 69,4** (đỉnh dải Z 70 — chỉ còn 0,6 mm), FIRE Z 84,9. R1 xuyên danh nghĩa **12,28 mm**, FIRE **4,32 mm** (K0 tái hiện đúng số kiểm chứng tới 0,02 mm). Quyết định dải Z 70 của Lệnh 06 (tính ở góc cũ −55°, ray Z 111,4) nay vô hiệu.

**Nguyên nhân gốc bị sót:** `sat_lenh07_bot2.py` import SAT/mô hình từ `verify_bot2_l05.py`, trong đó `cup_tip` dùng tay **350 mm** và `arm_boxes_lenh06` dựng ray 350 mm; bước 0 của nó kiểm đĩa ở WAIT CŨ (140, −188,5, 200). Nghiên cứu Lệnh 07 KHÔNG BAO GIỜ quét hình học mới (328,5 mm) ở tư thế đặt — các số tay mới (bao D5 498,5, WAIT, bộ góc (C)) chỉ là giải tích. Audit TS (dùng tay mới) tìm ra N-P0-22, nhưng SAT Python của nghiên cứu không có cơ hội tìm. Script Lệnh 08 tự chứa hoàn toàn trên tay 328,5 mm (K0 tái hiện đúng số kiểm chứng tới 0,02 mm). **Bài học: audit phải quét tổ hợp danh nghĩa chính xác + quét MỌI cặp module, KỂ CẢ cặp ở tư thế ĐẶT (bài học N-P0-22).**

**Luật V4:** R01 (dòng 551): không miễn tư thế trung gian hay tư thế đặt — mọi tư thế trong trận đều phải ≤ 500 mm một hướng / ≤ 300 mm hướng còn lại. N-P0-22 là xuyên vật lý (tay đâm qua vách trước của chính robot), không phải vi phạm R01 — nhưng nó chặn chuỗi đặt bóng hoàn toàn (tay không thể tới tư thế đặt). Không có "rủi ro trọng tài" nào được chấp nhận ở đây (nguyên tắc đứng của Lê: thiết kế sạch, không đánh cược với luật). R05 (dòng 557): vách trước là chi tiết kết cấu — không được cắt bỏ hoàn toàn nếu làm khung yếu đi (xem §2.2 về vai trò kết cấu của dải).

### 2.1. Số chốt — dải BẬC THANG (a3) (phương án CHỌN, nghiên cứu §3.3)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Dải dưới vách trước B02, đoạn giữa | **X 116–164 hạ tới đỉnh Z 17** (dải Z 15–17, cao 2 mm, coi như bỏ) | Đỉnh Z 17 |
| Dải dưới vách trước B02, 2 đoạn bên | **X 76–116 / 164–204 giữ Z 70** (dải Z 15–70 như cũ) | Đỉnh Z 70 |
| Kết quả SAT | K1: **0 cặp toàn bộ** (R1/R2/FIRE/WAIT danh nghĩa + dung sai elev ±2°/yaw ±0,5°) | 0 cặp |

**Số quét dải (K1 — quét đỉnh dải Z 70 → 15 mm, bước 1 mm, ở R1/R2/FIRE/WAIT danh nghĩa + dung sai):**

| Đỉnh dải | Kết quả |
|---|---|
| Z 70 (hiện tại) | R1 xuyên 12,28 / FIRE 4,32 mm |
| Z 28 | Boss đầu tay xuyên 4,89 / ray xuyên 2,89 mm (K8a) |
| Z 20 | Chỉ boss đầu tay xuyên 1,21 mm; ray SẠCH (K8a) |
| **Z 17** | **0 cặp toàn bộ — SẠCH** (đỉnh cao nhất cho 0 cặp) |
| Z 15–16 | SẠCH (nhưng dải chỉ còn 0–1 mm — vô nghĩa) |

**K8a — cặp nào chặn:** ở đỉnh Z 28, cả boss đầu tay (Ø28 ở đầu tay) xuyên 4,89 mm VÀ ray xuyên 2,89 mm; ở đỉnh Z 20, chỉ còn boss xuyên 1,21 mm (ray đã sạch). **Boss đầu tay là cặp chặn cuối** (cần đỉnh ≤ 17 mm); ray một mình chỉ cần đỉnh ≤ ~25 mm. Dải hạ đều tới Z 17 chỉ còn cao 2 mm — thực chất là bỏ dải ở giữa (vì vậy phải làm bậc thang, giữ 2 đoạn bên cho trụ B15 — xem §2.2).

**Biên ngang của đoạn giữa:** ray ở yaw ±1° nằm X 126,4/158,4 (+1°) và 121,6/153,6 (−1°) — trong đoạn giữa 116–164, biên ngang tối thiểu **5,6 mm** (121,6 − 116) ✓. Boss đầu tay ở yaw ±1° cũng trong đoạn giữa (boss X ~124–156 ở vách).

**Số tái hiện N-P0-22 (K0 — để đội xây + kiểm chứng đối chiếu):** R1 danh nghĩa xuyên **12,28 mm** (kiểm chứng: 12,3); dung sai elev ±2°/yaw ±0,5° (9 mẫu): **2,34–22,37 mm, 9/9 mẫu xuyên**. FIRE danh nghĩa xuyên **4,32 mm** (kiểm chứng: 4,3); dung sai **0,00–14,42 mm, 6/9 mẫu xuyên**. R2/WAIT: 0,00–0,00 mm, 0/9 — SẠCH. Ngưỡng sạch gần nhất (bước 0,1°): elev **−58,1°** cho cả R1 và FIRE — R1 cần nông hơn 2,51°, FIRE cần nông hơn 0,91°. Tâm ray tại mặt phẳng vách: R1 **Z 69,4**, FIRE Z 84,9, R2 Z 192,6, WAIT Z 267,6. Góc cũ −55° cho Z 111,4 (đó là mép DƯỚI của ray tại mặt trong vách Y=10, không phải tâm ray) — quyết định dải Z 70 của Lệnh 06 tính ở góc cũ nay vô hiệu.

### 2.2. Vai trò kết cấu của dải + bench khung

Dải Z 15–70 nối 2 vách hông ở đáy trước + làm mặt bắt trụ B15 (trụ bắt xuyên dải ở Y 6–10, Z 15–70; khối bản lề Z 140–153 ở trên dải, không chạm dải). Với (a3):
- Trụ B15 ở X 84–96 / 184–196 — nằm trong 2 đoạn bên giữ Z 70 (X 76–116 / 164–204) ✓ — mặt bắt trụ KHÔNG đổi.
- Khối bản lề cờ (X 84–96/184–196, Y −14–14, Z 140–153) ở trên dải, không chạm dải ✓.
- Khung vẫn kín: sàn B01 (Z 0–15) + 2 vách hông + vách sau + 2 đoạn bên của dải tạo thành khung hộp; chỉ hở 48 mm ở giữa đáy trước (X 116–164, Z 17–70) — chỗ ray tay đi qua. **Bench C-6/C-7** (xem §9) kiểm độ cứng khung sau khi cắt bậc thang: ấn vách trước 5 N, đo võng ≤ 1 mm. Nếu võng > 1 mm, thêm giằng chéo dưới sàn (Z 0–15, không chạm ray — ray ở Z ≥ 66 ở vách) hoặc thanh ngang dưới Z 15.

### 2.3. ⛔ (b) Đổi góc đặt (C) nông hơn ~2,6° — LOẠI

K2 kiểm tính khả thi: góc sạch −58° (cùng tầm với 326,9 mm) thì cốc R1 ở (Y −33,2, Z 40,8) — **rơi vật lý 19,4 mm, VƯỢT giới hạn 13,8 mm**. Z cốc tối đa cho rơi ≤ 13,8 mm là 35,2 mm; ở tầm với tối đa 328,5 mm góc nông nhất đạt được là **−59,42°** (cần −58,1° để sạch) — **KHÔNG ĐẠT**. Giữ Z cốc 33,2 mm, Y cốc xa nhất (tầm với tối đa) −23,7 mm → góc −60,11° (chỉ nông hơn 0,50° so với −60,61° hiện tại — không đủ 2,51° cần thiết). **LOẠI.**

### 2.4. ⛔ (c) Đổi đường đi (nâng tay trước khi hạ tới tư thế đặt, hoặc tiếp cận khác) — LOẠI

Xuyên nằm Ở tư thế đặt cuối (không phải trên đường tới) — mọi đường đi đều kết thúc ở cùng tư thế đặt (R1 −60,61°) — xuyên vẫn còn. **LOẠI.** (Đổi tầm với — tay dài hơn — cũng không: tay đã chốt 328,5 mm.)

**Đổi trong code:** `buildRobot.ts` (dải dưới vách trước B02 thành bậc thang: đoạn giữa X 116–164 đỉnh Z 17, 2 đoạn bên X 76–116 / 164–204 đỉnh Z 70 — sửa `front_wall_stepped`; giữ nguyên bộ góc (C)/(C') + tầm với + bù lún + khoảng lái gần núi 40,4/28,3/38,9 mm — không đổi) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt dải bậc thang + chú thích; ghi rõ dải đều Z 70 của Lệnh 06 là VOID ở góc (C); cập nhật `TURRET.placePoseWallCollision` — ghi DỪNG 2 — thành đã đóng bằng dải bậc thang) · `docs/che-tao/ban-ve-laser.md` + SVG B02 (vẽ lại dải bậc thang kèm tọa độ) · `docs/che-tao/trinh-tu-lap.md` (trình tự cắt dải bậc thang + bench C-6/C-7).

**Kiểm:** SAT R1/R2/FIRE/WAIT danh nghĩa + dung sai elev ±2°/yaw ±0,5° (9 mẫu/vùng) với dải bậc thang: **0 cặp toàn bộ** (kể cả tổ hợp danh nghĩa chính xác — xem N-P2-10, §6); bench C-6/C-7 võng ≤ 1 mm ở 5 N; thử đặt R1/R2/FIRE 10 lần ở góc (C') (xem §9).

## 3. (c) Nới khe máng 2 — sửa N-P1-18 (còn mở)

**Lỗi (kiểm chứng Lệnh 07 §10.1, N-P1-18):** nới khe máng 1 (118–130 → 117–131, MỞ-2 của Lệnh 07) KHÔNG làm giảm cặp nào ở yaw ±1° (0,40–1,44 mm, giống hệt Lệnh 06); sạch ở yaw ±0,5°. K4 tái hiện đúng: elev −21,8° yaw ±1°: 0,40–0,42 mm (máng A × ray); −19,8°: 0,84–0,85 mm (máng B × ray); −17,8°: 1,43–1,45 mm (máng B × ray). Trục tách ≈ (−1,00, ±0,02, ±0,10) — gần như thuần X (tiếp xúc ngang). Nới khe 1 không giúp vì cặp chặn là ray 2 với mép PHẢI của dải giữa (X=150) — khe 1 không chạm tới. Thêm nữa: **không có chặn cứng yaw ±0,5° nào được thiết kế ở Lệnh 07** (không cữ cơ khí, không clamp phần mềm — chỉ có giả thiết audit); sai số yaw S1 thật (V9-5) vẫn chưa đo.

### 3.1. Số chốt — nới khe máng 2 (phương án CHỌN, nghiên cứu §4)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Khe máng 2 | **X 150–162 → 149–163** (1 mm mỗi bên) — sửa CAD máng B (dải giữa X 131–149, dải phải X 163–200) | **149–163** |
| Dải giữa máng | Còn **18 mm** (từ 19 mm) — bóng lăn trên dải giữa, **bench M-1/M-2 chạy lại** sau khi nới (xem §9) | 18 mm |
| Kết quả SAT (K8b) | elev −21,8° / −19,8° ở yaw ±1°: **SẠCH**; elev −17,8° ở yaw ±1°: còn **0,45 mm** (xem §3.2) | −21,8°/−19,8° SẠCH |

### 3.2. Vì sao nới khe không đóng hẳn — PHÁT HIỆN MỚI (tiếp xúc góc, cross-axis)

Dư 0,44–0,45 mm ở elev −17,8° + yaw ±1° là **tiếp xúc góc**: trục tách của cặp còn lại không phải thuần X mà là trục chéo (cross-axis) — độ xuyên dọc trục chéo không đổi khi dịch mép dải theo X (dịch mép 1–2 mm làm tâm dải dịch theo, triệt tiêu nhau trong công thức SAT). Bằng chứng: 4 cấu hình khe/dải khác nhau cho cùng 0,44–0,45 mm — nới khe 2 tới 148–164 (2 mm/bên): 0,44 mm; nới cả 2 khe (116–132 + 149–163): 0,45 mm; hẹp dải giữa đối xứng 133–147 + khe 2: 0,44 mm. **KHÔNG nới thêm** — nới thêm không hơn 1 mm/bên, chỉ làm dải giữa hẹp đi vô ích. Nới khe chỉ sửa được tiếp xúc ở mép dải (1,45 → 0,45 mm), không sửa được tiếp xúc góc còn lại. Tiếp xúc góc chỉ xảy ra ở **góc dung sai** (elev −17,8° = −19,8° + 2° VÀ yaw ±1° cùng lúc — góc của hộp dung sai). Ở yaw ±0,5° (mọi elev): **0 cặp — SẠCH** (K4).

**K8d — cặp 0,44 mm là dải nào (tên dải riêng, elev −17,8° / yaw ±1°, cấu hình hiện tại):** yaw +1°: B-strip1 (giữa, X131–150) × ray phải **1,45 mm**; A-strip1 (giữa) × ray phải 0,45 mm; B-strip0 (trái, X80–117) × ray trái 0,44 mm. Yaw −1° (đối xứng): B-strip2 (phải, X162–200) × ray trái 1,43 mm; B-strip1 × ray trái 0,45 mm; A-strip2 × ray trái 0,45 mm. Sau khi nới cả 2 khe: chỉ còn 1 cặp mỗi bên (B-strip1 × ray phải 0,45 mm ở +1°; B-strip2 × ray trái 0,44 mm ở −1°) — **tiếp xúc góc (cross-axis)**.

### 3.3. Đóng hẳn bằng đo + cữ yaw (dự phòng, chỉ làm khi cần)

1. **Bench V9-5 đo sai số yaw thật của S1** (xem §9): nếu ≤ ±0,5°, N-P1-18 đóng bằng đo (dư 0,45 mm không bao giờ xảy ra — chỉ xảy ra ở yaw ±1°). Nếu > ±0,5°, làm cữ yaw (mục 2).
2. **Dự phòng — cữ yaw ±0,5° (chỉ làm nếu V9-5 > ±0,5°):** cữ cơ khí thụ động — chốt định vị trên đĩa tháp (đĩa Ø52 ở Z 318, chốt Ø3 cắm vào rãnh cung ±0,5° trên đế tháp) HOẶC clamp phần mềm (giới hạn lệnh yaw S1 trong [−0,5°, +0,5°] quanh 0° ở WAIT + cảnh báo nếu encoder vượt). Cữ cơ khí ưu tiên (không phụ thuộc code). **Không làm cữ trước khi có số V9-5** — tránh thêm cơ cấu không cần thiết.
3. **Chấp nhận dư 0,45 mm ở góc dung sai:** 0,45 mm nằm trong dung sai chế tạo laser (±1–2 mm) — trên robot thật có thể là khe hở hoặc cọ nhẹ, không phải kẹt (P1, không phải P0). Ghi vào hồ sơ là "dư góc dung sai, chờ V9-5".

**Đổi trong code:** `buildRobot.ts` (khe máng 2 X 150–162 → 149–163; dải giữa X 131–149, dải phải X 163–200) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt khe máng 2 + chú thích; ghi rõ nới khe 1 không giúp vì cặp chặn ở mép phải dải giữa X=150; ghi rõ dư 0,45 mm góc dung sai + chờ V9-5) · `docs/che-tao/ban-ve-laser.md` + SVG máng B (khe 2 mới kèm tọa độ).

**Kiểm:** SAT WAIT ở elev −21,8°/−19,8°/−17,8° × yaw ±1°/±0,5°/0° sau nới: **−21,8°/−19,8° SẠCH ở ±1°; −17,8° còn 0,45 mm ở ±1°; mọi elev SẠCH ở ±0,5°**; bench V9-5 (sai số yaw thật S1) + roll test M-1/M-2 lại sau nới (dải giữa 18 mm).

## 4. (d) Sửa gốc `assembledCenter` — sửa N-P1-22 / N-P1-23 (mới)

**Nguyên nhân gốc (K7 — tái hiện từ code `buildRobot.ts` + `robotSpec.ts`):** mẫu lỗi chung — **tác giả dùng gốc tọa độ SAI khi tính tọa độ local** — cụ thể, dùng Y_gốc = 140 (tâm robot) thay vì Y_gốc thật của chi tiết khi tính thành phần local z (trong code, local z = Y − Y_gốc).

### 4.1. B15 — gốc (140, 10, 230); local z trong code = Y − 140 (sai), đúng phải là Y − 10

| Chi tiết | Local z trong code | Y thật trong mô hình | Y đúng | Lệch | Local z đúng |
|---|---|---|---|---|---|
| Trụ | −130 | −120 | +10 | **−130 mm** | **+0** |
| Khối bản lề | −140 | −130 | 0 | **−130 mm** | **−10** |
| Chốt | −150 | −140 | −10 | **−130 mm** | **−20** |
| flagArmPivot | −20 | −10 | −10 | 0 mm (đúng) | −20 (giữ) |

Chỉ `flagArmPivot` đúng vì tác giả tính nó riêng (không qua công thức Y−140). Hệ quả: trụ/khối/chốt B15 nằm sai 130 mm về phía trước (Y âm) — trụ ở Y −120 thay vì +10, tức trụ "treo" trước vách thay vì bắt xuyên dải dưới. **Cách sửa:** sửa `assembledCenter` của B15 HOẶC (đúng hơn) sửa công thức local z trong `buildRobot.ts` thành Y − 10 cho mọi chi tiết con của B15, rồi đặt local z theo bảng trên. Kiểm tra lại bằng SAT: trụ B15 × dải dưới phải chạm (bắt xuyên), không xuyên vách.

### 4.2. B22 — gốc (140, 208, 32); local trong code

| Chi tiết | Local trong code | Thật trong mô hình | Đúng | Lệch | Local đúng |
|---|---|---|---|---|---|
| Bánh trái | (−134, −9, 68) | (X 6, Y 276, Z 23) | (X 20, Y 208, Z 32,5) | X −14 / Y **+68** / Z −9,5 | **(−120, +0,5, +0)** |
| Bánh phải | (134, −9, 68) | (X 274, Y 276, Z 23) | (X 260, Y 208, Z 32,5) | X +14 / Y **+68** / Z −9,5 | **(+120, +0,5, +0)** |
| Mô-tơ M1 | (−84, 0, 68) | (X 56, Y 276, Z 32) | (X 56, Y 208, Z 32) | X 0 / Y **+68** / Z 0 | **(−84, 0, +0)** |
| Mô-tơ M2 | (84, 0, 68) | (X 224, Y 276, Z 32) | (X 224, Y 208, Z 32) | X 0 / Y **+68** / Z 0 | **(+84, 0, +0)** |
| Bánh thụ động trước | (0, −10, −100) | (X 140, Y 108, Z 22) | (X 140, Y 40, Z 9) | X 0 / Y **+68** / Z **+13,0** | **(0, −23, −168)** |
| Bánh thụ động sau | (0, −10, 100) | (X 140, Y 308, Z 22) | (X 140, Y 240, Z 9) | X 0 / Y **+68** / Z **+13,0** | **(0, −23, +32)** |

**Phân biệt 2 loại lỗi trong B22:**
- **Lệch Y +68 (mẫu lỗi gốc):** mọi chi tiết con đều +68 mm theo Y — tác giả dùng Y_gốc = 140 (tâm robot) thay vì 208 khi tính local z (208 − 140 = 68). Sửa bằng cách đặt lại local z theo bảng (hoặc sửa `assembledCenter`).
- **Lệch X ±14 / Z −9,5 (bánh) và Z +13,0 (bánh thụ động): SAI MỤC TIÊU, không phải sai gốc** — tác giả đặt bánh ở X ±134 thay vì ±120 (hốc bánh ở X 20/260, tức ±120 so với tâm 140) và Z 23 thay vì 32,5 (tâm bánh); bánh thụ động ở Z 22 thay vì 9 (lơ lửng 13 mm trên sàn; bánh sau Y 308 ra ngoài thân Y>280). Sửa local theo bảng trên.
- **Lưu ý:** tâm bánh Z=32,5 so với trục mô-tơ Z=32 — lệch 0,5 mm (nén lốp / rơ trục; bench V-1/V-3 kiểm — xem §9).

### 4.3. Quét lại TOÀN BỘ chi tiết khác cùng mẫu lỗi

Với mỗi chi tiết, kiểm tra `assembledCenter` có khớp gốc tọa độ dùng trong local không (đặc biệt các chi tiết có gốc Y ≠ 140). Đội xây Lệnh 08 phải **in bảng đối chiếu gốc–local cho mọi chi tiết B01–B24** và đưa vào kiểm chứng (N-P2-10: audit phải quét tổ hợp danh nghĩa chính xác — xem §6).

**Đổi trong code:** `buildRobot.ts` + `robotSpec.ts` (sửa B15/B22 theo bảng §4.1/§4.2; quét lại toàn bộ chi tiết khác cùng mẫu lỗi; bảng đối chiếu gốc–local B01–B24) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp B15/B22 sau sửa + kiểm tra lắp ráp CG-6).

**Kiểm:** probe vị trí thế giới trên scene graph thật: trụ B15 ở Y +10 (khối 0, chốt −10), bánh ở (X 20/260, Y 208, Z 32,5), bánh thụ động ở (X 140, Y 40/240, Z 9); SAT lại các cặp liên quan B15/B22 sau sửa (trụ B15 × dải dưới chạm bắt xuyên, không xuyên vách; bánh không cọ sàn/hốc).

## 5. (e) Máng B giữ 107,0 mm + cửa sổ O-1 tính lại + hạ trục tháp Z 318 → 315 mm (bộ (C'))

### 5.1. Máng B 107,0 mm — giữ, nhưng biên mỏng

Roll test ĐẠT 10/10 + 50/50 MC (Lệnh 07), nhưng tiêu chí ĐẠT của script quét (`sweep-b.mjs`) chỉ đếm bóng vào cốc — ở B=109,0 min rim là **−0,1 mm** (cấn mép nhẹ) mà vẫn gắn cờ ĐẠT, nên biên trên của cửa sổ [105,5; 109,0] là biên mềm. Với tiêu chí hở mép (min rim ≥ 0), cửa sổ thật là **[105,5; ~108,5]**; B=107,0: min rim **+0,3 mm MC / +5,5 mm danh nghĩa** — ở giữa cửa sổ thật. **Giữ B = 107,0 mm.** Bench M-1/M-2 (xem §9) phải xác nhận 0 lần cấn mép (không chỉ đếm bóng vào cốc) + đo lệch tâm rãnh R2 (16,3 mm, chưa kiểm chứng) + lái chính xác (20,6 mm đo thật vs 16 mm sim — đội xây đo lại).

### 5.2. Cửa sổ O-1 — tính lại cho tay 328,5 mm (K5)

Spec ghi O-1 [315,3; 320,8] tính cho tay 350 mm cũ — **VOID cho tay 328,5 mm**. Điểm chờ cố định (Y −169,08, Z 207) — do máng + cờ quyết, không do trục. K5 tính lại:

| Điều kiện | Công thức (cốc được lệch ≤ 10 mm so với tâm bóng — cốc Ø60, bóng Ø40) | Giới hạn Z |
|---|---|---|
| (a) Cờ/chờ: dy = 309,08 mm (từ trục tới điểm chờ) | Z ≤ 207 + √(328,5² − 309,08²) | **Z ≤ 318,27 mm — CHẶN** |
| (b) R1: bóng Y −24,6 (lái gần 40,4 mm), Z 25 | Z ≤ 25 + √((328,5+10)² − 164,6²) | Z ≤ 320,79 mm |
| (c) R2: bóng Y −91,7 (lái gần 28,3 mm), Z 100 | Z ≤ 100 + √((328,5+10)² − 231,7²) | Z ≤ 346,77 mm |

**Cửa sổ mới: Z ≤ 318,27 mm, chặn bởi (a). Cận dưới cũ 315,3 VOID** (nó tính từ tư thế cất cũ (45°, −59°) — với STOW_UP, cận dưới là cơ khí: cột B12 cao 180 mm, đế Z 150; Z=318 → cột 180 mm; Z=315 → cột 177 mm).

| Z trục | R1 | R2 | FIRE | WAIT (tầm với / biên) |
|---|---|---|---|---|
| 318,0 (hiện tại) | −60,61° (326,9) | −41,85° (327,2) | −59,01° (326,9) | 328,41 mm / **biên 0,09 mm** |
| 316,0 | −60,44° (325,1) | −41,59° (325,8) | −58,83° (325,1) | 327,74 mm / biên 0,76 mm |
| **315,0 (khuyến nghị)** | **−60,35° (324,3)** | **−41,46° (325,2)** | **−58,74° (324,3)** | **327,41 mm / biên 1,09 mm** |

### 5.3. Hạ trục tháp Z 318 → 315 mm (bộ (C')) — số chốt

**Biên WAIT 0,09 mm ở Z=318 thực chất bằng 0** (dung sai chế tạo ±1–2 mm — cốc có thể không với tới điểm chờ trên robot thật). Hạ trục 3 mm (Z=315, cột B12 180 → 177 mm) cho biên WAIT **1,09 mm** + góc nông hơn ~0,26° (R1 −60,35° / R2 −41,46° / FIRE −58,74° — gọi là bộ (C')). Lưu ý:
- Hạ Z **KHÔNG sửa N-P0-22** (FIRE −58,74° vẫn dốc hơn ngưỡng sạch −58,1° — vẫn cần dải bậc thang §2).
- Bao D5 (498,5 mm) không đổi (bao là độ dài Y, không phụ thuộc Z trục).
- STOW_UP: đỉnh Z 657,2 → 654,2 mm (vẫn ≤ 850 mm) ✓.
- **Đội xây phải chạy lại toàn bộ SAT ở Z=315 trước khi cắt** (K0/K1/K3/K6 trong script này chạy ở Z=318; ray ở vách hạ 3 mm theo trục — vẫn trong đoạn giữa dải bậc thang X 116–164, nhưng phải xác nhận bằng SAT, không bằng suy luận).
- Rơi R1 sau rãnh (bộ (C)): 11,8 mm (giới hạn 13,8); R2 ở −39,0° rơi +3,3 mm (nghiên cứu Lệnh 05); rơi FIRE với bộ (C') đội xây đo lại (góc FIRE −58,74° đã bù lún +0,17° — xem §9 K-B5).

**Đổi trong code:** `buildRobot.ts` (trục tháp Z 318 → 315; cột B12 180 → 177 mm) · `robotSpec.ts` / `thingbotSpecs.ts` (O-1 mới Z ≤ 318,27 mm, Z=315 khuyến nghị; góc đặt bộ (C'); chú thích cửa sổ [315,3; 320,8] cũ là VOID cho tay 328,5 mm) · `RobotViewport.tsx` (tư thế đặt bộ (C') + WAIT ở Z=315) · `docs/che-tao/ban-ve-laser.md` + SVG B12 (cột tháp 177 mm) · `mo-phong-180s.md` (góc đặt bộ (C')) · `bang-r01.md` (cửa sổ O-1 mới).

**Kiểm:** SAT lại toàn bộ ở Z=315: K0/K1 (dải bậc thang 0 cặp) + K3 (rãnh (B) SẠCH cả 3 giai đoạn) + K6 (bao D5 max 498,5 mm + quét toàn đường D5 0 cặp) + bench D-2/D-4/K-B5 ở góc (C') (xem §9).

## 6. (f) Đồng bộ hồ sơ (P2 — liệt kê mọi số lỗi thời, KHÔNG sửa lén brief)

| Mã | Vị trí | Số lỗi thời | Số đúng (Lệnh 08) |
|---|---|---|---|
| N-P2-08 | Lệnh 07 §5.2 (timeline) | Ghi "12 bóng" | **14 bóng** (10 cam + 4 xanh: 2 R1 + 2 R2) — brief §B.5. Timeline: 14 bóng × ~10 s/bóng = 30–170 s + 10 s dự phòng (30–184 s ở 11 s/bóng VƯỢT 180 s — phải giữ ≤ 10 s/bóng) |
| N-P2-09 | SVG B09 cũ + không có SVG B13 | SVG B09 theo số cũ; không có SVG B13 (tay 328,5 mm) | Vẽ lại SVG B09 + vẽ mới SVG B13 theo số Lệnh 08 (tay 328,5, WAIT mới, dải bậc thang, rãnh (B)) |
| N-P2-10 | Audit TS + Python | Audit bỏ qua tổ hợp danh nghĩa chính xác (N-P0-22 bị sót vì audit không quét tổ hợp danh nghĩa ở tư thế đặt) | **Audit phải quét tổ hợp danh nghĩa chính xác** (elev/yaw danh nghĩa, không chỉ dung sai) + quét MỌI cặp ở tư thế ĐẶT (bài học N-P0-22) |
| N-P2-01 | `bang-r01.md:36` | Vẫn ghi "90/404" (số mẫu vi phạm cũ) | Cập nhật theo SAT Lệnh 08 (K6: bao D5 max 498,5 mm; quét toàn đường 0 cặp) |
| — | `B15-gia-co-gap.svg` | Phác theo số cũ (trụ B15 lệch −130 mm) | **KHÔNG cắt theo** — vẽ lại sau khi sửa B15 (§4) |
| — | Cổng D-2 | Tài liệu cũ trích góc bộ (B) R1 −54,46° / R2 −38,60° | **D-2 phải dùng bộ (C')** R1 −60,35° / R2 −41,46° / FIRE −58,74° (Z=315) |
| — | Brief master §C.3 | Số tâm bóng 35/115/150 (sai — đúng là 25/100/130) | **Giữ nguyên lỗi trong brief, chỉ ghi chú** — KHÔNG sửa lén brief master (quy tắc đứng) |
| — | Lệnh 07 §1.1 | "Mở mép SAU + lùi ~22 mm thoát qua mép sau" (sai dấu) | **Mở mép TRƯỚC + lùi thoát qua mép TRƯỚC** (xem §1.2) |
| — | `thingbotSpecs.ts` O-1 | Ghi cửa sổ [315,3; 320,8] (tay 350 mm cũ) | **Z ≤ 318,27 mm; Z=315 khuyến nghị** (xem §5) |
| — | `thingbotSpecs.ts` / `robotSpec.ts` | `TURRET.placePoseWallCollision` (ghi DỪNG 2) + `assembledCenter` B15/B22 sai | Cập nhật sau Lệnh 08 (dải bậc thang đóng N-P0-22; B15/B22 sửa theo §4) |
| — | `trinh-tu-lap.md` bước 9 + sim nhãn `carried` | Ghi "cốc kẹp giữa cột" (sai hình học — cốc KHÔNG kẹp cột; cờ giữ bằng rãnh V + kẹp C) | Viết lại bước 9 + nhãn sim theo thực tế (cờ giữ bằng rãnh V + kẹp C, cốc chỉ đỡ bóng) |
| — | `mo-phong-180s.md` | Timeline cũ (12 bóng / 11 s/bóng) | Viết lại theo 14 bóng × ~10 s/bóng + cắm cờ sớm 10–30 s (N-P1-21 đã đóng ở Lệnh 07) |

**S5 (cam 4 khía) — nhắc lại, không đổi:** cam Ø45×3 PETG, 4 khía 45° (cờ → máng A → máng B → chốt tiếp cận), SG90 ở (200, 60, 440), chỉ kéo chốt (~0,03–0,115 kg·cm, biên 6–24×); lò xo xoắn cờ 1,47 / A 0,52 / B 0,32 kg·cm; cấm kéo trực tiếp cờ (cần 0,85 > 0,72 kg·cm làm việc của SG90). Báo cáo BTC theo RE05 khi nộp (bước báo cáo, không phải điều kiện thiết kế). Lò xo xoắn nhỏ cho ổ cắm/máng/cờ là HỢP PHÁP (RC04 chỉ cấm lò xo/đàn hồi/khí nén để PHÓNG robot lên thanh leo — đã xác minh luật dòng 169/557/569/619).

**Kiểm:** grep toàn `src/` + `docs/`: không còn "rãnh 17×30 mở mép sau" / "dải Z 70 đều" / "khe máng 2 150–162" / "12 bóng" / "90/404 mẫu" / "cửa sổ O-1 [315,3; 320,8]" / "góc bộ (B) làm góc đặt" làm số hiện hành (chỉ còn trong ghi chú lịch sử ghi rõ "Lệnh 07 ghi…"). Cập nhật bảng R01 (bao D5 498,5; WAIT 479,2; cất 280×297×654,2 mm ở Z=315) + bảng đặt bóng (góc bộ (C')) + timeline mới (cắm 12–30 s, bóng 30–170 s) sau khi xác minh.

### 6.1. MÂU THUẪN BRIEF §C.3 — ghi nhận trong lệnh 08, TUYỆT ĐỐI KHÔNG sửa lén file brief

**Mâu thuẫn (mang từ Lệnh 05 §7, Lệnh 06 §7.1, Lệnh 07 §7.1):** brief §C.3 tính tâm bóng = cao **gờ** (rimZ) + 20 mm: R1: 15+20=**35**; R2: 95+20=**115**; R3: 130+20=**150**. Số đúng theo CAD TiFa (`thingbotSpecs.ts:360`: "đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm"): tâm bóng = **đáy + 20 mm** → R1 **25**, R2 **100**, R3 **130**. Brief sai **10 mm (R1), 15 mm (R2), 20 mm (R3)** — **brief phải sửa, không phải code** (code dùng 25/100/130 là đúng).

**Lệnh này chỉ GHI NHẬN mâu thuẫn. TUYỆT ĐỐI KHÔNG sửa lén file brief `concepts_3_mau.md` — cả bản master trong `research_notes/fanroc-robot-design/` lẫn bản copy trong repo `~/workspace/fanroc-bot2/docs/` — việc sửa brief do Mi na quyết sau duyệt.** Mọi số trong code/docs Lệnh 08 dùng tâm bóng **25/100/130**.

## 7. Bao R01 + quét toàn đường D5 (K6 — số đối chiếu cho đội xây)

- **Bao dài D5 (tay 328,5 mm, máng mở, cờ α=13°): max 498,5 mm ở elev −0,1°** (giới hạn 500 mm, biên 1,5 mm); WAIT 479,2 mm (biên 20,8 mm). Khớp kiểm chứng Lệnh 07 (498,5 mm) ✓. Biên 1,5 mm là mỏng — worst-case +1,5 mm (dung sai) = 500,0 mm, biên 0,0 (kiểm chứng đã ghi). **Không được tăng thêm bất kỳ chiều dài nào ở phía trước trong D5** (không thêm chi tiết nào vượt quá bao hiện tại).
- **Quét toàn đường D5 (elev +66,4° → −19,8°, bước 0,5°, MỌI cặp: máng A/B × tay, máng × vách, tay × vách, cốc × máng/vách, cột/ống × đĩa-rãnh): 0 cặp** — lần đầu tiên quét toàn đường D5 với tay mới (nghiên cứu Lệnh 07 chỉ quét rời rạc). Lưu ý: quét này dùng vách trước HIỆN TẠI (dải Z 70) — với dải bậc thang (a3) phải quét lại (đoạn giữa hạ tới Z 17 chỉ giảm xuyên, nhưng đội xây phải xác nhận bằng SAT ở cấu hình cuối).
- **Đường nâng (−19,8° → −5,0°, máng mở, cờ α=13°):** chỉ 0,03 mm cấn ống ở −19,8° với rãnh (A) (artifact biên); với rãnh (B), K8c quét tới −4,0°: **0 cặp — SẠCH**.
- **STOW_UP (45°, +66,4°):** 0 cặp, bao R01 280×297×657,2 mm (Z=318; Z=315 → 280×297×654,2 mm) — trong hộp 300×300×850 ✓. Lưu ý: STOW_UP đã bỏ đế Ø42 (N-P0-21 đóng ở Lệnh 07 — bao cất 311 mm cũ là do đế Ø42, đã bỏ).

## 8. Tiêu chí đạt cho từng mục + cổng CG-1..CG-8

| Mục | Tiêu chí đạt | CG qua / chưa qua |
|---|---|---|
| §1 (a) Rãnh đĩa (B) mở mép trước | SAT toàn đường P8f\* với đĩa có rãnh (B) **0 cặp** (D5/cắm/nâng/lùi + dung sai) + bench D-2 10/10 + C-11 20/20 qua rãnh không kẹt (lực < 1 N) + lùi 22 mm thoát qua mép TRƯỚC | CG-1 ✓ (R01/R05, không luật nào cấm khoét rãnh); CG-2 ✗ (chưa cân bóng thật — cân bóng thật trước khi chốt độ lún); CG-3 ✗ (chưa có STL cốc mới có rãnh (B)); CG-4 ✗ (chưa in thử cốc mới); CG-6 ✗ (trình tự lắp cốc mới + kiểm tra rãnh không ba-via); CG-7 ✗ (bench D-2 10/10 + C-11 20/20 + C-9 đĩa mẫu); CG-8 ✗ (SAT lại toàn đường sau khi có mô hình đĩa có rãnh (B)) |
| §2 (b) Dải bậc thang (a3) | SAT R1/R2/FIRE/WAIT danh nghĩa + dung sai **0 cặp toàn bộ** (kể cả tổ hợp danh nghĩa chính xác) + bench C-6/C-7 võng ≤ 1 mm ở 5 N + thử đặt 10 lần ở góc (C') | CG-1 ✓ (R01/R05, không vi phạm luật); CG-3 ✗ (chưa có DXF/SVG dải bậc thang); CG-4 ✗ (chưa cắt thử vách bậc thang); CG-6 ✗ (trình tự cắt + lắp vách bậc thang); CG-7 ✗ (bench C-6/C-7 + thử đặt 10 lần); CG-8 ✗ (SAT lại sau khi có mô hình dải bậc thang) |
| §3 (c) Nới khe máng 2 | SAT WAIT −21,8°/−19,8° **SẠCH ở yaw ±1°**; −17,8° còn 0,45 mm ở ±1° (dư góc dung sai, chấp nhận) + mọi elev SẠCH ở ±0,5° + bench V9-5 (≤ ±0,5° → đóng; > ±0,5° → làm cữ yaw) + roll test M-1/M-2 lại (dải giữa 18 mm) | CG-2 ✗ (V9-5 sai số yaw thật chưa đo); CG-3 ✗ (chưa có DXF máng B khe 2 mới); CG-4 ✗ (chưa cắt thử máng B mới); CG-7 ✗ (V9-5 + roll test lại) |
| §4 (d) Sửa B15/B22 | Probe vị trí thế giới: trụ B15 Y +10 (khối 0, chốt −10); bánh (X 20/260, Y 208, Z 32,5); bánh thụ động (X 140, Y 40/240, Z 9) + SAT lại các cặp liên quan + bảng đối chiếu gốc–local B01–B24 | CG-6 ✗ (kiểm tra lắp ráp B15/B22 sau sửa); CG-8 ✗ (SAT lại sau sửa) |
| §5 (e) Máng B 107,0 + O-1 + hạ trục Z=315 | SAT lại **toàn bộ ở Z=315**: K0/K1 (dải bậc thang 0 cặp) + K3 (rãnh (B) SẠCH) + K6 (bao D5 max 498,5 mm + quét toàn đường D5 0 cặp) + bench M-1/M-2 (0 lần cấn mép) + D-2/D-4/K-B5 ở góc (C') | CG-2 ✗ (V-29 + khoảng trống trước núi chưa đo); CG-3 ✗ (chưa có DXF cột B12 177 mm + SVG B09/B13); CG-7 ✗ (bench M-1/M-2 + D-2/D-4/K-B5 ở (C')); CG-8 ✗ (SAT lại ở Z=315) |
| §6 (f) Đồng bộ hồ sơ | Grep 0 chỗ còn số cũ làm số hiện hành (§6); SVG B09 vẽ lại + SVG B13 mới; audit quét tổ hợp danh nghĩa + tư thế đặt | CG-3 ✗ (SVG B09/B13 chưa vẽ lại); CG-8 ✗ cho tới khi đồng bộ xong |
| §6.1 Brief §C.3 | Mâu thuẫn được ghi nhận trong lệnh; brief CHƯA sửa (chờ Mi na quyết) | — (không phải cổng kỹ thuật; quyết định thuộc Mi na) |

**Điểm kỳ vọng sau Lệnh 08 (theo nghiên cứu — không phải verdict):** mọi P0 sửa đúng + qua bench → trần **100đ/220đ** (robot 100đ + trận 220đ — cờ 20đ + R1 20đ + R2 20đ + FIRE 20đ + cam 20đ; leo vẫn HOÃN nên không có ×1,8). Điểm thật do hội đồng chấm sau khi nhóm xây dựng giao lại — nghiên cứu Lệnh 08 không chấm verdict, lệnh này cũng không chấm.

## 9. Các gate đo thật còn mở — "chưa đo — phải đo thật" + kế hoạch đo

**Thứ tự làm (đo trước — sửa code/sim — cắt sau):** (1) Đo V-29 + khoảng trống trước núi → (2) Cân bóng/tay/cờ/máng thật → (3) Bench V9-5 + C-9/C-11 (đĩa mẫu rãnh (B)) + C-6/C-7 (khung mẫu bậc thang) → (4) Sửa code §1–§5 (rãnh + dải + khe + B15/B22 + hạ trục) → (5) Chạy lại TOÀN BỘ SAT ở Z=315 → (6) Sửa code §6 (đồng bộ hồ sơ + SVG) → (7) Cắt thử 1 bộ (sau CG-2 + CG-4 + CG-7, xem §11) → (8) Lắp + bench M-1/M-2 (0 cấn mép) + D-2/D-4/K-B5 (bộ (C')) → (9) Chạy sim tương tác 180 s đầy đủ.

### 9.1. Gate chặn — khoảng trống trước núi + V-29 (CHƯA ĐO — điều kiện chặn)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| G-D5 | Khoảng trống trước núi (mặt trước robot → chân núi ở tư thế đặt R1 hiện tại) | Đặt robot ở tư thế đặt R1 hiện tại trước núi thật; đo khoảng cách mặt trước robot → chân núi bằng thước dây/thước thép, 3 lần | **≥45 mm** (lái gần thêm tối đa 40,4 mm + 5 mm biên) | **CHẶN phương án tay ngắn §2 Lệnh 07**: đủ chỗ → phương án sạch sống; không đủ → phương án sạch chết, phải nghiên cứu lại + trình bày rủi ro cho hội đồng. **CHƯA ĐO — điều kiện chặn, không bịa số** |
| V29-1 | Khoảng cách lỗ – mép chân núi, trên **cả 4 núi**, lấy MAX | Đo trên núi thật bằng thước dây/thước thép: từ tâm lỗ cờ tới mép chân núi phía robot tiếp cận, đo 3 lần (3 vị trí quanh lỗ) | Lỗ xa nhất **≤205,5 mm** (ngưỡng cắm cờ của Bot 2 — tay cờ + ống lót S-D; khác Bot 3: 204,7 mm hệ thống / 205,5 mm cắm) | Chốt tay cờ 178,5 mm có đủ dài không |
| V29-2 | Độ sâu lỗ | Thả thước đo sâu / que thăm vào lỗ, đo từ miệng (Z=160) tới đáy | Sâu lỗ **45±1 mm** (luật 45; CAD 30 — mâu thuẫn 15 mm cần xác nhận bằng đo) | Chốt đáy cột Z=130 + ống lót 30 mm có chạm đáy lỗ không |
| V29-3 | Góc tiếp cận (vuông góc?) | Đặt robot trước núi, lái thử tiếp cận; đo góc giữa hướng lái và mép chân núi (thước đo góc / căng dây) | **Vuông góc ±5°** (theo GL-P1-07 của Bot 1); nếu lệch >5° thì lỗ hiệu dụng tăng (tới 262 mm khi xiên) → phải lái lại | Quyết định chiến thuật lái khi cắm cờ (lái vuông góc bắt buộc) |
| V29-4 | Tư thế sau cắm (khóa?) | Đội xác nhận: sau khi cắm cờ, robot có động tác nào nữa không (xoay cột? khóa? lùi xe?) | Ghi rõ có/không; nếu có → tính lại ngưỡng worst-case như Bot 3 (chặt hơn 1,4 mm) | Chốt ngưỡng lỗ an toàn cuối cùng cho Bot 2 |

**Chưa đo — phải đo thật.** V-29 đo TRƯỚC khi chốt tay cờ / trước khi cắt B15–B16.

### 9.2. Gate bench Lệnh 08 (mới — đầy đủ, xem nghiên cứu §8.1)

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| C-9 | Đĩa rãnh (B) chịu tải | Đĩa mẫu rãnh (B) + bóng + cột mẫu, ấn 5 N, đo võng | Võng **≤ 1 mm**; bóng lún **≤ 2,5 mm** |
| C-11 | Cột cờ trượt qua rãnh (B) | Cột + ống mẫu trượt qua rãnh (B) ở α=13° và α=0°, đo lực | Trượt tự do, lực **< 1 N** (không kẹt) |
| D-2 | Góc đặt bộ (C') ở Z=315 | Đo góc elev thực tế ở R1/R2/FIRE (thước đo góc / encoder) | R1 **−60,35°** / R2 **−41,46°** / FIRE **−58,74°** (±0,5°) — **dùng bộ (C'), KHÔNG dùng bộ (B) cũ (−54,46°/−38,60°)** |
| D-4 | Rơi bóng R1/R2/FIRE | Thả bóng thật ở góc đặt, đo rơi (thước + camera chậm) | R1 **≤ 13,8 mm** (hiện 11,8); R2/FIRE trong giới hạn |
| C-6/C-7 | Độ cứng khung sau cắt dải bậc thang | Ấn vách trước 5 N (lực kế), đo võng | Võng **≤ 1 mm** |
| M-1/M-2 | Lăn máng B (107,0 mm) + khe 2 nới | Lăn bóng thật 10/10 + 50/50 MC ở lệch tâm ±10 mm, đếm bóng vào cốc + đếm cấn mép | **10/10 + 50/50, 0 lần cấn mép** (tiêu chí mới) |
| V-1/V-3 | Bánh + trục B22 sau sửa | Đo tâm bánh Z=32,5 vs trục mô-tơ Z=32; lăn thử | Lệch 0,5 mm chấp nhận được (nén lốp); bánh không cọ sàn/hốc |
| V9-5 | Sai số yaw thật của S1 | Quay tháp tới WAIT 20 lần, đo yaw (encoder / thước) | **≤ ±0,5°** → N-P1-18 đóng; **> ±0,5°** → làm cữ yaw (§3.3) |
| K-B5 | Bench đặt bóng bộ (C') | Đặt bóng thật R1/R2/FIRE ở góc (C'), đo vị trí bóng | Bóng vào đúng vị trí luật (sai số ≤ 10 mm) |

### 9.3. Gate V-9 + V-1 / V-3 (mang từ Lệnh 07 §9.3 — giữ nguyên, chưa đo)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| V9-1 | Stall S2 (MG996R) thật | Đo stall bằng cân lò xo / cân treo: gắn tay đòn 10 cm lên servo, đo lực kéo tối đa trước khi servo đứng im (quay video); hoặc đo dòng stall + tra datasheet (chỉ tham khảo, không chốt) | **Stall ≥9,4 kg·cm** (tiêu chí `robotSpec.ts:828`); ghi số thật |
| V9-2 | Loại servo S1 thật | Đọc mã trên servo S1 thật + đo góc quay tối đa (180° / 360° / bánh răng 2:1) | Ghi loại + góc thật; tháp cần ±180° |
| V9-3 | Khối lượng tay B13 thật | Cân tay đã lắp (cốc + bóng) bằng cân điện tử 0,1 g | Ghi số thật (m_tay, kg) — quyết định tỉ số truyền tay (0,4·stall ≥ 4,90·m_tay + 0,87) |
| V9-4 | Kích thước servo thật (SG90/MG996R) | Đo 3 chiều bằng thước kẹp | Ghi số thật (mm) — vẽ gá servo |
| V9-5 | Sai số yaw thật của S1 (cho N-P1-18) | Quay tháp tới WAIT 20 lần, đo yaw (encoder / thước) | Sai số yaw **≤ ±0,5°** → N-P1-18 đóng bằng đo; **> ±0,5°** → làm cữ yaw (§3.3). Sai số elev S2 thật: **≤±1°** |
| V1-1 | Kích thước mạch ThingBot thật | Đo 3 chiều + vị trí lỗ bắt trên mạch bằng thước kẹp | Ghi số thật (mm) + ảnh mạch có thước — vẽ gá mạch B20 |
| V1-2 | Vị trí pin 18650 + mạch trên khung | Đặt pin + mạch lên khung thật, đo tọa độ, cân khối lượng | Ghi tọa độ + khối lượng thật — chốt CoG + trình tự lắp điện |
| V3-1 | Kích thước động cơ TT thật | Đo 3 chiều thân + trục + vị trí lỗ bắt bằng thước kẹp (cả 4 động cơ) | Ghi số thật (mm); đối chiếu số chuẩn 70×22×18 mm, trục Ø5,4 mm — **cần đo lại trên động cơ thật trước khi cắt gá** |
| V3-2 | Tỉ số đai M3 thật | Đo đường kính / số răng puli động cơ + puli vít + puli con lăn (thước kẹp) | Ghi tỉ số thật (vd 1:1 / 1,25:1) — chốt tốc độ vít |
| V-1 | Vị trí bánh thật (cho MỞ-3) | Đo tâm bánh thật bằng thước kẹp (bánh ở ±122 hay ±120) | Quyết định dời hốc + bánh về ±120 hay chỉ sửa mô hình (Lệnh 07 §6.2) |

**Chưa đo — phải đo thật.** Không có V-9 thì không chốt được tay (tiết diện, tỉ số truyền) và không chốt được gá servo.

### 9.4. Gate rơi bóng D-1/D-3 + vít tải B-1..B-6 + thử cơ cấu C-2/C-3/C-6/C-7/C-9 (mang từ Lệnh 07 §9.4–§9.5 — giữ nguyên)

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| D-1 | Đo hệ số nảy e của bóng Ø40 trên vật liệu núi thật | Thả bóng từ độ cao 100 mm xuống tấm vật liệu làm núi (mẫu thật); quay video slow-motion (điện thoại 240 fps), đo độ cao nảy lần 1; lặp 10 lần, lấy trung bình → e = √(h_nảy/100) | Ghi số e thật (dự kiến 0,8–0,9); từ đó tính lại giới hạn rơi = sâu rãnh / e², đối chiếu 13,8 / 20,8 |
| D-3 | Ngưỡng rơi thật của R1 | Lặp D-2 với độ cao thả tăng dần (13,8 / 16 / 18 / 20 mm), mỗi mức 10 bóng | Ngưỡng (cao độ thấp nhất có ≥1 bóng nảy ra) **> 13,8 mm** |
| B-1 | Tốc độ vít không tải | Đánh dấu 1 vạch màu trên đầu vít; chạy M3 không bóng 30 s; đếm vòng bằng mắt + bấm giờ | Ghi rpm không tải (dự kiến ~200 × tỉ số đai); làm mốc so sánh B-2 |
| B-2 | Tốc độ vít có tải (CHÍNH) | Cho 6 bóng vào ống (đủ tải làm việc); chạy 30 s, đếm vòng vít | **≥133,3 rpm** (ghi cả tỉ số đai thật) |
| B-3 | Thời gian / bóng (K-B2) | Bấm giờ từng bóng từ cửa vào tới cửa ra vít (10 bóng liên tục, quay video để đo lại) | **≤3,0 s/bóng** (trung bình 10 bóng); **0 kẹt / 10 bóng** |
| B-4 | Thử T8 (dừng giữa chừng) | Nâng 3 bóng giữa ống, dừng vít 10 s, đo độ tụt của bóng thấp nhất | **0 bóng tụt quá 45 mm**; tụt tối đa ≤22,5 mm (lý thuyết) — ghi số thật |
| B-5 | Đồng bộ cấp–nâng (sau đổi tỉ số) | Chạy con lăn + vít cùng lúc, cấp 10 bóng liên tục; quan sát cửa vào vít | 0 ùn bóng ở cửa vào; 0 bóng chờ quá 5 s ở cửa vào |
| B-6 | So sánh A/B lá T8 (chỉ khi B-2/B-3 trượt) | Thay lá 0,5 → 0,3 mm, lặp B-2/B-3/B-4 | Vít đạt ≥133,3 rpm VÀ T8 vẫn 0 bóng tụt quá 45 mm |
| C-2 | Cân cờ + cột + ống lót + máng A/B + bóng thật | Cân điện tử (độ chính xác 1 g) | Có khối lượng thật từng món (thay số ước 40 g / 70 g / 2,7 g) — chốt số liệu lò xo |
| C-3 | Đo mô-men lò xo xoắn thật (cờ/máng A/B) | Đo mô-men lò xo thật bằng cân lò xo ở góc 90° (3 lò xo, mỗi cái 3 lần) | Trong **±15%** số thiết kế (cờ 1,47; A 0,52; B 0,32 kg·cm); lệch thì đổi cỡ dây theo bảng Lệnh 07 §4.2 |
| C-6 | Thử bộ nhân cam 20 lần (S5 đã duyệt) | Đúng thứ tự cờ→A→B→tiếp cận; quay video | **20/20** đúng thứ tự, 0 kẹt; cờ mở 90°→13° trong ≤2 s |
| C-7 | Thử mở máng A-trước rồi B 20 lần (nạp đủ 5 bóng) | Lò xo A/B + liên động; quay video | **20/20** đúng thứ tự, bóng lăn không kẹt, đệm cao su hấp thụ va đập |
| C-9 | Thử cắm cờ không đế 20 lần (quyết Lệnh 07 §3) | Cắm 20 lần vào lỗ thật (không đế); đo nghiêng sau nhả + đẩy ngang 0,5 N | Nghiêng **≤10°**; **không đổ, không tuột** |

**Trình tự quyết định vít tải:** B-1/B-2/B-3/B-4/B-5 → nếu đạt: chốt tỉ số đai hiện tại, ghi số vào `thingbotSpecs.ts` (thay "CHƯA ĐO"). Nếu trượt: đổi tỉ số đai lên **1,25:1** (P-1) → đo lại B-2/B-3/B-5 → nếu vẫn trượt: lá mỏng 0,3 mm (P-2) + đo lại B-4 → nếu vẫn trượt: **báo đội ý tưởng (không tự đổi động cơ)**.

## 10. Danh sách KHÔNG làm trong Lệnh 08

- Không làm rãnh kín (A) trực tiếp (không cắm được cờ — xuyên 2,60 mm ở α=0°); (A) chỉ dùng kèm nâng-trước-khi-cắm tới elev −4,0° khi (B) thất bại bench.
- Không nâng tới −5,33° (hở 0,0 mm — biên 0) hay −5,0° (hở 1,9 mm — biên mỏng) trong thao tác nâng-trước-khi-cắm.
- Không làm dải hạ đều tới Z 17 (mất mặt bắt trụ B15 — phải làm bậc thang, giữ 2 đoạn bên Z 70).
- Không làm (b) đổi góc đặt nông hơn (rơi R1 19,4 mm > 13,8 mm; góc nông nhất −59,42° vs cần −58,1° — §2.3).
- Không làm (c) đổi đường đi (xuyên ở tư thế đặt cuối, đường đi khác không sửa được — §2.4).
- Không nới khe thêm (nới 2 mm/bên hay nới cả 2 khe đều còn 0,44–0,45 mm — tiếp xúc góc, §3.2).
- Không làm cữ yaw trước khi có số V9-5 (chỉ làm nếu V9-5 > ±0,5° — §3.3).
- Không làm cốc kẹp bên trừ khi (B)+(C) đều thất bại (dự phòng xa — §1.3).
- Không làm vành đỡ trong cốc trừ khi bench C-9 trượt (dự phòng — §1.3).
- Không đổi tay dài hơn 328,5 mm; không dời gốc tay để cứu bao D5 (giới hạn tiệm cận 498,5 mm không đạt được bằng dời gốc — Lệnh 07 §2).
- Không làm hạ ở yaw 20,6° (kẹt va chạm 23,57 mm — Lệnh 07 §2.2).
- Không làm hạ theo giai đoạn (cả 3 biến thể đều chết theo SAT 21,22–22,89 mm — Lệnh 07 §2.3).
- Không đổi STOW_UP để cứu D5 (bao cất vẫn 311 mm do đế; yaw 25° vi phạm chiều rộng 317,9 mm — Lệnh 07 §2.4).
- Không trình rủi ro trọng tài như một phương án (quyết định ông chủ 19:11 — Lệnh 07 §2.5).
- Không dùng S5 lái trực tiếp cờ (thiếu mô-men 0,85 > 0,72 kg·cm — Lệnh 07 §4.3).
- Không leo (ông chủ đã hoãn; không đụng tới móc/tời; M4 bỏ trống, B17–B19 là nhánh dự phòng).
- Không đổi động cơ TT (P-4) — đai đủ dùng, rẻ hơn.
- Không tăng áp / đổi pin (P-5 — CẤM: pin đúng 2×18650 theo luật).
- Không thêm servo thứ 6 (RE02 — tối đa 5 servo).
- Không sửa brief ngoài ghi nhận §C.3 ở §6.1 — các số brief khác do Mi na quyết sau duyệt.
- Không sửa lén file Lệnh 01/02/03/04/05/06/07 (kể cả header repo cũ của Lệnh 04 — xem §0).

## 11. Cấm cắt laser / in 3D hàng loạt + cách kiểm từng mục (tóm tắt)

**CẤM cắt laser / in 3D hàng loạt cho tới khi:** gate đo đạt (§9) + audit mở rộng **0 cặp** (cả vị trí trung gian + toàn đường P8f\* + quét cặp cốc×cột + tổ hợp danh nghĩa chính xác ở tư thế đặt) + bao R01 dọc D5 mới **max 498,5 mm** + bao cất **297 mm** (không đế; 654,2 mm cao ở Z=315) + roll test **±10 mm đạt** (M-1/M-2, 0 cấn mép) + thử cắm cờ qua rãnh (B) 20/20 (C-11) + thử cắm cờ không đế 20/20 (C-9) + thử cam 20/20 (C-6/C-7) + SAT lại toàn bộ ở Z=315 **0 cặp** + V-29 MAX 4 núi + khoảng trống trước núi ≥45 mm. **Chỉ cắt thử 1 bộ sau khi cổng CG-2 + CG-4 + CG-7 xong** (1 bộ cốc có rãnh (B) + 1 bộ vách bậc thang + 1 bộ máng B khe 2 mới + 1 đĩa cam + 1 gá S5 — để thử, không phải hàng loạt). Thứ tự bắt buộc: **đo trước → sửa code/sim → cắt sau** (§9).

| Mục | Kiểm trong app / script | Kiểm thật (bench) | Đạt khi |
|---|---|---|---|
| 1. (a) Rãnh đĩa (B) mở mép trước | SAT toàn đường P8f\* với đĩa có rãnh (B): 0 cặp (D5/cắm/nâng/lùi + dung sai) | Bench D-2 10/10 ở góc (C'); C-11 cắm qua rãnh 20/20 (lực < 1 N); C-9 đĩa mẫu võng ≤ 1 mm; lùi 22 mm thoát qua mép TRƯỚC | 0 cặp + 10/10 + 20/20 + võng ≤ 1 mm |
| 2. (b) Dải bậc thang (a3) | SAT R1/R2/FIRE/WAIT danh nghĩa + dung sai 0 cặp toàn bộ (kể cả tổ hợp danh nghĩa) | Bench C-6/C-7 võng ≤ 1 mm ở 5 N; thử đặt R1/R2/FIRE 10 lần ở góc (C') | 0 cặp + võng ≤ 1 mm + đặt 10/10 |
| 3. (c) Nới khe máng 2 | SAT WAIT −21,8°/−19,8° SẠCH ở yaw ±1°; mọi elev SẠCH ở ±0,5° | Bench V9-5 (sai số yaw thật); roll test M-1/M-2 lại 10/10 + 50/50 MC, 0 cấn mép | SẠCH ở ±1° (trừ dư 0,45 mm góc dung sai) + V9-5 ≤ ±0,5° (hoặc cữ yaw) + roll test đạt |
| 4. (d) Sửa B15/B22 | Probe vị trí thế giới + SAT lại các cặp liên quan + bảng đối chiếu gốc–local B01–B24 | Kiểm tra lắp ráp CG-6 (trụ B15 bắt xuyên dải; bánh không cọ sàn/hốc) | Vị trí đúng bảng §4 + 0 cặp liên quan |
| 5. (e) Máng B 107,0 + O-1 + hạ trục Z=315 | SAT lại toàn bộ ở Z=315: K0/K1 + K3 + K6 (bao D5 max 498,5 mm + quét toàn đường D5 0 cặp) | Bench M-1/M-2 (0 cấn mép) + D-2/D-4/K-B5 ở góc (C'); đo V-29 + khoảng trống trước núi | 0 cặp ở Z=315 + bao ≤498,5 + biên WAIT 1,09 mm + bench đạt |
| 6. (f) Đồng bộ hồ sơ | Grep `src/` + `docs/`: 0 số cũ làm số hiện hành; SVG B09 vẽ lại + SVG B13 mới | — | Chỉ còn số mới (trừ ghi chú lịch sử) |
| 7. Build | `npx tsc --noEmit` + `npx vite build` + chạy lại `python3 sat_lenh08_bot2.py` | — | 0 lỗi, exit 0; SAT exit 0 |

## 12. Còn tắc / chưa đo (không thuộc Lệnh 08 — giữ nguyên là gate, không chốt số thay)

- **Khoảng trống trước núi ≥45 mm (CHƯA ĐO — điều kiện chặn phương án D5 sạch, §9.1)** + V-29 MAX 4 núi (CHƯA ĐO — ngưỡng cắm cờ Bot 2 ≤205,5 mm), V-9 + M-m, V-1/V-3, K-B2/K-B3/T8 bench, tọa độ lỗ M3, BOM giá thật — xem §9.
- Các P1/P2 còn mở từ kiểm chứng Lệnh 07, KHÔNG thuộc Lệnh 08: P1-7 `interlockOk` chỉ là telemetry (không consumer nào chặn yaw — chặn thật là sắp xếp tuần tự); P2 cũ (chunk JS >500 kB — 1.063,50 kB ở Lệnh 07, vẫn cảnh báo).
- **Bộ góc kết hợp (C') chưa được script tính lại ở Z=315** — chỉ có trong nghiên cứu §6 (K5); script `sat_lenh08_bot2.py` chạy ở Z=318. Đội xây PHẢI chạy lại toàn bộ SAT ở Z=315 trước khi cắt (xem §5.3); kiểm chứng độc lập phải tính lại độc lập bộ (C') trước khi chốt (xem §0.1).
- **Mơ hồ trong nghiên cứu — bench D-2/D-4 dùng góc nào:** tài liệu cũ ghi D-2 ở góc R1 −54,46° và D-4 ở góc FIRE −53,18° — đó là **bộ (B) bù rãnh trên tay 350 mm cũ**. Bench D-2/D-4/K-B5 Lệnh 08 phải dùng **bộ (C')** R1 −60,35° / R2 −41,46° / FIRE −58,74° (Z=315), vì đó là góc đặt thật sau Lệnh 08.
- **Cáp cam dài ~306/158/183/306 mm là số ước lượng** (đo từ (200,60,440) tới vị trí chốt) — đo lại trên mô hình trước khi cắt cáp (Lệnh 07 §4.1).
- **Máng B 107,0 mm biên mỏng** — CÒN MỞ (bench M-1/M-2 quyết, tiêu chí mới 0 lần cấn mép); R2 lệch tâm rãnh 16,3 mm — CÒN MỞ (K-B5 làm lại với bộ (C')); lái chính xác 20,6 mm vs sim 16 mm — CÒN MỞ (chờ V-29; 20,6 = 204,5−183,9 tính lại đúng).
- **Rủi ro còn lại lớn nhất:** biên bao D5 1,5 mm (worst-case 0,0) + biên WAIT 1,09 mm (sau khi hạ Z) — cả hai đều mỏng, phụ thuộc dung sai chế tạo ±1–2 mm; bench V-29 + đo thật là bắt buộc trước khi chốt.
- S5 đã duyệt nhưng **báo BTC theo RE05 lúc nộp** vẫn chưa làm (việc lúc nộp, không phải điều kiện thiết kế); ống lót S-D + cam S5 + lò xo + khối bản lề vẫn phải trình bày ở kiểm tra R02 (R04).
- Leo vẫn hoãn, điểm 220đ, trần sau Lệnh 08 là **100đ/220đ** (nếu sửa đúng + qua thử thật). Không cắt/in loạt — không thuộc việc này.

## Phụ lục A — Đầu vào + công thức + script

**Đầu vào (đọc trực tiếp):** kiểm chứng Lệnh 07 (306 dòng); Lệnh 07 (`docs/lenh-cai-tien-07.md`, 463 dòng); nghiên cứu Lệnh 07 (576 dòng) + `sat_lenh07_bot2.py` (572 dòng) + `sat_lenh07_verify_l07.py` (186 dòng); nghiên cứu cơ cấu Lệnh 06 + `sat_co_cau_lenh06.py`; `agent-nghien-cuu-cai-tien.md` (CG-1..CG-8); brief §B (`concepts_3_mau.md` dòng 128–232); luật V4 (`fanroc_text.txt` dòng 115/169/551/557/653); `buildRobot.ts` (B01/B02/B12/B13/B14/B15/B17–B22, audit); `thingbotSpecs.ts` (O-1, TURRET, CHUTE, CUP_SLOT, CAM_S5); `robotSpec.ts` (assembledCenter B15/B22); `sweep-b.mjs` (rimClearanceMm).

**Công thức chính (trong script):**
- SAT OBB 3D (15 trục: 3+3 mặt + 9 tích chéo), đo xuyên theo trục tách nhỏ nhất (không dùng AABB).
- Tầm với: R = √(dy² + dz²); góc elev = atan2(−(Z_cốc − Z_trục), Y_trục − Y_cốc) — đo từ trục (Y=140, Z).
- Rơi vật lý = (Z tâm cốc + 5,5) − Z tâm bóng mục tiêu; giới hạn R1 13,8 mm.
- Lún bóng trên rãnh 17 mm: 20 − √(20² − 8,5²) = 1,90 mm.
- Bao R01 dài = 280 − (Y_cốc − 30) (Y_cốc − 30 là mép trước cốc Ø60); bao max 498,5 mm ở elev −0,1°.
- Diện tích đĩa: π·26² = 2123,7 mm²; rãnh (B) 17×35,6 = 605,2 mm² trừ 2 cung tròn ≈ 599 mm² (28,2%).

**Script:** `sat_lenh08_bot2.py` (640 dòng, stdlib only — `python3 sat_lenh08_bot2.py`, ~0,7 s, exit 0, VERDICT ĐẠT). K0–K8: K0 tái hiện N-P0-22; K1 hạ dải + bậc thang; K2 góc nông; K3 rãnh đĩa (D5/cắm/nâng/lùi); K4 N-P1-18; K5 cửa sổ O-1; K6 bao R01 + quét toàn đường D5; K7 B15/B22; K8 chẩn đoán (K8a cặp chặn dải; K8b nới khe 2; K8c đường nâng; K8d cặp 0,44 mm là dải nào). Output: `sat_lenh08_out.txt` (148 dòng — chạy lại độc lập khớp hệt).

## Phụ lục B — Bảng số đối chiếu (kiểm chứng Lệnh 07 vs nghiên cứu Lệnh 08)

| Số | Kiểm chứng Lệnh 07 | Nghiên cứu Lệnh 08 (script) | Khớp? |
|---|---|---|---|
| N-P0-22 R1 xuyên danh nghĩa | 12,3 mm | 12,28 mm | ✓ (±0,02) |
| N-P0-22 FIRE xuyên danh nghĩa | 4,3 mm | 4,32 mm | ✓ |
| N-P0-22 R1 dung sai | 2,3–22,4 mm, 9/9 | 2,34–22,37 mm, 9/9 | ✓ |
| N-P0-22 FIRE dung sai | 0–14,3 mm, 6/9 | 0–14,42 mm, 6/9 | ✓ |
| Ngưỡng sạch R1/FIRE | −58° (bước 1°) | −58,1° (bước 0,1°) | ✓ (tinh hơn) |
| N-P0-19 ΔY cột–cốc ở WAIT | −14,82 mm | −14,82 mm | ✓ |
| N-P0-19 va chạm đầu tiên | elev −8,50° | elev −8,50° | ✓ |
| N-P0-19 xuyên ở WAIT (cột/ống) | 15,82 / 17,82 mm | (K3 dùng rãnh mới — xem §1) | — |
| Rãnh cần thật (kiểm chứng) | [−21,8..+9,6], 31,4 mm, mở mép trước | [−21,82..+9,60] (K3 (A)) | ✓ |
| Rãnh (A) cắm được? | Kiểm chứng nói "đủ cho cắm" | **KHÔNG — xuyên 2,60 mm ở α=0°** | ✗ **PHÁT HIỆN MỚI — kiểm chứng sai ở điểm này** |
| Bộ góc (C) | R1 −60,61° / R2 −41,85° / FIRE −59,01° (±0,01°) | Dùng nguyên bộ (C); bộ (C') ở Z=315: −60,35°/−41,46°/−58,74° | ✓ |
| Bao D5 | 498,5 mm | 498,5 mm ở elev −0,1° | ✓ |
| Máng B | 107,0 mm, min rim +0,3 mm MC | Giữ 107,0; cửa sổ thật [105,5; ~108,5] | ✓ |
| O-1 | [315,3; 320,8] (tay 350 cũ) | **Z ≤ 318,27 mm; cận dưới 315,3 VOID** | ✗ (số cũ sai cho tay mới) |
| B15 lệch | −130 mm theo Y | −130 mm (trụ/khối/chốt); flagArmPivot đúng | ✓ |
| B22 lệch | +68 mm theo Y; chìm 9,5 mm; chìa sau 28,5 mm | +68 mm Y (mọi chi tiết); Z −9,5 (bánh) / +13,0 (bánh thụ động); X ±14 (bánh) | ✓ (chi tiết hơn) |

---

## LỆNH NGẮN (dán vào Studio nếu cần)

> Bot 2 "ThingBot 02" · Mẫu B (repo `ltliem89/fanroc-botclb`, code local `~/workspace/fanroc-bot2`). Làm theo Lệnh cải tiến 08 (`docs/lenh-cai-tien-08.md`), KHÔNG push git, KHÔNG cắt laser/in 3D loạt tới khi gate đạt (chỉ cắt thử 1 bộ sau CG-2 + CG-4 + CG-7).
>
> 1. (a) Đĩa đáy cốc B14: khoét rãnh **(B) 17×35,6 mm (X ±8,5; Y −26..+9,60, mở ở mép TRƯỚC)** — D5 / cắm / lùi đều SẠCH; sau khi cắm **lùi 22 mm ở WAIT** cho cột thoát qua mép TRƯỚC (Lệnh 07 §1.1 ghi "mở mép SAU + lùi thoát qua mép sau" là SAI DẤU). Dự phòng: rãnh kín (A) [−21,82..+9,60] + **nâng-trước-khi-cắm tới elev −4,0°** (KHÔNG dùng −5,33°/−5,0° vì biên 0/1,9 mm) — (A) KHÔNG cắm được cờ trực tiếp (xuyên 2,60 mm ở α=0°).
> 2. (b) Dải dưới vách trước thành **BẬC THANG (a3): đoạn giữa X 116–164 hạ tới đỉnh Z 17, 2 đoạn bên X 76–116 / 164–204 giữ Z 70** (giữ trụ B15) — SAT 0 cặp toàn bộ + dung sai. LOẠI đổi góc nông hơn (rơi R1 19,4 mm > 13,8 mm) và đổi đường đi (xuyên ở tư thế đặt cuối). Boss đầu tay là cặp chặn cuối (cần đỉnh ≤ 17 mm); ray một mình chỉ cần ≤ ~25 mm.
> 3. (c) Nới **khe máng 2: X 150–162 → 149–163** — −21,8°/−19,8° SẠCH ở yaw ±1°; dư 0,44–0,45 mm ở elev −17,8° + yaw ±1° là tiếp xúc góc (cross-axis), KHÔNG sửa được bằng nới khe — chỉ cữ yaw ±0,5° hoặc đo V9-5 mới đóng hẳn; ở yaw ±0,5° thì SẠCH. Cữ yaw CHỈ làm nếu V9-5 > ±0,5°.
> 4. (d) Sửa gốc `assembledCenter`: **B15 local z = Y−10** (trụ +0 / khối −10 / chốt −20; lệch −130 mm cũ) + **B22 local theo bảng §4** (bánh trái/phải (∓120, +0,5, +0); M1/M2 (∓84, 0, +0); thụ động trước (0, −23, −168), sau (0, −23, +32)) + quét lại TOÀN BỘ chi tiết khác cùng mẫu lỗi + bảng đối chiếu gốc–local B01–B24.
> 5. (e) **Máng B giữ 107,0 mm** (cửa sổ thật [105,5; ~108,5]); **cửa sổ O-1 tính lại: Z ≤ 318,27 mm** (cận dưới cũ 315,3 VOID); **hạ trục tháp Z 318 → 315 mm (cột B12 180 → 177 mm), bộ (C'): R1 −60,35° / R2 −41,46° / FIRE −58,74°** — biên WAIT 0,09 → 1,09 mm. **Đội xây phải chạy lại TOÀN BỘ SAT ở Z=315 trước khi cắt.**
> 6. (f) Đồng bộ hồ sơ: **14 bóng** (không phải 12), timeline 30–170 s ở ~10 s/bóng; vẽ lại SVG B09 + SVG B13 mới; audit quét tổ hợp danh nghĩa chính xác + mọi cặp ở tư thế đặt; `bang-r01.md` "90/404"; `B15-gia-co-gap.svg` KHÔNG cắt theo; D-2 dùng bộ (C'); brief §C.3 giữ nguyên lỗi, chỉ ghi chú.
> 7. Đo thật trước khi cắt: khoảng trống trước núi ≥ 45 mm + V-29 MAX 4 núi (CHƯA ĐO) + bench V9-5/C-9/C-11/D-2/D-4/C-6/C-7/M-1/M-2/V-1/K-B5. Không cắt/in hàng loạt trước khi CG-2 + CG-4 + CG-7 xong — chỉ cắt thử 1 bộ.
> 8. KHÔNG làm: rãnh kín (A) trực tiếp, dải hạ đều Z 17, đổi góc nông hơn, đổi đường đi, nới khe thêm, cữ yaw trước khi có số V9-5, cốc kẹp bên (trừ khi (B)+(C) thất bại), leo, đổi tay dài hơn 328,5 mm, hạ yaw 20,6°, hạ theo giai đoạn, đổi STOW_UP, rủi ro trọng tài, S5 lái trực tiếp cờ, sửa brief (chỉ ghi nhận mâu thuẫn §C.3: tâm bóng 25/100/130, không phải 35/115/150).
