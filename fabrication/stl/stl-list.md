# DANH SÁCH STL — CHI TIẾT PETG IN 3D — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-botclb` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §1 + §3.2 (CG-4) — ngày 02/12/2026
- **Trạng thái chung: CHƯA CÓ FILE STL NÀO ĐƯỢC XUẤT trong đợt này.**

## Vì sao chưa có file STL

Cả 9 chi tiết PETG trong §3.2 đều thuộc nhóm **CHƯA ĐO** của Lệnh 02 §1 — kích thước
chốt của chúng phụ thuộc vào linh kiện thật chưa đo (servo V-9, động cơ TT V-3,
mạch ThingBot V-1, đai C01 mua thật, ngón kẹp thử K-A5). Theo quy tắc cứng của
Lệnh 02 (CG-2, CG-4): **chi tiết CHƯA ĐO chỉ ghi vào danh sách với trạng thái
"chờ đo", không xuất STL bịa số.** Xuất STL với số bịa sẽ làm học sinh in sai
chi tiết, mất vật liệu và thời gian in — tệ hơn là không có file.

Khi đo xong theo §4 Lệnh 02, điền số thật vào cột "Kích thước chốt sau khi đo",
xuất file STL (ASCII hoặc binary) với tên trong cột "Tên file STL", và cập nhật
trạng thái thành "ĐÃ XUẤT".

## Bảng danh sách (9 chi tiết — khớp §3.2 Lệnh 02)

| # | Mã | Chi tiết | SL | Kích thước (hiện tại) | Vị trí lắp | Trạng thái | Phép đo chặn (§4) |
|---|---|---|---|---|---|---|---|
| 1 | A04 | Giằng góc (thanh hộp / thanh dẹt đứng 4 góc) | 4 | Dài = chiều cao khung (theo A03 sau khi đo); tiết diện CHƯA ĐO | 4 góc khung, nối đáy A01 – nắp A02, chống võng khung | CHỜ ĐO — chưa xuất STL | Đo Z thực tế trên khung ráp thử + cân tải thật (G-P2-06); yêu cầu khung không võng > 5 mm khi đủ tải |
| 2 | B01 | Lõi con lăn hút (bọc cao su ngoài) | 1 | Ø ngoài ~60 (số bao); tâm Z~45; dài ~120 (miệng hút); Ø lõi + dày lớp cao su CHƯA ĐO | Phía trước khung, trước miệng băng C01, khe hút sát sàn ~5 mm | CHỜ ĐO — chưa xuất STL | K-A2 (băng + con lăn với bóng thật, 20 bóng, 0 kẹt) + đo độ dày cao su ảnh hưởng μ hút |
| 3 | C03 | Puli chủ động + puli bị động (+ trục băng) | 2 puli + 2 trục | Ø puli + dài trục + Ø lỗ trục CHƯA ĐO; khoảng cách tâm 2 puli = dài băng ~420 (góc 35°) | 2 đầu băng nghiêng C01 (chân Z~40, đỉnh Z~280) | CHỜ ĐO — chưa xuất STL | V-3 (kích thước TT thật) + đo đai C01 mua thật rồi tính Ø puli (Ø puli quyết định tốc độ băng) |
| 4 | D02 | Gá giữ cảm biến TCS3200 (trên cửa đọc S5) | 1 | Theo kích thước module GY-31 TCS3200 thật — CHƯA ĐO | Trên cửa đọc D02, mắt cảm biến nhìn xuống bóng dừng tại cửa | CHỜ ĐO — chưa xuất STL | V-9 (kích thước servo S5) + đo module GY-31 thật; đọc đúng khi bóng DỪNG (K-A3: ≥ 19/20 mỗi màu) |
| 5 | E03 | Ngón kẹp 2 ngón S3 (đầu ngón bo tròn, lót cao su nếu chọn phương án lót) | 2 | Độ mở ≥ 40 mm (phương án đã chọn — xem dưới); dài ngón + hình dạng đầu ngón CHƯA ĐO | Đầu đoạn tay khuỷu E02, kẹp giữ bóng Ø40 và cột cờ Ø10 | CHỜ ĐO — chưa xuất STL | K-A5 (kẹp 20 lần, 0 tuột) + M-μ3 nếu chọn phương án lót (μ ≥ 0,55) |
| 6 | E04 | Gá servo S1/S2 (vai + khuỷu, MG996R) | 2 | Kích thước gá + lỗ bắt theo servo MG996R thật — CHƯA ĐO | Trên đế vai E04: 1 gá tại vai (s = 55–60,8, Z~300), 1 gá tại khuỷu | CHỜ ĐO — chưa xuất STL | V-9 (kích thước + stall servo thật; stall MG996R ≥ 9,4 kg·cm) |
| 7 | G01 | Gá mạch ThingBot (dạng rãnh trượt điều chỉnh) | 1 | Gá rãnh điều chỉnh ±15 mm; kích thước mạch + vị trí lỗ gá CHƯA ĐO | Trong khung, vị trí ghi trên bản vẽ sau khi đo (quyết định CoG — G-P2-06) | CHỜ ĐO — chưa xuất STL | V-1 (kích thước mạch ThingBot thật ±0,5 mm); KHÔNG khoan lỗ cố định theo số chưa xác minh |
| 8 | G02 | Khay pin 2S (2 cell 18650) | 1 | Cell 18650: Ø18 × dài 65 (số chuẩn — đo lại cell thật trước khi cắt khay); vị trí khay CHƯA ĐO | Trong khung, đặt thấp, gần tâm để CoG Z thấp (G-P2-06) | CHỜ ĐO — chưa xuất STL | M-m (cân robot + vị trí pin/mạch); đúng 2 cell, ≤ 9 V danh định, cấm hàn dây trực tiếp vào cực pin (RE03) |
| 9 | H01 | Gá động cơ TT (trái/phải) | 2 | Kích thước TT + Ø bánh + vị trí bánh theo Y CHƯA ĐO; số TT chuẩn 70×22×18 mm, trục Ø5,4 mm là số CHƯA đo lại | 2 bên hông khung, TT dẫn động bánh xe (M1/M2) | CHỜ ĐO — chưa xuất STL | V-3 (đo TT thật: dài × rộng × cao, Ø trục); S-P2-02 (vị trí bánh theo Y — bánh chìa trước khung làm lệch gap tì núi) |

## Phương án kẹp E03 đã chọn (ghi rõ theo §2.5 Lệnh 02)

**Chọn phương án (a): mở kẹp ≥ 40 mm** (tiếp xúc tại/dưới xích đạo bóng → tự khóa
hình học). Không chọn phương án lót cao su (b) — vì vậy **không cần đo μ ngón–bóng
M-μ3** cho phương án này; nếu thử K-A5 trượt (tuột ≥ 1/20 lần) thì mới xem xét
chuyển sang phương án (b) lót cao su μ ≥ 0,55 và đo M-μ3. Kẹp vẫn phải khép được
tới Ø10 để giữ cột cờ (F-A4).

## Kiểm tra in được (CG-4) — áp dụng khi xuất STL

Trước khi in loạt, kiểm tra từng chi tiết: (1) có mặt đáy phẳng ổn định để in
không bị đổ; (2) kích thước vừa khổ máy in của đội (ghi khổ máy vào đây khi biết);
(3) chiều dày thành ≥ 2 mm (in PETG bền); (4) lỗ M3 in xong doa lại bằng mũi 3 mm.
Chi tiết nào in không được (quá khổ in, không có mặt đáy ổn định) thì đổi phương án
(ví dụ A04 đổi sang nhôm hộp, C05 đổi sang Formex uốn cong) và ghi rõ lý do vào
bảng trên — không tự ý bỏ chi tiết.

## Đối chiếu

- Đủ 9/9 chi tiết PETG của §3.2. Không có chi tiết PETG nào ngoài danh sách này.
- Tên file STL khi xuất: `<mã>_<tên>.stl` (ví dụ `B01_loi-con-lan.stl`), đặt trong
  chính thư mục `stl/` này.
