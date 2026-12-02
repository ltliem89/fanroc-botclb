# LỆNH CẢI TIẾN 03 — Bot 2 "ThingBot 02" · Mẫu B (Vòng 2)

Ngày: 02/12/2026 · Repo: `ltliem89/fanroc-bot2` · App: "ThingBot 02" · AI Studio: `clbkhkthimlam@gmail.com`
Xây tiếp trên Lệnh 01 + Lệnh 02 — KHÔNG sửa Lệnh 01/02, không sửa brief master (`research_notes/.../concepts_3_mau.md`), không sửa điều lệ Hội đồng. KHÔNG push git (Mi na kiểm chứng rồi đẩy).

## 0. Quyết định đã chốt (Lê, 02/12/2026 — "cứ làm sao tối ưu và hiện thực được")

| # | Quyết định | Ghi chú |
|---|---|---|
| D-1 | Leo HOÃN — điểm trận **220đ (×1,00)** | 242đ (×1,10) chỉ còn là nhánh dự phòng khi T4 ĐẠT + ông chủ quyết lại. Sim 180 s: 20 s cuối là lượt bóng bổ sung/kết thúc sớm; móc/tời giữ nhãn CHƯA CHỨNG MINH, robot KHÔNG nâng lên. |
| D-2 | Cao độ trục tháp: cửa sổ khả thi **[314,9; 320,8] mm**, chốt **Z=318 mm** | Không chốt sẵn 321 / ≤221,8 / ≤276,6. Hai giới hạn Lệnh 02 §2.3 KHÔNG áp dụng (tiền đề sai — xem §1). |
| D-3 | Máng trượt gập 2 đoạn + giá cờ gập = **hướng chính đã duyệt** | Không còn "đề xuất chờ duyệt" (O-2 đóng). |
| D-4 | Liên động DR-3 bắt buộc | Chỉ xoay tháp khi tay dựng ≥66,4° hoặc đã thu đúng tư thế cất (elev −59,0°, yaw 45°). |
| D-5 | T8 bắt buộc — giữ bóng khi dừng | 13 lá một chiều PETG 0,5 mm trong ống B04; yêu cầu ≥133⅓ rpm giữ nguyên. |
| D-6 | S1 **CHƯA CHỐT** | Thiếu V-9 (stall thật) + M-m (khối lượng tay+tháp+cốc+bóng). Không dùng stall datasheet 9,4 kg·cm làm số chốt. |

## 1. O-1 — Cửa sổ cao độ trục tháp (việc lớn nhất)

**Đầu vào:** tay 350 mm; trục tháp ở tâm thân (140,140); tâm lỗ cờ danh nghĩa 204,5 mm (V-29 CHƯA ĐO — giữ tham số); tâm cốc khi cắm cờ d=188,5 mm, Z=200; R1 (tâm bóng Y=-65, Z=25), R2 (Y=-120, Z=100); cất: bao ≤300 mm + đáy cốc ≥ sàn; R01 cắm cờ 498,5 ≤ 500 mm.

**4 điều kiện đồng thời:**
- (a) Cờ: √(328,5² + (Z−200)²) ≤ 350 → **Z ≤ 320,8**
- (b) R1 (cốc tới gần nhất ≤10 mm): √(205² + (Z−25)²) ≤ 360 → **Z ≤ 320,9**
- (c) R2: √(260² + (Z−100)²) ≤ 350 → **Z ≤ 334,3**
- (d) Cất (bao ≤300 + đáy cốc ≥ sàn): **Z ≥ 314,9**

**Cửa sổ: Z ∈ [314,9; 320,8] mm. Chốt Z=318 mm (giữa cửa sổ):** cờ 349,05 (biên 0,95); R1 357,6 (tới gần 7,6 < 10); R2 339,3 (biên 10,7); cất elev −59,0° → bao 297,5×297,5 (biên 2,5), đáy cốc cách sàn 1,0 mm, cốc (12,5, 12,5, 18,0). Góc làm việc ở Z=318: chờ −19,8°; đặt R2 −40,0°; R1 −53,9°; lửa −53,7°; dựng 66,4° không đổi; quét vi phạm 24°–156° không đổi.

**Vì sao 2 giới hạn Lệnh 02 §2.3 sai:** ≤221,8 (tới tâm lỗ) và ≤276,6 (tới cửa sổ cốc) giả định cốc hạ tới miệng lỗ Z=160 — tiền đề sai: thiết kế kẹp GIỮA CỘT (cốc ở Z=200, chỉ đầu cột xuống Z=160/130), và tư thế đó VI PHẠM R01 (mép cốc 514,5 mm). **Z=321 cũ nằm NGOÀI cửa sổ 0,2 mm** (cờ cần 350,08 mm > 350; R1 cần 360,06 > 360).

**Đổi trong code:** `thingbotSpecs.ts` (TURRET.axisZMm 318, interlockFoldedElevDeg −59,0, waitElevDeg −19,8, OPEN_ITEMS O-1) · `robotSpec.ts` (mọi chỗ 321/−59,5/−20,2, hàng R01 cất, turret_sweep, O-1 changelog) · `buildRobot.ts` (TURRET_AXIS_THREE, badge2, sweep −19,8/−59,0, cất −59,0°, cupNode (−127,5, 18, −127,5)) · `RobotViewport.tsx` (POSE_ANGLES, PLACE_ELEV, cupTipAt) · `ControlDock.tsx` (Thu gọn 297,5 mm) · `DeliverablesModal.tsx:107`, `EngineerAssistant.tsx:34`.

**Kiểm:** chạy audit R01 trong app (tab Kiểm tra) ở Z=318: quét gập 0 vi phạm; quét thấp 24°–156° (đã biết, DR-3 chặn). Nếu V-29 đo lỗ thật lệch khỏi 204,5 mm quá 17,5 mm thì tính lại d và Z.

## 2. Mâu thuẫn máng trượt (i) — ĐÃ GIẢI

**Mâu thuẫn:** dốc 12,5° đều trên cả quãng khay (Z~300) → điểm chờ (Z=200) cần quãng chạy ~451 mm, dài hơn quãng khay→điểm chờ (~329 mm).

**Giải pháp (giữ dốc 12,5° trong thân):** 2 đoạn — A **81,9 mm @ 12,5°** từ mép khay (Y=80, Z=295) tới bản lề mặt trước (Y=0, Z=277,3); B **227,6 mm @ 28,5°** tới đầu máng (Y=-200, Z=168,7); tổng 309,5 mm. Bóng tới điểm chờ ~1,24 m/s (rơi 110 mm); **cốc đang chờ ở điểm chờ là cửa dừng** (không tường chắn cố định — sẽ va cốc). Gập: A dựng đứng trong thân (đỉnh Z=376,9), B gập ngược xuống (đầu B Z~149,5, trong thân).

**Đổi trong code:** `thingbotSpecs.ts` (CHUTE) · `buildRobot.ts:555-580` (mớ lưới A/B theo CHUTE.segmentAMm/BMm; góc mở A −0,218 rad, B tương đối −0,279 rad) · `RobotViewport.tsx` (mục tiêu máng −0,218/−0,279; đường bóng 3 chặng khay → trục quay → bản lề → điểm chờ) · SVG `docs/che-tao/svg/B09-mang-truot-gap.svg` (vẽ lại đúng hình học, bỏ cảnh báo "SỐ CHƯA KHỚP").

**Kiểm:** lăn bóng Ø40 thật qua máng 10 lần: 10/10 tới điểm chờ, 0 kẹt, 0 rơi; mở/gập 10 lần, khóa chắc khi mở.

## 3. Mâu thuẫn giá cờ (ii) — ĐÃ GIẢI

**Mâu thuẫn:** tấm giá cờ 60×180 ngắn hơn khoảng cách tới điểm chờ 188,5 mm.

**Giải pháp:** tấm 60×180 chỉ là **ray đứng gắn bản lề** (tâm 140, 10, 230) — không phải phần vươn. Phần vươn là **tay gập BÌNH HÀNH 2 tay 178,5 mm** (giữ ổ giữ luôn đứng khi gập): bản lề ở mặt trước (Y=-10, Z=150), ổ giữ cột Ø14×40 ở đầu tay ôm đáy cột Z=130–170; mở ra cột đứng ở (140, −188,5), giữa cột Z=200 để cốc kẹp giữa cột (cách ổ giữ 30 mm, không vướng); gập lên cột đứng ở mặt trước, giữa cột Z=378,5 (đỉnh 448,5).

**Đổi trong code:** `thingbotSpecs.ts` (FLAG_HOLDER) · `buildRobot.ts` (B15: ray + 2 gá bản lề + flagArmPivot + flagSocketPivot đối xoay; B16 flagNode holster (0, 378,5, −150)) · `RobotViewport.tsx` (curFlagArmRad, mở tay lúc t≥136 s, ổ giữ đối xoay −góc tay) · SVG `docs/che-tao/svg/B15-gia-co-gap.svg` (vẽ lại: tay bình hành, ổ giữ, cột gập Z=378,5).

**Kiểm:** giữ cờ 5/5 khi xe chạy 2 m + phanh gấp + quay 180° ×5; mở/gập 10 lần, khóa chắc khi mở. CHƯA ĐO: lực kẹp ổ giữ + chốt khóa khi mở.

## 4. T8 — Cửa giữ khi dừng (giữ bóng khi vít dừng)

**Vấn đề:** cửa ra vít tải một mình không giữ được bóng giữa ống (mỗi bóng lăn độc lập trên dốc vít 16°, gia tốc lăn ngược 1,93 m/s²). Khẳng định cũ "dừng giữa chừng vẫn giữ bóng" là SAI.

**Giải pháp (giữ-khi-dừng, không thêm cửa):** **13 lá một chiều PETG 0,5 mm** trong thành ống B04 (không thêm mã B mới), cách nhau 22,5 mm (nửa bước vít), xếp xoắn theo bước vít 45 mm; bóng đi lên gạt lá ép sát thành, bóng tụt bị lá kẹp lại — **tụt tối đa 22,5 mm < 45 mm**. Yêu cầu vít ≥133⅓ rpm giữ nguyên.

**Đổi trong code:** `thingbotSpecs.ts` (SCREW.antiRollbackFlaps) · `robotSpec.ts` (B04/B05 blockingTests +K-B2/T8, jamWarning, mục T8) · `buildRobot.ts` (13 lá trong B04) · `RobotViewport.tsx` (chế độ **Thử T8** 16 s: 0–3 s nâng 3 bóng lên u=0,30/0,50/0,70; 3–13 s DỪNG vít 10 s; 13–16 s chạy lại; nút "Thử T8" ở ControlDock; telemetry totalSec=16) · `App.tsx` (state t8TestMode) · `ControlDock.tsx` (nút + hiển thị /totalSec).

**Kiểm:** sim Thử T8: 0 bóng tụt quá 45 mm. Bench: cụm vít thật, dừng giữa chừng 10 s, 0 bóng tụt quá 45 mm; 10 bóng, 0 kẹt, ≤3 s/bóng (K-B2). Rủi ro K-B2: lá thêm ma sát — nếu vít <133,3 rpm thì dùng lá mỏng hơn.

## 5. Hiển thị điểm 220đ + sim 180 s (nhánh hoãn leo)

- `matchScore`: `(score+120) × 1,10` → `score+120` (×1,00); ControlDock "/ 242 đ" → "/ 220 đ"; SCORE `climbFactorCurrent: 1,0`, `matchPointsCurrent: 220`; `matchPointsWithClimb: 242` chỉ còn là dự phòng (T4 + ông chủ quyết lại).
- Sim 160–180 s: **bỏ pha leo**, 20 s cuối = lượt bóng bổ sung/kết thúc sớm; `climbState='hoãn leo'`; móc giữ gập, tời không quay, robot KHÔNG nâng lên; không claimed T4 ở đâu. `mo-phong-180s.md` đã đồng bộ nhánh 220đ từ trước — không sửa.
- `SimTelemetry` thêm `totalSec` (180 / 16 khi thử T8); ControlDock hiển thị thời gian + tiến độ theo `totalSec`.

## 6. Dọn text cũ

- `robotSpec.ts:485` + mọi chỗ "chờ duyệt O-2" → "hướng chính đã duyệt (Lệnh 03)"; B15 stlPrintSpec "(đề xuất — chờ duyệt)" → "(hướng chính đã duyệt)"; B11 note cửa dừng → lá một chiều T8 đã có.
- Quét toàn `src/`: không còn "321" / "242" / "−59,5°" / "−20,2°" làm số hiện hành (chỉ còn trong ghi chú lịch sử Lệnh 03 và nhánh dự phòng 242đ, ghi rõ là dự phòng; `x: 242` ở B22 là tọa độ hốc bánh, không phải điểm).

## 7. S1 — GIỮ "chưa chốt"

Nhu cầu thật chỉ ±90° (mọi mục tiêu ở nửa trước); servo 180° đủ, không cần bánh răng; ±180° cần servo 360° (mất vị trí tuyệt đối) hoặc bánh răng 2:1 (giảm nửa mô-men). **Thiếu đầu vào, không bịa stall:**
1. V-9: mô-men stall thật của S1 — treo tải tăng dần ở đầu tay 350 mm tới khi servo không giữ được (KHÔNG dùng datasheet 9,4 kg·cm làm số chốt).
2. M-m: cân tay + tháp + cốc + bóng trên cân thật.

Ghi trong `thingbotSpecs.ts` (OPEN_ITEMS O-4) + `robotSpec.ts` (PORTS S1).

## 8. Bản copy concepts trong repo (§B)

`docs/concepts_3_mau.md` §B đã cập nhật (KHÔNG sửa bản master trong `research_notes`): header B (hoãn leo, 220đ), B.1 (không leo), B.2 (thêm hàng máng 2 đoạn, giá cờ gập, Leo → dự phòng) + sửa câu sai "dừng giữa chừng vẫn giữ bóng" → lá một chiều, B.3 (trục 318, cắm cờ 498,5/biên 1,5, cất 297,5, "Điều kiện bổ sung" → O-1 đã giải), B.5 (tiêu đề + hàng Leo + điểm 220đ), B.6 (3 điều kiện → đã giải/hoãn/T8).

## 9. Cách kiểm từng mục (tóm tắt)

| Mục | Kiểm trong app | Kiểm thật (bench) | Đạt khi |
|---|---|---|---|
| 1. O-1 (Z=318) | Tab Kiểm tra: quét R01 ở 3 tư thế | V-29 đo lỗ thật | Quét gập 0 vi phạm; V-29 lệch ≤17,5 mm so với 204,5 |
| 2. Máng 2 đoạn | Sim: bóng trượt 3 chặng tới điểm chờ | Lăn bóng thật 10 lần | 10/10 tới điểm chờ, 0 kẹt/0 rơi |
| 3. Giá cờ bình hành | Sim 136–140 s: tay mở, cờ ra điểm chờ | Giữ cờ 5/5 chạy + phanh + quay | 5/5 giữ cờ; mở/gập 10 lần khóa chắc |
| 4. T8 lá một chiều | Nút "Thử T8": dừng 10 s | Cụm vít thật dừng 10 s | 0 bóng tụt quá 45 mm; K-B2 ≤3 s/bóng |
| 5. 220đ / sim | Sim đủ 180 s, điểm trận ≤220đ | — | Không còn pha leo, không claimed T4 |
| 6. Text cũ | Grep `src/`: 321/242/−59,5/−20,2 | — | Chỉ còn ghi chú lịch sử + dự phòng |
| 7. S1 | — | V-9 + M-m đo thật | Có 2 số thật mới chốt loại servo |
| 10. Build | `tsc --noEmit` + `vite build` | — | 0 lỗi, dist/ xuất |

## 10. Còn tắc / chưa đo (không thuộc Lệnh 03)

- V-29 (lỗ cờ thật), V-9 + M-m (S1), V-3/V-1 (trục vít/khung), K-B2/K-B3/T8 bench, tọa độ lỗ M3, BOM giá thật.
- Cua U / L cờ là việc Bot 3, không thuộc Bot 2.
- File Bot 1 cũ trong `public/deliverables/` trên remote CHƯA xóa được (cần xóa tay) — không thuộc Lệnh 03.
- §7 + mục "Mẫu dự phòng: B" trong bản copy concepts vẫn ghi 242đ là trần (điều kiện "chỉ khi leo thành công") — ngoài phạm vi §B, cần quyết có cập nhật không.
