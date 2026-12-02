# LỆNH CẢI TIẾN 05 — Bot 2 "ThingBot 02" · Mẫu B (Vòng 2)

Ngày: 02/12/2026 · Repo: `ltliem89/fanroc-botclb` · App: "ThingBot 02" · AI Studio: `clbkhkthimlam@gmail.com`
Mẫu: **Mẫu B — vít tải đứng Ø50 + tháp xoay ±180° + tay 1 bậc, leo HOÃN** · Code local: `~/workspace/fanroc-bot2`
Xây tiếp trên Lệnh 04 — KHÔNG sửa Lệnh 01/02/03/04, không sửa brief master (`research_notes/.../concepts_3_mau.md`), không sửa bản copy brief trong repo, không sửa điều lệ Hội đồng. KHÔNG push git (Mi na kiểm chứng rồi đẩy). KHÔNG cắt laser / in 3D hàng loạt cho tới khi gate đạt (§11).

**Căn cứ:** nghiên cứu Lệnh 05 (`research_notes/fanroc-robot-design/vong2-bot2/nghien-cuu-lenh05.md`, 460 dòng — ĐÃ kiểm chứng độc lập bởi Mi na; phương án chọn (b)+(d-mix) + các số chốt + kế hoạch đo §4 + §5) + kiểm chứng độc lập Lệnh 04 (`vong2-bot2/kiem-chung-doc-lap-lenh04.md` — **CHƯA ĐẠT 7 P0 / 12 P1 / 12 P2**; điểm thật robot **0đ/100đ**, trận **120đ/220đ**; trần sau sửa **100đ/220đ**).

**⛔ DỪNG GIỮA CHỪNG (kiểm chứng độc lập 02/12/2026, xem `vong2-bot2/kiem-chung-doc-lap-lenh05.md`):** (b)+(d-mix) chỉ sửa được 4 cặp xuyên ở tư thế MỞ danh nghĩa (0 cặp — xác nhận độc lập 2 phương pháp), nhưng audit mở rộng phát hiện **18 cặp xuyên THẬT ở vị trí trung gian** (TG1–TG6) + trạng thái mặc định khi build đã kẹt (tay cất × vách trái 18,88 mm) + mọi đường transit đều kẹt → phương án (b)+(d-mix) KHÔNG cứu được đường triển khai. Verdict Lệnh 05: **CHƯA ĐẠT 7 P0 / 15 P1 / 6 P2**, điểm thật vẫn **0đ/100đ**. 4 P0 MỚI N-P0-11..14 (Tay×Vách đường cất→chờ; đuôi máng B gập×Tay; máng×Vách khi mở; Tay×Giá cờ). Trần 100đ/220đ KHÔNG còn đạt được bằng (b)+(d-mix) — phải nghiên cứu lại đường triển khai trước khi tính điểm. Các mục còn dang dở (R2 vẫn −40,0°; WAIT_POINT vẫn Z=200; lái 16 mm chưa vào sim; beltRatioM3=1,25 khai báo nhưng không nơi nào dùng; hồ sơ đồng bộ một phần) chuyển sang vòng nghiên cứu lại. TUYỆT ĐỐI KHÔNG đổi sang (b)+(e)+(d-ngắn) khi chưa có lệnh nghiên cứu mới.

## 0. Kiểm tra danh tính + quyết định đã chốt (Mi na, 02/12/2026)

**Bước 0 — ĐẠT (5/5):** `index.html` title "Bot 2 · Mẫu B — Vít tải đứng Ø50 + Tháp xoay ±180°" ✓; `metadata.json` name "Bot 2 — ThingBot 02 · Mẫu B (Vít tải đứng Ø50 + Tháp xoay ±180°)" ✓; `src/data/robotSpec.ts` + `src/three/buildRobot.ts` là Mẫu B, đủ 24 mã B01–B24 ✓; `docs/concepts_3_mau.md` §B là Mẫu B ✓. Repo chốt là `ltliem89/fanroc-botclb` (theo bản đồ mới — commit `900e91a8`: "Doi noi dung repo theo ban do moi (Bot 2 = fanroc-botclb)"; thư mục local `~/workspace/fanroc-bot2` chỉ là tên thư mục local, không phải tên repo).

**Ghi nhận mâu thuẫn (KHÔNG dừng lệnh — đã phân xử):** header Lệnh 04 vẫn ghi "Repo: `ltliem89/fanroc-bot2`" — đó là nhãn CŨ, từ trước lần đổi bản đồ repo (commit `900e91a8` đã đẩy nội dung Mẫu B + Lệnh 03/04 lên `fanroc-botclb`). Lệnh 05 này ghi repo đúng là `fanroc-botclb`; KHÔNG sửa lén file Lệnh 04 — việc sửa header Lệnh 04 do Mi na quyết sau duyệt.

| # | Quyết định | Ghi chú |
|---|---|---|
| D-1 | **Phương án chọn cho 4 cặp xuyên: (b)+(d-mix)** — ray B15 rút đỉnh xuống Z=245 + máng A xẻ 2 rãnh suốt + máng B xẻ 2 rãnh tới s=70 + vách B02 khoét khe X 76–204 × Z 245–306 | 0 cặp ở danh nghĩa VÀ 9/9 tổ hợp dung sai (elev ±2°, máng ±1°). Xem §1. |
| D-2 | Phương án dự phòng (b)+(e)+(d-ngắn) **CHỈ dùng khi (d-mix) bị bác** — vẫn còn 1 cặp (A×Tay 4,22 mm) | KHÔNG được tự đổi khi chưa báo Mi na. Xem §1.5. |
| D-3 | Handoff máng–cốc **giữ nguyên góc/vị trí đầu máng**; bóng lăn trên dải giữa 20 mm → bench lệch ngang + roll test ±10 mm TRƯỚC KHI CẮT | Nếu lệch >±10 mm thì thêm phễu ra khay (44→24 mm). Xem §2. |
| D-4 | `maxDropMm` đổi sang **rơi vật lý** = (tâm cốc Z + 5,5) − (tâm bóng đích Z); R1 thật **11,8 mm** (biên 2,0 mm); elev R2 **−39,0°** | R2 ở −40,0° đang rơi ÂM −1,5 mm. Xem §3. |
| D-5 | Trình tự cắm cờ đổi thành **lái 16 mm TRƯỚC (cột giữ cao, đáy ≥165), hạ cột SAU** | Trình tự cũ (hạ rồi mới lái) là KHÔNG THỂ. Xem §4. |
| D-6 | Vít tải: đổi tỉ số dây đai M3 lên **1,25:1** làm tham số (KHÔNG thêm động cơ) | Cần ≥133,3 rpm; ước hiện 120–160 rpm. Xem §5. |
| D-7 | Leo vẫn HOÃN, điểm **220đ**, S1 vẫn **CHƯA CHỐT** | M4 bỏ trống; B17–B19 là nhánh dự phòng. Không đụng tới móc/tời. |

## 1. (a) Sửa 4 cặp xuyên N-P0-07..10 + P1-1 (vách B02) — phương án CHỌN (b)+(d-mix)

**Lỗi (kiểm chứng Lệnh 04 §3.3, tính lại khớp tới 0,01 mm — đều là xuyên THẬT, không phải dương tính giả):**

| Mã | Cặp | Xuyên |
|---|---|---|
| N-P0-07 | Máng A × ray đứng B15 | **14,39 mm** |
| N-P0-08 | Máng A × tay B13 | **15,30 mm** |
| N-P0-09 | Máng B × tay B13 | **4,85 mm** (kiểm chứng) / 4,86 mm (nghiên cứu tính lại, chênh 0,01 do làm tròn Z bản lề 277,27 so với 277,3) |
| N-P0-10 | Ray cờ B15 × tay B13 | **18,00 mm** |
| P1-1 | Máng/tay × vách trước B02 (kiểm chứng không quét vách; nghiên cứu tính thêm) | A×Vách **14,07 mm**; B×Vách **0,42 mm**; Tay×Vách **128,00 mm** |

**Gốc rễ:** tư thế MỞ (máng mở ra mặt trước + tay ở điểm chờ elev −19,8°) là **không thể về hình học** — 3 chi tiết cùng chen nhau trong một vùng (mặt trước, Y 0–14, Z 250–320). Ray tay gần như SONG SONG với tấm máng — lệch chỉ **7,3°** với máng A và **11,8°** với máng B — và cắt ngang tấm máng trên gần như toàn bộ chiều dài. Vì vậy rãnh NGẮN không bao giờ đủ cho máng A: khe hở tâm ray–mặt tấm chỉ 1,37 mm tại đầu máng A, tăng chậm 0,132 mm/mm dọc tấm → ray nằm trong "vùng nguy hiểm" (±14 mm) trên toàn bộ 81,9 mm tấm A. Với máng B, khe hở 9,54 mm tại bản lề, tăng 0,215 mm/mm → vùng xuyên danh nghĩa chỉ ~21 mm, nhưng dung sai elev ±2° kéo dài tới ~64 mm.

### 1.1. Số chốt — phương án chọn (b)+(d-mix)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Ray B15 (Formex 10 mm) | Tấm **60×105** thay vì 60×180; **đỉnh Z=245** (đáy giữ **Z=140**); bản lề **Z=150 giữ nguyên**; chốt gập (khi thiết kế) đặt **DƯỚI Z=245** hoặc gắn lên vách B02, không được đặt lại lên phần ray đã cắt | Đỉnh 245 |
| Máng A (tấm 4 mm) | **2 rãnh dọc X 118–130 và X 150–162, suốt 81,9 mm** (từ pivot tới bản lề); còn 3 dải X 80–118 / 130–150 / 162–200 | Rãnh 12 mm, suốt |
| Máng B (tấm 4 mm) | **2 rãnh dọc X 118–130 và X 150–162, từ bản lề (s=0) tới s=70**; từ s=70 tới đầu (123,2) tấm nguyên | Rãnh 12 mm, dài **70** |
| Vách B02 (Formex 10 mm) | Khe chữ nhật **X 76–204 × Z 245–306 (128×61 mm)**; **mép dưới khe = đỉnh ray = 245** (một mốc duy nhất) | Khe 128×61 |
| Khay ra (chỉ khi cần) | Phễu 2 tấm dẫn chéo, thu hẹp **44 → 24 mm** (xem §2) | Chỉ khi bench M-1 >±10 mm |

**Vì sao A phải suốt còn B chỉ cần tới s=70:** máng A — ray nằm trong vùng xuyên trên toàn bộ 81,9 mm, không có độ dài rãnh ngắn nào đủ, chỉ rãnh suốt mới xong. Máng B — vùng xuyên danh nghĩa ~21 mm nhưng dung sai kéo tới ~64 mm → rãnh tới **s=70** mới phủ cả góc cực đoan kép. **Rãnh B tới s=60 là KHÔNG ĐỦ: còn sót 0,78 mm ở tổ hợp elev −17,8° + máng B −9,0°.** Tương tự, khe vách mép dưới Z=250 thay vì 245 thì còn Tay×Vách 0,85 mm ở elev −21,8° — vì vậy chốt mép dưới **245**.

**Vì sao chọn đỉnh ray 245 (không phải 250):** mép dưới khe vách phải thấp hơn đáy ray tay ở sai số elev −2°; đặt đỉnh ray = mép dưới khe vách = **245** thành một mốc duy nhất. Chức năng ray KHÔNG mất: ray 60×180 "CHỈ là ray đứng trên mặt trước (gắn bản lề + chốt gập); TAY GẬP mới là phần vươn ra điểm chờ". Bản lề ở Z=150 — dưới đỉnh mới 245 tới 95 mm, không ảnh hưởng. "Chốt gập" **CHƯA CÓ vị trí đo** (trong code không có mesh chốt nào) — phần ray Z 245–320 hiện không gắn gì, không dẫn hướng gì (tay gập dựng đứng tới Z=328,5, vượt cả đỉnh ray cũ 320).

**Kết quả SAT (script `sat_bot2_l05.py`, tái hiện baseline khớp kiểm chứng 0,01 mm):** A×B15 = 0; A×Tay = 0; B×Tay = 0; B15×Tay = 0; A×Vách-có-khe = 0; B×Vách-có-khe = 0; Tay×Vách-có-khe = 0. **0 cặp ở danh nghĩa VÀ 9/9 tổ hợp dung sai** (elev tay ±2° × góc máng ±1°). **Khe hở còn lại (biên an toàn):** đỉnh ray 245 tới góc dưới ray tay 259,95 mm → **14,95 mm** danh nghĩa (5,86 mm ở elev −21,8°; ~3,3 mm ở +3° bi quan — vẫn dương); mép trên khe vách 306 tới ray hông máng A cao nhất ~301,5 mm → ~4,5 mm; mép dưới khe 245 tới đáy ray tay ở elev −21,8° (250,86) → 5,86 mm. Ray ngắn còn 105 mm (Z 140–245), tiết kiệm 4.500 mm² Formex (~42% tấm ray).

**Đổi trong code:** `buildRobot.ts` (hình học ray B15: tấm 60×105, đỉnh Z=245; lưới máng A/B xẻ rãnh — 2 rãnh X 118–130 / 150–162; vách B02 khoét khe X 76–204 × Z 245–306) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt ray/máng/vách + chú thích) · `docs/che-tao/ban-ve-laser.md` + SVG B15/B09/B02 (vẽ lại theo số mới, kèm tọa độ lỗ M3 — lỗ bắt ray B15, lỗ bản lề máng phải khớp vách mới) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp mới: ray ngắn + máng xẻ + vách khoét — thứ tự lắp, lỗ bắt có khớp không) · `DeliverablesModal.tsx` (mục quét tư thế MỞ cập nhật 0 cặp).

**Kiểm:** audit mở rộng quét tư thế MỞ phải **0 cặp** (như Lệnh 04 đã làm cho P0-2) **+ quét cả vị trí trung gian** (máng đang mở 30°/60°, tay đang di chuyển) — kiểm chứng Lệnh 04 chỉ quét tư thế cuối; vị trí trung gian chưa ai quét. Sau đó thử M-3 (§2.1).

### 1.2. Các phương án đã thử và LOẠI (không làm lại)

| Phương án | Kết quả | Kết luận |
|---|---|---|
| (a) Xẻ rãnh ray Z 258–284 | A×B15 = 0 nhưng B15×Tay còn **1,31 mm** | **Loại** — tối đa sửa 1/4 |
| (a') Xẻ rãnh ray Z 258–288 (mở rộng) | B15×Tay còn **0,94 mm**; mảnh trên còn 30 mm rời | **Loại** — vẫn còn 0,94 mm; mảnh ray rời vô dụng |
| (b) Rút ngắn ray (đỉnh 255/250/245) một mình | A×B15 = 0, B15×Tay = 0, còn A×Tay + B×Tay | **Nửa đường** — là một nửa của phương án chọn, cần kết hợp (d) |
| (c) Dời ray −Y ra ngoài vách −15 mm | A×B15 = 0 nhưng B15×Tay **vẫn 18,00 mm**; ổ cờ lệch 15 mm (Y=−203,5 thay vì −188,5) | **Loại** — chỉ sửa 1/4, phá điểm chờ cờ |
| (c') Dời ray +X 90 mm | A×B15 còn 2,00; ổ cờ lệch X=230 vs cốc X=140 | **Loại** — phá bắt cờ |
| (d) Rãnh ngắn máng (A≤15, B≤12) | A×Tay 15,30 → **10,00**; B×Tay 4,86 → **2,40** | **Loại** — không đủ (ray song song tấm) |
| (d') Rãnh dài (A≤40, B≤55) | A×Tay vẫn **10,00**; B×Tay 1,79 | **Loại** — A vẫn còn 10,00 mm |
| (e) Đổi tiết diện tay 8×24 → 8×12 | A×Tay 15,30 → 9,30; B×Tay 4,86 → **0**; B15×Tay vẫn 18,00; độ cứng uốn ∝ h³ → giảm **8×** | **Loại** — chỉ sửa 1/4; tay mềm làm sai số elev tăng → phá biên dung sai của (b)+(d) |
| (b)+(d-ngắn) | Còn A×Tay **10,00** + B×Tay **2,40** | **Loại** — vẫn còn 2 cặp |
| (f) Đổi trình tự mở | 0 cặp | **Loại** — tư thế cuối xuyên nhau thì mọi trình tự đều kẹt ở bước cuối; trình tự không sửa được lỗi hình học tĩnh |

### 1.3. Phương án dự phòng (b)+(e)+(d-ngắn) — CHỈ khi (d-mix) bị bác

(b) ray đỉnh 245 + (e) tay 8×12 + (d) rãnh ngắn A40/B55 → vẫn còn **A×Tay 4,22 mm** (1 cặp). Đây chỉ là dự phòng **tạm**, không phải phương án chốt; nếu tới đây thì phải quay lại nghiên cứu (phương án (h) thiết kế lại handoff — đổi góc tấm để lách dưới tay — nằm ngoài phạm vi Lệnh 05, cần tính lại toàn bộ handoff máng–cốc). **KHÔNG được tự đổi sang dự phòng khi chưa báo Mi na. Khuyến nghị: ưu tiên làm phễu khay (rẻ, dễ) để giữ (d-mix).**

## 2. (b) Handoff máng–cốc giữ nguyên + bench lệch ngang + roll test ±10 mm TRƯỚC KHI CẮT

**Giữ nguyên:** rãnh KHÔNG đổi góc tấm, chiều dài, vị trí đầu máng (Y=−122, Z=260,2) hay độ cao trên mép cốc (43,2 mm) — mặt lăn (dải giữa X 130–150) nằm đúng mặt phẳng cũ, cùng độ dốc. Về lý thuyết lăn, handoff 10/10 giữ nguyên. **Nhưng** bóng giờ lăn trên dải hẹp **20 mm** thay vì tấm rộng 120 mm — bóng Ø40 lăn trên dải 20 mm thì điểm tiếp xúc đáy bóng phải nằm trong X 130–150, tức **tâm bóng lệch ngang ≤±10 mm**. Monte Carlo của roll test chỉ thử lệch ngang **±3 mm** (`chute-roll-test.mjs:81`) — chưa ai thử ±10 mm.

**Bench bắt buộc TRƯỚC KHI CẮT (CG-7):**

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| M-1 | Lệch ngang bóng ở cửa ra khay | Cụm khay + máng A thật (hoặc mô hình in 3D tỉ lệ 1:1 đoạn khay–máng A); thả 10 bóng Ø40 thật từ khay, quay video từ trên xuống, đo X tâm bóng khi vào đầu máng A (thước kẹp / đo trên ảnh có vạch chuẩn) | max \|lệch\| ≤ **10 mm** (biên dải giữa); mục tiêu ≤5 mm | Nếu >10 mm → bắt buộc thêm phễu ra khay trước khi cắt máng; nếu ≤5 mm → cắt máng theo (d-mix) luôn |
| M-2 | Roll test lại với lệch ngang ±10 mm | Sửa `scripts/chute-roll-test.mjs`: `lateralOffsetMm` = **±10** (hiện MC chỉ ±3); chạy **10 lần danh nghĩa + 50 lần Monte Carlo** | **10/10 vào cốc, 0 kẹt, 0 rơi ở ±10 mm** (giữ nguyên tiêu chí Lệnh 04) | Xác nhận dải giữa 20 mm đủ cho handoff; nếu trượt ở ±10 thì thu hẹp dung sai lệch ngang (phễu) xuống ±5 và thử lại |
| M-3 | Mở máng + tay bằng tay trên cụm thật (sau khi cắt) | Lắp máng đã xẻ + ray đã rút lên khung thật (chưa cần điện); mở máng ra mặt trước, đưa tay tới điểm chờ bằng tay; kiểm tra bằng mắt + thước lá 0,5 mm lùa qua khe | **0 chạm ở mọi vị trí trung gian** (không chỉ tư thế cuối); khe hở tay–ray **≥2 mm** ở vị trí gần nhất | Xác nhận SAT bằng thực tế trước khi chạy điện (CG-6/CG-7) |
| M-4 | Sai số elev tay S2 | Lắp tay + servo S2 thật; đặt elev −19,8° bằng code, đo góc thật bằng thước đo góc điện tử / app đo góc điện thoại (3 lần) | \|sai số\| ≤ **2°** (giả định của bảng độ nhạy §1.1) | Nếu >2° thì bảng độ nhạy §1.1 không còn đúng → tính lại rãnh B / đỉnh ray với sai số thật |

**Phễu ra khay (chỉ khi M-1 >±10 mm):** 2 tấm dẫn chéo, thu hẹp **44 → 24 mm** trên ~40 mm hành trình — chi tiết Formex/PETG rẻ, không đổi máng. Nếu làm bằng PETG thì cần STL (CG-4).

**Bài học từ kiểm chứng Lệnh 04 (KHÔNG lặp lại):** Lệnh 04 doc ghi "Monte Carlo 50 lần … 50/50" nhưng script giao trong repo chỉ chạy 10 lần, nhiễu hẹp hơn (không có nhiễu đầu máng/cốc) — kết luận đúng nhưng bằng chứng trong repo thiếu. **Lệnh 05: script M-2 phải CHẠY THẬT 10 lần danh nghĩa + 50 lần Monte Carlo với `lateralOffsetMm` = ±10 rồi mới ghi kết quả vào doc; không ghi số MC nào chưa chạy.**

## 3. (c) Sửa định nghĩa `maxDropMm` sang rơi vật lý + nâng elev R2 lên −39,0°

**Lỗi (P1-4, kiểm chứng Lệnh 04 §3.6):** quy ước "thả rơi" của đội (chênh tâm cốc–tâm bóng) thiếu 5,5 mm so với rơi thật — bóng ngồi trong cốc cao hơn tâm cốc **5,5 mm** (đáy trong cốc = tâm cốc −14,5 mm; + bán kính bóng 20 mm = tâm bóng = tâm cốc +5,5 mm). Rơi thật lớn hơn số đội tính đúng 5,5 mm ở mọi góc.

**Định nghĩa ĐÚNG (chốt):** rơi vật lý = (tâm bóng khi ngồi trong cốc) − (tâm bóng khi ngồi trong rãnh) = **(tâm cốc Z + 5,5 mm) − (tâm bóng đích Z)**. Đo từ đáy bóng lúc thả tới đáy bóng lúc nghỉ — tương đương chênh tâm vì bán kính bóng không đổi.

| Vị trí | Góc | Tâm cốc Z | Tâm bóng lúc thả (Z+5,5) | Tâm bóng đích Z | Rơi thật | Giới hạn | Biên | Kết luận |
|---|---|---|---|---|---|---|---|---|
| R1 | −55,0° | 31,30 | 36,80 | 25 | **11,8 mm** | 13,8 | **+2,0** | Đặt được, biên mỏng |
| R1 (góc cũ) | −53,9° | — | — | 25 | **15,7 mm** | 13,8 | −1,9 | Không đặt được (đúng quyết định sửa góc Lệnh 04) |
| R2 | −40,0° | 93,02 | 98,52 | 100 | **−1,5 mm** | 20,8 | — | **PHÁT HIỆN MỚI: rơi ÂM — cốc thấp hơn tâm bóng đích 1,5 mm, bóng không thể rơi vào rãnh mà phải "nhấc lên" → góc R2 sai, phải sửa** |
| R2 (đề xuất) | **−39,0°** | 97,75 | 103,25 | 100 | **+3,3 mm** | 20,8 | +3,3 (dưới) / +17,5 (trên) | Đặt được; tâm cốc lệch Y 12 mm sau đích — bóng vẫn rơi vào rãnh dài, không sao |
| Vùng lửa | −53,7° | 35,93 | 41,43 | 20 (sàn) | **21,4 mm** | **CHƯA CÓ** | — | Chưa có giới hạn rơi cho vùng lửa — cần đặt giới hạn (xem D-4) |
| R3 (tham chiếu) | ~−29,3° | 146,71 | 152,21 | 130 | **22,2 mm** | 20,8 | −1,4 | Vượt giới hạn — phù hợp việc R3 không có trong kế hoạch trận (chỉ 2×R1 + 2×R2) |

**Sửa trong code:**
1. `maxDropMm` phải so với **rơi vật lý** (tâm cốc + 5,5 − tâm đích), không phải chênh tâm cốc–tâm đích. Sửa chỗ tính "thả rơi" trong `robotSpec.ts` / `thingbotSpecs.ts` + mọi chú thích ghi 6,3 mm (ghi rõ **6,3 mm là chênh tâm, 11,8 mm mới là rơi thật**). Giới hạn 13,8 / 20,8 mm **giữ nguyên** cho tới khi đo hệ số nảy e xong (D-1).
2. **Sửa góc R2 −40,0° → −39,0°** (sau khi đội xác minh số −1,5 mm bằng sim/code): rơi R2 thành +3,3 mm. Kiểm tra lại trong sim: bóng rơi vào rãnh R2, không chạm gờ, không nảy ra (chạy thử đặt R2 10 lần trong sim tương tác).
3. Sim phải **hiển thị rơi vật lý** (không phải chênh tâm) ở tab kiểm tra. (Liên quan P2-6 kiểm chứng Lệnh 04: bóng trong sim chìm 5,5 mm qua đáy cốc ở chặng `pick`/`carry`/`place` vì `WAIT_POINT` = tâm cốc thay vì vị trí nghỉ thật — sửa `WAIT_POINT` về vị trí nghỉ thật, tâm cốc +5,5 mm Z.)
4. **Đặt giới hạn rơi cho Vùng lửa:** rơi thật 21,4 mm xuống sàn (không có rãnh giữ — bóng lăn tự do trên sàn, chỉ cần không lăn ra khỏi ô 600×600). Đề xuất giới hạn = rơi mà bóng không lăn quá ~100 mm sau chạm sàn (đo thật D-4) — hoặc chấp nhận 21,4 mm nếu bench cho thấy bóng dừng trong ô. **Chưa có số — không bịa.**

**Về nguồn gốc giới hạn 13,8 / 20,8 mm (tái cấu trúc — CHƯA XÁC NHẬN, không dùng làm số chốt):** độ cao nảy ≈ e²·h; để bóng không nảy qua gờ rãnh cần e²·h < sâu rãnh (R1 sâu 10 mm, R2 sâu 15 mm). Với e≈0,85 (e²≈0,72): R1 h < 10/0,72 = **13,8** ✓; R2 h < 15/0,72 = **20,8** ✓ — khớp cả hai số code tới 0,1 mm. Nhưng R3 (sâu 20 mm) dự đoán 27,7 mm trong khi code ghi 20,8 — **không khớp**: hoặc R3 bị chặn bởi giới hạn khác, hoặc số R3 là chép lại từ R2. **Cần đội xác nhận nguồn gốc số (hoặc đo e thật — xem D-1). Không tự ý đổi giới hạn.**

**Phép đo/thử (D-1..D-4, chưa có — phải đo):**

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| D-1 | Đo hệ số nảy e của bóng Ø40 trên vật liệu núi thật | Thả bóng từ độ cao 100 mm xuống tấm vật liệu làm núi (mẫu thật); quay video slow-motion (điện thoại 240 fps), đo độ cao nảy lần 1; lặp 10 lần, lấy trung bình → e = √(h_nảy/100) | Ghi số e thật (dự kiến 0,8–0,9); từ đó tính lại giới hạn = sâu rãnh / e², đối chiếu 13,8 / 20,8 | Xác nhận hoặc sửa giới hạn `maxDropMm` bằng số đo, không bằng tái cấu trúc |
| D-2 | Thử rơi R1 thật (mô hình rãnh) | Làm rãnh mô phỏng R1 đúng sâu 10 mm (Formex/mica), đặt cốc ở độ cao tương đương rơi 11,8 mm, thả 10 bóng thật | **10/10 bóng ở lại trong rãnh, 0 nảy ra** | Xác nhận biên 2,0 mm đủ (nếu ≥1 bóng nảy ra → phải giảm rơi R1 bằng cách nâng góc, xem D-3) |
| D-3 | Tìm ngưỡng rơi thật của R1 | Lặp D-2 với độ cao thả tăng dần (13,8 / 16 / 18 / 20 mm), mỗi mức 10 bóng | Ngưỡng = độ cao thấp nhất có ≥1 bóng nảy ra; yêu cầu ngưỡng **> 13,8 mm** (tức giới hạn code an toàn) | Nếu ngưỡng ≤13,8 mm → giới hạn 13,8 sai, phải hạ xuống dưới ngưỡng đo được |
| D-4 | Thử rơi vùng lửa | Thả bóng từ 21,4 mm xuống sàn (vật liệu sân thật) 10 lần, đo quãng lăn sau chạm sàn | **10/10 bóng dừng trong ô 600×600** (lăn < ~200 mm từ điểm rơi) | Đặt được giới hạn rơi vùng lửa bằng số; nếu bóng lăn xa → phải hạ thấp điểm thả lửa (tăng góc) |

## 4. (d) Sửa trình tự cắm cờ: lái 16 mm TRƯỚC, hạ cột SAU

**Lỗi (P1-8, kiểm chứng Lệnh 04 §5):** cắm cờ cần robot tiến thêm 16 mm — bước lái không có trong sim/timeline (mang từ Lệnh 03).

**Hình học (đã tính lại):** ổ cờ / cốc chờ ở Y=−188,5; lỗ cờ ở Y=−204,5 → **lệch 16 mm**. Cột cờ Ø10 trong lỗ Ø45 → khe hở 17,5 mm/bên; lái 16 mm vừa trong khe (biên 1,5 mm) — **nếu cột đã ở trong lỗ**. Đáy cột khi cắm Z=130; miệng lỗ Z=160; đáy lỗ Z=130 (CAD sâu 30) hoặc Z=115 (luật sâu 45 — mâu thuẫn 15 mm, xem V29-2).

**PHÁT HIỆN MỚI — trình tự hiện tại KHÔNG THỂ (phải đổi trình tự):** sim hiện tại lerp cờ từ cốc tới lỗ (Y=−204,5) mà robot không lái — tức cột "dịch chuyển ngang" 16 mm trong không khí tới trên lỗ rồi hạ xuống. Ngoài đời không làm được vậy (cột đang trong tay cốc, không tự bay ngang). **Vấn đề sâu hơn:** đáy cột khi cắm ở Z=130. Mặt núi tại Y=−188,5 (cách lỗ 16 mm, trên cao nguyên đỉnh Z=160 — cao nguyên rộng ~400 mm nên chắc chắn phủ vị trí này) cao **Z=160**. Đáy cột Z=130 **thấp hơn mặt núi 30 mm** → cột KHÔNG THỂ ở Y=−188,5 với đáy Z=130 khi robot đã tới sát núi (cột sẽ cắm vào núi). Cột chỉ được hạ xuống Z=130 khi đã ở TRÊN lỗ (Y=−204,5).

**Trình tự bắt buộc:**
1. Cốc giữ cột **CAO (đáy cột ≥165 mm**, tức cao hơn mặt núi 160 ít nhất 5 mm) trong suốt lúc tiếp cận + lái.
2. Robot **lái tiến 16 mm** (từ vị trí chờ tới vị trí cắm), tốc độ chậm, thẳng (vuông góc mép chân núi — xem V29-3). Thời gian: **~2 s** ở tốc độ thấp (16 mm, không vội).
3. Tay hạ cột thẳng xuống lỗ (đáy tới Z=130), cốc mở, tay rút.

**Ảnh hưởng R01: KHÔNG.** R01 đo bao robot trong hệ robot (tương đối với khung robot) — lái xe không đổi bao robot. (Lái xe chỉ đổi vị trí robot trên sân, không đổi kích thước bao.) **Ảnh hưởng timeline:** +2 s trong Lượt 4 (120–160 s: 2 xanh R2 + cờ) — Lượt 4 hiện có slack (2 bóng R2 ~20 s + cờ ~10 s); +2 s vừa.

**Sửa trong sim:** thêm bước lái 16 mm vào timeline (robot di chuyển +2 s, cột giữ cao) + **kiểm tra va chạm đáy cột–mặt núi** (đáy cột ≥165 trong lúc lái; chỉ hạ xuống 130 khi Y=−204,5) + cập nhật vị trí robot trên sân (tọa độ sân đổi 16 mm). Hiện sim không có bước này và không kiểm tra cao độ cột so với mặt núi — **thiếu kiểm tra địa hình**.

**Kiểm thật (chưa đo — phải đo thật):** độ thẳng khi lái 16 mm — lái robot tiến 16 mm trên sàn phẳng, đo lệch ngang (thước) — tiêu chí **lệch ngang ≤1,5 mm** (biên khe hở cột–lỗ) và sai số góc lái ≤5°; độ cao đáy cột khi giữ cao — tiêu chí **đáy ≥165 mm**; thời gian lái 16 mm — bấm giờ 3 lần, ghi số thật (dự kiến ~2 s), cộng vào timeline Lượt 4. R01 không đổi.

## 5. (e) Vít tải: đổi tỉ số dây đai M3 lên 1,25:1 (tham số — KHÔNG thêm động cơ)

**Lỗi (K-B2/T8, mang từ Lệnh 03/04):** vít tải cần **≥133,3 rpm** có tải để đạt ≤3 s/bóng; ước 120–160 rpm → đầu dưới TRƯỢT tiêu chí. T8 (13 lá một chiều PETG 0,5 mm, cách 22,5 mm) chống tụt khi dừng — tăng ma sát khi nâng, có thể làm chậm vít thêm.

**Tính lại:** nâng 300 mm, bước vít 45 mm → **6,67 vòng/bóng**. Tiêu chí ≤3 s/bóng → vít ≥ 6,67/3×60 = **133,3 rpm**. Động cơ TT không tải 200 rpm; có tải ước 120–160 rpm (60–80%). **Nếu đai 1:1:** vít 120 rpm → **3,33 s/bóng (TRƯỢT)**; vít 160 rpm → 2,50 s/bóng (đạt). Đầu dưới của khoảng ước TRƯỢT — không thể chốt "đạt" bằng ước. **Tỉ số dây đai M3 (động cơ → vít) còn là "CHƯA ĐO — phải đo thật"** (`thingbotSpecs.ts:292`), tức tốc độ vít = tốc độ động cơ × tỉ số đai — tỉ số này là tham số tự do của đội (puli in 3D / mua), chưa ai chốt.

**Phương án CHỌN — P-1. Đổi tỉ số đai M3 (tăng tốc vít):** cần vít ≥133,3 rpm. Nếu đo được vít 120 rpm (đai 1:1) → cần tỉ số ≥133,3/120 = **1,11:1**. Đặt mục tiêu **1,25:1** → vít 150 rpm ở tải 120 rpm (**2,67 s/bóng**), còn biên 12% trên tiêu chí; ở tải 160 rpm → 200 rpm (2,00 s/bóng). Mô-men vít giảm 1/1,25 = 0,8× — tải vít chỉ là ma sát + nâng ~6 bóng × 2,7 g ≈ 16 g, mô-men cần rất nhỏ so với TT stall 0,8 kg·cm → đủ. **Không thêm động cơ, không thêm tiền** (puli in 3D); chỉnh được chính xác theo số đo bench. Luật: tối đa 4 động cơ TT + 5 servo — vít tải + con lăn hút CHUNG 1 động cơ M3 qua dây đai B23 — đổi tỉ số đai KHÔNG thêm động cơ, không vi phạm.

**Đồng bộ con lăn – vít (rủi ro duy nhất của P-1):** M3 chung đai cho con lăn hút + vít tải ("đồng bộ nhịp cấp–nâng"). Nếu vít nhanh lên 1,25× so với con lăn, vít lấy bóng nhanh hơn con lăn cấp → vít chạy khô (không bóng ở cửa vào) — **an toàn** (không kẹt, chỉ chờ). Ngược lại (vít chậm hơn con lăn) mới gây ùn bóng ở cửa vào → kẹt (R-B1). Vì vậy **tăng tốc vít (P-1) là chiều an toàn**; không được giảm tốc vít. Sau khi đổi tỉ số, chạy K-B2 đủ 10 bóng để xác nhận không ùn ở cửa vào (B-5).

**Thời gian trận:** 10 bóng cam + 4 bóng xanh = 14 bóng cần nâng. Ở 2,67 s/bóng → **37,4 s**; ở 3,33 s/bóng → 46,6 s. Lượt 1 (0–40 s) cần 5 bóng cam → 13,4 s (ở 2,67 s) — vừa; ở 3,33 s/bóng, lượt 1 cần 16,7 s — vẫn vừa nhưng ăn vào thời gian đặt bóng. Vít chậm không chỉ trượt K-B2 mà còn bóp timeline. **Bench này quyết định cả timeline, không chỉ 1 tiêu chí.**

**Dự phòng (chỉ khi bench chứng minh cần — theo thứ tự):** P-2. Lá T8 mỏng hơn (**0,5 → 0,3 mm**) — giảm ma sát lá lên bóng; mức giảm tốc chưa đo, phải đo A/B (B-6); giảm lực kẹp chống tụt → tụt tối đa có thể vượt 22,5 mm (vẫn phải <45 mm — đo lại T8 sau khi đổi lá). P-3. Bớt lá T8 (13 → 9 lá, khoảng cách ~33 mm; tụt tối đa ~33 mm < 45 mm trên lý thuyết) — dự phòng thứ hai. P-4. Đổi động cơ TT nhanh hơn — **KHÔNG chọn** (mua thêm, chưa có giá; đai rẻ và đủ). P-5. Tăng áp / đổi pin — **CẤM** (pin đúng 2×18650 theo luật, áp ra mạch ThingBot cố định).

**Bench (K-B2 + T8) — cụm bench:** vít tải + ống B04 (kèm lá T8) + con lăn hút + động cơ M3 + dây đai B23 — lắp trên khung tạm (không cần robot hoàn chỉnh). Bóng Ø40 thật (10 quả cam + 4 quả xanh, đúng bóng thi đấu).

| # | Phép đo | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| B-1 | Tốc độ vít không tải | Đánh dấu 1 vạch màu trên đầu vít; chạy M3 không bóng 30 s; đếm vòng bằng mắt + bấm giờ (hoặc app đo rpm / máy đo tốc độ quang nếu có) | Ghi rpm không tải (dự kiến ~200 × tỉ số đai); làm mốc so sánh B-2 |
| B-2 | Tốc độ vít có tải (CHÍNH) | Cho 6 bóng vào ống (đủ tải làm việc); chạy 30 s, đếm vòng vít | **≥133,3 rpm** (ghi cả tỉ số đai thật — đo đường kính puli bằng thước kẹp) |
| B-3 | Thời gian / bóng (K-B2) | Bấm giờ từng bóng từ cửa vào tới cửa ra vít (10 bóng liên tục, quay video để đo lại) | **≤3,0 s/bóng** (trung bình 10 bóng); **0 kẹt / 10 bóng** |
| B-4 | Thử T8 (dừng giữa chừng) | Nâng 3 bóng giữa ống, dừng vít 10 s (đúng sim T8), đo độ tụt của bóng thấp nhất (thước đặt cạnh ống trong suốt) | **0 bóng tụt quá 45 mm**; tụt tối đa ≤22,5 mm (lý thuyết) — ghi số thật |
| B-5 | Đồng bộ cấp–nâng (sau đổi tỉ số) | Chạy con lăn + vít cùng lúc, cấp 10 bóng liên tục; quan sát cửa vào vít | 0 ùn bóng ở cửa vào; 0 bóng chờ quá 5 s ở cửa vào |
| B-6 | So sánh A/B lá T8 (chỉ khi B-2/B-3 trượt) | Thay lá 0,5 → 0,3 mm, lặp B-2/B-3/B-4 | Vít đạt ≥133,3 rpm VÀ T8 vẫn 0 bóng tụt quá 45 mm |

**Trình tự quyết định:** B-1/B-2/B-3/B-4/B-5 → nếu đạt: chốt tỉ số đai hiện tại, ghi số vào `thingbotSpecs.ts` (thay "CHƯA ĐO"). Nếu trượt: đổi tỉ số đai lên **1,25:1** (P-1) → đo lại B-2/B-3/B-5 → nếu vẫn trượt: lá mỏng 0,3 mm (P-2) + đo lại B-4 → nếu vẫn trượt: **báo đội ý tưởng (không tự đổi động cơ)**.

## 6. (f) Đồng bộ hồ sơ chế tạo với số mới — sửa mọi chỗ còn ghi số cũ

Rà soát toàn bộ `src/` + `docs/` + `docs/che-tao/` bằng grep, sửa mọi chỗ còn sót (không chỉ file liệt kê dưới đây — Lệnh 04 §12 tuyên bố đã áp dụng một số hiệu chỉnh, nhưng kiểm chứng Lệnh 04 §8.6 cho thấy doc Lệnh 04 §9 đã không liệt kê đủ file sót; **Lệnh 05 yêu cầu xác minh lại bằng grep, không tin mù tuyên bố "đã sửa"**):

| Số cũ (sai) | Số mới (đúng) | Ghi chú |
|---|---|---|
| `maxDropMm` / "thả rơi" R1 **6,3 mm** | Rơi thật **11,8 mm** (biên 2,0 mm) | 6,3 mm chỉ là chênh tâm cốc–tâm bóng; xem §3 |
| Tâm bóng R1/R2/R3 **35/115/150** | **25/100/130** (đáy rãnh 5/80/110 + 20) | Brief §C.3 sai — xem §7; chỉ sửa code/docs, KHÔNG sửa brief |
| Trình tự cắm cờ cũ (hạ rồi mới lái / lerp thẳng tới lỗ) | **Lái 16 mm TRƯỚC (đáy ≥165), hạ SAU** | Xem §4; cập nhật timeline Lượt 4 (+2 s) + `mo-phong-180s.md` |
| Dải vi phạm cũ **24°–156°** / "23,6°–66,4°" / "quét ở elev 70°" | Hai dải **(23,3°–66,7°) + (113,3°–156,7°)**; giữa 66,7°–113,3° là AN TOÀN | Các file còn sót theo kiểm chứng Lệnh 04 P1-3: `bang-cong.md:42,52`, `bang-r01.md:29,30,34`, `mo-phong-180s.md:9,55,56,83`, `trinh-tu-lap.md:40`, `robotSpec.ts:1086` (tên pose) — tiêu chí thử cũ khóa cả vùng được phép xoay |
| Bao cất −58° **301,2 mm / vượt 1,2 mm** | **301,1 mm / vượt 1,1 mm** (thật 301,15 mm) | 9 chỗ theo kiểm chứng Lệnh 04 §3.4: `robotSpec.ts:586,1054`; `thingbotSpecs.ts:173,377,426,445`; `buildRobot.ts:1547`; `RobotViewport.tsx:114`; `bang-cong.md:42`; `bang-r01.md:25` |
| Đáy cốc cất **0,48 mm** / −59,5° **−1,01 mm** | **0,49 mm** / −59,5° **−1,07 mm** | Thật: 318 − 350·sin59° − 17,5 = 0,4914; ở −59,5° = −1,0702 |
| Góc R2 **−40,0°** | **−39,0°** | Xem §3 |
| `robotSpec.ts:475,485` (B09) mô tả hình học cũ | Hình học máng mới: B 123,2 mm @8°, đầu máng (Y=−122, Z=260,2) | P1-2 kiểm chứng Lệnh 04 — không ghi số cũ làm số hiện hành (ghi "cũ/VOID" nếu giữ lại làm lịch sử) |
| Header `chutePhysics.ts` mô tả B 127,0 mm đã loại + "hở mép ≈9 mm" | B 123,2 mm @8°, hở mép **7,0 mm** | P2-3 kiểm chứng Lệnh 04 |
| Đường chuyển tư thế **401 mẫu** | **402 mẫu** (101+100+100+101) | P2-5 kiểm chứng Lệnh 04 |
| "Trượt ngang … ra đầu máng" | Ra **mép khay** (đầu máng là cuối chặng lăn) | P2-5 kiểm chứng Lệnh 04 |

**Kiểm:** grep toàn `src/` + `docs/`: không còn "301,2" / "0,48 mm" / "−1,01 mm" / "24°–156°" / "35/115/150" / "6,3 mm" (làm rơi thật) làm số hiện hành (chỉ còn trong ghi chú lịch sử ghi rõ "Lệnh 03/04 ghi sai…"). Cập nhật bảng R01 + bảng đặt bóng (góc R2 mới −39,0°) + timeline Lượt 4 (+2 s lái) sau khi xác minh.

## 7. (g) MÂU THUẪN BRIEF §C.3 — ghi nhận trong lệnh 05, TUYỆT ĐỐI KHÔNG sửa lén file brief

**Mâu thuẫn:** brief §C.3 tính tâm bóng = cao **gờ** (rimZ) + 20 mm: R1: 15+20=**35**; R2: 95+20=**115**; R3: 130+20=**150**. Số đúng theo CAD TiFa (`thingbotSpecs.ts:360`: "đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm"): tâm bóng = **đáy + 20 mm** → R1 **25**, R2 **100**, R3 **130**. Brief sai **10 mm (R1), 15 mm (R2), 20 mm (R3)** — **brief phải sửa, không phải code** (code dùng 25/100/130 là đúng). Dòng brief gốc: "Tâm bóng các rãnh lấy từ luật: rãnh cao Z 15/95/130 + bán kính bóng 20 mm = tâm 35/115/150 mm." — "rãnh cao Z 15/95/130" ở đây là cao gờ, không phải cao đáy; luật V4 cho cao độ rãnh là đáy 5/80/110.

**Lệnh này chỉ GHI NHẬN mâu thuẫn. TUYỆT ĐỐI KHÔNG sửa lén file brief `concepts_3_mau.md` — cả bản master trong `research_notes/fanroc-robot-design/` lẫn bản copy trong repo `~/workspace/fanroc-bot2/docs/` — việc sửa brief do Mi na quyết sau duyệt.** Mọi số trong code/docs Lệnh 05 dùng tâm bóng **25/100/130** (xem §3, §6).

## 8. Tiêu chí đạt cho từng mục + cổng CG-1..CG-8

| Mục | Tiêu chí đạt | CG qua / chưa qua (theo nghiên cứu §1.9/§2.8/§3.7/§4.5) |
|---|---|---|
| §1 (a) 4 cặp xuyên | Audit mở rộng tư thế MỞ **0 cặp** (danh nghĩa + 9/9 tổ hợp dung sai) + quét vị trí trung gian 0 cặp + M-3 (0 chạm bằng tay, khe hở tay–ray ≥2 mm) | CG-1 ✓; CG-2 ✗ (lệch ngang M-1, sai số elev M-4 chưa đo); CG-3 ✗ (chưa có DXF/SVG máng A/B đã xẻ + vách đã khoét + ray đã rút, kèm tọa độ lỗ M3); CG-4 — không đổi (không thêm chi tiết PETG, trừ phễu nếu cần); CG-5 ✓ (không mua thêm; Formex cắt từ tấm đã có); CG-6 ✗ (cần trình tự lắp mới + thử M-3); CG-7 ✗ (cần M-1/M-2 + chạy sim tương tác sau sửa); CG-8 ✗ (cần audit mở rộng 0 cặp sau sửa + bảng R01 cập nhật) |
| §2 (b) Handoff dải hẹp | M-1 ≤±10 mm (mục tiêu ≤5 mm) + M-2 10/10 vào cốc, 0 kẹt, 0 rơi ở ±10 mm | CG-7 ✗ cho tới khi M-1/M-2 đạt (xem hàng trên) |
| §3 (c) `maxDropMm` + R2 | Code so rơi vật lý; R2 −39,0° đặt được trong sim 10/10; D-1/D-2/D-3/D-4 có số thật | CG-1 ✓; CG-2 ✗ (e, ngưỡng rơi, giới hạn lửa chưa đo); CG-7 ✗ (cần D-2/D-4); CG-8 ✗ (bảng đặt bóng góc R2 mới phải cập nhật); CG-3/4/5/6 không đổi |
| §4 (d) Trình tự cắm cờ | Sim có bước lái 16 mm (đáy ≥165 trong lúc lái) + kiểm tra đáy cột–mặt núi; bench lái lệch ngang ≤1,5 mm, góc ≤5°, đáy giữ cao ≥165 mm, thời gian ~2 s (3 lần) | CG-1 ✓ (lái 16 mm không vi phạm R01); CG-2 ✗ (lệch lái, cao đáy cột chưa đo); CG-7 ✗ (cần bench lái + thử cắm cờ thật); CG-8 ✗ (timeline Lượt 4 +2 s + bảng R01) |
| §5 (e) Vít tải | B-2 ≥133,3 rpm + B-3 ≤3,0 s/bóng, 0 kẹt/10 bóng + B-4 0 bóng tụt quá 45 mm + B-5 0 ùn ở cửa vào | CG-1 ✓ (không thêm động cơ); CG-2 ✗ (rpm có tải, tỉ số đai, độ tụt T8 chưa đo); CG-5 ✗ (một phần — puli đai chưa có giá); CG-7 ✗ (cần bench B-3/B-5); CG-3/4/6/8 sau khi chốt tỉ số (puli cần file in/cắt; lắp đai theo trình tự; M3 vẫn 1 động cơ) |
| §6 (f) Đồng bộ hồ sơ | Grep 0 chỗ còn số cũ làm số hiện hành (§6) | CG-8 ✗ cho tới khi đồng bộ xong |
| §7 (g) Brief §C.3 | Mâu thuẫn được ghi nhận trong lệnh; brief CHƯA sửa (chờ Mi na quyết) | — (không phải cổng kỹ thuật; quyết định thuộc Mi na) |

**Điểm kỳ vọng sau Lệnh 05 (theo trần kiểm chứng Lệnh 04 — không phải verdict):** sửa 4 P0 + bench + 4 gate đo thật → robot có thể mở máng + đưa tay tới điểm chờ + hút/nâng/đặt bóng → trần **100đ/220đ** (trận). Điểm thật do hội đồng chấm sau khi nhóm xây dựng giao lại — nghiên cứu Lệnh 05 không chấm verdict, lệnh này cũng không chấm.

## 9. Các gate đo thật còn mở — "chưa đo — phải đo thật" + kế hoạch đo

**Thứ tự làm (đo trước — sửa code/sim — cắt sau):** (1) Đo V-29 → (2) Bench lệch ngang khay M-1 + roll test M-2 → (3) Bench vít tải B-1..B-5 → (4) Đo V-9 + V-1/V-3 → (5) Sửa code §1.6 → (6) Sửa code §3 → (7) Sửa sim §4.4 → (8) Sửa code vít tải §5 → (9) Cắt laser + in (nếu cần) → (10) Lắp + thử M-3 + chạy sim tương tác 180 s đầy đủ.

### 9.1. Gate V-29 — vị trí lỗ cờ thật (P0-3 mang từ Lệnh 03; chặn chốt tay cờ cả 3 mẫu)

**Tình hình mới (từ nghiên cứu Lệnh 05 Bot 1 + Bot 3, 02/12/2026 — ghi nhận, không tự tính lại):** Bot 1 — khoảng CAD 195–214 mm **đúng khi tiếp cận VUÔNG GÓC**; nguy hiểm thật là tiếp cận KHÔNG vuông góc — lỗ tới 262 mm → lái phải vuông góc với mép chân núi (GL-P1-07). Bot 3 — tư thế KHÓA (433, +11°) chặt hơn tư thế cắm cờ 1,4 mm → ngưỡng toàn hệ ~204,7 mm (không phải 206,10); lỗ 214 mm → Bot 3 vượt worst 7,8/9,1 mm. **Áp cho Bot 2:** tay cờ Bot 2 (178,5 mm, ổ ở Y=−188,5) đủ dài tới lỗ 214 mm theo tính toán danh nghĩa — nhưng **chưa ai kiểm tra "tư thế khóa" của Bot 2** (theo thiết kế hiện tại: cột cờ chỉ đặt vào lỗ, không có động tác khóa/xoay sau cắm — cần đội xác nhận; nếu có thêm động tác khóa thì phải tính lại ngưỡng như Bot 3).

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| V29-1 | Khoảng cách lỗ – mép chân núi | Đo trên núi thật bằng thước dây/thước thép: từ tâm lỗ cờ tới mép chân núi phía robot tiếp cận, đo 3 lần (3 vị trí quanh lỗ) | Ghi số thật (dự kiến 195–214 mm); nếu >214 mm → tay cờ phải tính lại (FLAG ghi ">237 mm → tính lại tay"); nếu 204,5–214 mm → biên mỏng, xem V29-3 | Chốt tay cờ 178,5 mm có đủ dài không |
| V29-2 | Độ sâu lỗ | Thả thước đo sâu / que thăm vào lỗ, đo từ miệng (Z=160) tới đáy | Ghi số thật (CAD 30 mm, luật 45 mm — **mâu thuẫn 15 mm cần xác nhận bằng đo**); đáy cột Z=130 chỉ đúng nếu lỗ sâu ≥30 mm | Chốt đáy cột Z=130 có chạm đáy lỗ không (nếu lỗ chỉ sâu 20 mm thì cột không xuống được 130) |
| V29-3 | Góc tiếp cận (vuông góc?) | Đặt robot trước núi, lái thử tiếp cận; đo góc giữa hướng lái và mép chân núi (thước đo góc / căng dây) | **Vuông góc ±5°** (theo GL-P1-07 của Bot 1); nếu lệch >5° thì lỗ hiệu dụng tăng (tới 262 mm khi xiên) → phải lái lại | Quyết định chiến thuật lái khi cắm cờ (lái vuông góc bắt buộc) |
| V29-4 | Tư thế sau cắm (khóa?) | Đội xác nhận: sau khi cắm cờ, robot có động tác nào nữa không (xoay cột? khóa? lùi xe?) | Ghi rõ có/không; nếu có → tính lại ngưỡng worst-case như Bot 3 (chặt hơn 1,4 mm) | Chốt ngưỡng lỗ an toàn cuối cùng cho Bot 2 |

**Chưa đo — phải đo thật.** Thứ tự: V-29 đo TRƯỚC khi chốt tay cờ / trước khi cắt B15–B16 (vì tay cờ 178,5 mm phụ thuộc lỗ).

### 9.2. Gate V-9 + M-m — servo S1/S2 + khối lượng tay (P0-5 mang từ Lệnh 03)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| V9-1 | Stall S2 (MG996R) thật | Đo stall bằng cân lò xo / cân treo: gắn tay đòn 10 cm lên servo, đo lực kéo tối đa trước khi servo đứng im (quay video); hoặc đo dòng stall + tra datasheet (chỉ tham khảo, không chốt) | **Stall ≥9,4 kg·cm** (tiêu chí `robotSpec.ts:828`); ghi số thật | Chốt S2 có gánh được tay 350 mm + cốc + bóng không; nếu <9,4 → đổi tỉ số truyền tay (hiện 4:1 — giữ 4:1 khi và chỉ khi 0,4·stall ≥ 4,90·m_tay + 0,87) |
| V9-2 | Loại servo S1 thật | Đọc mã trên servo S1 thật + đo góc quay tối đa (180° / 360° / bánh răng 2:1) | Ghi loại + góc thật; tháp cần ±180° | Chốt S1 có xoay đủ ±180° không; nếu chỉ 180° thì cần bánh răng 2:1 (chưa thiết kế) |
| V9-3 | Khối lượng tay B13 thật | Cân tay đã lắp (cốc + bóng) bằng cân điện tử 0,1 g | Ghi số thật (m_tay, kg) | Tính mô-men S2 theo tải làm việc (không theo stall) — quyết định tỉ số truyền tay |
| V9-4 | Kích thước servo thật (SG90/MG996R) | Đo 3 chiều bằng thước kẹp | Ghi số thật (mm) | Vẽ gá servo (B13/B03) — không có số này thì không vẽ được gá |

**Chưa đo — phải đo thật.** Không có V-9 thì không chốt được tay (tiết diện, tỉ số truyền) và không chốt được gá servo.

### 9.3. Gate V-1 / V-3 — mạch ThingBot + động cơ TT + tỉ số đai (P0-4 mang từ Lệnh 03; chặn vẽ B20/B22/B23)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| V1-1 | Kích thước mạch ThingBot thật | Đo 3 chiều + vị trí lỗ bắt trên mạch bằng thước kẹp | Ghi số thật (mm) + ảnh mạch có thước | Vẽ gá mạch B20 (rãnh trượt ±15 mm — cần kích thước mạch để chốt rãnh) |
| V1-2 | Vị trí pin 18650 + mạch trên khung | Đặt pin + mạch lên khung thật, đo tọa độ, cân khối lượng (pin + mạch ~100 g — quyết CoG, G-P2-06) | Ghi tọa độ + khối lượng thật | Chốt CoG + trình tự lắp điện |
| V3-1 | Kích thước động cơ TT thật | Đo 3 chiều thân + trục + vị trí lỗ bắt bằng thước kẹp (cả 4 động cơ) | Ghi số thật (mm); đối chiếu số chuẩn 70×22×18 mm, trục Ø5,4 mm (nghiên cứu ThingBot 30/11 — **cần đo lại trên động cơ thật trước khi cắt gá**) | Vẽ gá TT B22 (không có số này thì không có mẫu lỗ bắt) |
| V3-2 | Tỉ số đai M3 thật | Đo đường kính / số răng puli động cơ + puli vít + puli con lăn (thước kẹp) | Ghi tỉ số thật (vd 1:1 / 1,25:1) | Chốt tốc độ vít (§5) + vẽ puli B23 |

**Chưa đo — phải đo thật.** V-1/V-3 chặn toàn bộ hồ sơ chế tạo điện + gá; đo càng sớm càng tốt (không cần robot hoàn chỉnh — chỉ cần mạch + động cơ thật trên tay).

## 10. Danh sách KHÔNG làm trong Lệnh 05 (theo nghiên cứu §5)

- Không đổi tiết diện tay (e) — độ cứng giảm 8×, chưa đo võng.
- Không dời ray (c) — phá điểm chờ cờ, vẫn còn 3 cặp.
- Không đổi trình tự mở (f) — không sửa được lỗi hình học tĩnh.
- Không leo (O-3 — ông chủ đã hoãn; không đụng tới móc/tời; M4 bỏ trống, B17–B19 là nhánh dự phòng).
- Không đổi động cơ TT (P-4) — đai đủ dùng, rẻ hơn.
- Không sửa brief ngoài ghi nhận §C.3 ở §7 — các số brief khác do Mi na quyết sau duyệt.
- Không sửa lén file Lệnh 01/02/03/04 (kể cả header repo cũ của Lệnh 04 — xem §0).

## 11. Cấm cắt laser / in 3D hàng loạt + cách kiểm từng mục (tóm tắt)

**CẤM cắt laser / in 3D hàng loạt cho tới khi:** gate đo đạt (§9) + audit mở rộng **0 cặp** (cả vị trí trung gian) + roll test **±10 mm đạt** (M-2). Thứ tự bắt buộc: **đo trước → sửa code/sim → cắt sau** (§9).

| Mục | Kiểm trong app / script | Kiểm thật (bench) | Đạt khi |
|---|---|---|---|
| 1. (a) 4 cặp xuyên | Audit tư thế MỞ + vị trí trung gian: 0 cặp | M-3 mở bằng tay 0 chạm, khe hở ≥2 mm | 0 cặp + 0 chạm |
| 2. (b) Handoff dải hẹp | `node scripts/chute-roll-test.mjs` với `lateralOffsetMm` = ±10: 10 lần danh nghĩa + 50 MC | M-1 lệch ngang ≤±10 mm (10 bóng) | 10/10 vào cốc ở ±10 mm, 0 kẹt/0 rơi |
| 3. (c) `maxDropMm` + R2 | Sim hiển thị rơi vật lý; đặt R2 ở −39,0° 10 lần trong sim | D-1 e thật; D-2 10/10 ở lại rãnh; D-3 ngưỡng >13,8 mm; D-4 10/10 dừng trong ô | Rơi R1 11,8 mm < 13,8; R2 +3,3 mm; giới hạn xác nhận bằng đo |
| 4. (d) Trình tự cắm cờ | Sim có bước lái 16 mm + kiểm tra đáy cột–mặt núi | Lệch ngang lái ≤1,5 mm, góc ≤5°, đáy giữ cao ≥165 mm, thời gian ~2 s | Bước lái có trong sim + bench đạt |
| 5. (e) Vít tải | Tỉ số đai chốt trong `thingbotSpecs.ts` (thay "CHƯA ĐO") | B-1..B-5 (B-6 chỉ khi trượt) | B-2 ≥133,3 rpm; B-3 ≤3,0 s/bóng, 0 kẹt; B-4 0 tụt quá 45 mm; B-5 0 ùn |
| 6. (f) Đồng bộ hồ sơ | Grep `src/` + `docs/`: 0 số cũ làm số hiện hành | — | Chỉ còn số mới (trừ ghi chú lịch sử) |
| 7. (g) Brief §C.3 | Ghi nhận trong lệnh; brief CHƯA sửa | — | Mi na quyết sau duyệt |
| 8. Build | `npx tsc --noEmit` + `npx vite build` | — | 0 lỗi, exit 0 |

## 12. Còn tắc / chưa đo (không thuộc Lệnh 05 — giữ nguyên là gate, không chốt số thay)

- V-29, V-9 + M-m, V-1/V-3, K-B2/K-B3/T8 bench, tọa độ lỗ M3, BOM giá thật — xem §9 (§5, §2, §3).
- Các P1/P2 còn mở từ kiểm chứng Lệnh 04, KHÔNG thuộc Lệnh 05: P1-9 `interlockOk` chỉ là telemetry (không consumer nào chặn yaw — chặn thật là sắp xếp tuần tự); P1-10 yaw 90° ở elev làm việc: bao 499,3 mm, biên 0,7 mm; P1-11 biên cất mỏng: 2,5 mm ngang / 0,49 mm cao, cất yêu cầu giữ elev −59,0° ±0,5°; P1-12 S2 vẫn quyết bằng datasheet (giới hạn làm việc 3,76 kg·cm = 40%×9,4) — V9-1 đo stall thật sẽ thay thế; P2-9 B17–B19 vẫn trong mô hình/BOM dù nhánh hoãn (đã ghi nhãn rõ); P2-10 chunk JS >500 kB (cảnh báo vite).
- Leo vẫn hoãn, điểm 220đ, S1 vẫn CHƯA CHỐT. Không cắt/in loạt — không thuộc việc này.

---

## LỆNH NGẮN (dán vào Studio nếu cần)

> Bot 2 "ThingBot 02" · Mẫu B (repo `ltliem89/fanroc-botclb`, code local `~/workspace/fanroc-bot2`). Làm theo Lệnh cải tiến 05 (`docs/lenh-cai-tien-05.md`), KHÔNG push git, KHÔNG cắt laser/in 3D loạt tới khi gate đạt.
>
> 1. (a) Sửa 4 cặp xuyên bằng (b)+(d-mix): ray B15 thành tấm 60×105, đỉnh Z=245 (đáy Z=140, bản lề Z=150 giữ nguyên); máng A xẻ 2 rãnh dọc X 118–130 và X 150–162 suốt 81,9 mm; máng B xẻ 2 rãnh cùng X tới s=70 (KHÔNG phải s=60 — s=60 còn sót 0,78 mm ở elev −17,8° + B −9°); vách B02 khoét khe X 76–204 × Z 245–306 (mép dưới khe = 245). Chốt gập (khi thiết kế) đặt dưới Z=245 hoặc lên vách. Audit tư thế MỞ + vị trí trung gian phải 0 cặp. Dự phòng (b)+(e)+(d-ngắn) CHỈ dùng khi (d-mix) bị bác và phải báo Mi na trước (vẫn còn A×Tay 4,22 mm).
> 2. (b) Handoff giữ nguyên góc/vị trí đầu máng; bench lệch ngang khay (M-1: ≤±10 mm, 10 bóng) + chạy lại roll test ở `lateralOffsetMm` = ±10 mm (10 lần danh nghĩa + 50 MC, 10/10 vào cốc) TRƯỚC KHI CẮT; nếu lệch >±10 mm thì thêm phễu ra khay (44→24 mm).
> 3. (c) Sửa `maxDropMm` sang rơi vật lý = (tâm cốc Z + 5,5) − (tâm bóng đích Z); R1 thật 11,8 mm (biên 2,0 mm, không phải 6,3 mm); nâng elev R2 −40,0° → −39,0° (R2 ở −40,0° đang rơi ÂM −1,5 mm). Giới hạn 13,8/20,8 mm giữ nguyên tới khi đo e xong.
> 4. (d) Trình tự cắm cờ: lái 16 mm TRƯỚC (cột giữ cao, đáy ≥165), hạ cột SAU (đáy tới Z=130); thêm bước lái 16 mm (~2 s) vào sim + kiểm tra đáy cột–mặt núi; timeline Lượt 4 +2 s. Trình tự cũ là KHÔNG THỂ (đáy cột Z=130 thấp hơn mặt núi Z=160 tại điểm chờ). R01 không đổi.
> 5. (e) Vít tải: đổi tỉ số dây đai M3 lên 1,25:1 làm tham số (KHÔNG thêm động cơ; cần ≥133,3 rpm, ước hiện 120–160 rpm). Bench B-1..B-5; lá T8 0,5→0,3 mm chỉ khi bench chứng minh cần.
> 6. (f) Đồng bộ hồ sơ với số mới; sửa mọi chỗ còn ghi số cũ (rơi 6,3 mm, tâm bóng 35/115/150, trình tự cắm cờ cũ, dải vi phạm cũ 24°–156°, 301,2/0,48/−1,01) — kiểm bằng grep toàn `src/` + `docs/`.
> 7. (g) GHI NHẬN mâu thuẫn brief §C.3: tâm bóng đúng là 25/100/130, không phải 35/115/150. TUYỆT ĐỐI KHÔNG sửa file brief `concepts_3_mau.md` (cả bản master lẫn bản copy trong repo); việc sửa brief do Mi na quyết sau duyệt.
> 8. KHÔNG làm: đổi tiết diện tay, dời ray, đổi trình tự mở, leo, đổi động cơ TT, sửa brief ngoài ghi nhận §C.3. Đo thật V-29/V-9/V-1/V-3 + bench M/D/B theo §9 trước khi cắt.
