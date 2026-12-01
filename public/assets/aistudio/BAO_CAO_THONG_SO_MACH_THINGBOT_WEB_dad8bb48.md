# BÁO CÁO: THÔNG SỐ CƠ KHÍ MẠCH THINGBOT + ĐỘNG CƠ TT — TÌM TRÊN WEB

- **Ngày nghiên cứu:** 30/11/2026
- **Mục đích:** tìm kích thước thật của mạch ThingBot và động cơ TT trong bộ KIT ThingBot Green STEM để đội thiết kế robot dùng số chính xác thay vì đo bằng tay.
- **Nguyên tắc:** chỉ lấy số có nguồn rõ ràng; số lấy từ linh kiện "tương tự" được ghi rõ; số không tìm thấy được ghi KHÔNG TÌM THẤY kèm nguồn đã kiểm.

## 1. SỐ LIỆU ĐÃ TÌM ĐƯỢC

### 1.1. Mạch ThingBot — thông tin điện/ cổng/ giá (đã kiểm chứng)

Nguồn: trang sản phẩm thingedges.com (đọc ngày 30/11/2026; trang KIT đọc lại cùng ngày).

| Hạng mục | Số liệu | Nguồn |
|---|---|---|
| Tên sản phẩm | "Mạch ThingBot", SKU: TB | https://thingedges.com/products/mach-thingbot-meo |
| Giá | 959.000₫ (trang danh sách ghi "Hết hàng" nhưng trang chi tiết vẫn hiện nút thêm vào giỏ) | thingedges.com/products/mach-thingbot-meo |
| Cấu tạo | 2 mạch chồng: ThingBotCore + ThingBotShield | thingedges.com/products/mach-thingbot-meo |
| Chip | ThingBotCore: ESP32 C3; WiFi, Bluetooth, Bluetooth LE; chân cắm tương thích Raspberry Pi; USB Type-C (nạp code, cấp nguồn, Serial) | thingedges.com/products/mach-thingbot-meo |
| Cổng động cơ DC | 4 cổng M1–M4 (M1, M2 ở một đầu mạch; M3, M4 ở đầu đối diện; đầu nối trắng 2 chân) | thingedges.com/products/mach-thingbot-meo |
| Cổng servo/cảm biến 3 chân | 5 cặp S1–S5, thứ tự GND – 5V – S | thingedges.com/products/mach-thingbot-meo |
| Cổng tay cầm PS2 | 6 chân Receiver: CLK – ATT – CMD – DATA – 3.3V – GND | thingedges.com/products/mach-thingbot-meo |
| Cổng I2C | 4 chân GND – 5V – SDA – SCL | thingedges.com/products/mach-thingbot-meo |
| Cổng cảm biến 4 chân | 2 cặp GPIO: GND – 5V – IO4 – IO5 và GND – 5V – IO0 – IO1 | thingedges.com/products/mach-thingbot-meo |
| Nguồn | Jack nguồn trên Shield 5V–9V tối đa + công tắc ON/OFF; USB-C 5V–9V; bảo vệ chống ngược nguồn, chập nguồn | thingedges.com/products/mach-thingbot-meo |
| Khác | Nút bấm, còi buzzer mini ở giữa mạch | thingedges.com/products/mach-thingbot-meo |
| Lỗ bắt vít | Ảnh chụp cho thấy 4 lỗ ở 4 góc mạch — KHÔNG có số đo vị trí/đường kính | thingedges.com/products/mach-thingbot-meo |
| Phụ kiện kèm theo | Trang không liệt kê; chỉ nêu mạch gồm Core + Shield | thingedges.com/products/mach-thingbot-meo |
| Video tham khảo | "Giới thiệu phần cứng ThingBot" — https://www.youtube.com/watch?v=9mNA89_0LQg (mô tả trang video không chứa số đo) | youtube.com/watch?v=9mNA89_0LQg |
| Khóa học | https://cms.vsteam.edu.vn/ | thingedges.com/products/mach-thingbot-meo |

### 1.2. Động cơ TT 1:48 — SỐ CHUẨN CHUNG, chưa phải số của đúng linh kiện Thing Edges

Động cơ TT là linh kiện commodity chuẩn toàn cầu; các số dưới đây là thông số chuẩn của động cơ TT 1:48, lấy từ tài liệu của Adafruit/SunFounder. Thing Edges không công bố số đo riêng cho động cơ trong KIT của họ, nên đội thiết kế phải đo lại trên động cơ thật trước khi cắt gá.

| Hạng mục | Số liệu | Nguồn |
|---|---|---|
| Tỉ số truyền | 1:48, bánh răng nhựa | SunFounder docs; thingedges KIT: "4 động cơ DC giảm tốc 1:48 (kèm ốc)" |
| Điện áp | 3–6V (SunFounder/Adafruit); KIT ghi 3–12VDC, khuyến nghị 6–8VDC | https://docs.sunfounder.com/projects/zeus-car/en/latest/hardware/cpn_tt_motor_xh.html ; https://thingedges.com/products/set-xe-tu-hanh-thingbot-kit-green-stem |
| Tốc độ không tải | 90 ±10% RPM @ 3V; 200 ±10% RPM @ 6V | SunFounder docs (đã đọc toàn văn 30/11/2026) |
| Mô-men xoắn stall | 0,4 kg·cm @ 3V; 0,8 kg·cm @ 6V | SunFounder docs |
| Dòng không tải | 150 mA ±10% | SunFounder docs |
| Kích thước thân | **70 × 22,3 × 36,9 mm** (kích thước bao tổng thể, gồm cả mô-tơ tròn 130) — xem lưu ý dưới | SunFounder docs |
| Kích thước hộp số | **70 × 22 × 18 mm** (chỉ phần hộp số nhựa, chưa gồm mô-tơ tròn) | Core Electronics ADA3777 (đại lý Adafruit): https://core-electronics.com.au/dc-gearbox-motor-tt-motor-200rpm-3-to-6vdc.html |
| Trục ra | Ø5,4 mm, hai mặt phẳng cách nhau 3,7 mm, thò ra 2 đầu | makerhub.my (trích bản vẽ kích thước trang Adafruit): https://makerhub.my/tutorials/tt-gear-motor-arduino-what-it-is-wiring-speed/ |
| Nặng | 30,6 g | SunFounder docs; Core Electronics |
| Dây | 250 mm, XH2.54-2P (SunFounder) / 200 mm (Adafruit) | SunFounder docs |
| Bánh xe đi kèm | Ø65 mm (số chuẩn chung của bộ bánh TT; KIT chỉ ghi "Khung mica + 4 bánh", không ghi đường kính) | bluegrays.com / makerhub.my — SỐ CHUẨN CHUNG |
| Encoder | Không có | SunFounder docs |

**Lưu ý về 2 con số kích thước thân (18 mm vs 36,9 mm):** không mâu thuẫn. 70×22×18 mm là phần hộp số nhựa hình hộp; mô-tơ tròn loại 130 gắn phía sau nhô cao thêm, nên kích thước bao tổng thể là 70×22,3×36,9 mm (SunFounder). Khi thiết kế gá và tính khoảng trống theo chiều cao phải dùng số 36,9 mm.

### 1.3. Bộ KIT ThingBot Green STEM — thành phần + giá (đã đọc lại toàn văn 30/11/2026)

Nguồn: https://thingedges.com/products/set-xe-tu-hanh-thingbot-kit-green-stem — **2.999.000₫**.

Gồm: 1 servo SG92R (kèm tay servo) + 1 servo MG995R/MG996 (kèm tay servo); servo SG90 360 và 180; 4 động cơ DC giảm tốc 1:48 (kèm ốc); 1 mạch ThingBot; khung mica + 4 bánh; cơ cấu in 3D; 1 khay 2 pin 18650; pin 18650 — 2 viên; sạc pin 18650; 1 tay cầm PS2 + đầu nhận tín hiệu (Receiver); dây 6 pin. Trang không đính kèm hướng dẫn lắp ráp, bản vẽ hay file CAD/DXF nào. Liên hệ hỗ trợ trên trang: 037 212 1543 — anh.vungoc@rogo.com.vn (Công ty Cổ phần THINGEDU).

### 1.4. Giới hạn điện tử theo luật (xác nhận độc lập)

Nguồn: https://greenstemchallenge.com/bang-danh-cho-cap-thcs (Bảng D2-GreenRobot): 01 mạch ThingBot; tối đa 4 động cơ DC (điện áp dưới 6 V); 5 servo SG90, MG 996R; pin 2s 7,4 V; robot ≤ 30×30 cm, cao dưới 85 cm.

## 2. SỐ LIỆU KHÔNG TÌM THẤY (sau khi kiểm tra các nguồn ở mục 3)

| Số liệu cần | Kết quả | Nguồn đã kiểm |
|---|---|---|
| Mạch ThingBot: dài × rộng (mm) | KHÔNG TÌM THẤY | thingedges (trang mạch + KIT), GitHub ThingEdu, GitHub MEO-3, robot.edu.vn, tìm kiếm Google VI + EN |
| Mạch ThingBot: vị trí 4 lỗ bắt vít (khoảng cách từ mép, khoảng cách tâm) | KHÔNG TÌM THẤY | Như trên |
| Mạch ThingBot: đường kính lỗ bắt vít | KHÔNG TÌM THẤY | Như trên |
| Mạch ThingBot: chiều cao tổng khi chồng Core + Shield + header | KHÔNG TÌM THẤY | Như trên |
| Mạch ThingBot: vị trí cổng M1–M4, S1–S5, PS2, USB-C, jack nguồn so với mép mạch | KHÔNG TÌM THẤY | Như trên |
| Động cơ TT trong KIT: kích thước riêng do Thing Edges công bố | KHÔNG TÌM THẤY (chỉ có tỉ số 1:48 + điện áp) | Trang KIT thingedges |
| Bánh xe KIT: đường kính chính thức | KHÔNG TÌM THẤY (chỉ có số chuẩn chung Ø65 mm) | Trang KIT thingedges |
| Khung mica KIT: kích thước, vị trí lỗ bắt động cơ/mạch | KHÔNG TÌM THẤY | Trang KIT thingedges (chỉ có ảnh) |
| Cơ cấu in 3D KIT: bản vẽ/file STL | KHÔNG TÌM THẤY | Trang KIT thingedges (chỉ có ảnh) |
| Hướng dẫn lắp ráp KIT (bản vẽ/bước lắp) | KHÔNG TÌM THẤY | thingedges, thingedu.vn, robot.edu.vn, tìm kiếm Google |

## 3. NGUỒN ĐÃ KIỂM TRA

1. **thingedges.com/products/mach-thingbot-meo** — trang mạch (đọc bởi browser task ngày 30/11/2026): cổng, giá, không có kích thước.
2. **thingedges.com/products/set-xe-tu-hanh-thingbot-kit-green-stem** — trang KIT (tự đọc lại toàn văn 30/11/2026): thành phần, giá 2.999.000₫, không có kích thước, không có tài liệu đính kèm.
3. **GitHub ThingEdu** (github.com/ThingEdu?tab=repositories): 10 repo công khai, toàn phần mềm (thingblock-editor, thingblock-link, thingblock-desktop, thingbot-sim, neo-stem, neo-stopmotion, neo-arcade, neo-play-hub, gcompris-vi, NeoAiSport) — không có repo phần cứng/CAD.
4. **GitHub MEO-3** (api.github.com/orgs/MEO-3/repos): 6 repo công khai (meo-arduino, meo-edge, thingbot-telemetrix-arduino, thingbot-telemetrix, node-red-meo, meo-dist) — không có repo meo-3-docs (repo này chỉ còn trong chỉ mục tìm kiếm cũ; mở trực tiếp trả 404).
5. **ThingEdu/thingbot-sim README** (github.com/ThingEdu/thingbot-sim): "Bố cục cổng trên mạch là **tạm**; chờ phần cứng gửi toạ độ đo từ STEP" và "mạch 3D dựng từ ảnh chụp mạch thật" — chính đội làm mô phỏng của ThingEdu cũng chưa có tọa độ đo của mạch. Đây là bằng chứng mạnh nhất rằng hiện không có bản vẽ cơ khí công khai.
6. **robot.edu.vn** (khoa-hoc/thingedu/thingblock/vi-du, /sua-loi): chỉ có phân công chân cắm và xử lý lỗi, không có kích thước cơ khí.
7. **YouTube** https://www.youtube.com/watch?v=9mNA89_0LQg ("Giới thiệu phần cứng ThingBot"): trang video không trả về mô tả chứa số đo.
8. **thingedu.vn / cms.vsteam.edu.vn**: tìm kiếm không thấy hướng dẫn lắp ráp hay datasheet cơ khí.
9. **Tìm kiếm Google** tiếng Việt ("mạch ThingBot kích thước", "ThingBot datasheet", "hướng dẫn lắp ráp ThingBot KIT") và tiếng Anh ("ThingBot board dimensions", "ThingBot schematic", "ThingBot mechanical drawing"): không có kết quả chứa số đo mạch.
10. **Tài liệu động cơ TT chuẩn**: SunFounder docs (đọc toàn văn), Core Electronics ADA3777, makerhub.my (trích bản vẽ Adafruit), bluegrays.com — số liệu khớp nhau.

## 4. KẾT LUẬN: CHƯA ĐỦ ĐỂ THIẾT KẾ GÁ MẠCH CỐ ĐỊNH

- **Động cơ TT: ĐỦ số để thiết kế sơ bộ.** Dùng số chuẩn chung 70×22×18 mm (hộp số) / cao bao 36,9 mm, trục Ø5,4 mm hai mặt phẳng, 200 RPM @ 6V, stall 0,8 kg·cm — nhưng phải đo lại trên động cơ thật trước khi cắt gá (sai số giữa các nhà sản xuất ±1–2 mm là bình thường).
- **Mạch ThingBot: CHƯA ĐỦ.** Không có bất kỳ số đo cơ khí công khai nào (dài × rộng, lỗ bắt vít, chiều cao chồng, vị trí cổng). Đội thiết kế phải làm **gá mạch điều chỉnh được** (rãnh dài thay cho lỗ cố định) và chờ đo tay trên mạch thật.
- **Kênh nhanh nhất để có số chính thức:** liên hệ trực tiếp ThingEdu qua số trên trang KIT — **037 212 1543 / anh.vungoc@rogo.com.vn** — hỏi bản vẽ kích thước hoặc file STEP của mạch ThingBot và khung mica KIT. Chính đội mô phỏng của họ cũng đang chờ tọa độ đo từ STEP, nên file này có thể tồn tại nội bộ.

## 5. DANH SÁCH ĐO TAY CẦN THIẾT (cho ông chủ đo trên mạch thật)

1. Mạch Shield (tấm dưới, tấm to hơn): dài × rộng; khoảng cách tâm 4 lỗ bắt vít theo 2 chiều; đường kính lỗ.
2. Chiều cao tổng khi chồng Core + Shield (từ mặt dưới Shield tới đỉnh linh kiện cao nhất trên Core).
3. Vị trí cổng USB-C và jack nguồn so với mép mạch (để chừa khe cắm dây).
4. Động cơ TT thật: dài × rộng × cao (cả mô-tơ tròn), đường kính trục, chiều dài trục thò ra.
5. Bánh xe KIT: đường kính ngoài (kiểm tra có đúng Ø65 mm không), bề rộng lốp.
6. Khay pin 18650: dài × rộng × cao.
