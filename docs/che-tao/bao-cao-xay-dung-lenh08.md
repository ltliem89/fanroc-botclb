# BÁO CÁO XÂY DỰNG LỆNH 08 — BOT 2 / MẪU B

- **Bot:** Bot 2 "ThingBot 02" — repo `ltliem89/fanroc-botclb` — tài khoản Studio: `clbkhkthimlam@gmail.com` — Mẫu B.
- **Ngày xây:** 02/12/2026. **Người xây:** Agent Xây dựng (Đội Bot 2).
- **Nền:** Lệnh 07, commit `ce0c2b0e` (đã đẩy). **Lệnh 08 xây trên đó, KHÔNG push git** (Mi na kiểm chứng rồi đẩy).
- **Nguồn chuẩn:** `docs/lenh-cai-tien-08.md` (453 dòng) + `nghien-cuu-lenh08.md` + `sat_lenh08_bot2.py` (exit 0, VERDICT ĐẠT) + `kiem-chung-doc-lap-lenh07.md` (CHƯA ĐẠT 2 P0/3 P1/4 P2, robot 0đ/100đ).
- **Trần sau Lệnh 08 (nếu sửa đúng + bench qua): 100đ/220đ.**

## 0. ĐÍNH CHÍNH QUAN TRỌNG — ĐIỂM CHỜ LÀ CỐ ĐỊNH (đọc trước mọi số WAIT)

**Điểm chờ WAIT là ĐIỂM CỐ ĐỊNH (Y −169,08, Z 207,0) — "do máng + cờ quyết, không do trục" (Lệnh 08 §5.2). Cốc KHÔNG hạ xuống khi trục hạ Z 318 → 315.**

- Ở Z=315, elev chờ = **−19,26°** (= atan2(108; 309,08)); tầm với tới điểm chờ 327,41 mm, biên **1,09 mm** (ở Z=318: −19,8°, 328,41 mm, biên 0,09 mm).
- Tâm cốc WAIT **Z 207,0**; bóng nghỉ **Z 212,5**; mép cốc **Z 224**; đáy trong cốc Z 192,5; đáy ngoài Z 189,5; rơi từ đầu máng 262,4 − 212,5 = **49,9 mm** — tất cả KHÔNG ĐỔI so với Lệnh 07.
- Cốc full-reach dọc −19,26° từ trục Z=315 (quy ước sim/audit, giống tư thế đặt): **(Y −170,11, Z 206,64)**, Three.js (0, 206,7, −310,1) — tức vượt điểm chờ cố định 1,09 mm dọc tia tay.
- Dải dung sai WAIT ở Z=315 là **−21,26° / −19,26° / −17,26°** (không phải −21,8/−19,8/−17,8).
- Mọi bản nháp trong quá trình xây dùng Z cốc 203,7 / bóng nghỉ 209,2 / mép 220,7 đều **SAI và đã hoàn tác** trước khi báo cáo.

## 1. Việc đã sửa (kèm số đo)

### 1.1. N-P0-19 — Rãnh đĩa cốc (DỪNG 1) → ĐÓNG ở mức mô hình

- Rãnh **(B) mở mép TRƯỚC [−26..+9,60], dài 35,6 mm, rộng 17 mm** (thay rãnh kín 17×30 mở mép SAU của Lệnh 07 — Lệnh 07 §1.1 sai dấu, đã sửa).
- SAT Z=315 (`scripts/sat_lenh08_z315.py`, K3'/K6'): **D5 SẠCH, cắm SẠCH, nâng tới −4,0° SẠCH, lùi 22 mm SẠCH** (cột ΔY −19,30 → −41,30 với Y chờ −169,2; lệnh ghi −19,42 → −41,42 với Y −169,08 — chênh 0,12 mm do làm tròn; cả hai đều thoát qua mép TRƯỚC −26). Toàn đường D5 **0 cặp**; toàn đường nâng **0 cặp**.
- Rãnh kín (A) [−21,82..+9,60] **vẫn XUYÊN 1,57 mm ở α=0°** (ở Z=318 là 2,60 mm) — chỉ dùng kèm nâng-trước-khi-cắm tới elev −4,0° (đường nâng SẠCH).
- Sim `RobotViewport.tsx`: sau khi cắm (t ≥ 30 s) **lùi 22 mm ở WAIT** (cột dịch −22 mm trong 30–32 s, flagDriveMm 16 → −6).

### 1.2. N-P0-22 — Tay B13 × dải dưới vách trước (DỪNG 2) → ĐÓNG

- Dải **BẬC THANG (a3)**: đoạn giữa X 116–164 hạ tới đỉnh **Z 17** (mảnh 48×2), 2 đoạn bên X 76–116 / 164–204 giữ **Z 70** (mỗi mảnh 40×55) — giữ trụ B15.
- SAT Z=315 (K0'): R1/R2/FIRE/WAIT danh nghĩa + dung sai elev ±2° / yaw ±0,5° (9 mẫu/vùng) = **0 cặp**.
- K1': đỉnh cao nhất cho 0 cặp đúng **Z 17** (khớp lệnh). Ở đỉnh Z 20 còn boss đầu xuyên 1,11 mm; ở đỉnh Z 28: boss 4,82 mm + rail 2,82 mm — **boss đầu tay là cặp chặn cuối** (K8a).
- Đối chứng: dải đều Z 70 cũ ở Z=315 vẫn xuyên R1 **12,47 mm** / FIRE **4,54 mm** — VOID.
- Phương án (b) góc nông vẫn LOẠI ở Z=315 (K2'): R1 ở −58° rơi 18,6 mm > 13,8; góc nông nhất −58,40° vs cần −58°.

### 1.3. N-P1-18 — Khe máng 2

- Khe 2 nới X 150–162 → **149–163** (3 dải X 80–117/131–149/163–200; dải giữa 18 mm).
- K4' (Z=315): elev −21,26°/−19,26° **SẠCH ở yaw ±1°**; elev −17,26° + yaw ±1° còn **0,35 mm** (B-strip × Tay-rail, tiếp xúc góc cross-axis — không sửa được bằng nới khe; ở yaw ±0,5° thì SẠCH). Ở Z=318 dư là 0,44–0,45 mm — Z=315 nhỏ hơn.

### 1.4. N-P1-22/N-P1-23 — Gốc `assembledCenter`

- **B15**: local z = Y−10 (trụ +0 → Y 10; khối −10 → Y 0; chốt −20 → Y −10; flagArmPivot −20 giữ). Lỗi cũ z = Y−140 lệch −130 mm.
- **B22**: bánh ∓120/+0,5/+0 → (X 20/260, Y 208, Z 32,5); M1/M2 ∓84/0/+0 → (X 56/224, Y 208, Z 32); thụ động trước (0,−23,−168) → (X 140, Y 40, Z 9); thụ động sau (0,−23,+32) → (X 140, Y 240, Z 9). Lỗi cũ: bánh ở Y 276, chìm dưới sàn 9,5 mm.
- Quét lại toàn bộ B01–B24: **chỉ B15/B22 sai**. Bảng đối chiếu đầy đủ: `docs/che-tao/bang-goc-local.md` (gốc + công thức local + probe thế giới từng chi tiết).
- SVG `B15-gia-co-gap.svg` vẽ theo gốc cũ — **KHÔNG CẮT THEO**, vẽ lại sau.

### 1.5. Hạ trục tháp Z 318 → 315 mm + bộ góc (C')

- Trục **(140, 140, Z=315)**; cột B12 180 → **177 mm** (Z 150–327).
- Bộ **(C')**: R1 **−60,35°** / R2 **−41,46°** / FIRE **−58,74°** (tầm với 324,3 / 325,2 / 324,3 mm; biên so với tay 328,5 mm: 4,2 / 3,3 / 4,2 mm).
- Cửa sổ O-1 tính lại (K5'): **Z ≤ 318,27 mm** — (a) cờ/chờ 318,27 (chặn) / (b) R1 320,79 / (c) R2 346,77. Cận dưới cũ 315,3 **VOID** (tính cho tư thế cất cũ); cận dưới mới là cơ khí (cột 177 mm, đế Z 150).
- Bao D5 max **498,5 mm** ở elev −0,1° (biên 1,5 mm; worst-case 0,0 mm) — không đổi. Bao WAIT 479,2 mm (biên 20,8 mm).
- Bao cất STOW_UP **280×297×654,2 mm** (cũ 657,2 ở Z=318; worst-case 655,7 mm).
- Tháp xoay ở elev −19,26°: dải vi phạm **25°–65° + 115°–155°, 82/181 mẫu** — cùng dải và cùng số mẫu như Lệnh 07 ở −19,8°.

### 1.6. Đồng bộ hồ sơ (§9 nghiên cứu / §6 lệnh)

- **14 bóng** (không phải 12), timeline **30–170 s ở ~10 s/bóng** + 10 s dự phòng (11 s/bóng → 184 s VƯỢT 180 s).
- SVG B09 vẽ lại theo số Lệnh 08; SVG B13 mới (`B13-tay-328-5.svg`); SVG B02 vẽ lại (dải bậc thang); `B15-gia-co-gap.svg` ghi rõ KHÔNG CẮT THEO.
- `bang-r01.md`: "90/404 mẫu" → **402 mẫu**; hàng 1 stow 654,2; §3 O-1 viết lại (Z ≤ 318,27).
- Audit TS quét tổ hợp danh nghĩa chính xác (nominal R1/R2/FIRE nay được quét, chỉ WAIT nominal được bỏ vì đã quét ở tư thế mở — sửa N-P2-10).
- Quét grep cuối theo checklist Lệnh 08 §6 (dòng 259): không còn "rãnh 17×30 mở mép sau" / "dải Z 70 đều" / "khe máng 2 150–162" / "12 bóng" / "90/404 mẫu" / "cửa sổ O-1 [315,3; 320,8]" làm số hiện hành — chỉ còn trong ghi chú lịch sử có nhãn hoặc trong file Lệnh 01–07 / brief master (không sửa). Đợt quét này bắt thêm 3 sót: B02 `dimensionsMm` trong `robotSpec.ts` còn ghi dải đều 128×55 CHỐT Z 70; comment rãnh máng trong `buildRobot.ts` còn ghi X 118–130/150–162; modal "2d. Quét xuyên nhau ở tư thế MỞ" còn ghi elev −19,8° — cả 3 đã sửa về số Lệnh 08.
- Brief §C.3 giữ nguyên lỗi (chỉ ghi chú, không sửa lén brief master).

## 2. Kết quả tự kiểm (02/12/2026)

| Kiểm tra | Kết quả |
|---|---|
| `npx tsc --noEmit` | **0 lỗi** (chạy 2 lần; lần 2 sau đính chính điểm chờ) |
| `npx vite build` | **Pass** (built 1,92 s; chỉ cảnh báo chunk >500 kB có sẵn) |
| Nghiên cứu `sat_lenh08_bot2.py` (Z=318) | **Exit 0, VERDICT ĐẠT** |
| SAT Z=315 `scripts/sat_lenh08_z315.py` (mới, 147 dòng output) | **Exit 0, VERDICT ĐẠT** — K0'–K8' toàn bộ ĐẠT (xem §1; output: `scripts/sat_lenh08_z315_out.txt`) |
| Roll test `scripts/chute-roll-test.mjs` | **10/10 danh nghĩa + 50/50 Monte Carlo** (±10 mm), hở mép nhỏ nhất 0,3 mm; đối chứng cũ hỏng như kỳ vọng |
| Audit TS `scripts/run-audit.mjs` | **Pass** — tư thế mở 0 cặp (12 cặp kiểm); tư thế trung gian 0 cặp (48 tư thế, 17 cặp/tư thế); tháp xoay pass (82 vi phạm elev thấp / 0 elev cao / 0 đường chuyển); 31 cặp levels ở 0% là chồng AABB chi tiết lồng nhau (đã có từ Lệnh 07, không phải va chạm thật) |
| Probe vị trí thế giới B15/B22/B12/B02/B09/B14 | **Khớp 100% bảng Lệnh 08 §4** (trụ Y 10 / khối Y 0 / chốt Y −10; bánh (20/260, 208, 32,5); caster (140, 40/240, 9); cột 177 mm Z 150–327; dải bậc thang; dải máng; cốc STOW_UP (−93,0, 616,0, −93,0)) |

## 3. File đã đổi / viết

**Code (7 file):**
- `src/data/thingbotSpecs.ts` — trục 315, bộ (C'), rãnh (B), dải bậc thang, khe 2 nới, O-1 mới, WAIT cố định −19,26°.
- `src/data/robotSpec.ts` — B12/B13/B14/B15/B22, O-1, stow 654,2, changelog Lệnh 08.
- `src/three/buildRobot.ts` — dải bậc thang B02, rãnh (B) B14, cột B12 177 mm, local B15/B22, audit (nominal + slot −26..+9,6), STOW_UP 616,0.
- `src/three/chutePhysics.ts` — điểm chờ cố định 207/224/192,5/212,5/49,9.
- `src/components/RobotViewport.tsx` — (C'), elev chờ −19,26°, lùi 22 mm ở WAIT 30–32 s, nhãn rãnh (B).
- `src/components/DeliverablesModal.tsx`, `src/components/EngineerAssistant.tsx` — trục Z=315.

**Script (2 file mới):**
- `scripts/sat_lenh08_z315.py` (+ `scripts/sat_lenh08_z315_out.txt`, 147 dòng) — toàn bộ SAT ở Z=315, exit 0.

**Hồ sơ (8 file):**
- `docs/che-tao/bang-r01.md` — Lệnh 08, stow 654,2, O-1 mới, "90/404" → 402.
- `docs/che-tao/ban-ve-laser.md` — dải bậc thang, trục 315, khe 2 nới, rãnh (B), SVG B13 mới, B15 không cắt theo.
- `docs/che-tao/danh-muc-stl.md` — rãnh (B), cột 177 mm, B15 local fix, N-P0-19 đóng.
- `docs/che-tao/mo-phong-180s.md` — timeline 30–170 s, góc (C'), lùi 22 mm, stow 654,2.
- `docs/che-tao/trinh-tu-lap.md` — bước 1/9/10/14/15 theo số Lệnh 08.
- `docs/che-tao/bang-goc-local.md` (**mới**) — bảng đối chiếu gốc–local B01–B24 + probe.
- `docs/che-tao/svg/B02-vach-truoc-sau.svg` — vẽ lại (dải bậc thang).
- `docs/che-tao/svg/B09-mang-truot-gap.svg` — vẽ lại (điểm chờ cố định, B 107,0, khe 2 nới).
- `docs/che-tao/svg/B13-tay-328-5.svg` (**mới**) — tay 328,5 mm, mặt bên.
- `docs/che-tao/svg/B15-gia-co-gap.svg` — thêm cảnh báo KHÔNG CẮT THEO (vẽ lại sau khi sửa gốc B15).

**Không đổi:** Lệnh 01–07, brief master (`concepts_3_mau.md` §C.3 giữ nguyên lỗi, chỉ ghi chú), không push git.

## 4. Việc còn tắc / chưa đo (KHÔNG bịa kết quả)

**Gate chặn — chưa đo thật, không cắt thử trước khi qua:**
- Khoảng trống trước núi ≥ 45 mm — **CHƯA ĐO**.
- **V-29** — lỗ cờ trên 4 núi (lấy MAX ≤ 205,5 mm) — **CHƯA ĐO**.
- CG-2/3/4/6/7/8 còn mở; **0 file STL thật**.

**Bench phải làm (kế hoạch §8 nghiên cứu — ghi kế hoạch, chưa có kết quả):**

| Thử | Nội dung | Tiêu chí qua |
|---|---|---|
| C-9 | Đĩa rãnh (B) chịu tải (ấn 5 N) | Võng ≤ 1 mm; bóng lún ≤ 2,5 mm |
| C-11 | Cột cờ trượt qua rãnh (B) ở α=13° và α=0° | Trượt tự do, lực < 1 N |
| D-2 | Góc đặt bộ (C') ở Z=315 | R1 −60,35° / R2 −41,46° / FIRE −58,74° (±0,5°) — dùng (C'), KHÔNG dùng (B) cũ |
| D-4 | Rơi bóng R1/R2/FIRE | R1 ≤ 13,8 mm (hiện 11,8); R2/FIRE trong giới hạn |
| C-6/C-7 | Độ cứng khung sau cắt dải bậc thang (ấn 5 N) | Võng ≤ 1 mm |
| M-1/M-2 | Lăn máng B 107,0 mm + khe 2 nới (10/10 + 50/50 MC, lệch ±10 mm) | 10/10 + 50/50, **0 lần cấn mép** |
| V-1/V-3 | Bánh + trục B22 sau sửa (tâm bánh Z=32,5 vs trục mô-tơ Z=32) | Lệch 0,5 mm chấp nhận được (nén lốp); bánh không cọ sàn/hốc |
| V9-5 | Sai số yaw thật của S1 (quay tới WAIT 20 lần) | ≤ ±0,5° → N-P1-18 đóng; > ±0,5° → làm cữ yaw |
| K-B5 | Đặt bóng thật R1/R2/FIRE ở góc (C') | Bóng vào đúng vị trí luật (sai số ≤ 10 mm) |

**Chỉ cắt thử 1 bộ sau khi CG-2 + CG-4 + CG-7 qua. Không cắt laser / in 3D hàng loạt.**

## 5. Rủi ro lớn nhất (ghi rõ trong hồ sơ)

- **Biên bao D5 1,5 mm (worst-case 0,0 mm)** — phụ thuộc dung sai cắt laser ±0,5 + lắp ±1 mm.
- **Biên WAIT 1,09 mm** — phụ thuộc dung sai chế tạo; điểm chờ cố định, không còn đường lùi bằng hạ trục (Z=315 đã gần chặn trên 318,27).
- Dư K4' 0,35 mm ở elev −17,26° + yaw ±1° (tiếp xúc góc) — chỉ cữ yaw ±0,5° hoặc đo V9-5 mới đóng hẳn.
- K-B5 phải làm lại với bộ (C') (tâm cốc R2 lệch tâm rãnh 16,3 mm theo Y — chưa biết rãnh R2 dài bao nhiêu).
