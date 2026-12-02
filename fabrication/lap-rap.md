# TRÌNH TỰ LẮP RÁP — BOT 1 / MẪU A

- **Bot:** Bot 1 "ThingBot 01" — repo `ltliem89/fanroc-botclb` — Mẫu A (băng nghiêng + tay 2 bậc, KHÔNG leo)
- **Nguồn:** Lệnh 02 §3.4 (CG-6) — ngày 02/12/2026
- **Nguyên tắc:** lắp theo đúng thứ tự 6 giai đoạn dưới đây. **Không cắt mảnh CHƯA ĐO
  (A03, A04, B01, B02, C03, E03, E04, G01, G02, H01, H02) trước khi đo xong theo §4
  Lệnh 02** — các bước liên quan đến mảnh CHƯA ĐO được đánh dấu ⏳ và chỉ làm sau khi
  đã điền số thật vào bản vẽ/STL. Trước mỗi bước: soi tọa độ lỗ bắt trên bản vẽ —
  lỗ của 2 mảnh lắp với nhau phải khớp nhau (CG-6). Không có bước nào "lắp không được":
  nếu lỗ lệch thì dừng lại, đo lại, không khoan bừa.

**Dụng cụ chung cả quá trình:** tua vít đầu Bake (+), tua vít đầu dẹt (−), kìm nhọn,
kìm cắt, thước lá / thước kẹp (±0,5 mm), bút dấu, khăn lau, khay đựng ốc M3.
**Ốc dùng chung:** toàn bộ ốc M3 theo bảng cuối file (tổng 92 ốc + 60 đai ốc + 60 vòng đệm).

---

## Giai đoạn 1 — Khung thân: A01 → A04 → A02

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 1.1 | Đặt tấm đáy A01 lên bàn phẳng, mặt có chữ hướng xuống sàn. Kiểm tra 4 lỗ góc M3 (cách mép 15 mm) thông suốt, không ba-vớ. | A01 ×1 | Thước lá, mũi khoan tay 3 mm (doa lỗ nếu cần) | Lỗ laser có thể còn ba-vớ — doa nhẹ, không nong rộng quá Ø3,5 mm |
| 1.2 | Dựng 4 giằng góc A04 vào 4 góc đáy, mỗi giằng 1 ốc đáy. ⏳ A04 CHƯA ĐO — làm bước này sau khi đo chiều cao khung + cân tải (G-P2-06). | A04 ×4; M3×16 ×4 | Tua vít Bake | Giằng phải đứng thẳng góc 90° với đáy — kê ê-ke kiểm tra trước khi siết chặt |
| 1.3 | Dựng 2 tấm hông A03 (trái/phải) lên đáy, bắt mỗi hông 2 ốc đáy. ⏳ A03 CHƯA ĐO — làm sau khi đo H = Z_nắp − Z_sàn và vị trí lỗ trục băng/con lăn. | A03 ×2; M3×10 ×4 | Tua vít Bake, ê-ke | Hông đối xứng nhau; lỗ trục băng/con lăn hướng vào trong khung, không lắp ngược mặt |
| 1.4 | Đặt tấm nắp A02 lên trên hông + giằng: bắt 4 ốc góc nắp vào giằng (M3×16) + 4 ốc nắp vào hông (M3×10). Kiểm tra khung không võng > 5 mm khi ấn tay xuống nắp. | A02 ×1; M3×16 ×4; M3×10 ×4 | Tua vít Bake | **Thứ tự:** bắt ốc chéo góc (góc 1 → góc 3 → góc 2 → góc 4) để khung không lệch; siết vừa tay rồi mới siết chặt lượt 2. Khe băng trên nắp (rộng 124) phải nằm đúng phía trên đường băng — đo lại trước khi siết chặt |

**Kiểm tra cuối giai đoạn 1:** khung 280 × 280 đứng vững; nắp song song đáy (đo 4 góc, chênh ≤ 1 mm); không ốc nào lồi quá mặt trong khung (ốc lồi sẽ chạm băng/tay).

## Giai đoạn 2 — Truyền động: H01 → G02 → G01

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 2.1 | Lắp 2 gá TT H01 vào 2 hông khung (mỗi gá 4 ốc), gắn động cơ TT M1/M2 + bánh xe. ⏳ H01 CHƯA ĐO — làm sau khi đo TT thật (V-3). | H01 ×2; M3×10 ×8 | Tua vít Bake | Bánh xe chìa trước khung bao nhiêu quyết định gap tì núi (S-P2-02) — đo vị trí bánh theo Y và ghi lại; 2 bánh phải đồng trục, quay trơn không cạ hông |
| 2.2 | Lắp bánh phụ/bi cầu sau H02. ⏳ H02 CHƯA ĐO — làm sau khi cân robot (M-m). | H02 ×1 | Tua vít Bake | Robot phải đứng vững khi tay vươn xa nhất, không lật về trước — thử nghiêng khung 15° sau khi lắp |
| 2.3 | Đặt khay pin G02 (2 cell 18650) vào khung, bắt 4 ốc. ⏳ G02 CHƯA ĐO — vị trí khay đo sau (đặt thấp, gần tâm để CoG Z thấp). | G02 ×1; M3×10 ×4 | Tua vít Bake | **Cấm hàn dây trực tiếp vào cực pin (RE03).** Pin đúng 2 cell, ≤ 9 V danh định. Dây pin đi gọn, không chạm trục băng/puli |
| 2.4 | Lắp gá mạch G01 (rãnh trượt ±15 mm) + mạch ThingBot, bắt 4 ốc vào rãnh. ⏳ G01 CHƯA ĐO — làm sau khi đo mạch thật (V-1). | G01 ×1; M3×8 ×4 | Tua vít Bake, thước kẹp | Gá rãnh cho phép trượt ±15 mm — **không khoan lỗ cố định** theo số chưa xác minh; trượt mạch về vị trí cân bằng CoG rồi mới siết; ghi tọa độ mạch lên bản vẽ (G-P2-06) |

**Kiểm tra cuối giai đoạn 2:** xe chạy thử bằng tay (đẩy nhẹ): 2 bánh chủ động + bánh phụ lăn đều, không kẹt; mạch + pin không chạm nhau, không chạm hông.

## Giai đoạn 3 — Cơ cấu hút/truyền: B02 → B01 → C03 → C01 → C02 → C04 → C05

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 3.1 | Lắp 2 gá trục con lăn B02 vào 2 hông (mỗi gá 2 ốc), tâm trục Z~45, tại mặt trước khung. ⏳ B02 CHƯA ĐO — Ø trục/lỗ theo ổ bi/khớp nối M3 có sẵn. | B02 ×1 bộ; M3×8 ×4 | Tua vít Bake | Gá 2 bên phải đồng tâm — luồn trục qua cả 2 gá kiểm tra trước khi siết; trục quay trơn |
| 3.2 | Lắp con lăn B01 vào trục, nối động cơ TT M3. ⏳ B01 CHƯA ĐO — Ø lõi + dày cao su đo theo K-A2. | B01 ×1 | Tua vít, kìm | Khe hút sát sàn ~5 mm — kê thước lá 5 mm dưới con lăn kiểm tra; con lăn không chạm sàn, không chạm hông |
| 3.3 | Lắp 2 puli + 2 trục băng C03 (chân Z~40, đỉnh Z~280), khoảng cách tâm 2 puli ~420, góc băng 35°. ⏳ C03 CHƯA ĐO — Ø puli theo đai C01 mua thật + TT thật (V-3). | C03 ×1 bộ | Tua vít Bake | **Góc băng chốt 35° duy nhất** (không phải 35–40°). Puli 2 đầu phải song song — đai chạy lệch sẽ tuột khỏi puli; kiểm tra bằng cách quay puli tay 10 vòng |
| 3.4 | Luồn dây đai C01 quanh 2 puli, căng vừa (ấn giữa đai lõm ~5 mm). | C01 ×1 | Tay, thước lá | Đai không quá căng (nặng tải M4) và không quá chùng (trượt puli). Không dừng băng khi có bóng trên băng (bóng lăn ngược hết 420 mm chỉ trong 0,39 s — G-P1-06) |
| 3.5 | Bắt 14 gờ đẩy C02 lên mặt đai, khoảng cách tâm–tâm 30 mm, mỗi gờ 2 ốc. | C02 ×14; M3×6 ×28 | Tua vít Bake | Gờ cao ≥ 15 mm; gờ phải thẳng góc với đai — gờ lệch sẽ gạt bóng lệch sang thành dẫn; kiểm tra từng gờ sau khi bắt |
| 3.6 | Lắp 2 thành dẫn hướng C04 hai bên băng (mỗi tấm 5 ốc). | C04 ×2; M3×10 ×10 | Tua vít Bake | Khe giữa thành và mép băng ≤ 2 mm; thành cao 40 mm trên mặt băng. **Lắp thành SAU khi luồn đai** — lắp trước sẽ không luồn được đai qua |
| 3.7 | Lắp tấm chặn cong C05 ở chân băng (2 ốc vào mỗi thành dẫn, tổng 4 ốc). ⏳ Cung đáy C05 chờ đo C03 — cắt cung sau khi đo puli thật. | C05 ×1; M3×10 ×4 | Tua vít Bake, thước lá | Khe hở tấm chặn–băng ≤ 5 mm (kiểm tra bằng thước lá 5 mm); khe > 5 mm thì bóng Ø40 có thể lọt — chỉnh lại vị trí tấm chặn, không chêm vật lạ |

**Kiểm tra cuối giai đoạn 3:** quay băng tay 10 vòng: đai chạy thẳng, gờ không chạm
thành dẫn, con lăn cuốn được bóng thử Ø40 từ sàn lên (thử khô, chưa cấp điện).

## Giai đoạn 4 — Khay + cửa: D01 → D02 → D03

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 4.1 | Lắp khay chờ D01 tại Z~280, nối tiếp đỉnh băng (4 ốc vào khung). | D01 ×1; M3×10 ×4 | Tua vít Bake | Mép khay phải ngang bằng đỉnh băng (chênh ≤ 2 mm) — bóng lăn từ băng vào khay không vấp mép; khay chứa 2–3 bóng |
| 4.2 | Lắp tấm chặn cửa đọc D02 + gá TCS3200 + servo S5 (2 ốc tấm chặn). ⏳ Gá TCS3200 chờ đo module thật. | D02 ×1 bộ; M3×8 ×2 (tấm chặn) + M3×8 ×2 (gá TCS) | Tua vít Bake | Cửa xoay 90° đóng/mở không chạm thành khay; TCS3200 chỉ đọc khi bóng DỪNG (~0,5 s) — mắt cảm biến nhìn đúng tâm bóng dừng |
| 4.3 | Lắp tấm gạt phân luồng D03 + servo S4 (1 ốc trục + 1 ốc liên kết còi). | D03 ×1; M3×8 ×2 | Tua vít Bake | Tấm gạt xoay ~45° không chạm thành khay D01 ở cả 2 vị trí; kiểm tra tay: gạt thử 2 lối A/B, bóng Ø40 đi đúng lối |

**Kiểm tra cuối giai đoạn 4:** cho 1 bóng lăn từ băng → khay → cửa đọc (đóng) → mở →
gạt 2 lối: bóng đi đúng lối, không kẹt ở mép khay/cửa.

## Giai đoạn 5 — Tay 2 bậc: E04 → E01 → E02 → E03

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 5.1 | Lắp đế vai E04 lên nắp A02 (4 ốc M3×12), tâm trục vai tại s = 58 mm từ mặt trước (trong khoảng 55–60,8). ⏳ E04 CHƯA ĐO — làm sau khi đo servo V-9. | E04 ×1; M3×12 ×4 | Tua vít Bake, thước lá | **Vị trí vai là số chặn (G-P0-03/S-P0-03):** s > 60,8 mm thì tay không tới lỗ cờ. Đo s từ mặt trước khung tới tâm trục vai, ghi lại; sai số ≤ 1 mm |
| 5.2 | Lắp gá servo vai S1 (MG996R) lên đế E04, gắn đoạn tay vai E01 vào trục S1. | E01 ×1 (gá S1 thuộc E04) | Tua vít Bake | Trục vai Z~300; tay vai phải xoay 0–120° không chạm nắp A02 và không chạm thành khay D01 |
| 5.3 | Lắp gá servo khuỷu S2 lên đầu E01, gắn đoạn tay khuỷu E02 vào trục S2. | E02 ×1 (gá S2 thuộc E04) | Tua vít Bake | **Lưu ý kẹt (A-H5, P1-08 Lệnh 01): khuỷu tay khi gắp bóng ở khay Z~280 có thể quét qua khung băng/khay.** Quay tay qua toàn bộ góc S1 0–120° × S2 0–135° bằng tay, kiểm tra 0 va chạm với băng C01/khay D01/nắp A02 trước khi cấp điện |
| 5.4 | Lắp kẹp 2 ngón E03 (servo SG90 S3) vào đầu E02. ⏳ E03 CHƯA ĐO — dài ngón/đầu ngón đo theo K-A5. | E03 ×1 bộ | Tua vít Bake | Kẹp mở ≥ 40 mm (phương án đã chọn); khép được tới Ø10 để giữ cột cờ. Thử kẹp bóng Ø40: kẹp–giữ–lắc nhẹ, không tuột mới đạt (K-A5: 20 lần, 0 tuột) |

**Kiểm tra cuối giai đoạn 5:** tay gập gọn (cất ≤ 295 mm, xem `bang-R01-cong.md`);
tay vươn tới khay lấy bóng, tới R1/R2/R3 và tới lỗ cờ theo đúng góc S1/S2 đã ghi;
không va chạm ở bất kỳ góc nào.

## Giai đoạn 6 — Cờ: F01 (nạp sẵn lên tay/thân)

| Bước | Việc làm | Mã mảnh + ốc M3 | Dụng cụ | Lưu ý kẹt |
|---|---|---|---|---|
| 6.1 | Lắp cột cờ F01 (Ø10 × 140, lá 90 × 60, đế vừa lỗ Ø45) vào kẹp E03, đặt dọc theo thân, đầu cờ Z~450. | F01 ×1 bộ; không ốc | Tay | Cờ nạp sẵn lúc bắt đầu (chỉ cờ được nạp sẵn; robot KHÔNG mang bóng lúc bắt đầu). Điểm kẹp trên cột cờ CHƯA ĐO (V-29) — thử kẹp ở giữa cột, ghi lại điểm kẹp sau thử T2 |
| 6.2 | Kiểm tra tư thế cất: tay gập + cờ dọc ≤ 295 mm; cờ không chạm nắp A02/khay D01 khi tay gập. | — | Thước dây | Nếu cờ chạm khay khi gập: dời điểm kẹp trên cột xuống thấp, không bẻ cong cột cờ |

**Kiểm tra cuối toàn bộ:** đo R01 3 tư thế (thu gọn / cắm cờ / đặt R3) theo
`bang-R01-cong.md`; chạy thử chuỗi hút → truyền → đọc → phân luồng → tay gắp →
đặt bóng → cắm cờ với bóng thật (K-A2/K-A3/K-A5/T2).

---

## Bảng tổng ốc M3 (khớp `bom.csv`)

| Loại | Số lượng | Dùng ở bước |
|---|---|---|
| M3×6 | 28 | 3.5 (gờ C02) |
| M3×8 | 14 | 3.1 (B02 4) + 4.2 (D02 2 + gá TCS 2) + 4.3 (D03 2) + 2.4 (G01 4) |
| M3×10 | 38 | 1.3 (A03 8) + 3.6 (C04 10) + 3.7 (C05 4) + 4.1 (D01 4) + 2.1 (H01 8) + 2.3 (G02 4) |
| M3×12 | 4 | 5.1 (E04) |
| M3×16 | 8 | 1.2 (A04 4) + 1.4 (A02 4) |
| **Tổng** | **92** | + 60 đai ốc M3 + 60 vòng đệm M3 (dự kiến, chốt lại sau ráp thử) |

## Thứ tự tháo (khi sửa chữa — ngược lại thứ tự lắp)

Cờ F01 → kẹp E03 → tay E02 → tay E01 → đế vai E04 → cửa D03 → cửa D02 → khay D01
→ tấm chặn C05 → thành dẫn C04 → gờ C02 → đai C01 → puli C03 → con lăn B01 →
gá B02 → mạch G01 → pin G02 → bánh H01/H02 → nắp A02 → hông A03 → giằng A04 → đáy A01.
