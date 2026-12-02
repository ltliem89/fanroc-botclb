# LỆNH CẢI TIẾN 04 — Bot 2 "ThingBot 02" · Mẫu B (Vòng 2)

Ngày: 02/12/2026 · Repo: `ltliem89/fanroc-bot2` · App: "ThingBot 02" · AI Studio: `clbkhkthimlam@gmail.com`
Xây tiếp trên Lệnh 03 — KHÔNG sửa Lệnh 01/02/03, không sửa brief master (`research_notes/.../concepts_3_mau.md`), không sửa điều lệ Hội đồng. KHÔNG push git (Mi na kiểm chứng rồi đẩy).

## 0. Quyết định đã chốt (Mi na, 02/12/2026)

| # | Quyết định | Ghi chú |
|---|---|---|
| D-1 | **ĐƯỢC đổi hình học máng/cốc** — sửa chữa trong hướng chính O-2 đã duyệt (máng trượt gập 2 đoạn vẫn là hướng chính), không phải đổi hướng | Mi na duyệt đổi hình học máng/cốc trong hướng O-2. Chọn phương án tối ưu + hiện thực được ("cứ làm sao tối ưu và hiện thực được" — Lê). |
| D-2 | Phương án (a) **nâng đầu máng lên trên mép cốc** | Không chọn (b) hạ cốc lúc đón (đổi tư thế chờ −19,8° → −26,8°, phá cửa sổ O-1) hay (c) khía rãnh thành cốc (yếu thành Ø60, rãnh phải rộng ≥40 mm). |
| D-3 | Cửa sổ trục tháp **[315,3; 320,8] mm, Z=318 KHÔNG đổi** | Biên dưới thật 315,33 mm (kiểm chứng tính lại; Lệnh 03 ghi 314,9 vì quên đĩa đáy cốc −17,5 mm). |
| D-4 | Ngưỡng elev thật **58,3°**; code **GIỮ 66,4°** (an toàn, biên 8,1°) | 66,4° vốn là biên yaw của dải vi phạm cũ, KHÔNG phải ngưỡng elev tính ra — sửa chú thích ghi rõ nguồn gốc. |
| D-5 | Góc đặt R1 **−55,0°** (thật −55,02°) | Cũ −53,9° sai 1,1°. |
| D-6 | Leo vẫn HOÃN, điểm **220đ**, S1 vẫn **CHƯA CHỐT** | M4 bỏ trống; B17–B19 là nhánh dự phòng. |

## 1. P0-1 — Handoff máng–cốc (việc lớn nhất)

**Lỗi cũ (kiểm chứng §3.2):** bóng lăn trên máng B chạm thành ngoài cốc lần đầu tại tâm (−138,9; Z=214,3), thấp hơn mép cốc (217) 2,7 mm → đập vào mặt bên thành cốc, không vào được; tâm bóng trong phạm vi cốc cao nhất chỉ 203,4 < 217; đầu máng (Y=−200, Z=168,7) nằm DƯỚI đáy cốc; bay tự do chạm sàn ở Y≈−340 mm, bay qua cốc (kiểm chứng Lệnh 03 ghi ≈−468 mm — số này không tái hiện được, tính lại độc lập −336…−343 mm; kết luận giống nhau: bay qua cốc, 0đ bóng).

**Phương án đã thử và LOẠI:** B 127,0 mm @12,5° (thẳng hàng với A), đầu máng (Y=−124, Z=249,8), v=0,796 m/s — vào cốc nhưng hở mép chỉ 2,3 mm (quá mỏng), qua mép lệch tâm 1,0–1,2 mm, chạm đáy lệch 7,2–7,4 mm.

**Hình học CUỐI CÙNG (đã chốt):** A giữ nguyên 81,9 mm @12,5° (mép khay Y=80, Z=295 → bản lề Y=0, Z=277,3); **B 123,2 mm @8°** (gập nhẹ 4,5° so với A tại bản lề), **đầu máng (Y=−122, Z=260,2)**. Đầu máng kết thúc trước thành gần cốc (−158,5) 36,5 mm và cao hơn mép cốc (Z=217) 43,2 mm. Gập: A dựng đứng (đỉnh Z=376,9), B gập ngược xuống, đầu B Z~253,7, trong thân. Dốc 8° vẫn đủ lăn chắc (gia tốc lăn (5/7)·g·sin8° ≈ 0,98 m/s²) và cho bóng vào cốc DỐC HƠN nên hở mép 7,0 mm.

**Số liệu danh nghĩa (mô phỏng `chutePhysics.ts`):** v tại đầu máng 0,699 m/s; hở mép 7,0 mm (tâm bóng cách vòng mép 27,0 mm trừ bán kính 20 mm); qua mặt phẳng mép lệch tâm 2,4 mm; chạm đáy trong cốc lệch tâm 9,3 mm; bóng nằm yên lệch tâm 8,1 mm; thời gian lăn tới đầu máng 0,534 s; nằm yên sau 0,806 s. Monte Carlo 50 lần có nhiễu (đầu máng Y ±2 mm, cốc Y ±2 mm, cốc Z ±1 mm, v0 0–0,05 m/s, lệch ngang ±3 mm, nảy 0,25–0,35, ma sát 800–1200 mm/s²) — chạy độc lập bởi kiểm chứng (script giao trong repo `chute-roll-test.mjs` chỉ chạy 10 lần danh nghĩa + nhiễu hẹp, không có nhiễu đầu máng/cốc): **50/50 vào cốc**, hở mép nhỏ nhất 4,4 mm, qua mép lệch tối đa 5,5 mm, chạm đáy lệch tối đa 10,0 mm.

**Đổi trong code:** `thingbotSpecs.ts` (CHUTE: B 123,2 mm @8°, tip (−122, 260,2), v ~0,70 m/s, hở mép 7,0 mm; O-2 chi tiết + O-8) · `buildRobot.ts` (chú thích máng — lưới máng tự cập nhật từ `CHUTE.segmentAMm/segmentBMm`; gập đầu B Z~253,7) · `RobotViewport.tsx` (`targetChute2` −0,279 → +0,0785 rad) · `src/three/chutePhysics.ts` (MỚI — mô phỏng lăn vật lý, xem §2) · `scripts/chute-roll-test.mjs` (MỚI — thử 10 lần).

**Kiểm:** `node scripts/chute-roll-test.mjs` → **exit 0, ĐẠT: danh nghĩa VÀO CỐC + 10/10 VÀO CỐC, 0 kẹt, 0 rơi; đối chứng hình học cũ HỎNG** — bóng đập mặt ngoài thành cốc ngay trên máng tại (Y=−138,5, Z=214,5), khớp kiểm chứng (−138,9; 214,3). Kết quả lưu ở `scripts/chute-roll-test-result.json`.

## 2. Mô phỏng lăn bóng THẬT trong RobotViewport.tsx

**Vấn đề:** đoạn lerp thẳng bản lề→điểm chờ che mất lỗi P0-1 (bóng "dịch chuyển" qua thành cốc mà không va chạm).

**Giải pháp:** module vật lý thuần `src/three/chutePhysics.ts` (không import three.js — chạy được cả trong app và script node): lăn đặc a=(5/7)·g·sinθ, dt 0,5 ms; bay tự do trọng lực; va chạm thống nhất với mặt trụ thành cốc (bán kính 30, Z đáy ngoài→mép); phân loại cấn mép / đập mặt ngoài / thành trong (giữ bóng); đáy trong cốc tại tâm bóng Z = tâm cốc + 5,5 mm; ma sát đáy 1000 mm/s²; nảy 0,3. API: `simulateChuteRoll(opts)`, `sampleChuteRoll(result, tSec)`, `specToThreePos(x, y, z)`. **Quan trọng:** kiểm tra va thành cốc CẢ lúc lăn trên máng (máng cũ xuyên qua cốc → bóng đập thành ngay trên máng, P0-2) chứ không chỉ lúc bay — bài thử đầu tiên thiếu kiểm tra này nên đối chứng cũ "vào cốc" sai.

**Chặng máng trong sim (1,5 s):** 0–0,45 s máng mở + bóng trượt ngang từ ngăn khay ra mép khay; 0,45–1,5 s lăn thật dọc A+B (0,53 s) + bay tự do vào cốc (0,11 s) + nằm yên trong cốc (~0,81 s), rồi hạ nhẹ về điểm chờ nối sang chặng `pick`. Quỹ đạo cache theo chỉ số bóng (nhiễu nhỏ cố định: v0 0,01–0,02 m/s, lệch ngang ±1,5 mm — trong dải an toàn Monte Carlo).

**Đổi trong code:** `RobotViewport.tsx` (import `chutePhysics`; `chuteTrajRef` + `getChuteTrajectory`; thay chặng `chute` lerp bằng lấy mẫu vật lý; bỏ 2 hằng thừa `CHUTE_TOP`/`CHUTE_HINGE`).

**Kiểm:** thử 10 lần (§1) + `tsc --noEmit` + `vite build` (§10). Sim trong app dùng đúng module vật lý đã thử (không phải đường lerp riêng).

## 3. P0-2 — Máng B xuyên cốc ở tư thế mở + MỞ RỘNG audit

**Sửa bằng hình học (cùng §1):** máng B mới kết thúc trước thành gần cốc 36,5 mm và cao hơn mép 43,2 mm → **máng–cốc 0 cặp xuyên nhau ở tư thế mở** (kiểm bằng audit dưới đây).

**Mở rộng audit (`buildRobot.ts`, `runCollisionAndScaleAudit`):** trước đây chỉ quét xuyên nhau ở tư thế gập mặc định (AABB thô theo `bboxSizeMm`) nên không bắt được P0-2. Nay thêm quét ở tư thế MỞ (máng A −12,5° + B −8° mở, tay yaw 0°/elev −19,8°, cột cờ B15 mở): đặt đúng tư thế làm việc, quét **OBB chính xác (SAT 15 trục) từng mesh hộp** của máng A/B, giá cờ B15 và tay B13; cốc Ø60 kiểm tra giải tích (trụ — torus gimbal là vòng rỗng nên AABB gây nhiễu). AABB thô cho DƯƠNG TÍNH GIẢ với hộp nghiêng dài (tay 350 mm, máng 123 mm) nên bắt buộc dùng OBB. Loại trừ khớp có chủ đích: bản lề máng A–B (chồng ≤1,5 mm ở chốt) và khớp gimbal cốc–đầu tay. Vỏ thân B01/B02/B03 KHÔNG quét ở đây — vách trong model là tấm đặc, khe thoát máng/tay là chi tiết bản vẽ laser (B02 chưa vẽ khe — xem §11). Audit lưu/khôi phục lại khớp sau khi quét (đã kiểm: sau audit máng về đúng tư thế gập).

**Kết quả quét mở (8 cặp đã quét): máng–cốc 0 cặp ✓ (P0-2 ĐÃ SỬA), máng B–cờ 0, cốc–cờ 0 (giải tích: ổ cờ Z 130–170, đáy cốc Z 182,5 → khe hở 12,5 mm; vòng gimbal cách trục ổ 22 mm). NHƯNG quét mở rộng phát hiện 4 cặp MỚI (chưa có trong danh sách P0 Lệnh 03):**
- **N-P0-07: Máng A × ray đứng B15** — xuyên 14,39 mm (ray Y 6–14, Z 140–320 chặn đường máng ra mặt trước).
- **N-P0-08: Máng A × tay B13** — xuyên 15,30 mm (tay ở elev chờ −19,8° đi qua vùng máng).
- **N-P0-09: Máng B × tay B13** — xuyên 4,85 mm (gần bản lề, tay đi qua máng B).
- **N-P0-10: Ray cờ B15 × tay B13** — xuyên 18,00 mm (tay đi qua ray đứng khi ra điểm chờ).
- Cả 4 đều là va chạm thật (OBB chính xác, đã kiểm độc lập bằng script `probe-open-pose.ts` trước khi đưa vào audit). **KHÔNG tự sửa trong Lệnh 04** — chúng cần quyết phương án thiết kế (xẻ rãnh ray / rút ngắn ray / dời ray ra ngoài vách; xẻ rãnh máng cho ray tay / đổi tiết diện tay / đổi trình tự) thuộc vòng sau; Lệnh 04 chỉ sửa handoff máng–cốc (P0-1/P0-2) theo nhiệm vụ.

**Đổi trong code:** `buildRobot.ts` (kiểu `OpenPoseResult`/`OpenPosePair` + `CollisionAndScaleReport.openPose`; quét OBB + khôi phục tư thế) · `DeliverablesModal.tsx` (mục mới **2d. Quét xuyên nhau ở tư thế MỞ** — liệt kê từng cặp xuyên + ghi chú phương án).

**Kiểm:** `npx tsx scripts/probe-audit.ts` → `openPose: 8 cặp đã quét, 4 cặp xuyên` (đúng 4 cặp N-P0-07..10; máng–cốc 0); `turretSweep.pass: true`. Script probe đã xóa sau khi kiểm (chỉ giữ `scripts/chute-roll-test.mjs` làm bằng chứng thử lăn).

## 4. Đồng bộ cửa sổ Z + đáy cốc lúc cất

**Số chốt (hiệu chỉnh Lệnh 04):** biên dưới thật **315,33 mm** (Lệnh 03 ghi 314,9 vì quên đĩa đáy cốc −17,5 mm) → cửa sổ **[315,3; 320,8]**, Z=318 KHÔNG đổi. Đáy cốc lúc cất **0,49 mm** (không phải 1,0 mm — điểm thấp nhất là đĩa đáy −17,5, không phải thành cốc −17); ở −59,5° đáy cốc **−1,07 mm** (không phải −0,6 mm).

**Đổi trong code/docs:** `thingbotSpecs.ts` (TURRET, O-1, O-7) · `robotSpec.ts` (dòng 197, 305, 550, 560, 586, 1054, 1670) · `buildRobot.ts` (chú thích quét + badge2) · `docs/concepts_3_mau.md` §B (dòng 157, 171) · `docs/che-tao/bang-r01.md` (đã đồng bộ từ kiểm chứng; ghi chú góc R1 xem §6) · `docs/che-tao/ban-ve-laser.md` (dòng 8).

**Kiểm:** grep toàn `src/` + `docs/`: không còn "[314,9; 320,8]" / "đáy cốc 1,0 mm" / "−0,6 mm" làm số hiện hành (chỉ còn trong ghi chú lịch sử "Lệnh 03 ghi sai…").

## 5. Ngưỡng xoay + dải vi phạm + đường chuyển tư thế + liên động thật

**Ngưỡng:** ngưỡng elev thật **58,3°** (quét bước 0,1°: +58,3° còn 2 vi phạm, +58,4° 0 vi phạm); code **GIỮ 66,4°** (an toàn, biên 8,1°). **66,4° vốn là biên yaw của dải vi phạm cũ, KHÔNG phải ngưỡng elev tính ra** — chú thích cũ ghi sai nguồn gốc, đã sửa.

**Dải vi phạm:** thật là **HAI dải (23,3°–66,7°) + (113,3°–156,7°)** ở elev −19,8°; giữa 66,7°–113,3° là AN TOÀN. Dải min–max [24,156] cũ gộp cả vùng an toàn nên sai. Audit quét bước 1° cho [24,66] + [114,156] (khớp trong sai số lấy mẫu).

**Đường chuyển tư thế:** nội suy đồng thời yaw+elev từ cất (45°,−59°) → chờ (0°,−19,8°) vi phạm R01 0,2 mm trong p∈[0,088; 0,153]. Sửa: **xoay yaw xong ở tư thế gập rồi mới nâng tay** (và ngược lại: hạ tay xong rồi mới xoay yaw về cất). Quét lại đường tuần tự: **0 vi phạm** (402 mẫu). Sim dùng cùng bộ sắp xếp (giữ elev khi yaw chưa xong lúc mở ra; giữ yaw khi elev chưa về −58,5° lúc thu vào; ngưỡng |hiệu| < 0,5°).

**Liên động thật:** `interlockOk` ghi cứng `true` → kiểm tra thật theo DR-3 mỗi khung hình: yaw chỉ được đổi khi tay dựng ≥66,4° hoặc đã thu đúng tư thế gập (elev ≤ −58,5°).

**Đổi trong code:** `thingbotSpecs.ts` (TURRET: `interlockTrueMinElevDeg: 58.3`, `sweepViolationBandsDeg: [[23.3, 66.7], [113.3, 156.7]]`; DR-3: chuyển tư thế TUẦN TỰ) · `buildRobot.ts` (quét liên động đúng 66,4° — trước đây chỉ quét 70°; `violationBandsDeg`; `transitionPathViolations`; badge3 ghi hai dải) · `RobotViewport.tsx` (bộ sắp xếp tuần tự ở damping; `interlockOk` thật) · `DeliverablesModal.tsx` (§2c: hai dải + hàng liên động 66,4° + hàng đường chuyển tư thế; nhãn "Tay gập chéo −58°" → "−59,0°").

**Kiểm:** `probe-audit.ts` → `turretSweep: lowElev 86 vi phạm (2 dải [24,66]+[114,156]), raised 0, folded 0, interlock 66,4° 0, transition 0, pass: true`.

## 6. Góc đặt R1 −55,0°

**Số chốt:** góc đặt R1 thật **−55,02°** = atan(293/205); sửa −53,9° → **−55,0°** trong `PLACE_ELEV` và mọi chú thích. Ở góc mới −55,0°: cốc cách tâm bóng **7,6 mm**, thả rơi **6,3 mm** < 13,8 mm nên đặt được. Ở góc cũ −53,9°: 10,28 mm / rơi 10,2 mm — **ghi chú cũ ghi "7,6 mm" ở góc đó là SAI** (7,6 mm là giá trị ở góc mới, không phải góc cũ). Rơi tự do thật từ vị trí bóng ngồi trong cốc (tâm cốc +5,5 mm) ở góc mới là **11,8 mm** < 13,8 mm (biên chỉ 2,0 mm, không phải 7,5 mm); ở góc cũ là 15,7 mm > 13,8 mm. Quy ước "thả rơi" của đội (chênh tâm cốc–tâm bóng) thiếu 5,5 mm — cần xác nhận định nghĩa `maxDropMm` (kiểm chứng §3.6 P1-4). Góc lửa −53,7°: thả rơi **15,9 mm** xuống sàn — **CHƯA CÓ giới hạn rơi cho Vùng lửa** (ghi rõ là chưa có giới hạn).

**Đổi trong code/docs:** `RobotViewport.tsx` (PLACE_ELEV.R1 + chú thích) · `thingbotSpecs.ts` · `robotSpec.ts` (dòng 1682 ghi chú Lệnh 04) · `docs/che-tao/bang-r01.md` (§49 + ghi chú góc R1 — đã cập nhật "ĐÃ SỬA ở Lệnh 04") · `docs/concepts_3_mau.md` §B (dòng 171).

## 7. M4 + cụm leo B17–B19 (nhánh hoãn leo)

- `robotSpec.ts` PORTS **M4**: status `'Đang dùng'` → `'bỏ trống (nhánh hoãn leo)'` (leo đã hoãn, M4 không dùng; tời leo M4 vẫn trong mô hình/BOM nhưng là nhánh dự phòng).
- B17–B19: ghi chú rõ **"HOÃN LEO — nhánh dự phòng, không dùng ở 220đ"** trong `robotSpec.ts` (tiêu đề cụm 1.6 + notes từng mã) để khỏi nhầm là đang dùng.

## 8. Bản copy concepts trong repo (§B + §7)

`docs/concepts_3_mau.md` §B + §7 đã cập nhật (KHÔNG sửa bản master trong `research_notes`):
- §B: hàng máng B.2 (B 123,2 mm @8°, đầu máng Y=−122, Z=260,2); cửa sổ [315,3; 320,8] (dòng 157, 171); đáy cốc 0,49 mm; ngưỡng 58,3°/giữ 66,4°; góc R1 −55,0°.
- §7 + dòng 411: sửa **242đ là trần → 220đ** (242đ ×1,10 chỉ là dự phòng khi T4 ĐẠT + ông chủ quyết lại); dòng 440: "vượt C nhờ trần 242đ" → chỉ khi T4 ĐẠT + quyết leo lại. Các dòng 11, 130, 199, 216 ghi 242đ chỉ là dự phòng nên giữ nguyên.

## 9. Đồng bộ hồ sơ chế tạo

- `docs/che-tao/ban-ve-laser.md`: dòng 8 (đồng bộ Lệnh 04) + bảng B09 + mục B09↔B10/B11 — hình học máng mới, không còn "CHỜ SỐ MỚI".
- `docs/che-tao/trinh-tu-lap.md`: dòng 7, 35, 57 — hình học máng mới + phương án (a) đã chọn, (b)/(c) đã loại.
- `docs/che-tao/mo-phong-180s.md`: dòng 49 — điểm lấy bóng là điểm chờ, số máng mới, thử lăn 10/10.
- `docs/che-tao/bang-r01.md`: §49 + ghi chú góc R1 (xem §6).
- SVG `docs/che-tao/svg/B09-mang-truot-gap.svg` **vẽ lại** theo hình học mới (x = Y, y = 480 − Z; đầu máng (−122, 219,8); gập đầu B Z~253,7; bóng nghỉ trong cốc tại Z=205,5). Đã kiểm số: đoạn B dài 123,2 mm @7,98°, tip Z 260,2, gập Z 253,7, bóng nghỉ Z 205,5.

## 10. Cách kiểm từng mục (tóm tắt)

| Mục | Kiểm trong app / script | Kiểm thật (bench) | Đạt khi |
|---|---|---|---|
| 1. P0-1 handoff | `node scripts/chute-roll-test.mjs` | Lăn bóng thật 10 lần qua máng | 10/10 vào cốc, 0 kẹt/0 rơi; đối chứng cũ hỏng |
| 2. Lăn vật lý trong sim | Sim chạy, bóng lăn theo `chutePhysics` (không lerp) | — | Đường bóng trùng quỹ đạo vật lý đã thử |
| 3. P0-2 + audit mở | Tab Kiểm tra §2d: máng–cốc 0 cặp | — | Máng–cốc 0; 4 cặp mới N-P0-07..10 chờ quyết phương án |
| 4. Cửa sổ Z | Grep `src/` + `docs/`: [315,3; 320,8] | V-29 đo lỗ thật | Chỉ còn số mới (trừ ghi chú lịch sử) |
| 5. Ngưỡng/dải/chuyển tư thế | Tab Kiểm tra §2c: 2 dải, liên động 66,4° 0, chuyển tư thế 0 | — | `turretSweep.pass: true` |
| 6. Góc R1 −55,0° | Sim đặt R1 ở −55,0° | Đặt bóng thật vào R1 10 lần | ≥9/10 nằm lại, rơi ≤13,8 mm |
| 7. M4 + B17–B19 | Grep: M4 'bỏ trống', B17–B19 'HOÃN LEO' | — | Không còn 'Đang dùng' cho M4 |
| 8. Concepts §B/§7 | Grep: trần B = 220đ | — | 242đ chỉ còn ở ngữ cảnh dự phòng |
| 9. Hồ sơ chế tạo | Grep `docs/che-tao/`: không còn 'CHỜ SỐ MỚI' | — | SVG B09 khớp số mới (đã kiểm) |
| 10. Build | `npx tsc --noEmit` + `npx vite build` | — | 0 lỗi, exit 0 |

## 11. Còn tắc / chưa đo (không thuộc Lệnh 04)

- V-29 (lỗ cờ thật), V-9 + M-m (S1), V-1/V-3 (lỗ M3, gá mạch/TT), K-B2/K-B3/T8 bench, tọa độ lỗ M3, BOM giá thật — GIỮ NGUYÊN là gate đo thật, không chốt số thay.
- **4 cặp xuyên mới ở tư thế mở (N-P0-07..N-P0-10, §3)** — cần quyết phương án thiết kế (ray cờ B15 / ray tay B13 / máng B09) ở vòng sau; cấm cắt/in loạt tới khi giải quyết. Đây là phát hiện của audit mở rộng, không phải lỗi Lệnh 04 gây ra (quét gập Lệnh 03 không bắt được vì tư thế gập không có các va chạm này).
- **Vách trước B02 chưa có khe thoát máng/tay** trong bản vẽ laser (model vách là tấm đặc; khe là chi tiết bản vẽ — hồ sơ chế tạo cần bổ sung khe khi cắt).
- Chênh số bay tự do cũ: kiểm chứng ghi Y≈−468 mm, tính lại ≈−340 mm (kết luận giống nhau: bay qua cốc, 0đ bóng) — ghi nhận, không ảnh hưởng verdict P0-1.
- Leo vẫn hoãn, điểm 220đ, S1 vẫn CHƯA CHỐT. Không cắt/in loạt — không thuộc việc này.

## 12. Hiệu chỉnh sau kiểm chứng độc lập (điều phối viên, 02/12/2026)

Kiểm chứng độc lập Lệnh 04 (báo cáo `research_notes/fanroc-robot-design/vong2-bot2/kiem-chung-doc-lap-lenh04.md`): **CHƯA ĐẠT 7 P0 / 12 P1 / 12 P2** — P0-1/P0-2 đã sửa đúng; 4 cặp xuyên mới N-P0-07..N-P0-10 (máng/tay/ray B15) đều là xuyên thật, chặn cả thu lẫn thả; điểm thật robot 0đ/100đ, trận 120đ/220đ; trần sau khi sửa 4 P0 mới (+ bench + 4 gate đo thật) là 100đ/220đ.

Các hiệu chỉnh sau đã áp dụng vào doc/code/hồ sơ theo số kiểm chứng phân xử: Monte Carlo 50 là chạy độc lập bởi kiểm chứng (script repo chỉ chạy 10 lần danh nghĩa + nhiễu hẹp; hở mép nhỏ nhất 4,4 mm, chạm đáy lệch tối đa 10,0 mm); đường chuyển tư thế 402 mẫu (không phải 401); bao cất −58° 301,1 mm / vượt 1,1 mm (không phải 301,2/1,2); đáy cốc cất 0,49 mm (không phải 0,48), ở −59,5° là −1,07 mm (không phải −1,01); `robotSpec.ts:475,485` (B09) đã sửa theo hình học máng mới; dải vi phạm cũ 24°–156° trong 4 file `che-tao/` đã sửa thành hai dải (23,3°–66,7°) + (113,3°–156,7°); header `chutePhysics.ts` đã sửa theo hình học cuối (B 123,2 mm @8°, hở mép 7,0 mm); tên pose `robotSpec.ts:1086` đã sửa theo hai dải; tiêu đề §1 `bang-cong.md` đã sửa (M4 bỏ trống). Rơi thật R1 là 11,8 mm (không phải 6,3 mm theo quy ước chênh tâm) — cần xác nhận định nghĩa `maxDropMm`.

Còn tắc: quyết phương án N-P0-07..N-P0-10; đo thật V-29, V-9+M-m, V-1/V-3; bench T8/K-B2 + lăn bóng thật 10/10; khe thoát máng/tay cho B02; `interlockOk` hiện chỉ là telemetry (chặn thật là sắp xếp tuần tự). Cấm cắt/in loạt.
