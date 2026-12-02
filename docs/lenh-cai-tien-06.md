# LỆNH CẢI TIẾN 06 — Bot 2 "ThingBot 02" · Mẫu B (Vòng 2)

Ngày: 02/12/2026 · Repo: `ltliem89/fanroc-botclb` · App: "ThingBot 02" · AI Studio: `clbkhkthimlam@gmail.com`
Mẫu: **Mẫu B — vít tải đứng Ø50 + tháp xoay ±180° + tay 1 bậc, leo HOÃN** · Code local: `~/workspace/fanroc-bot2`
Xây tiếp trên Lệnh 05 — KHÔNG sửa Lệnh 01/02/03/04/05, không sửa brief master (`research_notes/.../concepts_3_mau.md`), không sửa bản copy brief trong repo, không sửa điều lệ Hội đồng. KHÔNG push git (Mi na kiểm chứng rồi đẩy). KHÔNG cắt laser / in 3D hàng loạt cho tới khi gate đạt (§11).

**Căn cứ:** nghiên cứu đường triển khai (`research_notes/fanroc-robot-design/vong2-bot2/nghien-cuu-lenh05-duong-trien-khai.md`, 406 dòng + script `sat_duong_trien_khai_bot2.py`, 727 dòng — đường **P8f\*** gần sạch, chỉ còn 2 dư) + nghiên cứu thiết kế cơ cấu (`vong2-bot2/nghien-cuu-lenh06-co-cau.md`, 267 dòng + script `sat_co_cau_lenh06.py` — **P8f\* = 0 cặp ĐÃ ĐƯỢC SAT XÁC NHẬN** với khối bản lề Z 140–153 + ổ S-B1 hoặc S-D) + kiểm chứng độc lập Lệnh 05 (`vong2-bot2/kiem-chung-doc-lap-lenh05.md` — **CHƯA ĐẠT 7 P0 / 15 P1 / 6 P2**, dừng giữa chừng) + định nghĩa agent nghiên cứu (`research_notes/fanroc-robot-design/agent-nghien-cuu-cai-tien.md`, 8 cổng CG-1..CG-8) + Brief §B + luật V4 (`fanroc_text.txt`).

**⛔ DỪNG GIỮA CHỪNG — LỆNH 05 (ghi lại ở đây vì KHÔNG được sửa file Lệnh 05):** (b)+(d-mix) chỉ sửa được 4 cặp xuyên ở tư thế MỞ danh nghĩa (0 cặp — xác nhận độc lập 2 phương pháp), nhưng audit mở rộng phát hiện **18 cặp xuyên THẬT ở vị trí trung gian** (TG1–TG6) + trạng thái mặc định khi build đã kẹt (tay cất × vách trái 18,88 mm) + mọi đường transit đều kẹt → phương án (b)+(d-mix) KHÔNG cứu được đường triển khai. Verdict Lệnh 05: **CHƯA ĐẠT 7 P0 / 15 P1 / 6 P2**, điểm thật vẫn **0đ/100đ**, trận **120đ/220đ** (chỉ đồng đội). 4 P0 MỚI N-P0-11..14 (Tay×Vách đường cất→chờ; đuôi máng B gập×Tay; máng×Vách khi mở; Tay×Giá cờ). Trần 100đ/220đ KHÔNG còn đạt được bằng (b)+(d-mix) — phải nghiên cứu lại đường triển khai trước khi tính điểm. Các mục còn dang dở (R2 vẫn −40,0°; WAIT_POINT vẫn Z=200; lái 16 mm chưa vào sim; beltRatioM3=1,25 khai báo nhưng không nơi nào dùng; hồ sơ đồng bộ một phần) chuyển sang Lệnh 06 (§6). TUYỆT ĐỐI KHÔNG đổi sang (b)+(e)+(d-ngắn) khi chưa có lệnh nghiên cứu mới — và Lệnh 06 này cũng KHÔNG quay lại (b)+(d-mix): đường triển khai mới là **P8f\***, thay cả vách, cờ, đuôi máng, giằng và tư thế cất.

## 0. Kiểm tra danh tính (Bước 0) + quyết định đã chốt (Mi na, 02/12/2026)

**Bước 0 — ĐẠT (5/5), kiểm tra trực tiếp file trước khi viết lệnh này:**
1. `index.html` title: `Bot 2 · Mẫu B — Vít tải đứng Ø50 + Tháp xoay ±180° | ThingBot FANROC` — chứa "Bot 2 · Mẫu B" ✓
2. `metadata.json` name: `Bot 2 — ThingBot 02 · Mẫu B (Vít tải đứng Ø50 + Tháp xoay ±180°)` — chứa "Bot 2" + "Mẫu B" ✓
3. File chính `src/data/robotSpec.ts` ("Mẫu B" 6 lần) + `src/three/buildRobot.ts` ("Mẫu B" 2 lần) là Mẫu B, không phải Mẫu A/C ✓
4. Đủ **24 mã mảnh B01–B24** (B01…B24, kiểm bằng grep, không thiếu mã nào) ✓
5. Repo chốt là `ltliem89/fanroc-botclb` (theo Lệnh 05 §0, commit `900e91a8`: "Doi noi dung repo theo ban do moi (Bot 2 = fanroc-botclb)"; thư mục local `~/workspace/fanroc-bot2` **không phải git repo** (không đối chiếu head trực tiếp được — như kiểm chứng Lệnh 04/05) và chỉ là tên thư mục local, KHÔNG phải tên repo) ✓

**Ghi nhận mâu thuẫn (KHÔNG dừng lệnh — đã phân xử):** header Lệnh 04 vẫn ghi "Repo: `ltliem89/fanroc-bot2`" — đó là nhãn CŨ, từ trước lần đổi bản đồ repo. Lệnh 06 này ghi repo đúng là `fanroc-botclb`; KHÔNG sửa lén file Lệnh 04/05 — việc sửa header do Mi na quyết sau duyệt.

| # | Quyết định | Ghi chú |
|---|---|---|
| D-1 | **Đường triển khai CHỌN: P8f\*** — vách khung frame85 + giá cờ 2 ray hẹp 12 mm (không thanh ngang) + khối bản lề Z 140–153 trên trụ từ đáy + đuôi máng B xẻ rãnh toàn chiều dài + giằng tay chẻ 2 mảnh + tư thế cất STOW_UP (45°, +66,4°) + ổ cắm S-D | SAT 0 cặp toàn đường (G1/G2 trong `sat_co_cau_lenh06.py`). Xem §1–§4. |
| D-2 | **Ổ cắm cờ CHỌN: S-D** — ống lót PETG Ø14×30 gắn chặt vào cột cờ, thuộc về lá cờ; robot không còn gì ở vị trí ổ sau khi cắm cờ | Gập về trước BỊ BÁC bằng SAT (10,88 / 3,08 mm); ổ tháo rời rơi sàn BỊ LOẠI (R05). Xem §4. |
| D-3 | **Dự phòng ổ cắm: S-B1** (ổ trượt xuống 50 mm) — CHỈ dùng khi S-D bị bác (BTC không chấp nhận ống lót là một phần của cờ) VÀ phải đo biên dạng núi xong | Nguy cơ chạm tầng núi (ổ ở Z 60–100). Xem §4.5. |
| D-4 | **Chốt tiếp cận cờ α=13°** (đáy cột Z 170,2 mm) khi lái tới núi; tới núi mới hạ α=0° để cắm | α=14° chạm 0,28 mm; α=15° chạm 0,68 mm. Xem §5. |
| D-5 | **S5 làm bộ nhân cam 4 nấc — KHUYẾN NGHỊ nhưng CHƯA ĐƯỢC DUYỆT** (cần đội ý tưởng đồng ý + báo BTC theo RE05). Đội xây PHẦN KHÔNG PHỤ THUỘC S5 trước (§1–§4, §6); đĩa cam + gá S5 + trình tự cam trong sim GHI RÕ LÀ CHỜ QUYẾT ĐỊNH — KHÔNG chế tạo đĩa cam khi chưa có xác nhận của Mi na. Nếu ông chủ không duyệt S5, phần cam sẽ nghiên cứu lại | S5 lái trực tiếp cờ BỊ THIẾU mô-men (0,85 > 0,72 kg·cm) — không dùng phương án này. Xem §5.4. |
| D-6 | **Thứ tự mở bắt buộc: cờ → máng A → máng B → chốt tiếp cận** (hạ cờ cắm khi đã tới núi). Đảo thứ tự là kẹt lại | Mở máng ở chờ → B×Tay 34 mm; mở cờ ở chờ → Gia co×Coc 20 mm; mở cờ sau máng → B×Gia co 22,8 mm; B-trước → B×Cột cờ 30,23 mm. Xem §5. |
| D-7 | Hoàn thành các mục còn dang dở của Lệnh 05 (§6): R2 −39,0°; WAIT_POINT Z=205,5; lái 16 mm TRƯỚC khi cắm cờ vào sim; beltRatioM3=1,25 nối vào code; roll test ±10 mm | Kiểm chứng Lệnh 05 §6 xác nhận các mục này CHƯA làm hoặc làm một nửa. |
| D-8 | Leo vẫn HOÃN, điểm **220đ**, trần sau P8f\* là **220đ/220đ** (nếu 2 dư được xử lý bằng cơ cấu + qua thử thật) | M4 bỏ trống; B17–B19 là nhánh dự phòng. Không đụng tới móc/tời. |

## 1. (a) Vách trước thành khung frame85 — sửa N-P0-11 / N-P0-15 (Tay đặt bóng xuyên vách 46–52 mm)

**Lỗi (nghiên cứu đường triển khai §2.1, N-P0-15):** ở tư thế đặt bóng, tay xuyên vách trước (mảnh giữa-dưới): **R1 52,00 mm; R2 46,07 mm; FIRE 52,00 mm**. Kèm theo Giá cờ×Tay 10,88 (R1) / 18,00 (R2) / 15,83 (FIRE). Tư thế chờ WAIT = 0 cặp (đối chứng). **Nguyên nhân gốc (a):** tay hạ từ chờ (−19,8°) xuống R1 (−55°) thì cắt mặt phẳng vách Y=10 ở độ cao giảm dần; khe vách hiện tại chỉ mở Z 245–306 (khe chỉ nhận |elev| ≤ 29,3°). Tính lại độc lập: tay cắt mặt phẳng vách Y=10 tại Z = 318 − 130·tan|elev|; điểm cắt ở R1/R2/FIRE: **Z 132 / 209 / 141** — đều nằm trong mảnh giữa-dưới đặc (Z 15–245). Quét elev từ −19,8° xuống: tiếp xúc vách bắt đầu ngay dưới −19,8° (5,01 mm ở −25°; 16,85 mm ở −29,3°; bão hòa 52,00 mm từ −45°).

**Vì sao không khoét khe cao hơn:** đầu máng A quét tới **Z 341,2** (góc trên vách hông máng A tại mặt phẳng vách) — khe phải lên tới ~350 mới đủ cho máng, và khe phải xuống tới **Z≈102** (điểm cắt tay ở elev cất −59°) mới đủ cho tay cất cũ. Khe Z 102–350 là khe cao 248 mm trên vách cao 440 mm — vách còn lại 2 mảnh nhỏ trên/dưới, **mất gần hết độ cứng** (vách thành 2 thanh ngang mỏng, không giữ được thân, không có chỗ gắn ray cờ). **LOẠI.**

### 1.1. Số chốt — vách khung frame85

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Vách trước B02 | **Khung: 2 vách hông X 0–76 / 204–280 + dải dưới Z 15–85**; BỎ mảnh giữa-dưới (Z 15–245) và mảnh giữa-trên (Z 306–455). **Không còn khe vách** — khung thay khe | Dải dưới **Z 15–85** |
| Dải dưới (dự phòng dung sai) | Tốt nhất **Z 15–70** nếu đội xây muốn chịu được dung sai elev ±2° ở R1 (xem §1.2) | Tốt nhất **≤70** |
| Vách hông / vách sau | Giữ nguyên: hông X 0–10 / 270–280, Y 0–280, Z 15–455; sau Y 270–280 đặc | Không đổi |

**Bằng chứng SAT (script `sat_duong_trien_khai_bot2.py`):** frame115 (dải tới Z 115) còn Tay×Vách **10,25 mm** ở R1; **frame85 = 0** ở R1/R2/FIRE. Cạnh dưới của tay tại mặt phẳng vách (Y=10) ở R1 là Z 111,4 (tay tại vách trải Z 111,4–153,3), nên mép trên dải phải ≤ ~111; frame85 thoát với biên 26 mm, frame115 còn chồng ~4 mm theo Z (SAT 10,25 mm).

### 1.2. Dung sai và biên an toàn

| Tư thế | elev ±2°, yaw ±1° | Đánh giá |
|---|---|---|
| R1 | Tay×Vách **2,82 mm** (elev ±2°) | **Mong manh** — hạ mép trên dải xuống **Z ≤70** thì hết |
| R2 / FIRE | 0 cặp — BỀN VỮNG | — |
| WAIT | Mang B×Tay **1,45**; Mang A×Tay **0,45** | **Mong manh** — khe hở xen kẽ ray tay/dải máng chỉ ~0–1 mm. Chấp nhận nếu elev chính xác ±1°; nếu không, nới rãnh máng thêm 1–2 mm (rãnh X 118–130 → 117–131) và kiểm lại SAT |

**Đổi trong code:** `buildRobot.ts` (vách trước B02 thành khung: 2 vách hông + dải dưới Z 15–85, bỏ mảnh giữa-dưới/giữa-trên + bỏ khe Z 245–306) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt vách khung + chú thích) · `docs/che-tao/ban-ve-laser.md` + SVG B02 (vẽ lại theo số mới, kèm tọa độ lỗ M3) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp mới: khung vách gắn vào đáy/thân thế nào) · `DeliverablesModal.tsx` (mục quét tư thế đặt bóng cập nhật 0 cặp).

**Kiểm:** SAT đường P8f\* quét tư thế đặt bóng R1/R2/FIRE phải **0 cặp** (danh nghĩa + dung sai ±2°/±1°); thử hạ tay qua khung bằng tay trên bản in 3D/mô hình giấy trước khi cắt Formex; đo lại Z cạnh dưới tay ở R1 trên mô hình thật (quyết định dải Z 85 hay Z 70 — xem §9).

## 2. (b) Giá cờ B15: 2 ray hẹp 12 mm + khối bản lề Z 140–153 trên trụ từ đáy — sửa N-P0-14 / N-P0-17 / N-P1-11 (dư 5,30 mm)

**Lỗi (nghiên cứu đường triển khai §2.3, §2.7; nghiên cứu cơ cấu §3.5, N-P0-17 / N-P1-11):**
- **Thanh ngang cờ chặn tay VÀ chặn cốc, ở đâu cũng chặn:** ở đầu tay, cờ MỞ (Y=−188,5; Z=150): chặn **cốc** khi đặt bóng — Gia co×Coc **13,88 mm** ở elev −27,9°; gần bản lề (Y=−30; Z=150): chặn **tay** khi hạ đặt bóng — Gia co×Tay **16,18 mm** ở elev −44,6°; gập (Y=−10; Z=328,5): chặn **tay** khi hạ — Gia co×Tay **14,44–14,55 mm** ở elev ~4,3°. SAT 3 biến thể: thanh ngang ở đầu → Gia co×Coc 13,88; thanh ngang gần bản lề → Gia co×Tay 16,18; **bỏ thanh ngang → Gia co×Coc và Gia co×Tay đều 0**. Không có vị trí nào của thanh ngang mà cả tay lẫn cốc đều thoát.
- **Ray cờ giữa (X 110–170) chặn tay:** Tay×Giá cờ **18,00 mm** ở R2 (kiểm chứng Lệnh 05) là do ray giữa chắn đường tay; tách ray ra 2 bên + bỏ thanh ngang xóa cặp này.
- **Dư 5,30 mm còn lại:** dải đuôi máng B × ray cờ trái (D3, mở máng B, φ≈−83,7°). Ray dài Z 140–180 nằm trong tầm quét 123,7 mm của đuôi máng B quanh bản lề A–B. Hạ gá (Z 144–156 → 140–150) **không** hết (vẫn 6,00) — đã thử, không phải gá. Thu hẹp ray 28→12 mm giảm 6,00→5,30 nhưng chưa hết — vì dải đuôi máng (X 80–118) vẫn phủ ray (X 84–96).

### 2.1. Số chốt — giá cờ mới (nguồn: nghiên cứu cơ cấu §3.5, SAT C5a/G1/G2)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Ray cờ B15 | **2 ray tách 2 bên, HẸP 12 mm (X 84–96 / 184–196), NGẮN, KHÔNG thanh ngang**; 2 tay cờ độc lập X=90/190 (12×6×178,5) | Ray **12 mm** |
| Khối bản lề (2 cái, trái/phải) | PETG in 3D (hoặc Formex 10 mm xếp 2 lớp), **X 84–96 / 184–196, Y −14–14, Z 140–153** (cao 13 mm). **Đỉnh khối PHẢI ở Z 153, KHÔNG phải 155** — Z 155 còn chạm đuôi máng **0,93 mm** (C1b; chẩn đoán C4: cặp B-tail-strip × B15-blockL — góc đỉnh khối, không phải trụ; trụ riêng = 0 cặp). Lỗ chốt bản lề Ø3 ở (X 90/190, Y −10, Z 150) — chừa 1,5 mm vật liệu trên chốt (chấp nhận được vì tải cờ chỉ ~0,4 N; nếu đội xây muốn dày hơn thì dùng chốt Ø2,5) | Đỉnh **Z 153** |
| Trụ đứng (2 cái) | Formex 10 mm, **X 84–96 / 184–196, Y 6–14, Z 0–140** (dài 140 mm), đứng trên tấm đáy thân, gắn bằng 2 vít M3 + ke góc (1 ke ở chân trụ, 1 ke ở đỉnh trụ nối khối bản lề). Trụ sau bản lề 16–24 mm (Y 6–14 so với trục bản lề Y −10) — khối bản lề đua ra trước khỏi trụ 24 mm (Y −14–14) để tới trục bản lề | Trụ **Y 6–14, Z 0–140** |
| Gá B15 | **Gắn trụ từ đáy** — KHÔNG gắn vào vách nữa. Khối bắt vào trụ bằng 2 vít M3 (lỗ Ø3,2 trên khối, ren M3 trên trụ hoặc đai ốc M3); trụ bắt vào đáy bằng 2 vít M3 + ke góc nhôm 20×20 (mua sẵn) | Gắn trụ, không gắn vách |
| 2 tay cờ | Giữ cột bằng **rãnh V dẫn lỏng** (khe hở 0,5–1 mm) ở Z ~150; KHÔNG kẹp lò xo (xem §4.4) | Rãnh V lỏng 0,5–1 mm |

**Vì sao không khoét lỗ cho gá trên vách (phương án cũ, đã chết):** 2 gá B15 cũ (X 119–131/149–161, Y −14–14, Z 144–156) xuyên vách trước, nhưng B02 không có lỗ cho gá (N-P1-14, kiểm chứng Lệnh 05 §4c — chặn lắp ráp CG-6). Vách trước đã đổi thành **khung** (không còn mảnh giữa-dưới Z 15–245 — xem §1), nên **không còn vách để khoét lỗ**. Phương án này chết cùng với vách đặc. **Đổi cách gắn: gá gắn vào trụ từ đáy.**

**Bằng chứng SAT:** khối bản lề Z 140–155 + trụ → **0,93 mm**; hạ đỉnh khối xuống Z 153 → **0 cặp** (C5a, trên đường mở máng); toàn đường P8f với khối Z 140–153 → **0 cặp** (G1/G2).

**Kiểm tra độ cứng trụ:** trụ cao 140 mm, tiết diện 12×8 mm, tải cờ ~0,4 N ở đỉnh → võng <0,5 mm (tính dầm công-xôn: δ = F·L³/(3EI) ≈ 0,4×140³/(3×2000×(12×8³/12)) ≈ 0,3 mm — chấp nhận được; thử lắc tay trên mẫu thật, tiêu chí võng **≤1 mm**).

**Đổi trong code:** `buildRobot.ts` (ray B15 cũ 60×105/60×180 + thanh ngang + gá gắn vách → 2 ray hẹp + 2 khối bản lề Z 140–153 + 2 trụ Z 0–140) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt ray/khối/trụ + chú thích) · `docs/che-tao/ban-ve-laser.md` + SVG B15 (vẽ lại theo số mới, kèm tọa độ lỗ M3) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp mới: trụ→khối→tay cờ; lỗ bắt có khớp không) · `DeliverablesModal.tsx` (mục quét tư thế mở cờ cập nhật 0 cặp).

**Kiểm:** SAT lại sau khi có mô hình khối + trụ (gate 7, §9); thử 2 tay cờ độc lập giữ/thả cột Ø10 trên mô hình thật (cột có bị xoay/lệch khi robot di chuyển không; cột phải tuột ra khỏi rãnh V khi robot lùi); thử mở máng A-trước 20 lần trên mẫu thật (không chạm khối).

## 3. (c) Đuôi máng B xẻ rãnh toàn chiều dài + giằng tay chẻ 2 mảnh + tư thế cất STOW_UP

### 3.1. Đuôi máng B xẻ rãnh toàn chiều dài — sửa N-P0-12 (đuôi máng B gập × Tay 13,13 mm)

**Lỗi (nghiên cứu đường triển khai §2.5, N-P1-11):** đuôi máng B (s=70–123,2) là hộp đặc X 80–200; khi hạ tay từ +66,4° xuống chờ, 2 ray tay (±16) đi qua khe giữa 2 ray — nhưng đuôi đặc không có khe nên ray tay đâm vào đuôi: **Mang B×Tay 13,13 mm** ở elev −13,8° (P8a). Đuôi B là phần duy nhất của máng không có rãnh; 2 ray tay đi đúng vào khoảng X 124–156 mà đuôi đặc chiếm. (Kiểm chứng Lệnh 05 ghi đuôi gập × tay tới 33,00 mm ở TG5 và 22,56 mm ở trạng thái sim tay chờ + máng gập — cùng họ lỗi; hiệu chỉnh §2.6: trạng thái "máng gập + tay chờ" không phải trạng thái thật trong trận, máng chỉ mở một lần rồi giữ mở suốt trận — nhưng đường mở máng một lần đó vẫn phải sạch.)

**Số chốt:** **xẻ rãnh đuôi B toàn chiều dài** (d-full — 3 dải X 80–118 / 130–150 / 162–200, như phần còn lại của B; rãnh X 118–130 / 150–162 kéo dài tới hết đuôi s=123,2). Đã quét: Mang B×Tay **13,13 → 0** (P8b vs P8a). Dải giữa (X 130–150) nằm đúng khoảng trống giữa 2 ray tay nên không chạm. **Giữ nguyên** rãnh (b)+(d-mix) của Lệnh 05 ở phần còn lại của máng A/B (máng A 2 rãnh suốt 81,9 mm; máng B 2 rãnh tới s=70) — Lệnh 06 chỉ **kéo dài** rãnh B tới hết đuôi, không đổi lại các rãnh đã chốt.

### 3.2. Giằng tay chẻ thành 2 mảnh — sửa cặp giằng × máng

**Lỗi (nghiên cứu đường triển khai §2.7 P1-2):** giằng ngang 30 mm nối 2 ray tay (aY −14) đâm vào dải máng giữa (X 130–150) khi hạ tay (D5, elev −9,8°): A×Tay 5,28 + B×Tay 5,03 (giằng aZ −150); A 7,52 (giằng −90); A 6,23 (−60); A 6,71+B 4,10 (−120); B 6,20 (−200). Giằng trên mặt trên tay (aY +14) còn tệ hơn (B×Tay 10,21).

**Số chốt:** **chẻ giằng thành 2 mảnh, mỗi mảnh trên 1 ray** (4×8×80, aZ −150) **hoặc bỏ giằng** (nếu đội xây xác nhận đủ cứng) → **0 cặp** (đã quét, P8f). Nếu đội xây cần độ cứng xoắn, thay bằng giằng chữ U vòng QUA dải máng (chưa quét — phải SAT lại trước khi chốt).

### 3.3. Tư thế cất mới STOW_UP (45°, +66,4°) — sửa N-P0-16 (cốc cất xuyên 2 vách 27,47 mm)

**Lỗi (nghiên cứu đường triển khai §2.2, N-P0-16):** ở tư thế cất mặc định (45°, −59°), cốc Ø60 xuyên **vách trước-trái 27,47 mm** và **vách hông-trái 27,47 mm** (số giải tích trụ–vách; OBB 19,99 mm là số thấp hơn vì hộp bao chéo). Ray tay xuyên cả 2 vách **18,88 mm**. Nguyên nhân: cốc ở cất có tâm (12,6; 12,6; 18) — cốc thò ra ngoài thân (min X/Y −17,5 mm). **R01 cất 297,5×297,5 mm vừa hộp 300, nhưng vừa R01 ≠ không xuyên vách.** Đổi góc cất khác (yaw khác / elev khác, tay vẫn xuống) cũng LOẠI — elev cất phải giữ −59,0° ±0,5° mới vừa R01; đổi elev là vi phạm R01; đổi yaw không đổi được vị trí cốc.

**Số chốt:** **STOW_UP (yaw 45°, elev +66,4°)** — tay LÊN, cốc ở trong thân. STOW_UP: **280×297×655,7 mm**, vừa R01, min X 0, Y −17 (cột cờ), biên 5 mm (Y) / 20 mm (X), **0 cặp** (kể cả yaw 45°→0° ở +66,4° — verifier §7 đã xác nhận yaw ở +66,4° sạch). Chỉ đổi tư thế cất mà không đổi vách thì chưa đủ (Tay×Vách 52 ở R1 vẫn còn); chỉ đổi vách mà không đổi tư thế cất thì chưa đủ (cốc vẫn thò ra ngoài thân, xuyên vách hông) — **phải đổi cả hai** (§3(d) nghiên cứu đường triển khai).

**Đổi trong code:** `buildRobot.ts` (đuôi máng B xẻ rãnh toàn chiều dài; giằng tay chẻ 2 mảnh; tư thế cất mặc định → STOW_UP) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt đuôi/giằng/cất + chú thích; tư thế cất cũ (45°, −59°) ghi rõ "cũ/VOID", không dùng làm số hiện hành) · `RobotViewport.tsx` (tư thế mặc định khi build + đường chuyển cất→chờ theo DR-3: nâng lên +66,4° ở yaw 45°, yaw ở +66,4°, hạ ở yaw 0° — KHÔNG yaw ở −59°: yaw ở −59° → Tay×Vách 57,58 mm) · `docs/che-tao/ban-ve-laser.md` + SVG B09 (máng B xẻ rãnh đuôi) + SVG B13 (giằng chẻ) · `mo-phong-180s.md` (timeline setup: cất STOW_UP, không còn cất −59°).

**Kiểm:** SAT đường P8f\* toàn bộ (D1–D12) 0 cặp; đo lại vị trí cốc ở STOW_UP trên mô hình thật (đặc biệt min Y −17 mm do cột cờ — biên chỉ 5 mm so với R01 300); đo mô-men S2 giữ tay ở STOW_UP (+66,4°) khi rung lắc (xem §9).

## 4. (d) Ổ cắm cờ theo phương án S-D (khuyến nghị) — sửa N-P0-18 (dư lớn nhất, 14,80 mm)

**Lỗi (nghiên cứu đường triển khai §2.4 + nghiên cứu cơ cấu §2.1, N-P0-18):** ổ cắm (Ø14×40) giữ cột cờ tại (140, −188,5, 130–170); cốc khi đặt bóng đi qua đúng vị trí này — **O cam×Coc 14,80 mm** ở D10 (WAIT→FIRE, elev −28,3°). Có mặt trong **mọi** biến thể P8a/b/c/d/e/f — đây là lỗi độc lập với các lỗi khác. Nguyên nhân gốc (b): ổ cắm là khối đặc cố định trên B15; sau khi cờ đã cắm xong (cột nằm trong lỗ cờ trên núi), ổ cắm vẫn nằm nguyên ở (140, −188,5, 130–170) — đúng cung đặt bóng của cốc (cốc hạ từ chờ −19,8° xuống R1 −55°/FIRE −53,7° đi qua Z 130–170 ở Y≈−188).

**Ràng buộc thiết kế (mới, từ tính toán — nghiên cứu cơ cấu §2.1):**
1. **Ổ phải dài ≤35 mm** (Z 115–150): lỗ sâu 45 mm, đáy lỗ Z 115; ổ 40 mm hiện tại (Z 110–150) chạm đáy lỗ 5 mm. Khuyến nghị **ổ 30 mm (Z 120–150)** — đáy ổ cao hơn đáy lỗ 5 mm, vẫn ôm đáy cột 10 mm (cột đáy Z 130).
2. **Bất kỳ chi tiết nào còn ở (X 110–170, Y −188,5, Z >113 mm) sau khi cắm cờ đều bị cốc chạm** — đáy cốc thấp nhất ở Y −188,5 là **Z 118,6 mm** (bảng giải tích §E trong script; số 135,6 mm tính nhẩm trước đây là SAI — đã hiệu chỉnh).

### 4.1. Số chốt — ổ cắm S-D (CHỌN)

| Chi tiết | Sửa thành | Số chốt |
|---|---|---|
| Ống lót cờ (S-D) | Ống lót PETG **Ø14 (ngoài) × Ø10,5 (trong) × 30 mm**, gắn chặt vào chân cột cờ (ép nóng + keo, hoặc 1 vít M2 xuyên) — **thuộc về lá cờ**, không thuộc về robot. Cột cờ 10×10×140 đi qua ống lót; ống lót ôm đáy cột 10 mm (Z 120–130 khi cắm). 2 tay cờ giữ cột bằng rãnh V dẫn lỏng (khe hở 0,5–1 mm) ở Z ~150; ống lót chỉ dẫn hướng + chống nghiêng, không chịu tải chính | Ống **Ø14×30**, Z 120–150 |
| Trình tự cắm (S-D) | Cắm cờ như thường (cột hạ vào lỗ, ống lót chui vào miệng lỗ Ø45 cùng cột — Ø14 trong Ø45 vừa thoải mái); robot lùi → cột tuột khỏi rãnh V (lực ~0 N, rãnh lỏng) → ống lót đi theo cột, nằm trong lỗ/trên đỉnh núi cùng cờ. **Robot không còn gì ở (140, −188,5)** — đường đặt bóng sạch hoàn toàn (G2 = 0 cặp toàn đường P8f) | — |
| Chế tạo ống lót | Ống PETG in 3D (1 chi tiết, ~5 g) hoặc ống nhựa PVC Ø14 cắt ngắn; cột gỗ 10×10; keo epoxy + 1 vít M2. CG-3/CG-4: in 1 chi tiết, không cần laser | 1 chi tiết, ~5 g |

**Bằng chứng SAT:** S-D = **0 cặp — SẠCH** (G2, toàn đường P8f). Đối chứng A0 tái tạo đúng số gốc 14,80 mm trước khi đổi.

### 4.2. ⛔ KHÔNG làm ổ gập về trước — ĐÃ BỊ BÁC BẰNG SAT

| Phương án gập | Hình học sau gập | SAT O cam×Coc | Kết luận |
|---|---|---|---|
| S-A1: gập về trước 90° quanh trục bản lề ở đầu tay (Z 150), ống nằm trên trục | Hộp X 133–147, Y −228,5–−188,5, Z 143–157 | **10,88 mm** (D4, elev −27,9°) | **LOẠI** |
| S-A2: gập về trước, ống treo dưới đường bản lề | Z 136–150 | **10,88 mm** | **LOẠI** |
| S-A3: gập về trước, đường tâm thấp hơn trục 30 mm (cần tay hạ 30 mm) | Z 113–127 | **3,08 mm** (D6, elev −30,4°) | **LOẠI** — còn 3,08 mm; tay hạ 30 mm làm ổ đứng không ôm được cột (cột đáy Z 130) |

**Vì sao gập về trước chết (bài học hình học):** ổ gập quanh trục ở đầu tay (Z 150) — đầu gần của ổ luôn ở Y −188,5 (điểm bản lề không di chuyển). Cốc quét xuống tới Z 118,6 mm ở đúng Y đó. Muốn sạch, đỉnh ổ sau gập phải < ~113 mm ở Y −188,5 — tức đường tâm ổ phải thấp hơn trục bản lề ≥37 mm, khi đó ổ đứng (Z 73–113) không còn ôm được cột (đáy cột Z 130). **Gập về trước là bế tắc hình học, không phải do thiếu lò xo mạnh. KHÔNG làm lại phương án này.**

### 4.3. ⛔ KHÔNG làm ổ tháo rời rơi sàn — BỊ LOẠI (R05)

Ổ tháo rời, rơi xuống sàn sau khi cắm (S-C): **LOẠI — R05**: chi tiết lỏng lẻo trên sân, có thể bị robot khác cán/vướng; Human Player không được nhặt lại cờ/ổ (P04/D03). **KHÔNG làm.**

### 4.4. Rãnh V chỉ dẫn lỏng + kẹp C-clip mềm 0,29 N (dùng cho S-B1/S-B2; S-D không cần kẹp mạnh)

- **Rãnh V trên 2 tay cờ chỉ được là DẪN LỎNG (khe hở 0,5–1 mm), KHÔNG được kẹp lò xo:** lực ngang >0,19 N ở Z~130 đã làm cột lệch 5°; rãnh kẹp sẽ kéo cột khỏi lỗ khi robot lùi (xem dưới).
- **Kẹp C-clip PETG MỀM:** 2 cánh tay, mỗi cánh dài 20 mm, rộng 3 mm, dày 0,8 mm; khe mở 7 mm (hướng −Y, về phía trước — cột thoát ra phía trước khi robot lùi); cột 10×10 chui qua khe (mở rộng khe lên 10 mm khi thoát). Tính lại độc lập (dầm công-xôn, E PETG = 2000 MPa): I = 3×0,8³/12 = 0,128 mm⁴; lực mở mỗi cánh (chuyển vị 1,5 mm) = 3×2000×0,128×1,5/20³ = **0,14 N** → 2 cánh **0,29 N**. Lực giữ khi lái (gia tốc 1 m/s² × cờ 40 g) = 0,04 N; khi phanh 2 m/s² = 0,08 N → **kẹp mềm giữ đủ (0,29 N >> 0,08 N)**.
- **Đối chứng kẹp CỨNG (LOẠI):** cánh 15×10×1,5 mm → lực mở **15,00 N** — sẽ kéo cột khỏi lỗ khi lùi. Kẹp cứng là lỗi thiết kế, không phải "giữ chắc hơn".
- **Cột trong lỗ — lực nhả cho phép:** cột + cờ 40 g (0,39 N); tâm khối cao 85 mm trên đáy lỗ (Z 115); lực ngang tác dụng ở Z~130 (cao hơn đáy lỗ 15 mm). Lực ngang gây lệch 5°: **0,19 N**; lệch 10°: **0,39 N**. Luật cho phép cờ nghiêng tới **45°**; lệch 5–10° vẫn tính điểm, cờ vẫn trong lỗ. Lực nhả kẹp mềm **0,29 N** → cột lệch ~**7,4°**: **CHẤP NHẬN ĐƯỢC**. **Quy tắc thiết kế:** rãnh V chỉ dẫn lỏng; mọi cơ cấu nhả cột phải có lực ngang < ~0,5 N (để cột lệch <10°).

### 4.5. Dự phòng S-B1 (ổ trượt xuống 50 mm) — CHỈ dùng khi S-D bị bác VÀ đo núi xong

**S-B1 — Ổ trượt XUỐNG 50 mm trên ray đứng (Z 60–100):** hộp X 133–147, Y −195,5–−181,5, Z 60–100 → SAT **0 cặp — SẠCH**. Nhưng ổ ở Z 60–100, 128 mm sâu vào chân núi khi đặt bóng — **nhiều khả năng chạm thân tầng 2/3** (núi cao 160 mm, tầng 2 ở Z 50, tầng 3 ở Z 95). **Không dùng khi chưa đo biên dạng núi thật.** Chỉ dùng khi S-D bị bác (BTC không chấp nhận ống lót là một phần của cờ) và sau khi đo biên dạng tầng núi thật xác nhận ổ trượt xuống không chạm núi.

**Dự phòng thứ hai (theo nghiên cứu cơ cấu §2.3): S-B2 — Ổ trượt lui 100 mm** (Y −95,5–−81,5, Z 110–150) → SAT **0 cặp — SẠCH**; ổ ở Z 110–150 (cao hơn tầng núi thấp) nên ít rủi ro núi hơn B1, vẫn cần kiểm tra núi. Cơ cấu: ổ Ø14×30 trên ray trượt (2 rãnh trượt Formex + 2 chốt M3), lò xo kéo (~0,5 N) kéo ổ lui +Y 100 mm ngay khi cột tuột khỏi kẹp C-clip. Nếu S-D bị bác, ưu tiên xem xét S-B2 trước S-B1 (ít rủi ro núi hơn) — đội xây báo Mi na trước khi đổi, KHÔNG tự đổi.

**Rủi ro S-D + cách xử lý:** (1) BTC có thể coi ống lót không phải "lá cờ" — **trình bày cờ KÈM ống lót ở đợt kiểm tra R02** (xem §4.6); nếu bị bác, chuyển sang S-B2/S-B1 (không cần sửa cờ). (2) Ống lót tuột khỏi cột thành chi tiết lỏng → **bắt buộc gắn chặt (keo + vít), thử kéo 5 N không tuột** trước khi thi đấu. (3) Ống lót làm cột nặng thêm ~5 g — không đáng kể (cột + cờ ~40 g, số ước — phải cân thật, xem §9).

### 4.6. Luật V4 áp dụng cho ổ cắm + mọi cơ cấu mới

| Mã | Nội dung (trích ngắn) | Áp dụng ở đây |
|---|---|---|
| **RC04** | "Không được dùng lò xo, dây thun, khí nén hoặc cơ cấu tích trữ năng lượng khác **để bật, phóng Robot lên thanh xà**." | **Cấm lò xo CHỈ áp dụng cho leo (bật robot lên xà).** Lò xo xoắn nhỏ cho ổ/máng/cờ là **HỢP LỆ** — đính chính quan trọng: cách ghi "lò xo bị cấm RC04" trong hồ sơ cũ chỉ đúng trong ngữ cảnh leo. Leo đã HOÃN nên RC04 không chặn bất kỳ lò xo nào trong Lệnh 06. |
| **R05** | Cấm: chi tiết lỏng lẻo có thể bung ra/vướng robot khác; thiết bị khí đóng kín (lò xo khí, máy nén); thủy lực; cạnh sắc; chất lỏng/gel; vũ khí/nhiệt. | Lò xo **cơ khí** (xoắn/kéo) có 2 đầu gắn chặt là hợp lệ; **lò xo khí bị cấm**. Ổ tháo rời rơi xuống sàn = chi tiết lỏng lẻo → **loại** (§4.3). Mọi lò xo phải gắn chặt 2 đầu, có vỏ/bọc chống bung. |
| **R04** | Mọi cơ cấu phải trình bày ở đợt kiểm tra; chỉ cơ cấu đã trình bày mới được thêm/bớt/sửa giữa các trận. | **Mọi cơ cấu mới + ống lót trên cờ đều phải trình bày ở R02**: ổ S-D (ống lót), khối bản lề + trụ, bộ nhân cam S5 (nếu được duyệt — §5.4), lò xo, kẹp C-clip. Kể cả ống lót trên cờ (S-D) — trình bày cùng cờ ở kiểm tra. |
| **R01** | Xuất phát: robot gọn trong 300×300×850 mm. **Lá Cờ đặt sẵn trên Robot KHÔNG tính vào kích thước này.** | Cờ (vải + cột) được miễn R01; **cơ cấu giữ cờ (tay, ray, ổ) KHÔNG được miễn** — vẫn phải gập khi cất (STOW_UP, §3.3). |
| **RE02** | Tối đa 04 động cơ TT + 05 Servo (SG90/MG996R, 180°/360°), 1 mạch ThingBot, 1 tay PS2, pin 2 cell. | S5 là servo trống **duy nhất**. Không được thêm servo thứ 6 cho máng/cờ (xem §5.4). |
| **RE05** | Mọi thay đổi về linh kiện điện tử phải báo BTC phê duyệt. | Dùng S5 (gán chức năng mới cho cổng dự phòng) phải **báo BTC** + đội ý tưởng đồng ý (xem §5.4). |
| **P04 / D03** | Human Player không được chạm Robot khi Robot đang đưa/nhả bóng; Robot chỉ di chuyển sau tín hiệu bắt đầu (10 s khởi động). | **Không tay người trong trận.** Mở cờ/máng/ổ phải do robot tự làm (servo hoặc thụ động bằng chuyển động robot/lò xo). Mở bằng tay lúc setup chỉ được cho trạng thái cất, không cho trạng thái mở trong trận. |
| **§2.3.3** | Cờ do học sinh tự chế; rơi xuống sân thì robot bất kỳ được nhặt/cắm lại; Human Player không được nhặt/gắn lại cờ; cờ phải qua BTC kiểm tra. Lỗ cờ Ø45, sâu 45 mm. Cờ được cắm trước rồi đặt bóng sau, hoặc ngược lại. | Ống lót trên cờ (S-D) là một phần của lá cờ — trình bày cùng cờ ở kiểm tra. Cờ nghiêng tới 45° vẫn được. |

**Đổi trong code:** `buildRobot.ts` (xóa ổ cắm cố định Ø14×40 ở (140, −188,5, 130–170); thêm ống lót Ø14×30 gắn vào cột cờ — thuộc về lá cờ, đi theo cờ khi cắm; rãnh V dẫn lỏng trên 2 tay cờ) · `robotSpec.ts` / `thingbotSpecs.ts` (số chốt ổ S-D + chú thích; ghi rõ ổ gập về trước đã bị bác, ổ tháo rời bị loại) · `docs/che-tao/ban-ve-laser.md` + `docs/che-tao/danh-muc-stl.md` (ống lót PETG Ø14×30 — STL; kẹp C-clip PETG — STL; ray trượt S-B2 — chỉ khi dùng dự phòng) · `docs/che-tao/trinh-tu-lap.md` (trình tự lắp: ống lót gắn chặt vào cột cờ bằng keo + vít M2; thử kéo 5 N).

**Kiểm:** SAT lại sau khi có mô hình ổ S-D + khối bản lề (gate 7, §9) — 0 cặp toàn đường P8f\*; thử cắm cờ + lùi 20 lần trên núi thật (hoặc mô hình núi đúng kích thước lỗ Ø45×45): **20/20** cột đứng trong lỗ, lệch ≤10°, ống lót theo cờ, robot lùi không vướng; thử kéo ống lót khỏi cột (treo tải 5 N, 30 s): không tuột, không nứt; trình bày cờ + ống lót ở kiểm tra R02, inspector chấp nhận ống lót là một phần của cờ.

## 5. (e) Chốt tiếp cận cờ α=13° + thứ tự mở bắt buộc + bộ nhân cam S5 (⚠️ CHỜ QUYẾT ĐỊNH)

### 5.1. Chốt tiếp cận cờ α=13° — phát hiện mới (nghiên cứu cơ cấu §3.1)

**Vấn đề:** cờ không được mở hết xuống α=0° ngay từ đầu — đáy cột khi cắm ở Z=130, thấp hơn mặt núi Z=160 tại điểm chờ (cách lỗ 16 mm, trên cao nguyên đỉnh Z=160). Cột chỉ được hạ xuống Z=130 khi đã ở TRÊN lỗ (Y=−204,5). Đây là cùng họ lỗi với trình tự cắm cờ Lệnh 05 §4 (lái 16 mm TRƯỚC, hạ SAU) — Lệnh 06 bổ sung chốt góc mở cờ trong lúc lái.

**Số chốt:** cờ mở dừng ở **α=13°** (chốt tiếp cận) để **đáy cột ở Z 170,2 mm** (cao hơn đỉnh núi 160 mm, biên 10,2 mm) trong lúc lái tới núi; tới núi mới hạ xuống **α=0°** để cắm. Mở máng khi cờ ở α=13° **sạch** (C7); α=14° chạm 0,28 mm; α=15° chạm 0,68 mm. Chốt tiếp cận là chốt cơ khí bắt lại ở 13° (xem §5.4, nấc 1 của cam).

**Đổi trong code/sim:** thêm trạng thái cờ α=13° (chốt tiếp cận) vào sim + timeline; kiểm tra đáy cột ≥165 mm trong lúc lái tới núi (cùng kiểm tra với bước lái 16 mm ở §6.3); chỉ hạ α=0° khi robot đã tới núi (Y=−204,5, tiếp cận vuông góc — V-29/GL-P1-07).

### 5.2. Thứ tự mở bắt buộc — cờ → máng A → máng B → chốt tiếp cận

**Số chốt (đường P8f\*, nghiên cứu đường triển khai §5.1):**

```
STOW_UP (45°, +66,4°)          cất: tay LÊN, máng gập, cờ gập — 0 cặp, vừa R01
  │  D1: mở cờ (α 90°→13°, chốt tiếp cận bắt lại)   tay lên, máng GẬP — 0 cặp (SẠCH)
  ▼
cờ α=13°, tay lên, máng gập
  │  D2: mở máng A (θ1 90°→−12,5°)   tay lên, cờ α=13° — SẠCH (C7)
  │  D3: mở máng B (φ −180°→+4,5°)   tay lên, cờ α=13° — SẠCH (C7)
  ▼
máng MỞ, cờ α=13°, tay lên (45°, +66,4°)
  │  D4: yaw 45°→0° ở +66,4°    0 cặp
  ▼
máng MỞ, cờ α=13°, tay lên (0°, +66,4°)
  │  D5: hạ tay +66,4°→−19,8°   0 cặp (đuôi B xẻ rãnh + giằng chẻ)
  ▼
WAIT (0°, −19,8°)               0 cặp — tư thế chờ, nhận bóng từ máng
  │  D6: chạy tới núi (vuông góc mép chân núi), lái 16 mm TRƯỚC (đáy cột ≥165)
  │  D7: nhả chốt tiếp cận → cờ hạ 13°→0°, cột hạ vào lỗ (đáy Z 130)
  │  D8: robot lùi, cột tuột khỏi rãnh V → ổ S-D theo cờ / ổ S-B1/S-B2 trượt
  ▼
WAIT (cờ đã cắm, ổ đã xử lý)
  │  D9–D12: đặt bóng R1 → WAIT → R2 → WAIT → FIRE → WAIT
  ▼
hết trận — máng giữ mở suốt trận, không gập lại
```

**Điểm mấu chốt của trình tự:** cờ mở **trước** máng; máng mở **khi tay lên**; **A-trước rồi B** (B-trước kẹt 30,23 mm — B×Cột cờ); yaw **ở +66,4°**; hạ tay **sau khi** yaw xong; cắm cờ **sau khi** tới núi. Bất kỳ đảo thứ tự nào cũng kẹt (đã quét: mở máng ở chờ → B×Tay 34; mở cờ ở chờ → Gia co×Coc 20; mở cờ sau máng → B×Gia co 22,8; yaw ở −59° → Tay×Vách 57,6). Trình tự sim cũ (cờ mở ở 136 s, sau máng) là **không khả thi** — phải đảo lại: **cờ trước, máng sau**.

**Cấm trong trận:** không yaw khi elev ở giữa (−58,5°…+66,4°) (DR-3); không mở máng khi tay ở chờ; không mở cờ khi máng đã mở; không đặt bóng khi ổ cắm chưa xử lý; không nhả chốt tiếp cận (hạ cờ cắm) khi chưa tới núi.

### 5.3. Cơ cấu mở cờ + mở máng — so sánh phương án (nghiên cứu cơ cấu §3.2–§3.3)

Cờ và máng **KHÔNG có servo**. Cả hai đều phải gập khi cất (R01) và mở TRONG trận (sau tín hiệu bắt đầu) — không thể mở bằng tay lúc setup. Mở bằng tay chỉ được cho trạng thái cất.

**Cờ:**

| # | Phương án | Mô-men / lực cần | Kết luận |
|---|---|---|---|
| F-1 | **S5 lái TRỰC TIẾP tay cờ qua tay đòn** | Cần **0,85 kg·cm** (2 tay 15 g ở r=8,9 cm + cờ 40 g ở r=17,85 cm, khi cờ ngang); SG90 làm việc ~40% stall = **0,72 kg·cm** | **THIẾU 18% — KHÔNG DÙNG.** Chỉ được nếu tay đòn tỉ lệ ≥1,2× hoặc đổi S5 thành MG996R. |
| **F-2** | **S5 làm BỘ NHÂN CAM — chỉ kéo chốt nhả; lò xo xoắn mở cờ** | S5 chỉ cần **~0,03 kg·cm** (kéo 4 chốt, mỗi chốt ~1 N ở tay đòn cam 10 mm) — SG90 dư thừa (0,72). Lò xo xoắn cần **≥1,28 kg·cm** (mô-men trọng lực 0,85 × hệ số an toàn 1,5) | **KHUYẾN NGHỊ CHÍNH — nhưng CHƯA ĐƯỢC DUYỆT (xem §5.4)** |
| F-3 | **Thụ động: lò xo + chốt, chốt nhả bằng chuyển động tay (S2) hoặc tháp (S1)** | Lò xo như F-2 (≥1,28 kg·cm); cần gạt chỉ cần lực ~0,5 N | **DỰ PHÒNG** — tiết kiệm S5, nhưng thời điểm mở phụ thuộc vào chuyển động tay (khó chỉnh thời gian chính xác; tay đang bận giữ cốc; cần gạt có thể vấp nhầm khi rung lắc). Chỉ dùng nếu đội ý tưởng KHÔNG cho dùng S5. |
| F-4 | Đối trọng (quả nặng kéo cờ mở khi chốt nhả) | Đối trọng ~50 g ở tay đòn 100 mm → 0,5 kg·cm | **LOẠI** — nặng, cồng kềnh, mô-men thay đổi theo góc; lò xo xoắn gọn và đều hơn. |
| F-5 | Tay robot (S2) đẩy cờ mở | Tay đẩy được về lý thuyết (Gia co×Tay 14,55 mm ở elev ~4,3°) | **LOẠI** — nghiên cứu đường đi đã bác: SAT đo xuyên, không phải tiếp xúc đẩy; cần mặt cam + chốt giữ mở; tay đang bận giữ cốc; không chắc chắn, khó kiểm chứng. |

**Tính lại độc lập (cờ):** 2 tay Formex 10 mm (12×6×178,5, mỗi tay ~7,7 g, r=8,9 cm) + cờ (cột gỗ 10×10×140 ~8,4 g + vải ~15 g + ống lót ~5 g ≈ 40 g, r=17,85 cm) → mô-men trọng lực cực đại (cờ ngang) = 2×0,0077×8,9 + 0,040×17,85 = **0,85 kg·cm**. Lò xo xoắn cần ≥0,85×1,5 = **1,28 kg·cm** (dây thép lò xo Ø1,0–1,2 mm, cuộn Ø12 mm, ~6–8 vòng — chọn sau khi cân cờ thật). Lò xo giữ cờ ở cửa mở (chốt chặn α=0°/13°) — trọng lực giữ cờ tựa vào chốt chặn khi mở ngang (ổn định, không cần mô-men giữ thêm).

**Máng:**

| # | Phương án | Mô-men / lực cần | Kết luận |
|---|---|---|---|
| **C-1** | **Lò xo xoắn + chốt; chốt nhả bằng cam S5 (theo thứ tự)** | Lò xo A **0,5 kg·cm** để khởi động (đẩy qua điểm cân bằng; trọng lực làm tiếp — mô-men giữ A ngang là 1,49 kg·cm nhưng lò xo không cần giữ, chỉ cần khởi động); lò xo B **0,3 kg·cm** (giữ B ngang 0,51 kg·cm). Chốt nhả ~1 N/chốt (S5 kéo qua cam). | **KHUYẾN NGHỊ CHÍNH** (cùng bộ nhân cam với cờ — 1 servo cho cả 3 chốt). **Liên động cơ khí bắt buộc:** chốt B bị chặn bởi vị trí gập của A (vấu trên A che chốt B cho tới khi A mở hết) — dù cam có nhả sai thứ tự, B vẫn không mở trước A. |
| C-2 | Trọng lực + chốt (máng rơi mở khi chốt nhả; lò xo nhỏ chỉ tạo lệch ban đầu) | Lò xo lệch ~0,1 kg·cm; trọng lực mở máng sau khi qua điểm cân bằng | **CHẤP NHẬN ĐƯỢC nhưng kém tin cậy hơn C-1** — máng gập đúng 90° là cân bằng; chỉ cần ma sát bản lề lớn hơn lệch ban đầu là máng không mở. Dùng làm dự phòng nếu lò xo A/B khó mua. **Bắt buộc** có lò xo lệch (không dựa vào rung lắc). |
| C-3 | Servo nhỏ cho máng | Servo riêng | **LOẠI** — cần servo thứ 6, vi phạm RE02 (tối đa 5 servo). |
| C-4 | Mở máng bằng tay lúc setup, giữ mở bằng chốt | — | **LOẠI — vi phạm R01**: máng mở thò ra Y −122 mm (ngoài hộp 300 mm). Máng phải gập khi cất, mở trong trận. |

**Tính lại độc lập (máng):** máng A Formex 10 mm ~70 g (3 dải + 2 vách hông, r=4,1 cm) + máng B + bóng (70 g + 5 bóng×2,7 g = 84 g, r=14,3 cm từ bản lề A) → mô-men giữ A ngang = 0,070×4,1 + 0,084×14,3 = **1,49 kg·cm**; mô-men giữ B ngang (quanh bản lề A–B) = 0,084×6,16 = **0,51 kg·cm**. **Lưu ý:** lò xo chỉ cần mô-men **khởi động** (~0,5/0,3 kg·cm) — đẩy máng qua điểm cân bằng (gập 90°), trọng lực kéo máng xuống cửa mở; **giảm chấn** (đệm cao su ở cửa mở) hấp thụ va đập khi máng rơi vào vị trí mở (không dùng lò xo hãm mạnh — sẽ giữ máng không mở hết). **Bóng trong máng khi mở:** máng chứa ~5 bóng bàn (13,5 g) khi mở — bóng lăn xuống khi máng mở (đó là chức năng: bóng lăn từ máng vào cốc). Lò xo tính đã gồm 5 bóng. Khi thử, nạp đủ 5 bóng vào máng rồi mở (xem §9).

**Tất cả khối lượng trên là số ƯỚC, chưa đo — phải cân thật trước khi chốt lò xo** (cờ 40 g, máng 70 g, bóng 2,7 g — xem §9). Lò xo xoắn mua sẵn có sai số ±20% lực — thử thật mới chốt được mã lò xo.

### 5.4. ⚠️ QUYẾT ĐỊNH S5 ĐANG CHỜ ÔNG CHỦ — GHI RÕ, KHÔNG TỰ CHỐT

**Bộ nhân cam S5 (thiết kế khuyến nghị — F-2 + C-1):**
- **Cấu tạo:** S5 (SG90, đã có sẵn là servo dự phòng) gắn trên sàn (deck) gần bản lề cờ; đĩa cam Ø40 mm PETG cắt laser, gắn trực tiếp lên tay servo (hoặc qua tay đòn ngắn); 4 chốt nhả (thép Ø3, trong ống dẫn, lò xo nhỏ đẩy chốt vào vị trí khóa), mỗi chốt có cần gạt tỳ lên biên dạng cam.
- **Thứ tự cam (quay 0°→120°, mỗi nấc 30°):**
  1. **30° — nhả chốt cờ:** lò xo xoắn cờ mở cờ 90°→13° (chốt tiếp cận bắt lại ở 13°; đáy cột Z 170,2 mm).
  2. **60° — nhả chốt máng A:** lò xo A mở A (−12,5°); bóng bắt đầu lăn.
  3. **90° — nhả chốt máng B:** lò xo B mở B (+4,5°); liên động cơ khí (vấu trên A) là dự phòng nếu cam nhả sớm.
  4. **120° — nhả chốt tiếp cận (lúc đã tới núi):** cờ hạ 13°→0° (trọng lực + lò xo), cột hạ vào lỗ (đáy Z 130).
- **Mô-men S5:** mỗi chốt ~1 N ở tay đòn cam 10 mm → 0,01 kg·cm/chốt; 4 chốt không kéo cùng lúc (cam nhả tuần tự) → mô-men S5 tối đa ~**0,03 kg·cm** (<< 0,72 kg·cm làm việc của SG90). **SG90 dư thừa.**
- **Điều khiển:** code ThingBot (đã có sẵn điều khiển S1–S4) thêm 1 nút PS2 "mở cờ/máng" → quay cam theo nấc, mỗi nấc dừng ~1 s (tổng ~3 s, khớp timeline: cờ 0–2 s, máng 2–5 s). Nấc 4 (hạ cờ cắm) là nút riêng (chỉ bấm khi robot đã tới núi, vuông góc mép chân núi — V-29/GL-P1-07).
- **Chế tạo:** đĩa cam PETG 3 mm cắt laser (1 chi tiết); 4 chốt thép Ø3 + ống dẫn PETG in 3D; 4 lò xo chốt nhỏ (lò xo bút bi cắt ngắn cũng được — ghi rõ nguồn mua); giá đỡ S5 Formex 10 mm. CG-3 (laser đĩa cam + giá đỡ), CG-4 (in ống dẫn + đế lò xo), CG-5 (BOM: SG90 đã có sẵn; lò xo xoắn ×3 + lò xo kéo ×1 + chốt Ø3 ×4 — giá "chưa có giá", mua ở cửa hàng vật tư).

**⛔ TRẠNG THÁI QUYẾT ĐỊNH — ĐỌC KỸ TRƯỚC KHI LÀM:**
- **S5 làm bộ nhân cam 4 nấc (chỉ kéo chốt nhả, ~0,03 kg·cm) là phương án KHUYẾN NGHỊ nhưng CHƯA được duyệt.** Dùng S5 là thay đổi thiết kế cần **đội ý tưởng đồng ý + báo BTC theo RE05** (gán chức năng mới cho cổng dự phòng) và trình bày ở R02 (R04). Nghiên cứu KHÔNG tự chốt thay — quyết định cuối thuộc về ông chủ/đội ý tưởng.
- **Đội xây PHẦN KHÔNG PHỤ THUỘC S5 trước (§1–§4, §6); đĩa cam + gá S5 + trình tự cam trong sim GHI RÕ LÀ CHỜ QUYẾT ĐỊNH — KHÔNG chế tạo đĩa cam khi chưa có xác nhận của Mi na.**
- **Nếu ông chủ không duyệt S5, phần cam sẽ nghiên cứu lại** (dự phòng F-3 thụ động: chốt cờ nhả bằng cần gạt do tay S2 vấp khi hạ từ +66,4° xuống; chốt máng A nhả bằng cờ mở; chốt B nhả bằng A mở qua liên động cơ khí — thời điểm mở phụ thuộc vào chuyển động tay, phải thử 20 lần mới biết tin cậy hay không).
- **S5 lái trực tiếp cờ (F-1) BỊ THIẾU mô-men 0,85 > 0,72 kg·cm — KHÔNG dùng phương án này**, dù S5 có được duyệt hay không.
- Lưu ý: leo đã HOÃN nhưng tời leo dùng M4 (không phải servo), nên S5 nhiều khả năng không cần cho leo; tuy nhiên quyết định cuối thuộc về ông chủ/đội ý tưởng.

**Lò xo KHÔNG phụ thuộc S5:** lò xo xoắn cờ (≥1,28 kg·cm) + lò xo máng A (0,5 kg·cm) + lò xo máng B (0,3 kg·cm) + giảm chấn cao su ở cửa mở máng là phần KHÔNG phụ thuộc S5 — đội xây được làm trước (chọn lò xo sau khi cân thật, xem §9). Chốt nhả + cam mới là phần chờ quyết định.

## 6. (f) Hoàn thành các mục còn dang dở của Lệnh 05 (kiểm chứng Lệnh 05 §6 — CHƯA làm hoặc làm một nửa)

### 6.1. R2 elev −39,0° (rơi vật lý +3,3 mm)

**Lỗi (P1-4 mang từ Lệnh 04, kiểm chứng Lệnh 05 §6):** R2 ở −40,0° đang rơi **ÂM −1,5 mm** — cốc thấp hơn tâm bóng đích 1,5 mm, bóng không thể rơi vào rãnh mà phải "nhấc lên". Định nghĩa đúng (chốt từ Lệnh 05 §3): rơi vật lý = (tâm cốc Z + 5,5) − (tâm bóng đích Z). R1 thật **11,8 mm** (biên 2,0 mm, giới hạn 13,8); R2 ở **−39,0°** → tâm cốc Z 97,75 → rơi **+3,3 mm** (biên dưới +3,3 / trên +17,5, giới hạn 20,8); tâm cốc lệch Y 12 mm sau đích — bóng vẫn rơi vào rãnh dài, không sao.

**Làm:** sửa góc R2 **−40,0° → −39,0°** trong sim (`RobotViewport.tsx:120,131` vẫn −40,0°) + mọi chỗ còn ghi −40,0° làm số hiện hành; sim phải **hiển thị rơi vật lý** (không phải chênh tâm) ở tab kiểm tra; kiểm tra lại trong sim: bóng rơi vào rãnh R2, không chạm gờ, không nảy ra (chạy thử đặt R2 10 lần trong sim tương tác). Giới hạn 13,8 / 20,8 mm **giữ nguyên** cho tới khi đo hệ số nảy e xong (D-1, §9). **Sửa luôn** `thingbotSpecs.ts:501` ghi sai sự thật (N-P1-13): "audit mở rộng 0 cặp ở tư thế MỞ danh nghĩa VÀ ở vị trí trung gian… R2 đổi −40,0° → −39,0°" — thật: audit = 18 cặp trung gian; sim R2 vẫn −40,0°. Ghi chú này phải sửa trước khi giao hồ sơ cho bất kỳ ai.

### 6.2. WAIT_POINT Z=205,5 (vị trí nghỉ thật của bóng trong cốc)

**Lỗi (P2-6 mang từ Lệnh 04, kiểm chứng Lệnh 05 §6):** `RobotViewport.tsx:105` vẫn `WAIT_POINT = (0, 200, -328.5)` — bóng trong sim vẫn chìm 5,5 mm qua đáy cốc ở chặng `pick`/`carry`/`place` vì `WAIT_POINT` = tâm cốc thay vì vị trí nghỉ thật.

**Làm:** sửa `WAIT_POINT` về vị trí nghỉ thật, **tâm cốc + 5,5 mm Z** (Z=205,5); sim hiển thị rơi vật lý (§6.1). Kiểm: bóng trong sim không chìm qua đáy cốc ở chặng pick/carry/place.

### 6.3. Lái 16 mm TRƯỚC khi cắm cờ (cột giữ cao, đáy ≥165) vào sim

**Lỗi (P1-8 mang từ Lệnh 03, kiểm chứng Lệnh 05 §6):** cắm cờ cần robot tiến thêm 16 mm — bước lái không có trong sim/timeline (mang từ Lệnh 03). Sim vẫn lerp cờ thẳng tới lỗ (Y=−204,5) mà robot không lái (`RobotViewport.tsx` ~984–994); timeline Lượt 4 trong `mo-phong-180s.md` chưa +2 s; không có kiểm tra đáy cột–mặt núi.

**Hình học (đã tính lại, Lệnh 05 §4):** ổ cờ / cốc chờ ở Y=−188,5; lỗ cờ ở Y=−204,5 → **lệch 16 mm**. Cột cờ Ø10 trong lỗ Ø45 → khe hở 17,5 mm/bên; lái 16 mm vừa trong khe (biên 1,5 mm) — **nếu cột đã ở trong lỗ**. Đáy cột khi cắm Z=130; miệng lỗ Z=160; đáy lỗ Z=130 (CAD sâu 30) hoặc Z=115 (luật sâu 45 — mâu thuẫn 15 mm, xem V29-2). **Trình tự hiện tại KHÔNG THỂ:** đáy cột Z=130 **thấp hơn mặt núi 30 mm** → cột KHÔNG THỂ ở Y=−188,5 với đáy Z=130 khi robot đã tới sát núi (cột sẽ cắm vào núi). Cột chỉ được hạ xuống Z=130 khi đã ở TRÊN lỗ (Y=−204,5).

**Làm (trình tự bắt buộc):**
1. Cốc giữ cột **CAO (đáy cột ≥165 mm**, tức cao hơn mặt núi 160 ít nhất 5 mm) trong suốt lúc tiếp cận + lái.
2. Robot **lái tiến 16 mm** (từ vị trí chờ tới vị trí cắm), tốc độ chậm, thẳng (vuông góc mép chân núi — xem V29-3). Thời gian: **~2 s** ở tốc độ thấp (16 mm, không vội).
3. Tay hạ cột thẳng xuống lỗ (đáy tới Z=130), cốc mở, tay rút.
4. Thêm bước lái 16 mm vào timeline sim (robot di chuyển +2 s, cột giữ cao) + **kiểm tra va chạm đáy cột–mặt núi** (đáy cột ≥165 trong lúc lái; chỉ hạ xuống 130 khi Y=−204,5) + cập nhật vị trí robot trên sân (tọa độ sân đổi 16 mm) + cập nhật timeline Lượt 4 (+2 s) trong `mo-phong-180s.md`. Hiện sim không có bước này và không kiểm tra cao độ cột so với mặt núi — **thiếu kiểm tra địa hình**.

**Ảnh hưởng R01: KHÔNG.** R01 đo bao robot trong hệ robot — lái xe không đổi bao robot. **Ảnh hưởng timeline:** +2 s trong Lượt 4 (120–160 s: 2 xanh R2 + cờ) — Lượt 4 hiện có slack (2 bóng R2 ~20 s + cờ ~10 s); +2 s vừa.

**Kiểm thật (chưa đo — phải đo thật):** độ thẳng khi lái 16 mm — lái robot tiến 16 mm trên sàn phẳng, đo lệch ngang (thước) — tiêu chí **lệch ngang ≤1,5 mm** (biên khe hở cột–lỗ) và sai số góc lái ≤5°; độ cao đáy cột khi giữ cao — tiêu chí **đáy ≥165 mm**; thời gian lái 16 mm — bấm giờ 3 lần, ghi số thật (dự kiến ~2 s), cộng vào timeline Lượt 4.

### 6.4. beltRatioM3=1,25 nối vào code (không hardcode 13,96 rad/s nữa)

**Lỗi (K-B2/T8 mang từ Lệnh 03/04, kiểm chứng Lệnh 05 §6):** `thingbotSpecs.ts:100` đã có `beltRatioM3: 1.25` (tham số) + chú thích `:89–111`. Nhưng **không nơi nào trong `src/` dùng `beltRatioM3`** (grep chỉ thấy 1 chỗ khai báo — N-P1-16); sim vẫn hardcode `screwSpeed = 13.96` rad/s (= 133,3 rpm — đúng ngưỡng, chưa phải số đo). Bench B-1..B-5 chưa làm; lá T8 vẫn 0,5 mm (đúng — chỉ đổi khi bench chứng minh cần).

**Tính lại (Lệnh 05 §5):** nâng 300 mm, bước vít 45 mm → **6,67 vòng/bóng**. Tiêu chí ≤3 s/bóng → vít ≥ 6,67/3×60 = **133,3 rpm**. Động cơ TT không tải 200 rpm; có tải ước 120–160 rpm (60–80%). **Nếu đai 1:1:** vít 120 rpm → **3,33 s/bóng (TRƯỢT)**; vít 160 rpm → 2,50 s/bóng (đạt). Đầu dưới của khoảng ước TRƯỢT — không thể chốt "đạt" bằng ước. **Tỉ số dây đai M3 (động cơ → vít) còn là "CHƯA ĐO — phải đo thật"** (`thingbotSpecs.ts:292`).

**Làm:** nối `beltRatioM3` vào tính tốc độ vít trong code (tốc độ vít = tốc độ động cơ × tỉ số đai; bỏ hardcode 13,96 rad/s); đặt mục tiêu **1,25:1** → vít 150 rpm ở tải 120 rpm (**2,67 s/bóng**), còn biên 12% trên tiêu chí; ở tải 160 rpm → 200 rpm (2,00 s/bóng). Mô-men vít giảm 1/1,25 = 0,8× — tải vít chỉ là ma sát + nâng ~6 bóng × 2,7 g ≈ 16 g, mô-men cần rất nhỏ so với TT stall 0,8 kg·cm → đủ. **Không thêm động cơ, không thêm tiền** (puli in 3D); chỉnh được chính xác theo số đo bench. Luật: tối đa 4 động cơ TT + 5 servo — vít tải + con lăn hút CHUNG 1 động cơ M3 qua dây đai B23 — đổi tỉ số đai KHÔNG thêm động cơ, không vi phạm.

**Đồng bộ con lăn – vít (rủi ro duy nhất):** M3 chung đai cho con lăn hút + vít tải. Nếu vít nhanh lên 1,25× so với con lăn, vít lấy bóng nhanh hơn con lăn cấp → vít chạy khô (không bóng ở cửa vào) — **an toàn** (không kẹt, chỉ chờ). Ngược lại (vít chậm hơn con lăn) mới gây ùn bóng ở cửa vào → kẹt (R-B1). Vì vậy **tăng tốc vít là chiều an toàn**; không được giảm tốc vít. Sau khi đổi tỉ số, chạy K-B2 đủ 10 bóng để xác nhận không ùn ở cửa vào (B-5, §9).

**Thời gian trận:** 10 bóng cam + 4 bóng xanh = 14 bóng cần nâng. Ở 2,67 s/bóng → **37,4 s**; ở 3,33 s/bóng → 46,6 s. Lượt 1 (0–40 s) cần 5 bóng cam → 13,4 s (ở 2,67 s) — vừa.

**Bench (K-B2 + T8) — cụm bench:** vít tải + ống B04 (kèm lá T8) + con lăn hút + động cơ M3 + dây đai B23 — lắp trên khung tạm (không cần robot hoàn chỉnh). Bóng Ø40 thật (10 quả cam + 4 quả xanh, đúng bóng thi đấu). Xem bảng B-1..B-6 ở §9.

**Dự phòng (chỉ khi bench chứng minh cần — theo thứ tự):** P-2. Lá T8 mỏng hơn (**0,5 → 0,3 mm**); P-3. Bớt lá T8 (13 → 9 lá, khoảng cách ~33 mm; tụt tối đa ~33 mm < 45 mm trên lý thuyết); P-4. Đổi động cơ TT nhanh hơn — **KHÔNG chọn** (mua thêm, chưa có giá; đai rẻ và đủ); P-5. Tăng áp / đổi pin — **CẤM** (pin đúng 2×18650 theo luật, áp ra mạch ThingBot cố định).

### 6.5. Roll test ±10 mm (M-2) + bench lệch ngang (M-1) TRƯỚC KHI CẮT

**Lỗi (kiểm chứng Lệnh 05 §6):** `scripts/chute-roll-test.mjs:81` vẫn `lateralOffsetMm: (rand()*2-1)*3` (±3 mm); không có lần chạy ±10 nào. M-1 (bench lệch ngang) cũng chưa có số. Handoff máng–cốc giữ nguyên góc/vị trí đầu máng (Lệnh 05 §2) — bóng lăn trên dải giữa 20 mm thay vì tấm rộng 120 mm — bóng Ø40 lăn trên dải 20 mm thì điểm tiếp xúc đáy bóng phải nằm trong X 130–150, tức **tâm bóng lệch ngang ≤±10 mm**. Monte Carlo của roll test chỉ thử lệch ngang **±3 mm** — chưa ai thử ±10 mm.

**Làm:**
- **M-1:** lệch ngang bóng ở cửa ra khay — cụm khay + máng A thật (hoặc mô hình in 3D tỉ lệ 1:1 đoạn khay–máng A); thả 10 bóng Ø40 thật từ khay, quay video từ trên xuống, đo X tâm bóng khi vào đầu máng A (thước kẹp / đo trên ảnh có vạch chuẩn). Tiêu chí: max |lệch| ≤ **10 mm** (biên dải giữa); mục tiêu ≤5 mm. Nếu >10 mm → bắt buộc thêm phễu ra khay (2 tấm dẫn chéo, thu hẹp **44 → 24 mm** trên ~40 mm hành trình) trước khi cắt máng; nếu ≤5 mm → cắt máng theo (d-mix) luôn.
- **M-2:** sửa `scripts/chute-roll-test.mjs`: `lateralOffsetMm` = **±10**; chạy **10 lần danh nghĩa + 50 lần Monte Carlo**. Tiêu chí: **10/10 vào cốc, 0 kẹt, 0 rơi ở ±10 mm** (giữ nguyên tiêu chí Lệnh 04). Nếu trượt ở ±10 thì thu hẹp dung sai lệch ngang (phễu) xuống ±5 và thử lại.
- **M-3:** mở máng + tay bằng tay trên cụm thật (sau khi cắt) — lắp máng đã xẻ + ray đã rút lên khung thật (chưa cần điện); mở máng ra mặt trước, đưa tay tới điểm chờ bằng tay; kiểm tra bằng mắt + thước lá 0,5 mm lùa qua khe. Tiêu chí: **0 chạm ở mọi vị trí trung gian** (không chỉ tư thế cuối); khe hở tay–ray **≥2 mm** ở vị trí gần nhất.
- **M-4:** sai số elev tay S2 — lắp tay + servo S2 thật; đặt elev −19,8° bằng code, đo góc thật bằng thước đo góc điện tử / app đo góc điện thoại (3 lần). Tiêu chí: |sai số| ≤ **2°** (giả định của bảng độ nhạy §1.1 Lệnh 05). Nếu >2° thì bảng độ nhạy không còn đúng → tính lại rãnh B / đỉnh ray với sai số thật.

**Bài học từ kiểm chứng Lệnh 04 (KHÔNG lặp lại):** Lệnh 04 doc ghi "Monte Carlo 50 lần … 50/50" nhưng script giao trong repo chỉ chạy 10 lần, nhiễu hẹp hơn — kết luận đúng nhưng bằng chứng trong repo thiếu. **Lệnh 06: script M-2 phải CHẠY THẬT 10 lần danh nghĩa + 50 lần Monte Carlo với `lateralOffsetMm` = ±10 rồi mới ghi kết quả vào doc; không ghi số MC nào chưa chạy.**

## 7. (g) Đồng bộ hồ sơ chế tạo với số mới — sửa mọi chỗ còn ghi số cũ

Rà soát toàn bộ `src/` + `docs/` + `docs/che-tao/` bằng grep, sửa mọi chỗ còn sót (không chỉ file liệt kê dưới đây — kiểm chứng Lệnh 05 §6 cho thấy Lệnh 05 đồng bộ một phần; **Lệnh 06 yêu cầu xác minh lại bằng grep, không tin mù tuyên bố "đã sửa"**):

| Số cũ (sai) | Số mới (đúng) | Ghi chú |
|---|---|---|
| Vách trước B02 tấm đặc + khe X 76–204 × Z 245–306 | **Khung frame85**: 2 vách hông X 0–76/204–280 + dải dưới Z 15–85 (tốt nhất ≤70); không còn khe | Xem §1 |
| Ray B15 tấm 60×105, đỉnh Z=245 + thanh ngang + gá gắn vách | **2 ray hẹp 12 mm (X 84–96/184–196) + khối bản lề Z 140–153 + trụ Z 0–140, gắn trụ từ đáy; KHÔNG thanh ngang** | Xem §2 |
| Đuôi máng B hộp đặc (s=70–123,2) | **Xẻ rãnh toàn chiều dài** (3 dải X 80–118/130–150/162–200) | Xem §3.1 |
| Giằng tay thanh ngang 30 mm (aY −14) | **Chẻ thành 2 mảnh** (4×8×80, aZ −150) hoặc bỏ giằng | Xem §3.2 |
| Tư thế cất (45°, −59°) | **STOW_UP (45°, +66,4°)**, 280×297×655,7 mm | Xem §3.3 |
| Ổ cắm cố định Ø14×40 ở (140, −188,5, 130–170) | **Ống lót S-D Ø14×30** gắn chặt vào cột cờ, thuộc về lá cờ (Z 120–150) | Xem §4 |
| `thingbotSpecs.ts:501` ghi "audit mở rộng 0 cặp … ở vị trí trung gian" + "R2 đổi −40,0° → −39,0°" | **Sửa ghi chú sai sự thật** (N-P1-13): audit = 18 cặp trung gian (Lệnh 05); R2 đổi thật ở §6.1 | Phải sửa trước khi giao hồ sơ |
| `ban-ve-laser.md:37,44,74` vẫn "B15 tấm 60×180 (theo code)"; SVG B02/B09/B15 chưa vẽ lại; `danh-muc-stl.md:25` vẫn B15 60×180 | Vẽ lại SVG B02 (khung) / B09 (máng B xẻ đuôi) / B15 (ray hẹp + khối + trụ) + cập nhật `ban-ve-laser.md` + `danh-muc-stl.md` (ống lót, kẹp C-clip) | N-P1-17, kiểm chứng Lệnh 05 §6 |
| `mo-phong-180s.md` chưa +2 s lái, chưa đổi R2 | Timeline Lượt 4 **+2 s** lái 16 mm; R2 **−39,0°**; trình tự mới cờ→máng A→máng B→chốt tiếp cận; STOW_UP | Xem §5.2, §6.1, §6.3 |
| `bang-r01.md:59` còn "thả rơi 6,3 mm" | Rơi thật **11,8 mm** (biên 2,0 mm); R2 **+3,3 mm** ở −39,0° | Xem §6.1 |
| `DeliverablesModal.tsx` không render `intermediatePairs` — modal hiện "0 cặp xuyên [CHƯA ĐẠT]" mà không cho biết lý do | Hiển thị `intermediatePairs` (N-P1-15) — người đọc phải thấy lý do | Kiểm chứng Lệnh 05 §7 |
| Góc R2 **−40,0°** | **−39,0°** | Xem §6.1 |
| `WAIT_POINT` Z=200 | **Z=205,5** (tâm cốc + 5,5) | Xem §6.2 |
| Sim hardcode `screwSpeed = 13.96` rad/s | Nối **`beltRatioM3=1,25`** vào tính tốc độ vít | Xem §6.4 |
| Tâm bóng R1/R2/R3 **35/115/150** (brief §C.3) | **25/100/130** (đáy rãnh 5/80/110 + 20) — chỉ sửa code/docs, KHÔNG sửa brief | Xem §7.1 |

**Kiểm:** grep toàn `src/` + `docs/`: không còn "301,2" / "0,48 mm" / "−1,01 mm" / "24°–156°" / "35/115/150" / "6,3 mm" (làm rơi thật) / "B15 tấm 60×180" / "khe Z 245–306" làm số hiện hành (chỉ còn trong ghi chú lịch sử ghi rõ "Lệnh 03/04/05 ghi sai…"). Cập nhật bảng R01 (STOW_UP 280×297×655,7) + bảng đặt bóng (góc R2 mới −39,0°) + timeline Lượt 4 (+2 s lái) sau khi xác minh.

### 7.1. MÂU THUẪN BRIEF §C.3 — ghi nhận trong lệnh 06, TUYỆT ĐỐI KHÔNG sửa lén file brief

**Mâu thuẫn (mang từ Lệnh 05 §7):** brief §C.3 tính tâm bóng = cao **gờ** (rimZ) + 20 mm: R1: 15+20=**35**; R2: 95+20=**115**; R3: 130+20=**150**. Số đúng theo CAD TiFa (`thingbotSpecs.ts:360`: "đáy R1/R2/R3 = 5/80/110 mm; tâm bóng 25/100/130 mm"): tâm bóng = **đáy + 20 mm** → R1 **25**, R2 **100**, R3 **130**. Brief sai **10 mm (R1), 15 mm (R2), 20 mm (R3)** — **brief phải sửa, không phải code** (code dùng 25/100/130 là đúng).

**Lệnh này chỉ GHI NHẬN mâu thuẫn. TUYỆT ĐỐI KHÔNG sửa lén file brief `concepts_3_mau.md` — cả bản master trong `research_notes/fanroc-robot-design/` lẫn bản copy trong repo `~/workspace/fanroc-bot2/docs/` — việc sửa brief do Mi na quyết sau duyệt.** Mọi số trong code/docs Lệnh 06 dùng tâm bóng **25/100/130** (xem §6.1, §7).

## 8. Tiêu chí đạt cho từng mục + cổng CG-1..CG-8

| Mục | Tiêu chí đạt | CG qua / chưa qua |
|---|---|---|
| §1 (a) Vách khung frame85 | SAT đường P8f\* tư thế đặt bóng R1/R2/FIRE **0 cặp** (danh nghĩa + dung sai ±2°/±1°) + thử hạ tay qua khung bằng tay 0 chạm | CG-1 ✓; CG-2 ✗ (Z cạnh dưới tay ở R1 chưa đo); CG-3 ✗ (chưa có DXF/SVG khung vách + tọa độ lỗ M3); CG-6 ✗ (cần trình tự lắp khung mới); CG-8 ✗ (cần SAT 0 cặp sau sửa + bảng R01 STOW_UP) |
| §2 (b) Giá cờ ray hẹp + khối Z 140–153 + trụ | SAT 0 cặp (C5a/G1/G2) + thử 2 tay độc lập giữ/thả cột 20 lần + võng trụ ≤1 mm | CG-1 ✓; CG-2 ✗ (võng trụ chưa đo); CG-3 ✗ (chưa có DXF khối/trụ); CG-4 ✗ (chưa có STL khối bản lề); CG-6 ✗ (chưa có trình tự lắp trụ→khối→tay cờ); CG-8 ✗ (cần SAT lại + thử thật) |
| §3 (c) Đuôi B xẻ rãnh + giằng chẻ + STOW_UP | SAT toàn đường P8f\* 0 cặp + vị trí cốc STOW_UP đo thật (min Y −17, biên 5 mm) + mô-men S2 giữ STOW_UP khi rung lắc | CG-1 ✓; CG-2 ✗ (mô-men S2 ở STOW_UP chưa đo); CG-3 ✗ (chưa có SVG B09/B13 mới); CG-6 ✗ (cần trình tự lắp mới); CG-8 ✗ (cần SAT 0 cặp + R01 STOW_UP) |
| §4 (d) Ổ cắm S-D | SAT G2 0 cặp + thử cắm cờ + lùi **20/20** (cột đứng, lệch ≤10°, ống theo cờ) + thử kéo ống 5 N không tuột + R02 chấp nhận ống lót là một phần của cờ | CG-1 ✗ (chờ xác nhận R02 cho S-D); CG-2 ✗ (chưa cân cờ thật); CG-3/CG-4 ✗ (chưa có STL ống lót/kẹp C-clip); CG-6 ✗ (chưa có trình tự lắp); CG-7/CG-8 ✗ (chưa thử thật). **Cổng chặn Lệnh 06 — không được cắt B15 trước khi ổ có thiết kế + thử mẫu.** |
| §5 (e) Chốt α=13° + thứ tự mở + cam S5 | Cờ α=13° sạch khi mở máng (C7) + trình tự P8f\* trong sim đúng thứ tự + cam 20 lần đúng thứ tự (NẾU được duyệt) | CG-1 ✗ (S5 chờ đội ý tưởng + RE05); CG-2 ✗ (khối lượng cờ/máng chưa cân); CG-3/CG-4 ✗ (chưa có DXF đĩa cam / STL ống dẫn); CG-6 ✗ (chưa có trình tự lắp cam); CG-7/CG-8 ✗ (chưa thử thật). **Đĩa cam + gá S5 + trình tự cam trong sim CHỜ QUYẾT ĐỊNH — không chế tạo khi chưa có xác nhận của Mi na.** |
| §6 (f) Dang dở Lệnh 05 | R2 −39,0° đặt được trong sim 10/10; WAIT_POINT Z=205,5 (bóng không chìm); sim có bước lái 16 mm (đáy ≥165) + timeline +2 s; `beltRatioM3` nối vào code (hết hardcode 13,96); M-2 10/10 vào cốc ở ±10 mm | CG-1 ✓; CG-2 ✗ (e, ngưỡng rơi, lệch lái, rpm có tải chưa đo); CG-7 ✗ (cần D-2/D-4 + bench lái + B-1..B-5 + M-1/M-2); CG-8 ✗ (bảng đặt bóng + timeline + R01 cập nhật) |
| §7 (g) Đồng bộ hồ sơ | Grep 0 chỗ còn số cũ làm số hiện hành (§7) | CG-8 ✗ cho tới khi đồng bộ xong |
| §7.1 Brief §C.3 | Mâu thuẫn được ghi nhận trong lệnh; brief CHƯA sửa (chờ Mi na quyết) | — (không phải cổng kỹ thuật; quyết định thuộc Mi na) |

**Điểm kỳ vọng sau Lệnh 06 (theo nghiên cứu — không phải verdict):** P8f\* SAT 0 cặp toàn đường + 2 dư được xử lý bằng cơ cấu (khối bản lề + ổ S-D) + bench + gate đo thật → trần **220đ/220đ** (robot 100đ + trận 220đ — cờ 20đ + R2/R3 + bóng). Nếu ổ cắm không gập/trượt được (S-D bị bác và S-B1/S-B2 cũng không xong), trần là **200đ/220đ** (bỏ cắm cờ — nhưng lưu ý: bỏ cắm cờ **không tự động hết** lỗi ổ cắm, vì ổ trống Ø14×40 ở (140,−188,5,130–170) vẫn chạm cốc 14,80 mm; dự phòng này chỉ có nghĩa khi ổ cắm được **tháo hẳn khỏi robot** — lúc đó mất luôn 20đ cờ nhưng đường đặt bóng sạch hoàn toàn). Điểm thật do hội đồng chấm sau khi nhóm xây dựng giao lại — nghiên cứu Lệnh 06 không chấm verdict, lệnh này cũng không chấm.

## 9. Các gate đo thật còn mở — "chưa đo — phải đo thật" + kế hoạch đo

**Thứ tự làm (đo trước — sửa code/sim — cắt sau):** (1) Đo V-29 → (2) Cân cờ/máng/bóng thật (§9.4) → (3) Bench lệch ngang khay M-1 + roll test M-2 → (4) Bench vít tải B-1..B-5 → (5) Đo V-9 + V-1/V-3 → (6) Thử mẫu ổ S-D + khối/trụ + lò xo mở máng/cờ → (7) Sửa code §1–§4 → (8) Sửa code §6 → (9) Cắt thử 1 bộ (sau CG-2 + CG-4 + CG-7, xem §11) → (10) Lắp + thử M-3 + chạy sim tương tác 180 s đầy đủ.

### 9.1. Gate V-29 — vị trí lỗ cờ thật (P0-3 mang từ Lệnh 03; chặn chốt tay cờ cả 3 mẫu)

**Tình hình mới (từ nghiên cứu Lệnh 05 Bot 1 + Bot 3, 02/12/2026 — ghi nhận, không tự tính lại):** Bot 1 — khoảng CAD 195–214 mm **đúng khi tiếp cận VUÔNG GÓC**; nguy hiểm thật là tiếp cận KHÔNG vuông góc — lỗ tới 262 mm → lái phải vuông góc với mép chân núi (GL-P1-07). Bot 3 — tư thế KHÓA (433, +11°) chặt hơn tư thế cắm cờ 1,4 mm → ngưỡng toàn hệ ~204,7 mm (không phải 206,10); lỗ 214 mm → Bot 3 vượt worst 7,8/9,1 mm. **Áp cho Bot 2:** tay cờ Bot 2 (178,5 mm, ổ ở Y=−188,5) đủ dài tới lỗ 214 mm theo tính toán danh nghĩa — nhưng **chưa ai kiểm tra "tư thế khóa" của Bot 2** (theo thiết kế hiện tại: cột cờ chỉ đặt vào lỗ, không có động tác khóa/xoay sau cắm — cần đội xác nhận; nếu có thêm động tác khóa thì phải tính lại ngưỡng như Bot 3).

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| V29-1 | Khoảng cách lỗ – mép chân núi | Đo trên núi thật bằng thước dây/thước thép: từ tâm lỗ cờ tới mép chân núi phía robot tiếp cận, đo 3 lần (3 vị trí quanh lỗ) | Ghi số thật (dự kiến 195–214 mm); nếu >214 mm → tay cờ phải tính lại; nếu 204,5–214 mm → biên mỏng, xem V29-3 | Chốt tay cờ 178,5 mm có đủ dài không |
| V29-2 | Độ sâu lỗ | Thả thước đo sâu / que thăm vào lỗ, đo từ miệng (Z=160) tới đáy | Ghi số thật (CAD 30 mm, luật 45 mm — **mâu thuẫn 15 mm cần xác nhận bằng đo**); đáy cột Z=130 chỉ đúng nếu lỗ sâu ≥30 mm; ổ ≤35 mm (Z 115–150) chỉ đúng nếu lỗ sâu ≥35 mm | Chốt đáy cột Z=130 + ổ 30 mm có chạm đáy lỗ không |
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
| V9-5 | Mô-men S2 giữ tay ở STOW_UP (+66,4°) khi rung lắc (MỚI — Lệnh 06) | Lắp tay + servo S2 thật ở +66,4°, lắc khung tay 20 lần (mô phỏng robot chạy); đo góc lệch tay sau lắc | Tay giữ được +66,4° (lệch ≤2° sau 20 lần lắc); ghi số thật | Xác nhận tư thế cất mới giữ được; nếu không giữ được → cần chốt giữ cất hoặc tăng mô-men giữ |

**Chưa đo — phải đo thật.** Không có V-9 thì không chốt được tay (tiết diện, tỉ số truyền) và không chốt được gá servo.

### 9.3. Gate V-1 / V-3 — mạch ThingBot + động cơ TT + tỉ số đai (P0-4 mang từ Lệnh 03; chặn vẽ B20/B22/B23)

| # | Nội dung đo | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| V1-1 | Kích thước mạch ThingBot thật | Đo 3 chiều + vị trí lỗ bắt trên mạch bằng thước kẹp | Ghi số thật (mm) + ảnh mạch có thước | Vẽ gá mạch B20 (rãnh trượt ±15 mm — cần kích thước mạch để chốt rãnh) |
| V1-2 | Vị trí pin 18650 + mạch trên khung | Đặt pin + mạch lên khung thật, đo tọa độ, cân khối lượng (pin + mạch ~100 g — quyết CoG, G-P2-06) | Ghi tọa độ + khối lượng thật | Chốt CoG + trình tự lắp điện |
| V3-1 | Kích thước động cơ TT thật | Đo 3 chiều thân + trục + vị trí lỗ bắt bằng thước kẹp (cả 4 động cơ) | Ghi số thật (mm); đối chiếu số chuẩn 70×22×18 mm, trục Ø5,4 mm (nghiên cứu ThingBot 30/11 — **cần đo lại trên động cơ thật trước khi cắt gá**) | Vẽ gá TT B22 (không có số này thì không có mẫu lỗ bắt) |
| V3-2 | Tỉ số đai M3 thật | Đo đường kính / số răng puli động cơ + puli vít + puli con lăn (thước kẹp) | Ghi tỉ số thật (vd 1:1 / 1,25:1) | Chốt tốc độ vít (§6.4) + vẽ puli B23 |

**Chưa đo — phải đo thật.** V-1/V-3 chặn toàn bộ hồ sơ chế tạo điện + gá; đo càng sớm càng tốt (không cần robot hoàn chỉnh — chỉ cần mạch + động cơ thật trên tay).

### 9.4. Gate cân thật + thử cơ cấu Lệnh 06 (mới — chặn Lệnh 06)

| # | Phép đo / thử | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| C-1 | Cân cờ + cột + ống lót + máng A/B + bóng thật | Cân điện tử (độ chính xác 1 g) | Có khối lượng thật từng món (thay số ước 40 g / 70 g / 2,7 g) | Chốt số liệu lò xo (cờ ≥1,28; máng A 0,5; máng B 0,3 kg·cm) — thay số ước |
| C-2 | Thử cắm cờ + lùi 20 lần (S-D) | Núi thật (hoặc mô hình núi đúng kích thước lỗ Ø45×45); quay video | **20/20**: cột đứng trong lỗ, lệch ≤10°, ống lót theo cờ, robot lùi không vướng | Xác nhận ổ S-D làm được thật (CG-7/CG-8) |
| C-3 | Thử kéo ống lót khỏi cột (S-D) | Treo tải 5 N vào ống lót 30 s | Không tuột, không nứt | Ống lót gắn chặt — không thành chi tiết lỏng (R05) |
| C-4 | Thử trượt ổ S-B2 20 lần (chỉ khi dùng dự phòng) | Mẫu ray Formex vụn + lò xo kéo | **20/20** trượt hết hành trình 100 mm, không kẹt | Xác nhận dự phòng S-B2 làm được thật |
| C-5 | Đo biên dạng tầng núi thật | Thước kẹp + thước dây trên núi thật (hoặc CAD TiFa) | Có cao độ + mặt bằng từng tầng (để kiểm tra S-B1/S-B2) | Quyết định S-B1/S-B2 có chạm núi không |
| C-6 | Thử bộ nhân cam 20 lần (NẾU S5 được duyệt) | Đúng thứ tự cờ→A→B→tiếp cận; quay video | **20/20** đúng thứ tự, 0 kẹt | Xác nhận S5 + cam + 4 chốt đúng thứ tự (CG-6/CG-7/CG-8) |
| C-7 | Thử mở máng A-trước rồi B 20 lần (nạp đủ 5 bóng) | Lò xo A/B + liên động; quay video | **20/20** đúng thứ tự, bóng lăn không kẹt, đệm cao su hấp thụ va đập | Xác nhận lò xo mở đúng thứ tự (CG-7/CG-8) |
| C-8 | Đo mô-men S5 thật (NẾU S5 được duyệt) | Treo tải ở tay đòn cam 10 mm | Xác nhận SG90 kéo được 4 chốt (cần ~0,03 kg·cm) | Chốt S5 đủ kéo cam |
| C-9 | Đo võng trụ cờ khi lắc tay | Lắc tay trên mẫu thật, đo võng đỉnh trụ | Võng **≤1 mm** (tính ~0,3 mm) | Xác nhận trụ đủ cứng (CG-3/CG-8) |
| C-10 | SAT lại sau khi có mô hình ổ + khối + cam (gate 7) | Chạy `sat_co_cau_lenh06.py` với mô hình mới | **0 cặp toàn đường P8f\*** | Xác nhận 0 cặp bằng SAT sau sửa (CG-8) |
| C-11 | Trình bày toàn bộ cơ cấu mới ở kiểm tra R02 | Mang cờ (kèm ống lót) + robot tới phòng kiểm tra | Inspector chấp nhận ống lót là một phần của cờ; cam S5 + lò xo + khối bản lề được chấp nhận (RC04/R05/RE05/R04) | Xác nhận luật (CG-1) |

**Không cắt hàng loạt / in 3D hàng loạt trước khi cổng C-2 + C-7 + C-10 xong.** Chỉ được cắt thử 1 bộ khối/trụ + 1 đĩa cam + 1 ổ mẫu để thử (theo nguyên tắc cắt thử — xem §11).

### 9.5. Gate rơi bóng D-1..D-4 (mang từ Lệnh 05 §3 — chưa có số)

| # | Phép đo/thử | Cách làm + dụng cụ | Tiêu chí đạt (số) | Quyết được việc gì |
|---|---|---|---|---|
| D-1 | Đo hệ số nảy e của bóng Ø40 trên vật liệu núi thật | Thả bóng từ độ cao 100 mm xuống tấm vật liệu làm núi (mẫu thật); quay video slow-motion (điện thoại 240 fps), đo độ cao nảy lần 1; lặp 10 lần, lấy trung bình → e = √(h_nảy/100) | Ghi số e thật (dự kiến 0,8–0,9); từ đó tính lại giới hạn = sâu rãnh / e², đối chiếu 13,8 / 20,8 | Xác nhận hoặc sửa giới hạn `maxDropMm` bằng số đo, không bằng tái cấu trúc |
| D-2 | Thử rơi R1 thật (mô hình rãnh) | Làm rãnh mô phỏng R1 đúng sâu 10 mm (Formex/mica), đặt cốc ở độ cao tương đương rơi 11,8 mm, thả 10 bóng thật | **10/10 bóng ở lại trong rãnh, 0 nảy ra** | Xác nhận biên 2,0 mm đủ (nếu ≥1 bóng nảy ra → phải giảm rơi R1 bằng cách nâng góc, xem D-3) |
| D-3 | Tìm ngưỡng rơi thật của R1 | Lặp D-2 với độ cao thả tăng dần (13,8 / 16 / 18 / 20 mm), mỗi mức 10 bóng | Ngưỡng = độ cao thấp nhất có ≥1 bóng nảy ra; yêu cầu ngưỡng **> 13,8 mm** (tức giới hạn code an toàn) | Nếu ngưỡng ≤13,8 mm → giới hạn 13,8 sai, phải hạ xuống dưới ngưỡng đo được |
| D-4 | Thử rơi vùng lửa | Thả bóng từ 21,4 mm xuống sàn (vật liệu sân thật) 10 lần, đo quãng lăn sau chạm sàn | **10/10 bóng dừng trong ô 600×600** (lăn < ~200 mm từ điểm rơi) | Đặt được giới hạn rơi vùng lửa bằng số; nếu bóng lăn xa → phải hạ thấp điểm thả lửa (tăng góc) |

### 9.6. Gate vít tải B-1..B-6 (mang từ Lệnh 05 §5 — chưa làm)

| # | Phép đo | Cách làm + dụng cụ | Tiêu chí đạt (số) |
|---|---|---|---|
| B-1 | Tốc độ vít không tải | Đánh dấu 1 vạch màu trên đầu vít; chạy M3 không bóng 30 s; đếm vòng bằng mắt + bấm giờ (hoặc app đo rpm / máy đo tốc độ quang nếu có) | Ghi rpm không tải (dự kiến ~200 × tỉ số đai); làm mốc so sánh B-2 |
| B-2 | Tốc độ vít có tải (CHÍNH) | Cho 6 bóng vào ống (đủ tải làm việc); chạy 30 s, đếm vòng vít | **≥133,3 rpm** (ghi cả tỉ số đai thật — đo đường kính puli bằng thước kẹp) |
| B-3 | Thời gian / bóng (K-B2) | Bấm giờ từng bóng từ cửa vào tới cửa ra vít (10 bóng liên tục, quay video để đo lại) | **≤3,0 s/bóng** (trung bình 10 bóng); **0 kẹt / 10 bóng** |
| B-4 | Thử T8 (dừng giữa chừng) | Nâng 3 bóng giữa ống, dừng vít 10 s (đúng sim T8), đo độ tụt của bóng thấp nhất (thước đặt cạnh ống trong suốt) | **0 bóng tụt quá 45 mm**; tụt tối đa ≤22,5 mm (lý thuyết) — ghi số thật |
| B-5 | Đồng bộ cấp–nâng (sau đổi tỉ số) | Chạy con lăn + vít cùng lúc, cấp 10 bóng liên tục; quan sát cửa vào vít | 0 ùn bóng ở cửa vào; 0 bóng chờ quá 5 s ở cửa vào |
| B-6 | So sánh A/B lá T8 (chỉ khi B-2/B-3 trượt) | Thay lá 0,5 → 0,3 mm, lặp B-2/B-3/B-4 | Vít đạt ≥133,3 rpm VÀ T8 vẫn 0 bóng tụt quá 45 mm |

**Trình tự quyết định:** B-1/B-2/B-3/B-4/B-5 → nếu đạt: chốt tỉ số đai hiện tại, ghi số vào `thingbotSpecs.ts` (thay "CHƯA ĐO"). Nếu trượt: đổi tỉ số đai lên **1,25:1** (P-1) → đo lại B-2/B-3/B-5 → nếu vẫn trượt: lá mỏng 0,3 mm (P-2) + đo lại B-4 → nếu vẫn trượt: **báo đội ý tưởng (không tự đổi động cơ)**.

## 10. Danh sách KHÔNG làm trong Lệnh 06

- Không làm ổ gập về trước (đã bị bác bằng SAT 10,88 / 3,08 mm — §4.2).
- Không làm ổ tháo rời rơi sàn (R05 — §4.3).
- Không làm S5 lái trực tiếp cờ (thiếu mô-men 0,85 > 0,72 kg·cm — §5.3).
- Không chế tạo đĩa cam + gá S5 khi chưa có xác nhận của Mi na (S5 CHỜ QUYẾT ĐỊNH — §5.4).
- Không đổi sang (b)+(e)+(d-ngắn) — kiểm chứng cấm; không quay lại (b)+(d-mix) làm đường triển khai (đường mới là P8f\*).
- Không đổi tiết diện tay (e) — độ cứng giảm 8×, chưa đo võng.
- Không dời ray (c) — phá điểm chờ cờ.
- Không đổi trình tự mở (f) — không sửa được lỗi hình học tĩnh; trình tự mới là cờ→A→B→chốt tiếp cận (§5.2).
- Không mở B trước A (B-trước kẹt 30,23 mm — B×Cột cờ).
- Không leo (ông chủ đã hoãn; không đụng tới móc/tời; M4 bỏ trống, B17–B19 là nhánh dự phòng).
- Không đổi động cơ TT (P-4) — đai đủ dùng, rẻ hơn.
- Không tăng áp / đổi pin (P-5 — CẤM: pin đúng 2×18650 theo luật).
- Không thêm servo thứ 6 (RE02 — tối đa 5 servo).
- Không sửa brief ngoài ghi nhận §C.3 ở §7.1 — các số brief khác do Mi na quyết sau duyệt.
- Không sửa lén file Lệnh 01/02/03/04/05 (kể cả header repo cũ của Lệnh 04 — xem §0).

## 11. Cấm cắt laser / in 3D hàng loạt + cách kiểm từng mục (tóm tắt)

**CẤM cắt laser / in 3D hàng loạt cho tới khi:** gate đo đạt (§9) + audit mở rộng **0 cặp** (cả vị trí trung gian + toàn đường P8f\*) + roll test **±10 mm đạt** (M-2) + thử ổ S-D 20/20 (C-2) + SAT lại 0 cặp (C-10). **Chỉ cắt thử 1 bộ sau khi cổng CG-2 + CG-4 + CG-7 xong** (1 bộ khung vách + 1 bộ ray cờ/khối/trụ + 1 đĩa cam + 1 ổ mẫu — để thử, không phải hàng loạt). Thứ tự bắt buộc: **đo trước → sửa code/sim → cắt sau** (§9).

| Mục | Kiểm trong app / script | Kiểm thật (bench) | Đạt khi |
|---|---|---|---|
| 1. (a) Vách khung frame85 | SAT đường P8f\*: tư thế đặt bóng R1/R2/FIRE 0 cặp (danh nghĩa + dung sai) | Thử hạ tay qua khung bằng tay 0 chạm; đo Z cạnh dưới tay ở R1 (quyết dải Z 85 hay Z 70) | 0 cặp + 0 chạm |
| 2. (b) Giá cờ + khối Z 140–153 + trụ | SAT C5a/G1/G2: 0 cặp | Thử 2 tay độc lập giữ/thả cột 20 lần; võng trụ ≤1 mm; thử mở máng A-trước 20 lần không chạm khối | 0 cặp + giữ/thả 20/20 + võng ≤1 mm |
| 3. (c) Đuôi B xẻ rãnh + giằng chẻ + STOW_UP | SAT toàn đường P8f\* (D1–D12): 0 cặp; R01 STOW_UP 280×297×655,7 | Đo vị trí cốc STOW_UP (min Y −17, biên 5 mm); V9-5 giữ +66,4° khi rung lắc | 0 cặp + R01 vừa + giữ được STOW_UP |
| 4. (d) Ổ cắm S-D | SAT G2: 0 cặp toàn đường P8f\* | C-2 cắm + lùi 20/20; C-3 kéo ống 5 N không tuột; C-11 R02 chấp nhận ống lót | 0 cặp + 20/20 + không tuột + R02 chấp nhận |
| 5. (e) Chốt α=13° + thứ tự mở + cam S5 | Sim có trạng thái α=13° + kiểm tra đáy cột ≥165 khi lái; trình tự P8f\* đúng thứ tự | C-6 cam 20 lần đúng thứ tự (NẾU được duyệt); C-7 mở máng 20 lần đúng thứ tự | α=13° sạch + đúng thứ tự 20/20 (cam chỉ khi được duyệt) |
| 6. (f) Dang dở Lệnh 05 | R2 −39,0° đặt 10/10 trong sim; WAIT_POINT Z=205,5; sim có bước lái 16 mm + kiểm tra đáy cột–mặt núi; `beltRatioM3` nối vào code (hết hardcode 13,96); `node scripts/chute-roll-test.mjs` với `lateralOffsetMm` = ±10: 10 lần danh nghĩa + 50 MC | M-1 lệch ngang ≤±10 mm (10 bóng); D-2 10/10 ở lại rãnh; D-4 10/10 dừng trong ô; bench lái lệch ≤1,5 mm, góc ≤5°, đáy ≥165 mm, ~2 s; B-2 ≥133,3 rpm, B-3 ≤3,0 s/bóng, B-4 0 tụt quá 45 mm, B-5 0 ùn | Rơi R1 11,8 mm < 13,8; R2 +3,3 mm; lái 16 mm trong sim + bench đạt; vít đạt; roll test 10/10 ở ±10 mm |
| 7. (g) Đồng bộ hồ sơ | Grep `src/` + `docs/`: 0 số cũ làm số hiện hành | — | Chỉ còn số mới (trừ ghi chú lịch sử) |
| 8. Build | `npx tsc --noEmit` + `npx vite build` | — | 0 lỗi, exit 0 |

## 12. Còn tắc / chưa đo (không thuộc Lệnh 06 — giữ nguyên là gate, không chốt số thay)

- V-29, V-9 + M-m, V-1/V-3, K-B2/K-B3/T8 bench, tọa độ lỗ M3, BOM giá thật — xem §9 (§9.1–§9.3, §9.6).
- Các P1/P2 còn mở từ kiểm chứng Lệnh 05, KHÔNG thuộc Lệnh 06: P1-7 `interlockOk` chỉ là telemetry (không consumer nào chặn yaw — chặn thật là sắp xếp tuần tự); P1-8 yaw 90° ở elev làm việc: bao 499,3 mm, biên 0,7 mm; P1-9 biên cất mỏng (nay thay bằng STOW_UP — biên 5 mm Y / 20 mm X, xem §3.3); P1-10 S2 vẫn quyết bằng datasheet (giới hạn làm việc 3,76 kg·cm = 40%×9,4) — V9-1 đo stall thật sẽ thay thế; P2-4 B17–B19 vẫn trong mô hình/BOM dù nhánh hoãn (đã ghi nhãn rõ); P2-5 chunk JS >500 kB (1 038,97 kB — cảnh báo vite).
- **S5 chờ quyết định** (xem §5.4): nếu ông chủ không duyệt S5, phần cam sẽ nghiên cứu lại (dự phòng F-3 thụ động). Đội xây phần không phụ thuộc S5 trước.
- Leo vẫn hoãn, điểm 220đ, trần P8f\* 220đ/220đ (nếu ổ + cam làm đúng + qua thử thật). Không cắt/in loạt — không thuộc việc này.

---

## LỆNH NGẮN (dán vào Studio nếu cần)

> Bot 2 "ThingBot 02" · Mẫu B (repo `ltliem89/fanroc-botclb`, code local `~/workspace/fanroc-bot2`). Làm theo Lệnh cải tiến 06 (`docs/lenh-cai-tien-06.md`), KHÔNG push git, KHÔNG cắt laser/in 3D loạt tới khi gate đạt (chỉ cắt thử 1 bộ sau CG-2 + CG-4 + CG-7).
>
> 1. (a) Vách trước thành khung frame85: 2 vách hông X 0–76/204–280 + dải dưới Z 15–85 (tốt nhất ≤70 để chịu dung sai ±2° ở R1); bỏ mảnh giữa-dưới/giữa-trên, không còn khe vách.
> 2. (b) Giá cờ B15: 2 ray hẹp 12 mm (X 84–96/184–196), NGẮN, KHÔNG thanh ngang; khối bản lề Z 140–153 (đỉnh khối PHẢI ở Z 153, không phải 155 — Z 155 còn chạm đuôi máng 0,93 mm) + trụ Y 6–14, Z 0–140; gá B15 gắn trụ từ đáy (không gắn vách — vách đã thành khung, không còn vách để khoét lỗ).
> 3. (c) Đuôi máng B xẻ rãnh toàn chiều dài; giằng tay chẻ 2 mảnh (4×8×80, aZ −150) hoặc bỏ giằng; tư thế cất mới STOW_UP (45°, +66,4°), 280×297×655,7 mm.
> 4. (d) Ổ cắm cờ theo S-D (khuyến nghị): ống lót PETG Ø14×30 gắn chặt vào cột cờ, thuộc về lá cờ; ổ dài ≤35 mm (khuyên 30 mm, Z 120–150); rãnh V chỉ dẫn lỏng (khe 0,5–1 mm); kẹp C-clip mềm 0,29 N. KHÔNG làm ổ gập về trước (đã bị bác bằng SAT 10,88/3,08 mm), KHÔNG làm ổ tháo rời rơi sàn (R05). Dự phòng S-B1 (ổ trượt xuống 50 mm) chỉ dùng khi S-D bị bác và phải đo núi xong (nguy cơ chạm tầng núi). Mọi cơ cấu + ống lót trên cờ đều phải trình bày ở R02 (R04).
> 5. (e) Chốt tiếp cận cờ α=13° (đáy cột Z 170,2 mm, trên đỉnh núi 160 mm) khi lái tới núi; tới núi mới hạ α=0° để cắm. Thứ tự mở: cờ → máng A → máng B → chốt tiếp cận.
> 6. (f) Hoàn thành dang dở Lệnh 05: R2 elev −39,0° (rơi vật lý +3,3 mm); WAIT_POINT Z=205,5; lái 16 mm TRƯỚC khi cắm cờ (cột giữ cao, đáy ≥165) vào sim; beltRatioM3=1,25 nối vào code (không hardcode 13,96 rad/s nữa); roll test ±10 mm.
> 7. ⚠️ S5 làm bộ nhân cam 4 nấc (chỉ kéo chốt nhả, ~0,03 kg·cm) là phương án KHUYẾN NGHỊ nhưng CHƯA được duyệt (cần đội ý tưởng đồng ý + báo BTC theo RE05). Đội xây PHẦN KHÔNG PHỤ THUỘC S5 trước; đĩa cam + gá S5 + trình tự cam trong sim GHI RÕ LÀ CHỜ QUYẾT ĐỊNH — KHÔNG chế tạo đĩa cam khi chưa có xác nhận của Mi na. Nếu ông chủ không duyệt S5, phần cam sẽ nghiên cứu lại. (S5 lái trực tiếp cờ BỊ THIẾU mô-men 0,85 > 0,72 kg·cm — không dùng phương án này.)
> 8. KHÔNG làm: ổ gập về trước, ổ tháo rời rơi sàn, S5 lái trực tiếp cờ, đổi sang (b)+(e)+(d-ngắn), mở B trước A, leo, đổi động cơ TT, tăng áp/đổi pin, thêm servo thứ 6, sửa brief (chỉ ghi nhận mâu thuẫn §C.3: tâm bóng 25/100/130, không phải 35/115/150). Đo thật V-29/V-9/V-1/V-3 + cân cờ/máng/bóng + bench M/D/B/C theo §9 trước khi cắt.
