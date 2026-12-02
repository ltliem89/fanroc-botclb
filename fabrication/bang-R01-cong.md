# BẢNG R01 + BẢNG CỔNG + BẢNG KHỐI LƯỢNG TAY — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-botclb` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §2.2–§2.3, §2.6–§2.7, §3.5–§3.6 (CG-8) — ngày 02/12/2026
- **Luật R01 (V4):** lúc cất 300 × 300 × 850 mm; trong trận mở rộng tối đa 500 mm
  MỘT chiều, chiều còn lại ≤ 300 mm, cao ≤ 850 mm. Cờ nạp sẵn KHÔNG tính vào kích
  thước lúc cất (FAQ Câu 40).
- **Datum đo:** đo từ điểm trước nhất thật (mép ngoài bánh xe / đầu tay duỗi hết /
  đầu cờ — lấy điểm xa nhất trong từng tư thế). Mọi số dưới đây đã tính từ datum
  xấu nhất, chưa cộng dung sai thì ghi rõ ở cột dung sai.

## 1. Bảng R01 mọi tư thế

| Tư thế | Số đo danh nghĩa (mm) | Giới hạn (mm) | Biên danh nghĩa | Dung sai worst-case | Số đo worst-case | Biên worst-case | Kết luận |
|---|---|---|---|---|---|---|---|
| Thu gọn / cất (tay gập + cờ dọc) — dài | ≤ 295 | 300 | ≥ 5 | laser ±0,5 + lắp ±1 = +1,5 | ≤ 296,5 | ≥ 3,5 | ĐẠT — **chốt ≤ 295 mm, KHÔNG phải 300 mm biên 0** (S-P0-04). Đo từ mép ngoài bánh xe tới đầu tay gập/đầu cờ, lấy điểm xa nhất |
| Thu gọn / cất — rộng | 280 (khung) | 300 | 20 | +1,5 | 281,5 | 18,5 | ĐẠT. Rộng cất lấy theo khung 280; bánh xe không chìa quá khung (nếu bánh chìa ra thì đo lại từ mép ngoài bánh) |
| Thu gọn / cất — cao | ≤ ~480 | 850 | ~370 | +1,5 | ~481,5 | ~368,5 | ĐẠT. Cao cất = khay Z~280 + tay gập, đầu cờ Z~450 |
| Tay vươn cắm cờ — dài | **484,5** | 500 | **15,5** | +1,5 | 486,0 | 14,0 | ĐẠT, biên mỏng. Số 484,5 = 280 (thân) + 204,5 (lỗ cách mép chân núi, danh nghĩa CAD TiFa). Số ~430 mm / biên ~70 mm trong brief §A.3 là SAI (G-P0-03/S-P0-03) |
| Tay vươn cắm cờ — cao | ≤ ~650 | 850 | ~200 | +1,5 | ~651,5 | ~198,5 | ĐẠT |
| Tay vươn đặt bóng R3 — dài | ~470 | 500 | ~30 | +1,5 | ~471,5 | ~28,5 | ĐẠT, biên mỏng. **Chưa tính lại độc lập được:** brief chỉ cho tổng dài ~470 mà không cho Y/Z tâm bóng R3 so với robot; ngón kẹp E03 cũng chưa ghi độ dài (S-P1-09). Tính lại sau khi đo V-29 + đo dài ngón E03 (K-A5); nếu tính lại vượt 500 mm thì báo lại đội ý tưởng, không tự rút ngắn tay |
| Tay vươn đặt bóng R3 — cao | Tâm bóng R3 Z = 130 (đáy rãnh 110 + bán kính bóng 20); cao robot ≤ ~650 | 850 | ~200 | +1,5 | ~651,5 | ~198,5 | ĐẠT. Cao độ đặt bóng theo đáy rãnh CAD (R1/R2/R3 tâm bóng = 25/100/130 mm); số brief cũ 35/115/150 mm là SAI (lấy cao gờ làm đáy) |
| Tay vươn đặt bóng R1 — dài | Ngắn hơn R3 (R1 gần robot nhất) | 500 | > 30 | +1,5 | — | > 28,5 | CHƯA TÍNH RIÊNG — lấy R3 làm trường hợp xấu nhất; tính lại cùng R3 sau V-29 |
| Tay vươn đặt bóng R2 — dài | Ngắn hơn R3 | 500 | > 30 | +1,5 | — | > 28,5 | CHƯA TÍNH RIÊNG — lấy R3 làm trường hợp xấu nhất; tính lại cùng R3 sau V-29 |
| Cao mọi tư thế | ≤ ~650 | 850 | ~200 | +1,5 | ~651,5 | ~198,5 | ĐẠT |

### Dòng rủi ro — sai số sân R07 ±25 mm (bắt buộc ghi theo §2.2 Lệnh 02)

| Trường hợp | Tính toán | Kết quả |
|---|---|---|
| Cắm cờ, lỗ xa thêm 25 mm (R07) | 484,5 + 25 = 509,5 mm | **VƯỢT R01 9,5 mm** — biên cờ 15,5 mm < 25 mm nên sai số sân ăn hết biên. Đây là rủi ro đã biết (S-P1-01), KHÔNG giấu biên, KHÔNG làm tròn biên lên cho đẹp |
| Đặt R3, mục tiêu xa thêm 25 mm (R07) | ~470 + 25 = ~495 mm | Còn biên ~5 mm — đạt nhưng sát giới hạn |
| Cất, sai số chế tạo worst-case | 295 + 1,5 = 296,5 mm | Còn biên 3,5 mm — đạt |
| Quy tắc lái bắt buộc | **Phải căn mặt trước robot vuông góc với mép chân núi trước khi cắm cờ.** Tiếp cận lệch theo trục sân thì lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của tay (S-P1-01 / §5.1 thẩm định môi trường) | Ghi vào hướng dẫn vận hành trong app |

### Kiểm tra tầm với vai → lỗ cờ (tính lại, khớp G-P0-03/S-P0-03)

Vai Z~300, miệng lỗ Z = 160 (chênh cao 140 mm), lỗ cách mép chân núi 204,5 mm
(danh nghĩa CAD TiFa; khoảng vuông góc 195–214 mm). Vai → miệng lỗ =
√((s + 204,5)² + 140²) ≤ 300 mm (tầm với tối đa của tay 160 + 140):

| Vị trí vai s (từ mặt trước) | Vai → miệng lỗ | Kết luận |
|---|---|---|
| 55 mm (đầu khoảng) | 294,9 mm | ĐẠT, biên tầm với 5,1 mm |
| 58 mm (vị trí vẽ trên A02) | 297,5 mm | ĐẠT, biên tầm với 2,5 mm |
| 60,8 mm (cuối khoảng) | 300,0 mm | ĐẠT, biên tầm với 0 mm — **không lùi vai quá 60,8 mm** |
| 61–95 mm (khoảng cũ Lệnh 01) | > 300 mm | **KHÔNG DÙNG ĐƯỢC** — Lệnh 02 thắng Lệnh 01 ở khoảng này |

**V-29 là phép đo chặn:** mọi kích thước tay cắm cờ đều CÓ ĐIỀU KIỆN theo V-29
(lỗ cờ núi thật chưa đo). Nếu đo thật lỗ > 237 mm thì tính lại toàn bộ tay cờ
trước khi chốt bản vẽ (brief §7.2, §8.1). Thử T2: cắm cờ 5/5 trên núi thật,
R01 lúc cắm ≤ 500 mm, cờ đứng vững nghiêng ≤ 45°.

## 2. Bảng cổng — 4 TT + 5 servo (dùng hết, không thừa)

| Cổng | Thiết bị | Loại | Nhiệm vụ | Ghi chú |
|---|---|---|---|---|
| M1 | Động cơ TT trái | TT 1:48 | Chạy | Đo V-3 trước khi cắt gá H01 |
| M2 | Động cơ TT phải | TT 1:48 | Chạy | Đo V-3 trước khi cắt gá H01 |
| M3 | Động cơ TT con lăn hút | TT 1:48 | Hút bóng phía trước (con lăn B01) | Quay liên tục khi hút |
| M4 | Động cơ TT băng tải | TT 1:48 | Truyền bóng lên khay (băng C01) | Không dừng băng khi có bóng trên băng; dừng khi khay đầy (liên động kỷ luật lái + cữ cơ khí) |
| S1 | Servo vai | MG996R | Nâng/hạ tay (E01) | Góc 0–120° (cắm cờ ~100–110°, đặt R3 ~70–90°) |
| S2 | Servo khuỷu | MG996R | Duỗi/gập tay (E02) | Góc 0–135° |
| S3 | Servo kẹp | SG90 | Đóng/mở kẹp E03 | Chỉ kẹp, không chịu tải nâng; mở ≥ 40 mm, khép tới Ø10 |
| S4 | Servo cửa phân luồng | Servo (loại CHƯA ĐO — V-9) | Gạt cam/xanh sau khi đọc | Xoay ~45°; 2 lối A (cam → Khu Chữa Cháy) / B (xanh → tay gắp) |
| S5 | Servo cửa đọc | Servo (loại CHƯA ĐO — V-9) | Chặn/mở bóng tại vị trí đọc | Đóng/mở 90°; bóng dừng ~0,5 s mới đọc |
| **Tổng** | **4 TT + 5 servo** | — | **Dùng hết, 0 cổng dự phòng** | Không tự thêm cổng, cảm biến hay công tắc (RE05; §7.2). TCS3200 là cảm biến duy nhất (đọc khi bóng dừng) |

## 3. Bảng khối lượng tay (E01/E02/E03 + trọng tâm) — §2.7 Lệnh 02

**Ngưỡng tính được:** vai trực tiếp MG996R, giới hạn làm việc 40% stall =
3,76 kg·cm (stall datasheet 9,4 kg·cm @6 V — **số datasheet, chưa đo trên linh
kiện thật, V-9**). CoG tay ở ~150 mm khi vươn ngang → mô-men = 0,25 kg × 150 mm
= 3,75 kg·cm ≈ giới hạn 3,76 kg·cm. **Tay chỉ được nặng tối đa ~0,25 kg**
(cả 2 đoạn + kẹp + bóng 2,7 g). Nếu tay thật > ~0,25 kg thì vai phải thêm giảm tốc
(báo lại đội ý tưởng — không tự đổi servo, vì đã hết cổng và RE05 yêu cầu báo BTC
khi đổi linh kiện điện tử).

| Đoạn tay | Khối lượng thiết kế | Khối lượng thật (cân) | Trọng tâm (từ trục vai) | Trạng thái |
|---|---|---|---|---|
| E01 — đoạn vai (160 mm) | chưa tính | **CHƯA ĐO** | chưa đo | Chờ cân M-m (cân điện tử nhà bếp ±1 g) |
| E02 — đoạn khuỷu (140 mm) | chưa tính | **CHƯA ĐO** | chưa đo | Chờ cân M-m |
| E03 — kẹp 2 ngón S3 (+ servo SG90) | chưa tính | **CHƯA ĐO** | chưa đo | Chờ cân M-m |
| Bóng thi đấu Ø40 | 2,7 g (luật) | — | đầu kẹp | Số luật, không cần cân |
| **Tổng tay (E01+E02+E03+bóng)** | — | **CHƯA ĐO** | ~150 mm khi vươn ngang (giả định tính ngưỡng) | **Ngưỡng: ≤ ~0,25 kg. Vượt ngưỡng → vai thêm giảm tốc (báo đội ý tưởng)** |

Thử K-A4: tay cầm bóng ở tư thế đặt R3 (vai ~80°, khuỷu duỗi), giữ 5 s —
MG996R giữ được bóng + tay không sụt góc trong 5 s thì đạt.

## 4. Bảng tọa độ pin / mạch (G01/G02) — §3.6 Lệnh 02

| Hạng mục | Tọa độ | Trạng thái |
|---|---|---|
| Mạch ThingBot G01 | CHƯA ĐO — tọa độ ghi trên bản vẽ sau khi đo V-1 | Gá rãnh trượt ±15 mm; khối lượng pin + mạch ~100 g; vị trí quyết định CoG (G-P2-06) |
| Khay pin G02 (2 cell 18650) | CHƯA ĐO — đặt thấp, gần tâm để CoG Z thấp | Vị trí đo sau khi cân robot (M-m); đúng 2 cell, ≤ 9 V danh định |

## 5. Cao độ đặt bóng (theo đáy rãnh CAD TiFa — §2.6 Lệnh 02)

| Rãnh | Đáy rãnh | Tâm bóng (= đáy + 20) | Cao gờ rãnh | Cao độ thả tối đa (đặt, không thả rơi) |
|---|---|---|---|---|
| R1 | 5 mm | **25 mm** | 10 mm | ≤ 13,8 mm trên đáy rãnh |
| R2 | 80 mm | **100 mm** | 15 mm | ≤ 20,8 mm trên đáy rãnh |
| R3 | 110 mm | **130 mm** | 15 mm | ≤ 20,8 mm trên đáy rãnh |

Cao độ thả tối đa tính với hệ số nảy e = 0,85 — **giả định minh họa chưa đo**;
cao độ thả chốt sau phép thử T7 (§4). Quy trình đúng: hạ kẹp tới sát đáy rãnh
rồi mới mở (đặt, không thả rơi); thử thả 10 bóng/rãnh, ≥ 9/10 nằm lại trong rãnh.
Số brief cũ (tâm bóng 35/115/150 mm) là SAI — lấy cao gờ 15/95/130 làm đáy.
Tránh thả nhầm lên tầng trang trí (đáy 40, gờ 50 — V4 = 0đ, bóng cam ở đó vẫn −3đ).
