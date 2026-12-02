# LỆNH CẢI TIẾN 07 — Bot 2 "ThingBot 02" · Mẫu B (Vòng 2)

Ngày: 02/12/2026 · Repo: `ltliem89/fanroc-botclb` · App: "ThingBot 02" · AI Studio: `clbkhkthimlam@gmail.com`
Mẫu: **Mẫu B — vít tải đứng Ø50 + tháp xoay ±180° + tay 1 bậc, leo HOÃN** · Code local: `~/workspace/fanroc-bot2`
Xây tiếp trên Lệnh 06 — KHÔNG sửa Lệnh 01/02/03/04/05/06, không sửa brief master (`research_notes/.../concepts_3_mau.md`), không sửa bản copy brief trong repo, không sửa điều lệ Hội đồng. KHÔNG push git (Mi na kiểm chứng rồi đẩy). KHÔNG cắt laser / in 3D hàng loạt cho tới khi gate đạt (§11).

**Căn cứ:** nghiên cứu Lệnh 07 (`research_notes/fanroc-robot-design/vong2-bot2/nghien-cuu-lenh07.md`, 576 dòng, §0–§10 + phụ lục — script `sat_lenh07_bot2.py`, 572 dòng, exit 0, ~6 s + `sat_lenh07_out.txt`) + kiểm chứng độc lập Lệnh 06 (`vong2-bot2/kiem-chung-doc-lap-lenh06.md`, 306 dòng — **CHƯA ĐẠT 2 P0 mới / 4 P1 mới / 7 P2 mới, robot 0đ/100đ**) + định nghĩa agent nghiên cứu (`research_notes/fanroc-robot-design/agent-nghien-cuu-cai-tien.md`, 8 cổng CG-1..CG-8) + Brief §B + luật V4 (`fanroc_text.txt`).

**⛔ DỪNG GIỮA CHỪNG — LỆNH 06 (ghi lại ở đây vì KHÔNG được sửa file Lệnh 06):** Lệnh 06 sửa đúng mọi mục nó nhận ở tư thế danh nghĩa (N-P0-07..10 về 0 cặp; N-P0-11..14 đóng bằng thiết kế lại: khung frame85 + STOW_UP + đuôi máng xẻ rãnh + giá cờ ray hẹp; N-P0-15..18 đóng theo thiết kế; O-8 sửa đúng thành O-9; `beltRatioM3=1,25` đã nối vào code; `intermediatePairs` đã hiển thị; roll test ±10 mm ĐẠT 10/10 + 50/50 MC) — **nhưng đường triển khai bị chặn bởi 2 P0 mới, khác bản chất với các P0 cũ: N-P0-19 (cốc × cột cờ, đĩa đáy đặc bị cột + ống lót S-D xuyên, tay kẹt ở elev +1,59°) và N-P0-20 (đường hạ D5 vi phạm R01, bao 520 mm ở elev 0°)**. Hệ quả: tay không xuống được WAIT → không bóng nào vào được cốc (thu 0đ), không đặt được bóng nào (thả 0đ), không lấy/cắm được cờ (cờ 0đ). **Điểm thật: robot 0đ/100đ, trận 0đ/220đ** (phần robot). **Gate cắt thử §11 Lệnh 06: KHÔNG ĐẠT** — chưa cắt thử. Lệnh 07 này sửa đúng 2 P0 đó + P0 mới N-P0-21 (đế cờ làm bao cất 311 mm — kiểm chứng Lệnh 06 bỏ sót) + đưa S5 (đã duyệt) vào thiết kế + sửa N-P1-20/N-P1-21 + MỞ-2/MỞ-3. TUYỆT ĐỐI KHÔNG quay lại (b)+(d-mix) hay (b)+(e)+(d-ngắn); đường triển khai vẫn là **P8f\***, nay sửa giao diện cốc–cột + rút tay + bỏ đế cờ.

## 0. Kiểm tra danh tính (Bước 0) + quyết định đã chốt (Mi na / ông chủ, 02/12/2026)

**Bước 0 — builder PHẢI kiểm tra trực tiếp file trước khi làm, DỪNG LẠI nếu tên không khớp (quy tắc tên bot, ông chủ dặn 01/12/2026):**
1. `index.html` title chứa "Bot 2 · Mẫu B" (theo Lệnh 06 §0: `Bot 2 · Mẫu B — Vít tải đứng Ø50 + Tháp xoay ±180° | ThingBot FANROC`) ✓
2. `metadata.json` name chứa "Bot 2" + "Mẫu B" (theo Lệnh 06 §0: `Bot 2 — ThingBot 02 · Mẫu B (Vít tải đứng Ø50 + Tháp xoay ±180°)`) ✓
3. File chính `src/data/robotSpec.ts` ("Mẫu B" 6 lần) + `src/three/buildRobot.ts` ("Mẫu B" 2 lần) là Mẫu B, không phải Mẫu A/C ✓
4. Đủ **24 mã mảnh B01–B24** (kiểm bằng grep, không thiếu mã nào) ✓
5. Repo chốt là `ltliem89/fanroc-botclb` (theo Lệnh 05 §0, commit `900e91a8`; thư mục local `~/workspace/fanroc-bot2` **không phải git repo** và chỉ là tên thư mục local, KHÔNG phải tên repo) ✓

| # | Quyết định | Ghi chú |
|---|---|---|
| D-1 | **S5 ĐƯỢC DUYỆT (ông chủ, 19:11 02/12/2026)** làm bộ nhân cam 4 nấc cho Bot 2. Đĩa cam + gá S5 + 4 chốt nhả + 3 lò xo xoắn + cáp đưa vào phạm vi Lệnh 07 ngay (không còn "chờ quyết định" như Lệnh 06 §5.4). Dùng S5 phải **báo BTC theo RE05 lúc nộp** (xem §4). | S5 chỉ kéo chốt (~0,03–0,115 kg·cm); **CẤM lái trực tiếp cờ** (0,85 > 0,72 kg·cm). Xem §4. |
| D-2 | **D5/R01 KHÔNG chấp nhận rủi ro trọng tài** (ông chủ, 19:11 02/12/2026) — chỉ theo đuổi thiết kế sạch; nếu không có phương án sạch thì trình bày rõ rủi ro cho hội đồng biết, không trình bày như phương án "xin chấp nhận vi phạm". Lệnh 07 có thiết kế sạch (§2) nên **không trình rủi ro trọng tài như một phương án**. | Nếu điều kiện "khoảng trống trước núi ≥45 mm" không đạt (chưa đo), phương án sạch mất hiệu lực — lúc đó mới trình bày rủi ro để hội đồng quyết. Xem §2.5. |
| D-3 | **N-P0-19 CHỌN: khoét rãnh 17×30 mm trên đĩa đáy cốc** + giữ đế Ø42 + nâng góc đặt bù độ lún bóng 1,90 mm. Dự phòng: vành đỡ trong cốc (a2); cốc kẹp bên (chỉ khi rãnh trượt bench). | "Cốc kẹp cột" là SAI hình học — viết lại hồ sơ + nhãn sim. Xem §1. |
| D-4 | **N-P0-20 CHỌN: rút ngắn tay 350 → 328,5 mm + dời điểm chờ 20,55 mm về phía gốc tay + rút máng B 123,2 → ~103,7 mm.** Hạ theo giai đoạn (3 biến thể) và đổi STOW_UP đều CHẾT theo SAT — **KHÔNG thử lại**. | Bao D5 520 → 498,5 mm. Xem §2. |
| D-5 | **N-P0-21 (MỚI) CHỌN: bỏ đế cờ Ø42** (chính) — cờ chỉ còn cột Ø10 + ống lót Ø14 trong lỗ, nghiêng sau nhả ~7° (luật cho 45°), bench C-9 20 lần quyết. Dự phòng: dời giá B15 lui 13 mm (giữ đế). | Bao cất 311 → 297 mm. Xem §3. |
| D-6 | **Cắm cờ SỚM (xong trước ~30 s) là BẮT BUỘC hình học** — bóng không ngồi được trong cốc khi cột còn đó; viết lại timeline sim + hồ sơ (mở 10–12 s → hạ D5 12–14 s → lái + cắm 14–30 s → bóng 30–162 s). | Nghiên cứu đúng, sim/hồ sơ cũ sai. Xem §5.2. |
| D-7 | Leo vẫn HOÃN, điểm **220đ**, trần sau Lệnh 07 là **220đ/220đ** (nếu mọi P0 sửa đúng + qua bench) — bằng trần P8f\* (cờ 20 + R1/R2/FIRE + cam; leo vẫn HOÃN). | M4 bỏ trống; B17–B19 là nhánh dự phòng. Không đụng tới móc/tời. |
| D-8 | Không cắt/in hàng loạt cho tới khi **CG-2 + CG-4 + CG-7 xong** — chỉ cắt thử 1 bộ. | Xem §11. |

### 0.1. ⚠️ BẢNG GÓC ĐẶT — 3 BỘ, KHÔNG TRỘN (đọc kỹ trước khi sửa góc)

Lệnh 07 đổi cả tay (ngắn lại) lẫn cốc (rãnh làm bóng lún 1,90 mm). Hai hiệu ứng này có **hai bộ góc riêng lẻ chỉ dùng để phân tích** và **một bộ kết hợp duy nhất đội xây được dùng**. Trộn hai bộ riêng lẻ là sai số.

| Bộ góc | R1 | R2 | FIRE | Nguồn | Ai dùng |
|---|---|---|---|---|---|
| (A) Tay ngắn 328,5 mm, CHƯA bù rãnh | **−60,78°** | **−42,12°** | **−59,18°** | Nghiên cứu §0/§3.5 + script `sat_lenh07_bot2.py` (`placement_new_arm`, in ra −60,78/−42,12/−59,18) | Chỉ để phân tích + đối chiếu script |
| (B) Bù rãnh trên tay 350 mm cũ | **−54,46°** | **−38,60°** | **−53,18°** | Nghiên cứu §2.4 + script (`elev_correction`: +0,54°/+0,40°/+0,52°) | Chỉ để phân tích |
| **(C) KẾT HỢP — đội xây dùng** | **−60,61°** | **−41,85°** | **−59,01°** | Nghiên cứu §9.2/§10 (tầm với 326,9 / 327,2 / 326,9 mm ≤ 328,5 ✓; vị trí cốc (Y −20,4, Z 33,2) / (−103,7, 99,7) / (−28,3, 37,8) — Z cao hơn bộ (A) đúng 1,9 mm = độ lún rãnh) | **Đội xây CHỈ dùng bộ này** |

**Ghi rõ lệch ~0,17° (để đội xây + kiểm chứng đối chiếu):** bộ kết hợp (C) lệch khỏi bộ tay-ngắn (A) đúng **+0,17° (R1), +0,27° (R2), +0,17° (FIRE)** — chính là phần bù lún rãnh 1,90 mm áp lên tay ngắn. **Lưu ý xác minh:** bộ (C) **chỉ có trong file nghiên cứu §9.2/§10, script `sat_lenh07_bot2.py` KHÔNG tính lại bộ (C)** (script chỉ in bộ (A) qua `placement_new_arm` và bộ (B) qua `elev_correction`) — kiểm chứng độc lập PHẢI tính lại độc lập bộ (C) từ vị trí cốc + tầm với 326,9/327,2/326,9 mm trước khi chốt (xem §11). Góc đặt cũ (trước Lệnh 07): R1 −55,00° / R2 −39,00° / FIRE −53,70°.

**Ghi nhận mâu thuẫn (KHÔNG dừng lệnh — đã phân xử):** header Lệnh 04 vẫn ghi "Repo: `ltliem89/fanroc-bot2`" — đó là nhãn CŨ, từ trước lần đổi bản đồ repo. Lệnh 07 này ghi repo đúng là `fanroc-botclb`; KHÔNG sửa lén file Lệnh 04/05/06.

## 1. (a) Rãnh đĩa cốc 17×30 mm — sửa N-P0-19 (cốc × cột cờ, nặng nhất)

**Lỗi (kiểm chứng Lệnh 06 §6, N-P0-19):** đĩa đáy cốc B14 là **đĩa ĐẶC** (`CylinderGeometry(26,26,3)`, `buildRobot.ts:870`, tâm local y=−16) — không có lỗ. Cột cờ (Ø10) + ống lót S-D (Ø14) đứng ngay trên đường hạ của cốc: ở WAIT, trục cột chỉ cách trục cốc **4,6 mm** (TS) / 5,4 mm (mô hình 350 mm), trong khi đĩa r=26 + ống r=7 = 33 mm mới đủ hở. Cột xuyên đĩa toàn bộ chiều dày (3,0 mm) ở WAIT; tay kẹt cứng ở elev **+1,59°** (còn 21° mới tới WAIT). Bóng Ø40 cũng không ngồi được trong cốc khi cột còn đó: tâm bóng tối đa cách trục cốc 8 mm (bóng r=20 ngồi trên đĩa r=26, mép bóng chạm thành cốc), nhưng cần cách tâm cột ≥ 27,1 mm (20 + 7 + 0,1 khe) — thực tế chỉ 4,6 mm. Lấy cờ bằng cốc cũng không thể về hình học (cùng lý do). **Tái hiện trong script Lệnh 07 (§1.2):** cột xuyên hướng kính **25,62 mm** / chồng Z 3,0 mm ở WAIT, tiếp xúc đầu tiên elev **+1,58°** (kiểm chứng: +1,59°); ống lót xuyên **27,62 mm** / 3,0 mm, tiếp xúc đầu tiên elev **−18,38°** (kiểm chứng: −18,37°); đế Ø42 **không chạm** trong toàn bộ D5 (đính chính phân tích tay ban đầu tính đĩa chạm đế ở elev ≈ −21,6° là **sai** — D5 dừng ở WAIT (−19,8°) trước khi tới đó; đĩa thấp nhất ở WAIT là Z 181,9, đỉnh đế chỉ Z 172,2, cách 9,7 mm). OBB cốc×cột ở WAIT: **29,62 mm** (khớp đúng số kiểm chứng §3.3D); cốc×ống: 7,71 mm. **N-P0-19 tái hiện hoàn toàn.**

**Luật V4:** R01 (bao — cốc không tới được WAIT thì không làm gì được); R05 (không chi tiết lỏng lẻo — rãnh khoét phải giữ đĩa đủ cứng giữ bóng); không có luật nào cấm khoét rãnh trên đĩa cốc.

### 1.1. Số chốt — rãnh đĩa (phương án (a) CHỌN, nghiên cứu §2.3)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Rãnh trên đĩa đáy cốc B14 | Khoét rãnh **rộng 17 mm (X ±8,5 so với trục cốc) × dài 30 mm theo Y từ −4 mm đến +26 mm** (tương đối tâm cốc), **mở ở mép sau** của đĩa — đĩa thành hình chữ C. **Rãnh in sẵn trong STL** (không cắt sau) | **17×30 mm; X ±8,5; Y −4..+26** |
| Cột lọt rãnh | Cột Ø10: X ±5 ⊂ ±8,5; Y −0,4..+9,6 ⊂ −4..+26 → **LỌT** | Biên trước 1,6 mm (ống) |
| Ống lót lọt rãnh | Ống Ø14: X ±7; Y −2,4..+11,6 → **LỌT** | Biên trước 1,6 mm |
| Đế Ø42 | **KHÔNG cần lọt rãnh** (đế không chạm đĩa trong D5/WAIT; lúc cắm đế đi XUỐNG xa khỏi đĩa, từ Z 164–172 xuống Z 124–132, không qua mặt đĩa) | — |
| Lúc cắm cờ | Cột hạ α 13°→0°, trượt xuống 35 mm qua đĩa: cột ở ΔY 0..+4,6, ống ở ΔY −2,4..+11,6 — vẫn trong rãnh | — |
| Lúc lùi khỏi cờ đã cắm | Robot lùi **~22 mm** để cột thoát khỏi rãnh qua mép sau mở (cột ở ΔY +4,6 → cần ΔY > +26, tức lùi 21,4 mm) | **Lùi ~22 mm** |
| Độ bền đĩa | Đĩa Ø52 (diện tích 2124 mm²) mất rãnh 17×30 = 510 mm² (**24%**); còn 2 thùy bên + lưỡi liềm trước, bám vào thành cốc theo chu vi. PETG 3 mm giữ bóng 40 g + tải động — dư bền hàng chục lần | Mất 24% diện tích |

**Bằng chứng cần:** STL cốc mới có rãnh + SAT toàn đường P8f\* với đĩa có rãnh (0 cặp ở D5/WAIT/R1/R2/FIRE + dung sai) + bench D-2 (10/10 bóng ở lại rãnh R1 ở rơi 11,8 mm sau bù góc) + bench C-11 (cắm cờ 20 lần qua rãnh, §9).

### 1.2. Bù độ lún bóng — rãnh làm bóng thấp xuống 1,90 mm

Bóng Ø40 ngồi trên 2 mép rãnh 17 mm: lún = 20 − √(20² − 8,5²) = **1,90 mm**. Rơi vật lý sau khi khoét rãnh (giới hạn: R1 13,8 / R2 20,8):

| Vùng | Rơi trước rãnh | Rơi sau rãnh | Biên còn lại |
|---|---|---|---|
| R1 | 11,8 mm | **13,7 mm** | **0,1 mm — VI PHẠM biên an toàn R-C4 (1,5 mm)** |
| R2 | +3,3 mm | +5,2 mm | 15,6 mm (giới hạn 20,8) |
| FIRE (vùng phẳng) | 21,4 mm | 23,3 mm | Tiêu chí D-4 (10/10 bóng dừng trong ô), không phải giới hạn rãnh |

**Bù bằng nâng góc đặt** (Δe = 1,90 / (350·cos(elev)), tay 350 mm) — bộ (B), chỉ để phân tích:

| Vùng | Góc cũ | Góc mới (bộ B) | Δe |
|---|---|---|---|
| R1 | −55,00° | **−54,46°** | +0,54° |
| R2 | −39,00° | **−38,60°** | +0,40° |
| FIRE | −53,70° | **−53,18°** | +0,52° |

Sau bù, rơi trở về 11,8 / +3,3 / 21,4 mm như cũ. Các góc mới lệch <0,6° so với cũ (trong dải dung sai ±2°) — Lệnh 07 phải SAT lại tư thế đặt mới (0 cặp) + bench D-2/D-4 lại ở góc mới. **Đội xây dùng bộ kết hợp (C) ở §0.1, không dùng bộ (B) làm góc đặt thật** — bộ (B) chỉ là bước trung gian của phép tính.

### 1.3. Dự phòng (chỉ dùng khi phương án (a) trượt bench)

| Phương án | Khi nào dùng | Nội dung |
|---|---|---|
| (a2) Rãnh + vành đỡ | Chỉ khi bench D-2 trượt | Vành Ø36 trong cốc (tâm cốc −3,22) đỡ bóng về cao độ cũ, khôi phục rơi đúng 11,8 không cần đổi góc. Lưu ý: vành phải nằm TRÊN đĩa mới đỡ được bóng, tức vành cũng cần rãnh (vành không chạm cột vì Ø36 > Ø14 ống); bóng phải leo qua vành khi nhả (chưa chứng minh) — thêm 1 chi tiết in 3D + dán/vít |
| (b) Cốc kẹp bên | Chỉ khi rãnh thất bại hoàn toàn | Bỏ đĩa đáy; 2 ngón kẹp bên giữ bóng (như kẹp càng). Cột đi qua đáy mở tự do; nhưng ngón kẹp phải tránh đế Ø42 (r=21 đi qua đúng chỗ ngón) — ngón phải co lại khi đế qua → cơ cấu phức tạp, chưa có thiết kế; thiết kế lại toàn bộ cốc + liên động S3; học sinh khó làm; lực kẹp + nhả chưa chứng minh |
| (c1) Cắm cờ trước khi hạ cốc | **LOẠI** | Không thể: cốc phải hạ tới WAIT mới lấy được cờ (cột ở 349 mm từ gốc tay); cờ ở α=90° (gập) thì cột chỉ cách gốc 161 mm — cốc không với tới |
| (c2) Kẹp cờ riêng (không dùng cốc) | **LOẠI** | Đòi thiết kế lại giá B15 (cột dời ngang 32,5 mm — má V không giữ được) + đổi hướng tiếp cận núi; cần servo mới (chỉ còn S5 đã dùng cho cam) |
| (c3) Dời giá cờ | **LOẠI** | Cột ở X=107,5 thì 2 tay cờ (X=90/190) không giữ được (lệch 17,5 mm khỏi tay trái); phải dời cả ray/trụ/bản lề + đổi hướng lái |

### 1.4. Sửa hồ sơ + sim — khẳng định sai phải gỡ (kiểm chứng Lệnh 06 §6.4)

- `trinh-tu-lap.md` bước 9 ("cốc kẹp giữa cột") là **không thể về hình học** — viết lại: **cờ được giữ bởi rãnh V lỏng + kẹp C-clip mềm của giá B15 trong suốt quá trình di chuyển; cốc KHÔNG kẹp cột — rãnh đĩa chỉ là lối cho cột đi qua.**
- `RobotViewport.tsx` trạng thái `carried` (136–140 s, "Cốc kẹp cột cờ") là hư cấu (sim không quét va chạm cặp này) — sửa nhãn thành "cờ theo giá B15; cột đi qua rãnh đĩa" + dời mốc thời gian theo §5.2 (cắm sớm).
- `thingbotSpecs.ts` O-9 + `bang-r01.md` + `mo-phong-180s.md`: ghi rãnh đĩa (17×30, X ±8,5, Y −4..+26) + góc đặt mới (bộ C) + thời điểm cắm cờ mới.

**Đổi trong code:** `buildRobot.ts` (đĩa đáy cốc B14 thêm rãnh 17×30, X ±8,5, Y −4..+26, mở mép sau — sửa `CylinderGeometry` đặc thành đĩa có rãnh; STL cốc mới) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt rãnh + chú thích; ghi rõ đĩa cũ đặc là lỗi, không dùng làm số hiện hành) · `docs/che-tao/ban-ve-laser.md` + `docs/che-tao/danh-muc-stl.md` (STL cốc mới có rãnh) · `docs/che-tao/trinh-tu-lap.md` (bước 9 viết lại) · `RobotViewport.tsx` (nhãn `carried` sửa + timeline cắm sớm §5.2).

**Kiểm:** SAT toàn đường P8f\* với đĩa có rãnh: **0 cặp** ở D5/WAIT/R1/R2/FIRE + dung sai; bench D-2 10/10 ở góc mới; bench C-11 20/20 cắm qua rãnh không kẹt; lùi ~22 mm thoát rãnh (xem §9).

## 2. (b) Rút ngắn tay 350 → 328,5 mm + dời điểm chờ + rút máng B — sửa N-P0-20 (đường hạ D5 vi phạm R01)

**Lỗi (kiểm chứng Lệnh 06 §5, N-P0-20):** tay dài 350 mm, gốc tay ở Y=140, thân robot sâu 280 mm (Y 0–280). Khi hạ D5 ở yaw 0° (tay duỗi thẳng về trước), bao dài theo Y = (280 − 140) + 350·cos(elev) + 30 (bán kính cốc) = **170 + 350·cos(elev)**. Ở elev 0° (tay ngang): **520 mm > 500 mm** (R01: mở rộng 1 chiều tối đa 500 mm, chiều còn lại ≤300 mm). Vi phạm trong cửa sổ **|elev| < 19,47°** (script Lệnh 07: (−19,4°; +19,4°), 389/863 mẫu bước 0,1°; kiểm chứng Lệnh 06: 90/402 mẫu đường tuần tự — cùng cửa sổ, lưới khác). WAIT chỉ biên **0,69 mm** (499,3 mm; worst-case 500,8 mm theo R-C4) — riêng WAIT đã sát giới hạn, chưa nói tới lúc hạ. **Luật V4 R01 (dòng 551 `fanroc_text.txt`): luật không miễn tư thế quá độ** ("transit pose" vẫn tính).

**Chứng minh không có cách "né" bằng dời gốc tay:** bao(elev 0°) = 310 − Y_gốc + L, với L ≥ khoảng cách gốc→điểm chờ = 349,05 mm. Đạo hàm theo Y_gốc là −1 + (Y_gốc+188,5)/L ≈ −0,059 tại Y_gốc=140 — dời gốc tay về trước 20 mm chỉ giảm bao ~1,2 mm; dời về sau tới tận vách sau (Y_gốc=280) cũng chỉ còn 513,1 mm. Giới hạn tiệm cận khi Y_gốc→∞ là 498,5 mm — **không đạt được bằng dời gốc tay.** Cách duy nhất là rút ngắn khoảng cách gốc→điểm chờ (tức rút tay + dời điểm chờ).

### 2.1. Số chốt — thiết kế sạch duy nhất (nghiên cứu §3.5)

| Thay đổi | Số chốt |
|---|---|
| Tay B13 | **350 → 328,5 mm** (2 ray Formex ngắn lại 21,5 mm; boss đầu dời theo; giằng chẻ dời về aZ −150 giữ nguyên tương đối) |
| Điểm chờ WAIT (tâm cốc) | Dời **20,55 mm về phía gốc tay** dọc đường −19,8°: (Y −188,5, Z 200) → **(Y −169,2, Z 207,0)** (cách gốc 328,5 mm). Vị trí nghỉ thật của bóng trong sim = tâm cốc + 5,5 mm Z (quy tắc Lệnh 06 §6.2 giữ nguyên, áp lên điểm chờ mới → Z=212,5) |
| Máng B | **Rút 123,2 → ~103,7 mm** (−19,5 mm) để đầu máng dời theo cốc, giữ nguyên đường bay bóng (khe ngang đầu máng–cốc 66,5 mm; rơi thẳng đứng ~50 mm) |
| Bao ở elev 0° sau sửa | **498,5 mm (biên 1,5 mm = đúng biên R-C4)**; bao ở WAIT mới 479,2 mm (biên 20,8 mm) |
| Lựa chọn dự phòng | Tay 327 mm (bao 497,0, biên 3,0 mm) nếu roll test cho phép rút máng B thêm 1,5 mm |

**Góc đặt mới — bộ (A) tay ngắn chưa bù rãnh (để phân tích + đối chiếu script):** robot lái gần núi thêm Δ để cốc tới cùng điểm trên sân; rãnh/vùng không dời, robot dời:

| Vùng | Góc cũ | Góc mới (bộ A) | Robot lái gần thêm | Cốc mới (Y) |
|---|---|---|---|---|
| R1 | −55,00° | **−60,78°** | **40,4 mm** | Y −20,4 |
| R2 | −39,00° | **−42,12°** | **28,3 mm** | Y −103,7 |
| FIRE | −53,70° | **−59,18°** | **38,9 mm** | Y −28,3 |

**Đội xây dùng bộ kết hợp (C) ở §0.1 (R1 −60,61° / R2 −41,85° / FIRE −59,01°)** — bộ (A) trên đây chỉ để đối chiếu script và tính lái gần thêm. Lái gần thêm tối đa **40,4 mm** (R1) là điều kiện chặn của phương án này (xem §2.4).

### 2.2. ⛔ Hạ ở yaw 20,6° — qua R01 nhưng kẹt va chạm (CHẾT, không thử lại)

Cửa sổ yaw khả thi cho R01 là [19,5°; 21,8°] (tốt nhất 20,6°: bao 293,1×497,6). Nhưng hạ ở yaw 20,6° kẹt (script quét mịn 0,5°; máng MỞ, cờ α=13°): **Máng B×Tay 23,57 mm @ elev −11,1°** (kiểm chứng: 22,33 @ −10,8° — chênh 1,24 mm do mô hình script thêm boss đầu Ø28 mà probe của kiểm chứng không có; kết luận kẹt không đổi), Máng A×Tay 16,40 @ −11,1° (khớp đúng giá trị kiểm chứng), Tay×Vách 9,35 @ +33,9° (khớp giá trị). Yaw 20,6°→0° ở elev WAIT cũng kẹt nặng (Máng A×Tay 16,26; Giá cờ×Cốc 10,64; Tay×Vách 9,35; Tay×Cột cờ 7,80; Cốc×Cột cờ 29,62 @ yaw=0 — số kiểm chứng §3.3D). Ngoài ra DR-3 hiện cấm yaw ở elev WAIT — hướng này còn cần sửa liên động. **LOẠI.** (Lưu ý: ở yaw 25°, bao X **317,9** × Y 487,2 mm — vi phạm chiều rộng; cửa sổ yaw chỉ tới 21,8°.)

### 2.3. ⛔ Hạ theo giai đoạn — cả 3 biến thể đều CHẾT theo SAT (không thử lại)

Đường thử (máng gập, cờ α=13°): STOW_UP (45°, +66,4°) → yaw 0° ở +66,4° → hạ tới +20° → yaw 20,6° ở +20° → hạ tới WAIT ở 20,6°.

| Biến thể | Kết quả SAT (xấu nhất) | Kết luận |
|---|---|---|
| (i) Máng gập suốt | Máng B×Tay **21,22** @ D4 (20,6°, −17,7°); Máng A×Tay **21,22** @ D4 (+1,1°); Tay×Vách 9,35 @ WAIT | Chết — máng gập là tấm đứng ở Y=80, tay cắt qua nó khi hạ ở yaw 20,6° |
| (ii) Mở máng ở elev +10° (yaw 20,6°) | Máng B×Tay **22,89** @ D6 (−11,3°); Máng A×Tay **22,84** @ D5 (lúc mở, θ1=84,4°, +10°) | Chết — mở máng giữa đường vẫn đâm tay |
| (iii) Mở máng ở elev +20° yaw 0°, rồi yaw, rồi hạ | Máng B×Tay **22,40** @ D5 (−11,4°); Máng A×Tay 16,40 @ −9,3° | Chết |

Lý do chung: máng (gập hay mở) chiếm đúng vùng tay phải đi qua khi hạ ở yaw ~20°; không có elev nào mở máng mà tay thoát (mở ở +20° yaw 0° cũng chỉ dời va chạm xuống đoạn hạ sau). **Hạ theo giai đoạn LOẠI.**

### 2.4. ⛔ Đổi STOW_UP — không cứu được D5 (không thử lại)

- STOW_UP yaw 20,6°: bao cất vẫn **311 mm** (đế cờ chi phối, §3) — không đổi.
- Hạ ở yaw 25° (ngoài cửa sổ): bao X **317,9** × Y 487,2 mm — **vi phạm chiều rộng**.
- Đổi elev STOW_UP: không ảnh hưởng đường hạ (tay vẫn phải qua elev 0° ở yaw 0° để tới WAIT). **Đổi STOW_UP LOẠI.**

### 2.5. Điều kiện đi kèm — PHẢI đo/kiểm trước khi chốt (chưa đo — phải đo thật)

- **Đo khoảng trống trước núi (CG-2, điều kiện CHẶN phương án sạch):** robot phải lái gần thêm tối đa **40,4 mm** (R1) mà không chạm chân núi — đo khoảng cách mặt trước robot → chân núi ở tư thế đặt R1 hiện tại; yêu cầu **≥ 40,4 + 5 mm biên = ≥45 mm**. Nếu không đủ chỗ → phương án này chết, phải nghiên cứu lại (không có phương án sạch khác trong tay). Xem §9.1.
- **Roll test lại (M-1/M-2):** máng B ngắn hơn 19,5 mm → bóng tới đầu máng chậm hơn một chút; chạy lại 10/10 + 50/50 MC ±10 mm ở điểm chờ mới (Y −169,2, Z 207,0).
- **SAT lại toàn đường P8f\* sau khi có mô hình tay 328,5 mm** (0 cặp ở D5/WAIT/R1/R2/FIRE + dung sai ±2°/±1°) + quét bao R01 dọc D5 mới (kỳ vọng max 498,5 mm).
- Đồng bộ: `thingbotSpecs.ts` (WAIT_POINT, góc đặt bộ C, chiều dài tay), sim (D5 + tư thế đặt), hồ sơ (`bang-r01.md`, `trinh-tu-lap.md`, `mo-phong-180s.md`).

**Về rủi ro trọng tài (theo quyết định ông chủ 19:11, D-2):** Lệnh 07 **không trình rủi ro trọng tài như một phương án** — vì đã có thiết kế sạch (§2.1). Ghi để hội đồng biết: nếu điều kiện "khoảng trống trước núi ≥45 mm" không đạt (chưa đo), phương án sạch mất hiệu lực và lúc đó mới phải trình bày rủi ro (bao 520 mm ở elev 0° trong ~39° cung hạ, trọng tài đo bao lúc nào cũng thấy vi phạm nếu đo đúng lúc) để hội đồng quyết — nghiên cứu không tự chấp nhận.

**Đổi trong code:** `buildRobot.ts` (ray tay B13 350 → 328,5 mm; boss đầu dời theo; giằng chẻ giữ aZ −150 tương đối; máng B 123,2 → ~103,7 mm) · `robotSpec.ts` / `thingbotSpecs.ts` (WAIT_POINT mới (Y −169,2, Z 207,0); góc đặt bộ C; chiều dài tay; chú thích tay 350 mm ghi rõ "cũ/VOID") · `RobotViewport.tsx` (D5 mới + tư thế đặt bộ C + WAIT_POINT mới) · `docs/che-tao/ban-ve-laser.md` + SVG B09/B13 (máng B ngắn + ray tay ngắn, kèm tọa độ lỗ M3) · `mo-phong-180s.md` (timeline D5 + đặt bóng ở góc mới) · `bang-r01.md` (bao D5 mới 498,5 mm; WAIT mới 479,2 mm).

**Kiểm:** SAT lại toàn đường P8f\* sau sửa: **0 cặp** + bao R01 dọc D5 mới **max 498,5 mm**; bench lái gần núi + thử đặt R1/R2/FIRE 10 lần ở góc mới (bộ C); roll test lại M-1/M-2 ở điểm chờ mới (xem §9).

## 3. (c) Bỏ đế cờ Ø42 — sửa N-P0-21 (MỚI: đế cờ làm bao cất 311 mm > 300 mm)

**Phát hiện (script Lệnh 07 §1.4 — cả 2 audit cũ đều mù):** khi cờ gập (α=90°, tư thế cất), cột cờ đứng ở (140, −10), đế Ø42×8 nằm ngang ở Z 302,5–310,5, tâm (140, −10) → **Y −31..+11**. Bao cất STOW_UP thành **280,0 × 311,0 × 657,2 mm — VI PHẠM R01 cất (>300 mm) 11 mm** ở mọi yaw tay (45°/25°/20,6° đều 311,0 vì đế chi phối). Cô lập bằng script (`include_base=False`): **không đế: 280,0 × 297,0 × 657,2 mm, Y min −17,0 mm (ống lót) → ĐẠT**. Đế Ø42 một mình làm bao cất tăng 297 → 311 mm (**+14 mm**). Kiểm chứng Lệnh 06 báo STOW_UP 280×297 vì mô hình bao của nó **không có đế** (script P8f chỉ có cột + ổ cũ) — cả 2 audit đều mù đế. Chênh Z 657,2 vs 655,7 (1,5 mm) là góc boss đầu Ø28 — không ảnh hưởng verdict (Z biên lớn).

**Nguyên nhân bỏ sót:** mô hình bao của script P8f (`flag_column`) chỉ có cột + ổ cũ 14×14 (Y min −17); audit TS (`buildRobot.ts` ~1581) chỉ quét cột + ống lót — **không audit nào mô hình đế**. Luật: R01 — robot lúc bắt đầu phải lọt hộp 300×300×850; đế là chi tiết của robot (thuộc cờ B16, mang theo trên giá B15). **Lưu ý:** lá cờ (vải + cột) được miễn R01, nhưng **đế cờ và cơ cấu giữ cờ KHÔNG được miễn** — đế vẫn tính vào bao cất.

### 3.1. So sánh phương án (nghiên cứu §4.2)

| Phương án | Số | Ưu / nhược | Kết luận |
|---|---|---|---|
| **(a) Bỏ đế Ø42** | Bao cất **297 mm (biên 3 mm)**; cờ chỉ còn cột Ø10 + ống lót Ø14×30 trong lỗ Ø45 | Ưu: 1 chi tiết bớt đi, không đổi hình học nào khác; đế không chạm đĩa (§1) nên bỏ đế không ảnh hưởng N-P0-19. Nhược: cờ kém ổn định trong lỗ — ống Ø14 trong lỗ Ø45 có khe 15,5 mm/bên; nghiêng sau nhả **~7,4°** (kẹp C-clip mềm, theo nghiên cứu cơ cấu §5 — lực nhả 0,29 N → cột lệch ~7,4°) thay vì ~3,8° khi có đế; xấu nhất ~24° nếu cắm lệch (luật cho 45°) | **CHỌN** (quyết bằng bench 20 lần, §3.2) |
| (b) Dời giá B15 lui 13 mm | Đế về Y −18..+24 → bao **298 mm (biên 2 mm)**; giữ đế | Ưu: giữ khả năng định tâm của đế. Nhược: cột dời theo → **lái cắm 16 → 29 mm**; cột so với cốc ở WAIT thành ΔY +17,6 (vẫn trong rãnh [−4,+26] nhưng biên trước chỉ còn 8,4 mm); trụ/khối B15 dời theo (khối về Y −1..27, chạm mép vách trước); phải SAT lại toàn bộ đường cờ | Dự phòng |
| (c) Thu nhỏ đế (Ø42→Ø20) | Đế Ø20 → Y −20..0 → bao 300,0 mm (biên 0) | Đế Ø20 trong lỗ Ø45 gần như không định tâm (khe 12,5 mm/bên) — mất tác dụng mà vẫn thêm chi tiết | **LOẠI** |
| (d) Cất cờ nằm ngang | Đế dựng đứng (dày 8 mm theo Y) → bao đủ | Tay cờ chỉ xoay α 0–90°; nằm ngang cần α=180° (cột chìa ra sau robot Y>300) — không có cơ cấu | **LOẠI** |

### 3.2. Bench quyết định (trước khi cắt) — C-9 (mới)

**C-9: thử cắm cờ không đế 20 lần** — cắm cờ (cột + ống lót, không đế) vào lỗ Ø45 sâu 45 mm trên núi thật (hoặc mô hình núi đúng kích thước): đo góc nghiêng sau nhả (tiêu chí **≤10°**) + thử chạm nhẹ (đẩy ngang đầu cột 0,5 N — cờ **không đổ / không tuột khỏi lỗ**). **Đạt → bỏ đế. Trượt → dùng phương án (b).** Đồng thời đo lại: cờ có tuột khỏi rãnh V khi robot lùi không (ống lót đi theo cờ vào lỗ — S-D trial 20/20, xem §9).

**Đổi trong code:** `buildRobot.ts` (xóa đế Ø42×8 khỏi cờ B16 — cờ chỉ còn cột Ø10×140 + ống lót S-D Ø14×30; mô hình bao cất phải CÓ đế trước khi xóa để kiểm chứng không tái phạm — audit bao cất quét cả đế) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt cờ không đế + chú thích; ghi rõ đế cũ là lỗi bao cất, không dùng làm số hiện hành) · `docs/che-tao/danh-muc-stl.md` (bỏ đế khỏi danh sách in) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp cờ không đế + thử C-9) · `bang-r01.md` (bao cất mới 280×297×657,2 mm).

**Kiểm:** bao cất STOW_UP sau sửa **280×297×657,2 mm, ĐẠT R01** (biên 3 mm); bench C-9 20/20 (nghiêng ≤10°, đẩy 0,5 N không đổ/tuột); SAT lại bao cất ở mọi yaw tay (45°/25°/20,6° đều ≤300 mm).

## 4. (d) S5 + đĩa cam + gá S5 + 4 chốt nhả + 3 lò xo xoắn — ĐÃ DUYỆT 19:11 (mới vào thiết kế)

**Quyết định (ông chủ, 19:11 02/12/2026 — D-1):** ông chủ duyệt S5 làm bộ nhân cam 4 nấc cho Bot 2. Thiết kế đĩa cam + gá S5 **đưa vào phạm vi Lệnh 07 ngay** (không còn "chờ quyết định" như Lệnh 06 §5.4). Dùng S5 cần **báo BTC theo RE05 khi trình bày/nộp** — đây là việc báo cáo lúc nộp, không phải điều kiện để thiết kế. Mọi cơ cấu mới + ống lót trên cờ đều phải trình bày ở kiểm tra R02 (R04).

### 4.1. Số chốt — đĩa cam + gá S5 (nghiên cứu §5.1)

| Hạng mục | Thiết kế |
|---|---|
| Đĩa cam | **Ø45×3 mm, PETG**, in 3D; **4 nấc** (rãnh rộng 3 mm, sâu 5 mm) cách nhau **45°** trên cung quay 180°; tâm lệch **22,5 mm** (cam lệch tâm) |
| Thứ tự nhả (theo góc quay S5) | **0°→45°: cờ** → 45°→90°: **máng A** → 90°→135°: **máng B** → 135°→180°: **chốt tiếp cận** (hạ cờ α 13°→0° để cắm). Mỗi bước 45° mất 0,09 s (SG90 0,12 s/60°); giữa các bước dừng chờ cơ cấu mở xong (cờ ~2 s; máng A/B theo trọng lực) |
| Chốt nhả | 4 chốt lò xo (mỗi chốt 1 lò xo nén nhỏ ~0,5 N) tỳ lên mép đĩa; khi nấc quay tới đúng chốt, chốt tụt vào nấc → nhả latch tương ứng. Liên động cơ khí dự phòng: **chốt B bị chặn cho tới khi A mở hết** (chốt chặn cơ khí, không phụ thuộc code) |
| Gá S5 | **S5 SG90 (23×12×29 mm) trên gá Formex 60×60×5** bắt vào deck B03 bằng 4× vít M3; trục S5 đứng, đĩa cam nằm ngang trên deck tại **(X 200, Y 60, Z 440–443)**; thân S5 ở Z 411–440 |
| Cáp kéo | 4 cáp Dyneema (hoặc Bowden) từ đĩa tới 4 chốt, qua 4 lỗ Ø4 trên deck: chốt cờ ~306 mm; chốt máng A ~158 mm; chốt máng B ~183 mm; chốt tiếp cận ~306 mm (đo từ (200,60,440) tới vị trí chốt — **số ước lượng, đo lại trên mô hình**) |
| Lò xo xoắn làm việc | Xem §4.2 — lò xo chỉ **khởi động** chuyển động, trọng lực làm tiếp |

### 4.2. Lò xo xoắn — cỡ dây tính lại độc lập (nghiên cứu §5.2)

Công thức lò xo xoắn (dây music wire, E = 200 GPa): T = E·d⁴·θ / (64·D·n), với D = 10 mm (đường kính trung bình cuộn), n = 5 vòng, θ = 90° (π/2 rad). Tính bằng Python (ghi đầu vào + công thức, không bịa số):

| Lò xo | Cần (kg·cm) | Chọn dây d | Tính ra | Kết luận |
|---|---|---|---|---|
| Cờ (mở từ α=90°→13°) | ≥ 1,28 | **1,1 mm** | **1,47 kg·cm** | ĐẠT (d=1,0 → 1,00 ✗; d=1,2 → 2,08 quá cứng, quá tải latch) |
| Máng A (khởi động) | 0,5 | **0,85 mm** | **0,52 kg·cm** | ĐẠT (d=0,8 → 0,41 ✗; d=0,9 → 0,66 thừa) |
| Máng B (khởi động) | 0,3 | **0,75 mm** | **0,32 kg·cm** | ĐẠT (d=0,7 → 0,24 ✗; d=0,8 → 0,41 thừa) |

Lưu ý: số trên là **cỡ khởi điểm** — mô-men thật phụ thuộc chiều dài chân lò xo và preload lúc lắp; **phải kiểm bằng bench** (CG-7: đo mô-men thực tế của từng lò xo trước khi lắp; sai số cho phép ±15%, nếu lệch thì đổi cỡ dây theo bảng). Lò xo mua sẵn (music wire) hoặc quấn tay trên trục Ø10 — học sinh làm được với jig quấn đơn giản. **Luật RC04:** cấm lò xo CHỈ áp dụng cho leo (bật robot lên xà) — lò xo xoắn nhỏ cho cờ/máng là **HỢP LỆ**; lò xo cơ khí 2 đầu gắn chặt là hợp lệ, lò xo khí bị cấm (R05). Mọi lò xo phải gắn chặt 2 đầu, có vỏ/bọc chống bung.

### 4.3. Mô-men S5 + ⛔ CẤM lái trực tiếp cờ

- S5 chỉ kéo chốt nhả: nghiên cứu cơ cấu cho **~0,03 kg·cm**; kiểm độc lập với lò xo chốt 0,5 N × bán kính cam 22,5 mm = **0,115 kg·cm**. Cả 2 số đều ≪ SG90 làm việc 0,72 kg·cm → **biên 6,3× (xấu nhất) tới 24×** — SG90 dư thừa, không cần MG996R cho S5.
- **⛔ CẤM: không dùng S5 lái trực tiếp cờ** — cần 0,85 kg·cm > SG90 làm việc 0,72 (thiếu 0,13). Chỉ dùng S5 làm bộ nhân cam (kéo chốt) + lò xo xoắn làm việc.
- Ngân sách servo (tối đa 5 theo RE02): S1 tháp, S2 tay, S3 nhả cốc, S4 nắp lật, **S5 cam** — đủ 5, không thêm servo thứ 6.

### 4.4. SAT đĩa cam + gá S5 (script Lệnh 07 §S5)

Đĩa cam (hộp 45×45×3 tại (200, 60, 440–443)) + thân S5 (23×12×29 tại (200, 60, 411–440)) quét vs tay/máng/vách/cốc/cờ: **0 cặp ở STOW_UP, WAIT, R1** (script §S5). Vị trí (200, 60) nằm ngoài tầm quét tay (tay ở Z 455 chỉ tới (98, 98) ở STOW_UP; ở WAIT tay ở dưới Z 318). Cáp là chi tiết mềm, đi dây bằng tay quanh vật cản — không quét SAT, kiểm bằng trình tự lắp (CG-6).

**Đổi trong code:** `buildRobot.ts` (thêm đĩa cam Ø45×3 + thân S5 SG90 + gá Formex 60×60×5 tại (200, 60, 440) trên deck B03; 4 chốt nhả + 4 lỗ Ø4 trên deck; 3 lò xo xoắn cờ/máng A/máng B) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt cam + chú thích; ghi rõ S5 ĐÃ DUYỆT 19:11 — không còn "chờ quyết định"; ghi rõ CẤM lái trực tiếp cờ) · `RobotViewport.tsx` (sim mô hình cam quay 4 bước 45° + thứ tự nhả cờ→A→B→chốt tiếp cận; sửa câu cũ "trình tự cam trong sim GHI RÕ LÀ CHỜ" — sim nay CÓ cam thật, xem N-P2-07 kiểm chứng Lệnh 06 §9.9) · `docs/che-tao/ban-ve-laser.md` + `docs/che-tao/danh-muc-stl.md` (DXF đĩa cam + gá S5; STL ống dẫn chốt) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp cam + sơ đồ đi cáp 4 chốt) · `bang-cong.md` (hàng S5: cam 4 nấc, đã duyệt).

**Kiểm:** SAT đĩa cam + gá S5 **0 cặp** ở STOW_UP/WAIT/R1 (chạy lại sau khi có mô hình trong code); bench C-6/C-7: **20/20 đúng thứ tự** cờ→A→B→chốt tiếp cận; cờ mở 90°→13° trong ≤2 s; không chốt nào nhả sai bước; đo mô-men lò xo thật trong ±15% (C-2/C-3, §9). **Không chế tạo đĩa cam hàng loạt trước CG-4 + CG-7; chỉ làm 1 bộ thử.**

## 5. (e) N-P1-20 + N-P1-21 — SVG B02 vẽ lại + cắm cờ SỚM là bắt buộc

### 5.1. N-P1-20 — SVG B02 sai cao độ vách (số đúng + cách sửa)

| Hạng mục | SVG hiện tại (sai) | Số đúng (mô hình + code) |
|---|---|---|
| Cao vách | 450 mm | **440 mm** |
| Đáy vách | Z = 0 | **Z = 15** (vách ngồi trên tấm đáy B01 dày 15 mm) |
| Đỉnh vách | Z = 450 | **Z = 455** |
| Dải đáy frame85 | (không vẽ đúng) | X 76–204, **Z 15–70** (cao 55 mm) |
| Khe mở giữa | (không vẽ đúng) | X 76–204, **Z 70–455** (cao 385 mm) |
| Vách hông | (không vẽ đúng) | X 0–76 / 204–280, Z 15–455 |
| Khía B15 trong SVG | 12×55 (N-P2-03) | **12×4** (chỉ là ký hiệu vị trí, không được cắt theo) |

**Cách sửa:** vẽ lại `svg/B02-vach-truoc.svg` theo bảng trên (đáy Z=15, đỉnh Z=455, dải đáy Z 15–70, khe Z 70–455) + sửa khía B15 về 12×4 + sửa hồ sơ chỗ nào còn ghi cả hai số (450/440) về một số **440**. Hồ sơ `bang-r01.md`/`trinh-tu-lap.md` đồng bộ theo. **Cắt theo SVG cũ sẽ được vách cao 450, không khớp mô hình 440** — phải thống nhất một số trước khi cắt (mô hình là chuẩn SAT).

### 5.2. N-P1-21 — thời điểm cắm cờ: cắm SỚM là bắt buộc hình học (quyết xong)

- Nghiên cứu (Lệnh 05): cắm cờ **~12–30 s, trước lượt bóng**.
- Sim/hồ sơ hiện tại: Lượt 4, **136–152 s, sau 12 bóng**.
- **Quyết:** nghiên cứu đúng, sim/hồ sơ sai — và đây không phải ý thích mà là **bắt buộc hình học**: cột cờ xuyên đĩa cốc (§1) nên **bóng không ngồi được trong cốc khi cột còn đó** — mọi lượt bóng đều kẹt nếu cờ chưa cắm. Cờ phải rời khỏi robot (vào lỗ) trước khi bóng đầu tiên vào cốc.
- **Timeline mới (sim + hồ sơ viết lại):**

| Thời gian | Việc |
|---|---|
| 0–10 s | Thiết lập; tay ở STOW_UP; cờ gập, máng gập |
| 10–12 s | **Mở cờ** α 90°→13° (đáy cột Z 170,2 — trên đỉnh núi 160) |
| 12–14 s | **Hạ D5** STOW_UP → WAIT (cột trượt qua rãnh đĩa) |
| 14–30 s | **Lái tới núi + cắm cờ**: lái 16 mm cuối (cột giữ cao, đáy ≥165) → hạ cờ α 13°→0° (đáy 165→130, cột vào lỗ) → lùi ~22 mm cho cột thoát khỏi rãnh đĩa qua mép sau mở |
| 30–162 s | **12 lượt bóng** (12 bóng × 11 s = 132 s; R1/R2/FIRE theo lịch cũ dời xuống 30 s) |
| 162–180 s | Dự phòng 18 s (kết thúc sớm / lượt bổ sung; leo vẫn HOÃN) |

- Đồng bộ: `RobotViewport.tsx` (dời `BALL_SCHEDULE` từ 10 s → 30 s; dời khối cờ 136–152 s → 12–30 s; sửa nhãn `carried` theo §1.4), `mo-phong-180s.md` (timeline mới + bổ sung bước hạ D5 còn thiếu — N-P2-06 kiểm chứng Lệnh 06 §9.8), `trinh-tu-lap.md`, `thingbotSpecs.ts` O-9. Sim mở máng phải là **A-trước-rồi-B** (không mở chéo đồng thời chute1/chute2 — N-P2-07 kiểm chứng Lệnh 06 §9.9); `mo-phong-180s.md` §3 phải ghi rõ D5 đang FAIL R01 cho tới khi Lệnh 07 sửa xong (không để người đọc tưởng R01 đã đạt mọi tư thế).

## 6. (f) MỞ-2 + MỞ-3

### 6.1. MỞ-2 (N-P1-18) — 10 cặp dung sai WAIT

Chi tiết (kiểm chứng Lệnh 06 §7.1, khớp SAT G8): elev −21,8° yaw ±1°: A×Tay 0,42 (2 cặp); elev −19,8° yaw ±1°: A×Tay 0,45 + B×Tay 0,85 (4 cặp); elev −17,8° yaw ±1°: A×Tay 0,45 + B×Tay 1,44 (4 cặp). **Chỉ ở yaw ±1°, không ở yaw 0°; không cặp nào ở R1/R2/FIRE** (dải Z 70 đã sửa xong dung sai R1). P1 — xuyên nhỏ nhưng thật, dưới dung sai chế tạo ±1–2 mm nên ngoài đời có thể thành khe hở hoặc kẹt.

**Cách sửa (2 lớp, làm cả 2):**
1. **Nới khe máng X 118–130 → 117–131** (1 mm mỗi bên; khe là khoảng trống giữa dải máng trái 80–118 và dải giữa 130–150, ray tay X 124 đi qua đó). Dải giữa hẹp lại 20 → 19 mm — bóng lăn trên dải giữa 19 mm (vẫn trong dung sai lệch ngang ±10 mm, kiểm lại bằng roll test M-1).
2. **Chặn cứng yaw ±0,5°** (cữ cơ khí ở tháp xoay S1 + kiểm sai số elev S2 thật M-4): các cặp chỉ xuất hiện ở yaw ±1°; ở ±0,5° xuyên còn ~0,2–0,7 mm, cộng với nới khe 1 mm → sạch.
3. **Kiểm lại:** SAT dung sai ở yaw ±0,5° + elev ±1° (kỳ vọng 0 cặp) + roll test M-1 lại (lệch ngang ≤±10 mm, 10 bóng).

### 6.2. MỞ-3 (N-P1-19) — B01 đo 282 mm (lỗi mô hình, không phải lỗi thật)

Nguyên nhân: 2 hốc bánh 38 mm ở X=±122 (`buildRobot.ts:427–428`, `addRectHole(shape, ±122, 68, 38, 70, 4)`) chọc ra tới ±141 — 1 mm mỗi bên ngoài mép tấm 280. **SVG B01 sạch** (chỉ có bao 280×280 + đường đứt 260×260, không vẽ hốc nào — hốc CHỜ ĐO) — file cắt không sai. Kèm N-P2-04: khe ống vít `addRectHole(shape, −112, 68, 56, 56, 4)` trải X −140..−84 — mép khe trùng đúng mép tấm X=−140, biên 0 mm.

**Cách sửa:** đo **V-1 vị trí bánh thật** trước — nếu bánh thật ở ±122 thì **dời bánh + hốc về ±120** (hốc 38×70 → X 101–139, biên 1 mm; ray bánh hẹp lại 244→240 mm, không ảnh hưởng lái vi sai) + **dời khe ống vít về −110** (X −138..−82, biên 2 mm). Sửa mô hình (`buildRobot.ts`) + vẽ lại DXF B01; scale audit phải về 280 mm. Nếu bánh thật đã ở ±120 thì chỉ sửa mô hình (không dời bánh).

## 7. (g) Đồng bộ hồ sơ chế tạo với số mới — sửa mọi chỗ còn ghi số cũ

Rà soát toàn bộ `src/` + `docs/` + `docs/che-tao/` bằng grep, sửa mọi chỗ còn sót (không chỉ file liệt kê dưới đây — kiểm chứng Lệnh 06 §9 cho thấy Lệnh 06 đồng bộ một phần; **Lệnh 07 yêu cầu xác minh lại bằng grep, không tin mù tuyên bố "đã sửa"**):

| Số cũ (sai) | Số mới (đúng) | Ghi chú |
|---|---|---|
| Đĩa đáy cốc B14 đặc (r=26, dày 3 mm, không lỗ) | **Rãnh 17×30 mm (X ±8,5; Y −4..+26, mở mép sau)** | Xem §1 |
| Tay B13 dài 350 mm | **328,5 mm** (dự phòng 327 mm) | Xem §2 |
| Điểm chờ WAIT (Y −188,5, Z 200) | **(Y −169,2, Z 207,0)** (tâm cốc; bóng nghỉ thật +5,5 mm Z) | Xem §2 |
| Máng B dài 123,2 mm | **~103,7 mm** | Xem §2 |
| Góc đặt R1 −55,00° / R2 −39,00° / FIRE −53,70° | **Bộ kết hợp (C): R1 −60,61° / R2 −41,85° / FIRE −59,01°** (bộ A/B chỉ để phân tích, xem §0.1) | Xem §0.1, §2 |
| Cờ B16 có đế Ø42×8 | **Bỏ đế** — cờ chỉ còn cột Ø10 + ống lót Ø14×30 | Xem §3 |
| Bao cất STOW_UP 280×297×655,7 mm | **280×297×657,2 mm (không đế)** — số cũ 655,7 là mô hình không đế nhưng thiếu boss đầu Ø28 (chênh 1,5 mm, không ảnh hưởng verdict); bao cất CÓ đế là **280×311×657,2 mm (VI PHẠM)** | Xem §3 |
| Bao D5 520 mm ở elev 0° / WAIT 499,3 mm | **Bao D5 mới max 498,5 mm; WAIT mới 479,2 mm** | Xem §2 |
| S5 làm bộ nhân cam "CHƯA ĐƯỢC DUYỆT / CHỜ QUYẾT ĐỊNH" | **S5 ĐÃ DUYỆT 19:11 02/12/2026** — đĩa cam + gá S5 vào thiết kế ngay; báo BTC theo RE05 lúc nộp | Xem §4 |
| `trinh-tu-lap.md` bước 9 "cốc kẹp giữa cột" | **Viết lại: cờ giữ bởi rãnh V lỏng + kẹp C-clip mềm; cốc KHÔNG kẹp cột** | Xem §1.4 |
| Sim `carried` 136–140 s "Cốc kẹp cột cờ" | **Sửa nhãn + dời mốc theo timeline cắm sớm (§5.2)** | Xem §1.4, §5.2 |
| SVG B02 vách 450 mm, đáy Z=0; khía B15 12×55 | **Vách 440 mm, đáy Z=15, đỉnh Z=455; dải Z 15–70; khe Z 70–455; khía B15 12×4** | Xem §5.1 |
| Timeline cắm cờ Lượt 4, 136–152 s (sau 12 bóng) | **Cắm sớm 12–30 s, trước lượt bóng** (mở 10–12 s → hạ D5 12–14 s → lái + cắm 14–30 s → bóng 30–162 s) | Xem §5.2 |
| `bang-r01.md` hàng 11 ghi "90/404 mẫu" | **90/402 mẫu** (401 tư thế riêng — 1 tư thế trùng [0,−19,8°]; số vi phạm 90 không đổi — N-P2-01) | Sửa mẫu số |
| Chú thích "đường tuần tự 0 vi phạm" (`RobotViewport.tsx:962` + `buildRobot.ts` ~1430) | **Sửa chú thích** — giá trị tính được là 90 vi phạm (N-P2-02); sau Lệnh 07, đường mới phải về 0 vi phạm bao | Sửa chú thích + kiểm lại sau sửa |
| `mo-phong-180s.md` thiếu bước hạ D5; §3 không ghi D5 đang FAIL | **Thêm bước hạ D5 vào timeline; §3 ghi rõ D5 FAIL R01 cho tới khi Lệnh 07 sửa xong** (N-P2-06) | Xem §5.2 |
| Sim mở máng chéo (damping đồng thời chute1/chute2) | **Mở A-trước-rồi-B** đúng trình tự bắt buộc (N-P2-07) | Xem §5.2 |
| `thingbotSpecs.ts:20–21` "trình tự cam trong sim GHI RÕ LÀ CHỜ" | **Sửa** — sim nay CÓ cam thật (S5 đã duyệt); câu cũ nói quá (sim trước đây không có cam) | Xem §4 |
| Hốc bánh B01 X=±122 (mô hình đo 282 mm); khe ống vít X=−112 (biên 0) | **Hốc + bánh về ±120 (hốc X 101–139); khe ống vít về −110 (X −138..−82)** — sau khi đo V-1 | Xem §6.2 |
| Khe máng X 118–130 | **117–131** (MỞ-2) | Xem §6.1 |
| `DeliverablesModal.tsx` hiển thị `transitionPathViolations` = 90 + 31 cặp phân rã 0% không giải thích | **Giải thích rõ:** 90 là vi phạm bao R01 520 mm (không phải va chạm); 31 cặp là chồng lấn AABB của chi tiết lồng nhau (N-P2-05) | Sửa modal |

**Kiểm:** grep toàn `src/` + `docs/`: không còn "tay 350 mm" / "đĩa đặc" / "cốc kẹp cột" / "S5 CHỜ QUYẾT ĐỊNH" / "vách 450" / "cắm cờ 136–152 s" / "90/404 mẫu" làm số hiện hành (chỉ còn trong ghi chú lịch sử ghi rõ "Lệnh 06 ghi…"). Cập nhật bảng R01 (bao cất không đế 280×297×657,2; bao D5 mới 498,5; WAIT mới 479,2) + bảng đặt bóng (góc bộ C) + timeline mới (cắm 12–30 s, bóng 30–162 s) sau khi xác minh.

### 7.1. MÂU THUẪN BRIEF §C.3 — ghi nhận trong lệnh 07, TUYỆT ĐỐI KHÔNG sửa lén file brief

**Mâu thuẫn (mang từ Lệnh 05 §7, Lệnh 06 §7.1):** brief §C.3 tính tâm bóng = cao **gờ** (rimZ) + 20 mm: R1: 15+20=**35**; R2: 95+20=**115**; R3: 130+20=**150**. Số đúng theo CAD TiFa (`thingbotSpecs.ts:360`: "đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm"): tâm bóng = **đáy + 20 mm** → R1 **25**, R2 **100**, R3 **130**. Brief sai **10 mm (R1), 15 mm (R2), 20 mm (R3)** — **brief phải sửa, không phải code** (code dùng 25/100/130 là đúng).

**Lệnh này chỉ GHI NHẬN mâu thuẫn. TUYỆT ĐỐI KHÔNG sửa lén file brief `concepts_3_mau.md` — cả bản master trong `research_notes/fanroc-robot-design/` lẫn bản copy trong repo `~/workspace/fanroc-bot2/docs/` — việc sửa brief do Mi na quyết sau duyệt.** Mọi số trong code/docs Lệnh 07 dùng tâm bóng **25/100/130**.

## 8. Tiêu chí đạt cho từng mục + cổng CG-1..CG-8

| Mục | Tiêu chí đạt | CG qua / chưa qua |
|---|---|---|
| §1 (a) Rãnh đĩa 17×30 | SAT toàn đường P8f\* với đĩa có rãnh **0 cặp** (D5/WAIT/R1/R2/FIRE + dung sai) + bench D-2 10/10 + C-11 20/20 qua rãnh không kẹt | CG-1 ✓ (R01/R05, không luật nào cấm khoét rãnh); CG-2 ✗ (chưa đo bóng thật 2,7 g giả định — cân bóng thật trước khi chốt độ lún); CG-3 ✗ (chưa có STL cốc mới có rãnh); CG-4 ✗ (chưa in thử cốc mới); CG-6 ✗ (trình tự lắp cốc mới + kiểm tra rãnh không ba-via); CG-7 ✗ (bench D-2 10/10 + D-4 10/10 ở góc mới + thử cắm cờ 20 lần qua rãnh); CG-8 ✗ (SAT lại toàn đường sau khi có mô hình đĩa có rãnh) |
| §2 (b) Tay 328,5 + WAIT mới + máng B ~103,7 | SAT toàn đường P8f\* **0 cặp** + bao R01 dọc D5 mới **max 498,5 mm** + WAIT mới 479,2 mm + roll test lại 10/10 + 50/50 MC ở điểm chờ mới + thử đặt R1/R2/FIRE 10 lần ở góc bộ C | CG-1 ✗ (chờ đo khoảng trống trước núi + R02); CG-2 ✗ (chưa đo vị trí bánh/vít/bảng — đặc biệt khoảng trống trước núi ≥45 mm); CG-3 ✗ (chưa có DXF ray tay 328,5 mm + máng B 103,7 mm); CG-4 ✗ (chưa cắt thử tay/máng mới); CG-6 ✗ (trình tự lắp tay ngắn + căn điểm chờ mới); CG-7 ✗ (roll test lại + bench lái gần núi + thử đặt 10 lần ở góc mới); CG-8 ✗ (SAT lại toàn đường + bao R01 sau khi có mô hình) |
| §3 (c) Bỏ đế cờ Ø42 | Bao cất STOW_UP **280×297×657,2 mm, ĐẠT R01** (mọi yaw tay) + bench C-9 20/20 (nghiêng ≤10°, đẩy 0,5 N không đổ/tuột) | CG-1 ✓ (R01 cất); CG-7 ✗ (chưa bench C-9); CG-8 ✗ (SAT lại bao cất sau khi có mô hình không đế) |
| §4 (d) S5 + đĩa cam + gá S5 | SAT đĩa cam + gá **0 cặp** (STOW_UP/WAIT/R1) + bench C-6/C-7 **20/20 đúng thứ tự** cờ→A→B→chốt tiếp cận; cờ mở 90°→13° trong ≤2 s; mô-men lò xo thật trong ±15% | CG-1 ✗ (chờ báo BTC theo RE05 lúc nộp + trình bày ở R02); CG-3 ✗ (chưa có DXF đĩa cam + gá S5 + vị trí 4 chốt); CG-4 ✗ (chưa in đĩa cam PETG + cắt gá); CG-6 ✗ (chưa có trình tự lắp + sơ đồ đi cáp); CG-7 ✗ (bench 4 lần nhả × 20 lần + đo mô-men lò xo thật + thử lò xo cờ mở trong 2 s); CG-8 ✗ (SAT lại sau khi mô hình đĩa cam + gá có trong code + sim mô hình cam quay 4 bước) |
| §5 (e) SVG B02 + timeline cắm sớm | SVG B02 vẽ lại đúng số (440 mm, đáy Z=15, dải Z 15–70, khe Z 70–455, khía B15 12×4) + sim/hồ sơ theo timeline mới (cắm 12–30 s, bóng 30–162 s) | CG-3 ✗ (chưa có SVG B02 vẽ lại); CG-8 ✗ (đồng bộ sim + hồ sơ xong) |
| §6 (f) MỞ-2 + MỞ-3 | SAT dung sai yaw ±0,5° + elev ±1° **0 cặp** + roll test M-1 lại 10/10 ở ±10 mm (dải giữa 19 mm) + scale audit B01 về **280 mm** sau đo V-1 | CG-2 ✗ (V-1 vị trí bánh thật chưa đo; sai số elev S2 thật V9-5 chưa đo); CG-3 ✗ (chưa có DXF B01 mới + máng nới khe); CG-7 ✗ (roll test lại + SAT dung sai lại) |
| §7 (g) Đồng bộ hồ sơ | Grep 0 chỗ còn số cũ làm số hiện hành (§7) | CG-8 ✗ cho tới khi đồng bộ xong |
| §7.1 Brief §C.3 | Mâu thuẫn được ghi nhận trong lệnh; brief CHƯA sửa (chờ Mi na quyết) | — (không phải cổng kỹ thuật; quyết định thuộc Mi na) |

**Điểm kỳ vọng sau Lệnh 07 (theo nghiên cứu — không phải verdict):** mọi P0 sửa đúng + qua bench → trần **220đ/220đ** (robot 100đ + trận 220đ — cờ 20đ + R1/R2/FIRE + cam; leo vẫn HOÃN). Điểm thật do hội đồng chấm sau khi nhóm xây dựng giao lại — nghiên cứu Lệnh 07 không chấm verdict, lệnh này cũng không chấm.

## 9. Các gate đo thật còn mở — "chưa đo — phải đo thật" + kế hoạch đo

**Thứ tự làm (đo trước — sửa code/sim — cắt sau):** (1) Đo V-29 + khoảng trống trước núi → (2) Cân bóng/tay/cờ/máng thật → (3) Bench lệch ngang khay M-1 + roll test M-2 → (4) Bench vít tải B-1..B-5 → (5) Đo V-9 + V-1/V-3 → (6) Thử mẫu rãnh đĩa + tay ngắn + đĩa cam + lò xo → (7) Sửa code §1–§5 → (8) Sửa code §6–§7 → (9) Cắt thử 1 bộ (sau CG-2 + CG-4 + CG-7, xem §11) → (10) Lắp + thử + chạy sim tương tác 180 s đầy đủ.

### 9.1. Gate chặn phương án D5 sạch — khoảng trống trước núi (MỚI, quan trọng nhất Lệnh 07)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| G-D5 | Khoảng trống trước núi (mặt trước robot → chân núi ở tư thế đặt R1 hiện tại) | Đặt robot ở tư thế đặt R1 hiện tại trước núi thật; đo khoảng cách mặt trước robot → chân núi bằng thước dây/thước thép, 3 lần | **≥45 mm** (lái gần thêm tối đa 40,4 mm + 5 mm biên) | **CHẶN phương án tay ngắn §2**: đủ chỗ → phương án sạch sống; không đủ → phương án sạch chết, phải nghiên cứu lại + trình bày rủi ro cho hội đồng (xem §2.5). **CHƯA ĐO — điều kiện chặn, không bịa số** |

### 9.2. Gate V-29 — vị trí lỗ cờ thật (P0-3 mang từ Lệnh 03; chặn chốt tay cờ cả 3 mẫu)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| V29-1 | Khoảng cách lỗ – mép chân núi, trên **cả 4 núi**, lấy MAX | Đo trên núi thật bằng thước dây/thước thép: từ tâm lỗ cờ tới mép chân núi phía robot tiếp cận, đo 3 lần (3 vị trí quanh lỗ) | Lỗ xa nhất **≤206 mm** → cắm từ mép xa được; nếu >206 mm → cắm từ mép gần (biên 18,6 mm) | Chốt tay cờ 178,5 mm có đủ dài không |
| V29-2 | Độ sâu lỗ | Thả thước đo sâu / que thăm vào lỗ, đo từ miệng (Z=160) tới đáy | Sâu lỗ **45±1 mm** (luật 45; CAD 30 — mâu thuẫn 15 mm cần xác nhận bằng đo) | Chốt đáy cột Z=130 + ống lót 30 mm có chạm đáy lỗ không |
| V29-3 | Góc tiếp cận (vuông góc?) | Đặt robot trước núi, lái thử tiếp cận; đo góc giữa hướng lái và mép chân núi (thước đo góc / căng dây) | **Vuông góc ±5°** (theo GL-P1-07 của Bot 1); nếu lệch >5° thì lỗ hiệu dụng tăng (tới 262 mm khi xiên) → phải lái lại | Quyết định chiến thuật lái khi cắm cờ (lái vuông góc bắt buộc) |
| V29-4 | Tư thế sau cắm (khóa?) | Đội xác nhận: sau khi cắm cờ, robot có động tác nào nữa không (xoay cột? khóa? lùi xe?) | Ghi rõ có/không; nếu có → tính lại ngưỡng worst-case như Bot 3 (chặt hơn 1,4 mm) | Chốt ngưỡng lỗ an toàn cuối cùng cho Bot 2 |

**Chưa đo — phải đo thật.** V-29 đo TRƯỚC khi chốt tay cờ / trước khi cắt B15–B16.

### 9.3. Gate V-9 + M-m, V-1 / V-3 (mang từ Lệnh 06 §9.2–§9.3 — giữ nguyên, chưa đo)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| V9-1 | Stall S2 (MG996R) thật | Đo stall bằng cân lò xo / cân treo: gắn tay đòn 10 cm lên servo, đo lực kéo tối đa trước khi servo đứng im (quay video); hoặc đo dòng stall + tra datasheet (chỉ tham khảo, không chốt) | **Stall ≥9,4 kg·cm** (tiêu chí `robotSpec.ts:828`); ghi số thật |
| V9-2 | Loại servo S1 thật | Đọc mã trên servo S1 thật + đo góc quay tối đa (180° / 360° / bánh răng 2:1) | Ghi loại + góc thật; tháp cần ±180° |
| V9-3 | Khối lượng tay B13 thật | Cân tay đã lắp (cốc + bóng) bằng cân điện tử 0,1 g | Ghi số thật (m_tay, kg) — quyết định tỉ số truyền tay (0,4·stall ≥ 4,90·m_tay + 0,87) |
| V9-4 | Kích thước servo thật (SG90/MG996R) | Đo 3 chiều bằng thước kẹp | Ghi số thật (mm) — vẽ gá servo |
| V9-5 | Sai số elev S2 thật (cho MỞ-2) | Đo góc tay thật ở lệnh −19,8° (thước đo góc / encoder), 10 lần | Sai số elev **≤±1°** (điều kiện chấp nhận MỞ-2 nếu còn cặp nhỏ) |
| V1-1 | Kích thước mạch ThingBot thật | Đo 3 chiều + vị trí lỗ bắt trên mạch bằng thước kẹp | Ghi số thật (mm) + ảnh mạch có thước — vẽ gá mạch B20 |
| V1-2 | Vị trí pin 18650 + mạch trên khung | Đặt pin + mạch lên khung thật, đo tọa độ, cân khối lượng | Ghi tọa độ + khối lượng thật — chốt CoG + trình tự lắp điện |
| V3-1 | Kích thước động cơ TT thật | Đo 3 chiều thân + trục + vị trí lỗ bắt bằng thước kẹp (cả 4 động cơ) | Ghi số thật (mm); đối chiếu số chuẩn 70×22×18 mm, trục Ø5,4 mm — **cần đo lại trên động cơ thật trước khi cắt gá** |
| V3-2 | Tỉ số đai M3 thật | Đo đường kính / số răng puli động cơ + puli vít + puli con lăn (thước kẹp) | Ghi tỉ số thật (vd 1:1 / 1,25:1) — chốt tốc độ vít (§6.4 Lệnh 06) |
| V-1 | Vị trí bánh thật (cho MỞ-3) | Đo tâm bánh thật bằng thước kẹp (bánh ở ±122 hay ±120) | Quyết định dời hốc + bánh về ±120 hay chỉ sửa mô hình (§6.2) |

**Chưa đo — phải đo thật.** Không có V-9 thì không chốt được tay (tiết diện, tỉ số truyền) và không chốt được gá servo.

### 9.4. Gate rơi bóng D-1..D-4 + lệch ngang M-1/M-2 (mang từ Lệnh 05/06 — chưa có số)

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| D-1 | Đo hệ số nảy e của bóng Ø40 trên vật liệu núi thật | Thả bóng từ độ cao 100 mm xuống tấm vật liệu làm núi (mẫu thật); quay video slow-motion (điện thoại 240 fps), đo độ cao nảy lần 1; lặp 10 lần, lấy trung bình → e = √(h_nảy/100) | Ghi số e thật (dự kiến 0,8–0,9); từ đó tính lại giới hạn rơi = sâu rãnh / e², đối chiếu 13,8 / 20,8 |
| D-2 | Thử rơi R1 thật (rãnh mô phỏng đúng sâu 10 mm) | Rãnh Formex/mica đúng sâu 10 mm; đặt cốc (có rãnh đĩa mới) ở cao độ tương đương rơi 11,8 mm, thả 10 bóng thật | **10/10 bóng ở lại trong rãnh, 0 nảy ra** (ở góc R1 mới — nghiên cứu §8 ghi −54,46° là góc bù rãnh trên tay 350 mm cũ; xem lưu ý §12 về việc bench phải dùng góc kết hợp) |
| D-3 | Ngưỡng rơi thật của R1 | Lặp D-2 với độ cao thả tăng dần (13,8 / 16 / 18 / 20 mm), mỗi mức 10 bóng | Ngưỡng (cao độ thấp nhất có ≥1 bóng nảy ra) **> 13,8 mm** |
| D-4 | Bóng dừng trong ô vùng lửa | Đặt cốc ở góc FIRE mới, thả 10 bóng vào ô vùng lửa | **10/10 dừng trong ô** (rơi 23,3 mm sau rãnh) |
| M-1 | Lệch ngang bóng lăn trên máng (dải giữa 19 mm sau nới khe) | Roll test máng thật: lệch ngang ±10 mm, 10 bóng + 50 MC | **10/10 vào cốc, 0 kẹt, 0 rơi** ở lệch ±10 mm |
| M-2 | Roll test ±10 mm (lại, ở điểm chờ mới) | Sửa `scripts/chute-roll-test.mjs`: `lateralOffsetMm` = **±10**; chạy **10 lần danh nghĩa + 50 lần Monte Carlo** ở điểm chờ mới (Y −169,2, Z 207,0) | **10/10 vào cốc, 0 kẹt, 0 rơi ở ±10 mm** (giữ nguyên tiêu chí Lệnh 04). Script M-2 phải CHẠY THẬT rồi mới ghi kết quả vào doc; không ghi số MC nào chưa chạy |

### 9.5. Gate vít tải B-1..B-6 + thử cơ cấu C-2/C-3/C-6/C-7/C-9/C-11 (mang từ Lệnh 06 §9.4–§9.6 — giữ nguyên)

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| B-1 | Tốc độ vít không tải | Đánh dấu 1 vạch màu trên đầu vít; chạy M3 không bóng 30 s; đếm vòng bằng mắt + bấm giờ | Ghi rpm không tải (dự kiến ~200 × tỉ số đai); làm mốc so sánh B-2 |
| B-2 | Tốc độ vít có tải (CHÍNH) | Cho 6 bóng vào ống (đủ tải làm việc); chạy 30 s, đếm vòng vít | **≥133,3 rpm** (ghi cả tỉ số đai thật) |
| B-3 | Thời gian / bóng (K-B2) | Bấm giờ từng bóng từ cửa vào tới cửa ra vít (10 bóng liên tục, quay video để đo lại) | **≤3,0 s/bóng** (trung bình 10 bóng); **0 kẹt / 10 bóng** |
| B-4 | Thử T8 (dừng giữa chừng) | Nâng 3 bóng giữa ống, dừng vít 10 s, đo độ tụt của bóng thấp nhất | **0 bóng tụt quá 45 mm**; tụt tối đa ≤22,5 mm (lý thuyết) — ghi số thật |
| B-5 | Đồng bộ cấp–nâng (sau đổi tỉ số) | Chạy con lăn + vít cùng lúc, cấp 10 bóng liên tục; quan sát cửa vào vít | 0 ùn bóng ở cửa vào; 0 bóng chờ quá 5 s ở cửa vào |
| B-6 | So sánh A/B lá T8 (chỉ khi B-2/B-3 trượt) | Thay lá 0,5 → 0,3 mm, lặp B-2/B-3/B-4 | Vít đạt ≥133,3 rpm VÀ T8 vẫn 0 bóng tụt quá 45 mm |
| C-2 | Cân cờ + cột + ống lót + máng A/B + bóng thật | Cân điện tử (độ chính xác 1 g) | Có khối lượng thật từng món (thay số ước 40 g / 70 g / 2,7 g) — chốt số liệu lò xo |
| C-3 | Đo mô-men lò xo xoắn thật (cờ/máng A/B) | Đo mô-men lò xo thật bằng cân lò xo ở góc 90° (3 lò xo, mỗi cái 3 lần) | Trong **±15%** số thiết kế (cờ 1,47; A 0,52; B 0,32 kg·cm); lệch thì đổi cỡ dây theo bảng §4.2 |
| C-6 | Thử bộ nhân cam 20 lần (S5 đã duyệt) | Đúng thứ tự cờ→A→B→tiếp cận; quay video | **20/20** đúng thứ tự, 0 kẹt; cờ mở 90°→13° trong ≤2 s |
| C-7 | Thử mở máng A-trước rồi B 20 lần (nạp đủ 5 bóng) | Lò xo A/B + liên động; quay video | **20/20** đúng thứ tự, bóng lăn không kẹt, đệm cao su hấp thụ va đập |
| C-9 | Thử cắm cờ không đế 20 lần (quyết §3) | Cắm 20 lần vào lỗ thật (không đế); đo nghiêng sau nhả + đẩy ngang 0,5 N | Nghiêng **≤10°**; **không đổ, không tuột** |
| C-11 | Thử cắm cờ qua rãnh đĩa 20 lần (quyết §1) | Cắm 20 lần với cốc có rãnh mới (D5 → WAIT → cắm → lùi) | **20/20 cột trượt qua rãnh không kẹt**; lùi ~22 mm thoát rãnh |
| C-10 | SAT lại sau khi có mô hình Lệnh 07 | Chạy `sat_lenh07_bot2.py` với mô hình mới + quét toàn đường P8f\* | **0 cặp toàn đường P8f\*** + bao D5 max 498,5 mm + bao cất 297 mm (không đế) |

**Trình tự quyết định vít tải:** B-1/B-2/B-3/B-4/B-5 → nếu đạt: chốt tỉ số đai hiện tại, ghi số vào `thingbotSpecs.ts` (thay "CHƯA ĐO"). Nếu trượt: đổi tỉ số đai lên **1,25:1** (P-1) → đo lại B-2/B-3/B-5 → nếu vẫn trượt: lá mỏng 0,3 mm (P-2) + đo lại B-4 → nếu vẫn trượt: **báo đội ý tưởng (không tự đổi động cơ)**.

## 10. Danh sách KHÔNG làm trong Lệnh 07

- Không làm hạ ở yaw 20,6° (kẹt va chạm 23,57 mm — §2.2).
- Không làm hạ theo giai đoạn (cả 3 biến thể đều chết theo SAT 21,22–22,89 mm — §2.3).
- Không đổi STOW_UP để cứu D5 (bao cất vẫn 311 mm do đế; yaw 25° vi phạm chiều rộng 317,9 mm — §2.4).
- Không trình rủi ro trọng tài như một phương án (quyết định ông chủ 19:11 — §2.5).
- Không làm cốc kẹp bên trừ khi rãnh trượt bench hoàn toàn (dự phòng xa — §1.3).
- Không làm vành đỡ trong cốc trừ khi bench D-2 trượt (dự phòng a2 — §1.3).
- Không làm ổ gập về trước (đã bị bác bằng SAT 10,88 / 3,08 mm — Lệnh 06 §4.2).
- Không làm ổ tháo rời rơi sàn (R05 — Lệnh 06 §4.3).
- Không dùng S5 lái trực tiếp cờ (thiếu mô-men 0,85 > 0,72 kg·cm — §4.3).
- Không thu nhỏ đế cờ Ø42→Ø20 (bao 300,0 mm biên 0, mất tác dụng định tâm — §3.1).
- Không cất cờ nằm ngang (cần α=180°, không có cơ cấu — §3.1).
- Không dời gốc tay để cứu bao D5 (giới hạn tiệm cận 498,5 mm không đạt được bằng dời gốc — §2).
- Không mở B trước A (B-trước kẹt 30,23 mm — B×Cột cờ, Lệnh 06 §5.2).
- Không đảo thứ tự mở cờ→máng A→máng B→chốt tiếp cận (§5.2 Lệnh 06).
- Không leo (ông chủ đã hoãn; không đụng tới móc/tời; M4 bỏ trống, B17–B19 là nhánh dự phòng).
- Không đổi động cơ TT (P-4) — đai đủ dùng, rẻ hơn.
- Không tăng áp / đổi pin (P-5 — CẤM: pin đúng 2×18650 theo luật).
- Không thêm servo thứ 6 (RE02 — tối đa 5 servo).
- Không sửa brief ngoài ghi nhận §C.3 ở §7.1 — các số brief khác do Mi na quyết sau duyệt.
- Không sửa lén file Lệnh 01/02/03/04/05/06 (kể cả header repo cũ của Lệnh 04 — xem §0).

## 11. Cấm cắt laser / in 3D hàng loạt + cách kiểm từng mục (tóm tắt)

**CẤM cắt laser / in 3D hàng loạt cho tới khi:** gate đo đạt (§9) + audit mở rộng **0 cặp** (cả vị trí trung gian + toàn đường P8f\* + quét cặp cốc×cột) + bao R01 dọc D5 mới **max 498,5 mm** + bao cất **297 mm** (không đế) + roll test **±10 mm đạt** (M-2) + thử cắm cờ không đế 20/20 (C-9) + thử cắm qua rãnh 20/20 (C-11) + thử cam 20/20 (C-6/C-7) + SAT lại 0 cặp (C-10). **Chỉ cắt thử 1 bộ sau khi cổng CG-2 + CG-4 + CG-7 xong** (1 bộ cốc có rãnh + 1 bộ ray tay 328,5/máng B ~103,7 + 1 đĩa cam + 1 gá S5 + 1 bộ B01 mới — để thử, không phải hàng loạt). Thứ tự bắt buộc: **đo trước → sửa code/sim → cắt sau** (§9).

| Mục | Kiểm trong app / script | Kiểm thật (bench) | Đạt khi |
|---|---|---|---|
| 1. (a) Rãnh đĩa 17×30 | SAT toàn đường P8f\* với đĩa có rãnh: 0 cặp (D5/WAIT/R1/R2/FIRE + dung sai) | Bench D-2 10/10 ở góc mới; C-11 cắm qua rãnh 20/20; lùi ~22 mm thoát rãnh | 0 cặp + 10/10 + 20/20 |
| 2. (b) Tay 328,5 + WAIT mới + máng B ~103,7 | SAT toàn đường P8f\* 0 cặp + bao R01 dọc D5 mới max 498,5 mm + WAIT mới 479,2 mm | Đo khoảng trống trước núi ≥45 mm; roll test lại M-1/M-2 10/10 + 50/50 MC ở điểm chờ mới; thử đặt R1/R2/FIRE 10 lần ở góc bộ C; bench lái gần núi | 0 cặp + bao ≤498,5 + ≥45 mm + roll test đạt |
| 3. (c) Bỏ đế cờ Ø42 | Bao cất STOW_UP 280×297×657,2 mm ở mọi yaw tay | Bench C-9 20/20 (nghiêng ≤10°, đẩy 0,5 N không đổ/tuột) | Bao ≤300 + 20/20 |
| 4. (d) S5 + đĩa cam + gá S5 | SAT đĩa cam + gá 0 cặp (STOW_UP/WAIT/R1); sim mô hình cam quay 4 bước | Bench C-6/C-7 20/20 đúng thứ tự; cờ mở ≤2 s; đo mô-men lò xo thật ±15% (C-2/C-3) | 0 cặp + 20/20 + mô-men trong ±15% |
| 5. (e) SVG B02 + timeline cắm sớm | SVG B02 đúng số (440/15/455/70/khía 12×4); sim timeline mới (cắm 12–30 s, bóng 30–162 s); sim mở A-trước-rồi-B | — | SVG đúng số + timeline đúng |
| 6. (f) MỞ-2 + MỞ-3 | SAT dung sai yaw ±0,5° + elev ±1° 0 cặp; scale audit B01 về 280 mm | Đo V-1 vị trí bánh thật; V9-5 sai số elev ≤±1°; roll test M-1 lại 10/10 ở ±10 mm | 0 cặp + 280 mm + roll test đạt |
| 7. (g) Đồng bộ hồ sơ | Grep `src/` + `docs/`: 0 số cũ làm số hiện hành | — | Chỉ còn số mới (trừ ghi chú lịch sử) |
| 8. Build | `npx tsc --noEmit` + `npx vite build` + chạy lại `python3 sat_lenh07_bot2.py` | — | 0 lỗi, exit 0; SAT exit 0 |

## 12. Còn tắc / chưa đo (không thuộc Lệnh 07 — giữ nguyên là gate, không chốt số thay)

- **Khoảng trống trước núi ≥45 mm (CHƯA ĐO — điều kiện chặn phương án D5 sạch, §9.1)** + V-29 MAX 4 núi, V-9 + M-m, V-1/V-3, K-B2/K-B3/T8 bench, tọa độ lỗ M3, BOM giá thật — xem §9.
- Các P1/P2 còn mở từ kiểm chứng Lệnh 06, KHÔNG thuộc Lệnh 07: P1-7 `interlockOk` chỉ là telemetry (không consumer nào chặn yaw — chặn thật là sắp xếp tuần tự); P2 cũ (chunk JS >500 kB — 1.051,69 kB ở Lệnh 06, vẫn cảnh báo).
- **Bộ góc kết hợp (C) chưa được script tính lại** — chỉ có trong nghiên cứu §9.2/§10; kiểm chứng độc lập phải tính lại độc lập bộ (C) từ vị trí cốc + tầm với 326,9/327,2/326,9 mm trước khi chốt (xem §0.1). Lệch ~0,17° giữa bộ (C) và bộ (A) đã ghi rõ ở §0.1.
- **Mơ hồ trong nghiên cứu — bench D-2/D-4 dùng góc nào:** nghiên cứu §8 ghi D-2 ở góc R1 mới −54,46° và D-4 ở góc FIRE mới −53,18° — đó là **bộ (B) bù rãnh trên tay 350 mm cũ**, trong khi đội xây dùng **bộ kết hợp (C) R1 −60,61° / FIRE −59,01°** làm góc đặt thật. Kiểm chứng phải xác nhận bench D-2/D-4 dùng góc nào (kiến nghị: dùng bộ (C), vì đó là góc đặt thật sau Lệnh 07; nếu bench theo bộ (B) thì ghi rõ đó chỉ là bench độ lún rãnh, không phải bench góc đặt thật).
- **Cáp cam dài ~306/158/183/306 mm là số ước lượng** (đo từ (200,60,440) tới vị trí chốt) — đo lại trên mô hình trước khi cắt cáp (nghiên cứu §5.1).
- **Máng B ~103,7 mm là số gần đúng** ("~" trong nghiên cứu §3.5) — chốt số chính xác sau roll test lại (dự phòng tay 327 mm nếu roll test cho phép rút máng B thêm 1,5 mm).
- S5 đã duyệt nhưng **báo BTC theo RE05 lúc nộp** vẫn chưa làm (việc lúc nộp, không phải điều kiện thiết kế); ống lót S-D + cam S5 + lò xo + khối bản lề vẫn phải trình bày ở kiểm tra R02 (R04).
- Leo vẫn hoãn, điểm 220đ, trần P8f\* 220đ/220đ (nếu sửa đúng + qua thử thật). Không cắt/in loạt — không thuộc việc này.

---

## LỆNH NGẮN (dán vào Studio nếu cần)

> Bot 2 "ThingBot 02" · Mẫu B (repo `ltliem89/fanroc-botclb`, code local `~/workspace/fanroc-bot2`). Làm theo Lệnh cải tiến 07 (`docs/lenh-cai-tien-07.md`), KHÔNG push git, KHÔNG cắt laser/in 3D loạt tới khi gate đạt (chỉ cắt thử 1 bộ sau CG-2 + CG-4 + CG-7).
>
> 1. (a) Đĩa đáy cốc B14: khoét rãnh **17×30 mm (X ±8,5; Y −4..+26, mở ở mép sau)** — cột Ø10 + ống lót Ø14 lọt qua khi hạ D5; giữ đế Ø42; bù độ lún bóng 1,90 mm bằng góc đặt mới. Viết lại `trinh-tu-lap.md` bước 9 + nhãn sim `carried` ("cốc kẹp cột" là SAI hình học — cờ do rãnh V + C-clip giữ, cốc không kẹp cột). Dự phòng: vành đỡ trong cốc; cốc kẹp bên chỉ khi rãnh trượt bench.
> 2. (b) Tay B13 **350 → 328,5 mm** + điểm chờ dời 20,55 mm về phía gốc tay **(Y −169,2, Z 207,0)** + máng B **123,2 → ~103,7 mm** → bao D5 520 → **498,5 mm**. Góc đặt đội xây dùng (bộ kết hợp): **R1 −60,61° / R2 −41,85° / FIRE −59,01°** (bộ tay-ngắn chưa bù rãnh −60,78°/−42,12°/−59,18° chỉ để đối chiếu script — lệch ~0,17°, xem §0.1). Robot lái gần núi thêm 40,4 / 28,3 / 38,9 mm — **đo khoảng trống trước núi ≥45 mm trước khi chốt (CHƯA ĐO)**. Hạ theo giai đoạn và đổi STOW_UP đều CHẾT theo SAT — KHÔNG thử lại. KHÔNG chấp nhận rủi ro trọng tài.
> 3. (c) **Bỏ đế cờ Ø42** — cờ chỉ còn cột Ø10 + ống lót Ø14 trong lỗ, nghiêng sau nhả ~7° (luật cho 45°), bench C-9 20 lần quyết; bao cất 311 → **297 mm**. Dự phòng: dời giá B15 lui 13 mm (giữ đế; lái cắm 16 → 29 mm).
> 4. (d) **S5 ĐÃ DUYỆT 19:11**: đĩa cam **Ø45×3 PETG, 4 nấc cách 45°** (cờ→A→B→chốt tiếp cận), S5 SG90 trên gá deck **(200, 60, 440)** + 4 chốt nhả kéo bằng cáp + lò xo xoắn (cờ d=1,1 → 1,47; máng A d=0,85 → 0,52; máng B d=0,75 → 0,32 kg·cm). S5 chỉ kéo chốt (~0,03–0,115 kg·cm, biên 6–24×); **CẤM lái trực tiếp cờ** (0,85 > 0,72). Báo BTC theo RE05 lúc nộp.
> 5. (e) Vẽ lại SVG B02 (vách 440 mm, đáy Z=15, dải Z 15–70, khe Z 70–455, khía B15 12×4). **Cắm cờ SỚM (xong trước ~30 s) là BẮT BUỘC hình học** — bóng không ngồi được trong cốc khi cột còn đó; viết lại timeline sim + hồ sơ (mở 10–12 s → hạ D5 12–14 s → lái + cắm 14–30 s → bóng 30–162 s).
> 6. (f) MỞ-2 + MỞ-3: nới khe máng X 118–130 → 117–131 + chặn cứng yaw ±0,5° + SAT lại dung sai + roll test lại. B01: đo V-1 vị trí bánh thật → dời hốc + bánh về ±120, khe ống vít về −110.
> 7. Đo thật trước khi cắt: khoảng trống trước núi ≥45 mm (CHƯA ĐO — điều kiện chặn phương án D5 sạch) + V-29 MAX 4 núi + bench lại roll test/D-2/D-4/C-6/C-7/C-9/C-11. Không cắt/in hàng loạt trước khi CG-2 + CG-4 + CG-7 xong — chỉ cắt thử 1 bộ.
> 8. KHÔNG làm: hạ yaw 20,6°, hạ theo giai đoạn, đổi STOW_UP để cứu D5, rủi ro trọng tài, cốc kẹp bên (trừ khi rãnh trượt bench), ổ gập về trước, ổ tháo rời rơi sàn, S5 lái trực tiếp cờ, thu nhỏ đế Ø20, cất cờ nằm ngang, leo, đổi động cơ TT, tăng áp/đổi pin, thêm servo thứ 6, sửa brief (chỉ ghi nhận mâu thuẫn §C.3: tâm bóng 25/100/130, không phải 35/115/150).
