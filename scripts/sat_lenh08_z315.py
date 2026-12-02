#!/usr/bin/env python3
"""SAT LỆNH 08 Ở TRỤC Z=315 — Bot 2 / Mẫu B (đội xây dựng Lệnh 08).

BẢN CHẠY LẠI TOÀN BỘ của sat_lenh08_bot2.py (nghiên cứu Lệnh 08, chạy ở Z=318)
TRÊN HÌNH HỌC MỚI Lệnh 08 §5: trục tháp hạ Z 318 -> 315 mm, bộ góc (C'),
dải bậc thang (a3), khe máng 2 nới 149-163, rãnh đĩa (B). Lệnh 08 §5.3 bắt buộc
chạy lại toàn bộ SAT ở Z=315 trước khi cắt — script này là bản đó.

ĐIỂM CHỜ CỐ ĐỊNH (Lệnh 08 §5.2): (Y -169,08, Z 207,0) — do máng + cờ quyết,
KHÔNG do trục. Ở trục Z=315, elev WAIT = -19,26° (atan2(108; 309,08)), tầm với
327,41 mm, biên 1,09 mm (ở Z=318: elev -19,8°, tầm với 328,41 mm, biên 0,09 mm).
Cốc trong mô hình này ở 328,5 mm dọc góc (vượt điểm chờ 1,09 mm dọc tay —
quy ước như góc đặt (C')): cup_at(0, -19,26) = (Y -170,11, Z 206,64).
Bóng nghỉ / mép cốc / đáy cốc KHÔNG đổi (212,5 / 224 / 192,5) vì điểm chờ cố định.

TỰ CHỨA (stdlib only). Tọa độ spec: X 0-280, Y 0-280 (0 = mặt trước, âm = ngoài),
Z 0 = sàn. Trục tháp (140, 140, Z=315). Chạy: python3 scripts/sat_lenh08_z315.py
"""
import math
import sys

# ---------------------------------------------------------------- helpers
def vadd(a, b): return (a[0]+b[0], a[1]+b[1], a[2]+b[2])
def vsub(a, b): return (a[0]-b[0], a[1]-b[1], a[2]-b[2])
def vscale(a, s): return (a[0]*s, a[1]*s, a[2]*s)
def dot(a, b): return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def norm(a):
    l = math.sqrt(dot(a, a)); return (a[0]/l, a[1]/l, a[2]/l)

class Box:
    def __init__(self, name, c, axes, h):
        self.name, self.c, self.axes, self.h = name, c, axes, h

def sat(A, B):
    """15-trục OBB SAT. Trả về độ xuyên nhỏ nhất (mm) nếu giao, ngược lại None.
    Trả về cả trục tách tối thiểu qua sat_axis (dùng cho N-P1-18)."""
    axes = list(A.axes) + list(B.axes)
    for i in range(3):
        for j in range(3):
            cr = cross(A.axes[i], B.axes[j])
            if dot(cr, cr) < 1e-8:
                continue
            axes.append(norm(cr))
    d = vsub(B.c, A.c)
    worst = float('inf'); worst_ax = None
    for ax in axes:
        rA = sum(abs(A.h[k]*dot(ax, A.axes[k])) for k in range(3))
        rB = sum(abs(B.h[k]*dot(ax, B.axes[k])) for k in range(3))
        ov = rA + rB - abs(dot(d, ax))
        if ov < 0:
            return None, None
        if ov < worst:
            worst, worst_ax = ov, ax
    return worst, worst_ax

def axis_box(name, xr, yr, zr):
    c = ((xr[0]+xr[1])/2, (yr[0]+yr[1])/2, (zr[0]+zr[1])/2)
    h = ((xr[1]-xr[0])/2, (yr[1]-yr[0])/2, (zr[1]-zr[0])/2)
    return Box(name, c, [(1, 0, 0), (0, 1, 0), (0, 0, 1)], list(h))

# ---------------------------------------------------------------- hằng số
PIVOT = (140.0, 140.0, 315.0)   # gốc tay B13 (Z=315 — Lệnh 08 §5, hạ 3 mm; xem K5')
ARM = 328.5                      # tay B13 Lệnh 07 (cũ 350 VOID)
PIV_A = (140.0, 80.0, 295.0)    # pivot máng A
FLAG_PIV = (140.0, -10.0, 150.0)  # pivot tay cờ B15
FLAG_ARM = 178.5                 # tay cờ B15
COL_R, SLEEVE_R = 5.0, 7.0       # cột cờ Ø10, ống lót S-D Ø14
DISC_R, DISC_T = 26.0, 3.0       # đĩa đáy cốc Ø52, dày 3 mm
DISC_DZ = -16.0                  # tâm đĩa = tâm cốc Z - 16
CUP_R = 30.0                     # cốc Ø60 (bao R01 dùng r=30)
WAIT = (-169.2, 207.0)           # điểm chờ CỐ ĐỊNH (tâm cốc Y, Z) — Lệnh 08 §5.2
WAIT_ELEV = -19.26             # elev WAIT ở trục Z=315 (atan2(108; 309,08))
PLACE = {                        # vị trí cốc đích (Y, Z) — cố định theo bóng, không đổi khi hạ trục
    'R1': (-20.4, 33.2), 'R2': (-103.7, 99.7), 'FIRE': (-28.3, 37.8)}
PLACE_ELEV_C = {'R1': -60.35, 'R2': -41.46, 'FIRE': -58.74}  # bộ (C') ở Z=315 — Lệnh 08 §5
BALL_Z = {'R1': 25.0, 'R2': 100.0, 'FIRE': 25.0}  # tâm bóng (brief §C.3 đúng)
BALL_SAG = 1.90                  # bóng lún trên rãnh 17 mm (20-sqrt(20^2-8.5^2))
DROP_LIMIT = {'R1': 13.8, 'R2': 20.8}   # giới hạn rơi vật lý (rãnh sâu 10 mm)
SLOT_W = 8.5                     # rãnh đĩa: X ±8,5
LEN_A, LEN_B = 81.9, 107.0        # máng A / máng B (Lệnh 07: B 107,0)
STRIPS_X = [(80, 117), (131, 149), (163, 200)]  # dải máng sau nới khe 2 Lệnh 08 §3 (149-163, dải giữa 18 mm)

def arm_frame(yaw_deg, elev_deg):
    y, e = math.radians(yaw_deg), math.radians(elev_deg)
    aX = (math.cos(y), -math.sin(y), 0.0)
    aY = (math.sin(e)*math.sin(y), math.sin(e)*math.cos(y), math.cos(e))
    aZ = (math.cos(e)*math.sin(y), math.cos(e)*math.cos(y), -math.sin(e))
    return aX, aY, aZ

def chute_frame(beta_deg):
    b = math.radians(beta_deg)
    return (0, -math.cos(b), math.sin(b)), (0, math.sin(b), math.cos(b))

def cup_at(yaw_deg, elev_deg, L=ARM, piv=PIVOT):
    """Tâm cốc (spec X, Y, Z) ở góc tay yaw/elev — tay dài L, gốc piv."""
    y, e = math.radians(yaw_deg), math.radians(elev_deg)
    return (piv[0] + L*math.cos(e)*math.sin(y),
            piv[1] - L*math.cos(e)*math.cos(y),
            piv[2] + L*math.sin(e))

def arm_boxes(yaw, elev, L=ARM):
    """Tay B13: 2 ray 8x24xL + giằng chẻ 2 mảnh + S2 + boss gốc/đầu."""
    aX, aY, aZ = arm_frame(yaw, elev)
    T = []
    for sgn in (-16, 16):
        c = vadd(vadd(PIVOT, vscale(aX, sgn)), vscale(aZ, -L/2))
        T.append(Box('Tay-rail', c, [aX, aY, aZ], [4.0, 12.0, L/2]))
        c2 = vadd(vadd(vadd(PIVOT, vscale(aX, sgn)),
                       vscale(aY, -14.0)), vscale(aZ, -150.0))
        T.append(Box('Tay-brace', c2, [aX, aY, aZ], [2.0, 4.0, 40.0]))
    T.append(Box('Tay-boss-goc', PIVOT, [aX, aY, aZ], [5.0, 22.0, 22.0]))
    c = vadd(PIVOT, vscale(aZ, -L))
    T.append(Box('Tay-boss-dau', c, [aX, aY, aZ], [5.0, 14.0, 14.0]))
    c = vadd(vadd(PIVOT, vscale(aY, 28.0)), vscale(aZ, -6.0))
    T.append(Box('S2-body', c, [aX, aY, aZ], [10.0, 16.77, 20.0]))
    c = vadd(vadd(PIVOT, vscale(aY, 28.0 + 6.88)), vscale(aZ, -6.0))
    T.append(Box('S2-ears', c, [aX, aY, aZ], [10.0, 1.25, 26.0]))
    return T

def front_wall(strip_top=70.0):
    """Vách trước B02 frame85: 2 vách hông + dải dưới Z 15..strip_top."""
    return [axis_box('Vach-trai', (0, 76), (0, 10), (15, 455)),
            axis_box('Vach-phai', (204, 280), (0, 10), (15, 455)),
            axis_box('Vach-day', (76, 204), (0, 10), (15, strip_top))]

def front_wall_stepped(mid_top):
    """Dải BẬC THANG (phương án a3): 2 đoạn bên giữ Z 15-70 (trụ B15 bắt qua),
    đoạn giữa X 116-164 hạ tới mid_top (ray tay đi qua)."""
    return [axis_box('Vach-trai', (0, 76), (0, 10), (15, 455)),
            axis_box('Vach-phai', (204, 280), (0, 10), (15, 455)),
            axis_box('Vach-day-trai', (76, 116), (0, 10), (15, 70)),
            axis_box('Vach-day-giua', (116, 164), (0, 10), (15, mid_top)),
            axis_box('Vach-day-phai', (164, 204), (0, 10), (15, 70))]

def chute_boxes(theta1, phi, len_b=LEN_B):
    """Máng A (81,9) + máng B (len_b) — 3 dải + 2 ray bên mỗi đoạn.
    theta1: góc A (90=gập, -12,5=mở); phi: góc B so với A (-180=gập, +4,5=mở)."""
    aL, aN = chute_frame(theta1)
    out = []
    for (x0, x1) in STRIPS_X:
        c = vadd(PIV_A, vscale(aL, LEN_A/2))
        out.append(Box('A-strip', ((x0+x1)/2, c[1], c[2]),
                       [(1, 0, 0), aN, aL], [(x1-x0)/2, 2.0, LEN_A/2]))
    for sx in (80, 200):
        c = vadd(vadd(PIV_A, vscale(aN, 8.0)), vscale(aL, LEN_A/2))
        out.append(Box('A-side', (sx, c[1], c[2]),
                       [(1, 0, 0), aN, aL], [2.0, 11.0, LEN_A/2]))
    hinge = vadd(PIV_A, vscale(aL, LEN_A))
    bL, bN = chute_frame(theta1 + phi)
    for (x0, x1) in STRIPS_X:
        c = vadd(hinge, vscale(bL, len_b/2))
        out.append(Box('B-strip', ((x0+x1)/2, c[1], c[2]),
                       [(1, 0, 0), bN, bL], [(x1-x0)/2, 2.0, len_b/2]))
    for sx in (80, 200):
        c = vadd(vadd(hinge, vscale(bN, 8.0)), vscale(bL, len_b/2))
        out.append(Box('B-side', (sx, c[1], c[2]),
                       [(1, 0, 0), bN, bL], [2.0, 11.0, len_b/2]))
    return out

def cup_box(yaw, elev):
    c = cup_at(yaw, elev)
    return Box('Coc-B14', c, [(1, 0, 0), (0, 1, 0), (0, 0, 1)],
               [30.0, 30.0, 17.0])

# ---------------------------------------------------------------- cờ (giải tích)
def flag_state(alpha_deg):
    """Cột + ống lót ở góc tay cờ alpha (độ, 0 = tay ngang = đã mở, 13 = chốt
    tiếp cận). Trả về dict: trục Y, Z cột [z0,z1], Z ống [z0,z1]."""
    a = math.radians(alpha_deg)
    tip_y = FLAG_PIV[1] - FLAG_ARM*math.cos(a)   # đầu tay cờ (trục cột)
    tip_z = FLAG_PIV[2] + FLAG_ARM*math.sin(a)
    col_cz = tip_z + 50.0                        # tâm cột = đầu tay + 50 Z
    return {'axis_y': tip_y,
            'col_z': (col_cz - 70.0, col_cz + 70.0),
            'sleeve_z': (col_cz - 80.0, col_cz - 50.0),
            'tip': (tip_y, tip_z)}

def disc_z(cup_z):
    return (cup_z + DISC_DZ - DISC_T/2, cup_z + DISC_DZ + DISC_T/2)

def slot_check(cup_y, cup_z, col_y, r, z0, z1, slot_lo, slot_hi):
    """Cột/ống (trụ đứng r, Z z0..z1, trục Y=col_y, X=140) vs đĩa có rãnh
    (rãnh X ±8,5, Y slot_lo..slot_hi tương đối tâm cốc). Trả về độ xuyên
    (mm, max khoảng cách điểm mẫu tới rãnh) nếu trụ cắt phần đĩa đặc,
    ngược lại None. Lấy mẫu 72 điểm trên chu vi trụ (như audit TS)."""
    dz0, dz1 = disc_z(cup_z)
    if dz1 <= z0 or dz0 >= z1:
        return None  # không giao Z
    dy = col_y - cup_y
    worst = 0.0
    for i in range(72):
        a = i/72*2*math.pi
        sx, sy = r*math.cos(a), dy + r*math.sin(a)
        in_disc = sx*sx + sy*sy <= DISC_R*DISC_R
        in_slot = abs(sx) <= SLOT_W and slot_lo <= sy <= slot_hi
        if in_disc and not in_slot:
            dx = max(0.0, abs(sx) - SLOT_W)
            dz = sy - slot_hi if sy > slot_hi else (slot_lo - sy if sy < slot_lo else 0.0)
            worst = max(worst, math.hypot(dx, dz))
    return worst if worst > 0 else None

# ---------------------------------------------------------------- quét trạng thái
def scan_pairs(boxes_a, boxes_b):
    """Xuyên lớn nhất giữa 2 nhóm box + trục tách (trả về (pen, a, b, axis))."""
    worst = None
    for A in boxes_a:
        for B in boxes_b:
            pen, ax = sat(A, B)
            if pen is not None and (worst is None or pen > worst[0]):
                worst = (pen, A.name, B.name, ax)
    return worst

fails = []
def check(name, ok, detail):
    print(f"  [{'ĐẠT' if ok else 'KHÔNG ĐẠT'}] {name}: {detail}")
    if not ok:
        fails.append(name)

# ================================================================ K0' — N-P0-22 Ở Z=315 (cấu hình cuối)
print("=== K0'. N-P0-22 Ở Z=315 — tay B13 x dải BẬC THANG (a3), bộ (C') ===")
print('    (đối chứng: dải đều Z 70 ở Z=315 vẫn xuyên — xem dưới; dải bậc thang phải 0 cặp)')
for zone, elev0 in (('R1', -60.35), ('R2', -41.46), ('FIRE', -58.74),
                    ('WAIT', WAIT_ELEV)):
    w = scan_pairs(arm_boxes(0.0, elev0), front_wall_stepped(17.0))
    print(f"  {zone} elev {elev0}° danh nghĩa, dải bậc thang: "
          f"{'SẠCH' if w is None else f'XUYÊN {w[0]:.2f} mm ({w[1]} x {w[2]})'}")
    check(f"K0'-{zone}-danh-nghia", w is None,
          f"{zone} {elev0}° x dải bậc thang mid_top=17: "
          f"{'0 cặp' if w is None else f'xuyên {w[0]:.2f} mm'}")
print('  Đối chứng dải đều Z 70 (cũ, VOID) ở Z=315:')
for zone, elev0 in (('R1', -60.35), ('FIRE', -58.74)):
    w = scan_pairs(arm_boxes(0.0, elev0), front_wall(70.0))
    print(f"  {zone} elev {elev0}° danh nghĩa, dải đều Z 70: "
          f"{'SẠCH' if w is None else f'XUYÊN {w[0]:.2f} mm ({w[1]} x {w[2]})'}")
print('  Dung sai elev ±2° / yaw ±0,5° (9 mẫu/vùng), dải bậc thang:')
for zone, elev0 in (('R1', -60.35), ('R2', -41.46), ('FIRE', -58.74),
                    ('WAIT', WAIT_ELEV)):
    pens = []
    for de in (-2, 0, 2):
        for dy in (-0.5, 0, 0.5):
            w = scan_pairs(arm_boxes(dy, elev0 + de), front_wall_stepped(17.0))
            pens.append(w[0] if w else 0.0)
    print(f"  {zone}: min {min(pens):.2f} / max {max(pens):.2f} mm, "
          f"số mẫu xuyên {sum(1 for p in pens if p > 0)}/9")
    check(f"K0'-{zone}-dung-sai", max(pens) == 0.0,
          f"{zone} dung sai 9 mẫu: max {max(pens):.2f} mm")

# ================================================================ K1' — ĐỈNH DẢI BẬC THANG Ở Z=315
print()
print("=== K1'. ĐỈNH ĐOẠN GIỮA DẢI BẬC THANG Ở Z=315 (bộ (C')) ===")
print('    Quét đỉnh đoạn giữa 70 -> 15 mm (bước 1): đỉnh cao nhất cho 0 cặp ở')
print('    R1/R2/FIRE/WAIT danh nghĩa + dung sai elev ±2° / yaw ±0,5° (9 mẫu/vùng)')
best = None
for top in range(70, 14, -1):
    ok = True
    for zone, elev0 in (('R1', -60.35), ('R2', -41.46), ('FIRE', -58.74),
                        ('WAIT', WAIT_ELEV)):
        for de in (-2, 0, 2):
            for dy in (-0.5, 0, 0.5):
                if scan_pairs(arm_boxes(dy, elev0 + de),
                              front_wall_stepped(float(top))) is not None:
                    ok = False; break
            if not ok: break
        if not ok: break
    if ok:
        best = top; break
print(f'  Đỉnh đoạn giữa cao nhất cho 0 cặp toàn bộ: Z = {best} mm '
      f'(lệnh chốt Z 17 — {"KHỚP" if best == 17 else "KHÁC LỆNH, xem ghi chú"})')
check("K1'-dinh-dai-17", best is not None and best >= 17,
      f"đỉnh cao nhất cho 0 cặp là Z={best} mm (lệnh chốt 17)")
for top in (17, 18, 19):
    w = scan_pairs(arm_boxes(0.0, -60.35), front_wall_stepped(float(top)))
    print(f'  Đoạn giữa đỉnh Z {top}: R1 danh nghĩa '
          f"{'SẠCH' if w is None else f'xuyên {w[0]:.2f} mm'}")

# ================================================================ K2' — PHƯƠNG ÁN (b) Ở Z=315
print()
print("=== K2'. PHƯƠNG ÁN (b) — GÓC NÔNG HƠN Ở Z=315 (kiểm tính khả thi) ===")
print('    Góc sạch -58°: cốc ở cùng tầm với tới đích 324,3 mm (R1) thì ở đâu? rơi?')
for zone, elev_new in (('R1', -58.0), ('FIRE', -58.0)):
    reach = math.hypot(PLACE[zone][0] - 140.0, PLACE[zone][1] - 315.0)
    cy = 140.0 - reach*math.cos(math.radians(elev_new))
    cz = 315.0 + reach*math.sin(math.radians(elev_new))
    drop = (cz + 5.5 - BALL_SAG) - BALL_Z[zone]
    print(f'  {zone} elev {elev_new}° (tầm với {reach:.1f} mm): cốc (Y {cy:.1f}, '
          f'Z {cz:.1f}) — rơi vật lý {drop:.1f} mm '
          f'(giới hạn {DROP_LIMIT.get(zone, "—")}) -> '
          f'{"VƯỢT GIỚI HẠN RƠI" if zone in DROP_LIMIT and drop > DROP_LIMIT[zone] else "trong giới hạn"}')
for zone in ('R1',):
    zmax = DROP_LIMIT[zone] + BALL_Z[zone] - 5.5 + BALL_SAG
    dy_max = math.sqrt(max(0.0, ARM*ARM - (315.0 - zmax)**2))
    elev_max = -math.degrees(math.atan2(315.0 - zmax, dy_max))
    print(f'  {zone}: Z cốc tối đa cho rơi <= {DROP_LIMIT[zone]} mm là {zmax:.1f} mm;'
          f' ở tầm với tối đa 328,5 mm góc nông nhất là {elev_max:.2f}°'
          f' (cần -58° để sạch) -> {"KHÔNG ĐẠT" if elev_max < -58.0 else "đạt"}')
cy_max = 140.0 - math.sqrt(ARM*ARM - (315.0 - 33.2)**2)
e_max = -math.degrees(math.atan2(315.0 - 33.2, 140.0 - cy_max))
print(f'  R1: giữ Z cốc 33,2 mm, Y cốc xa nhất (tầm với tối đa) {cy_max:.1f} mm'
      f' -> góc {e_max:.2f}° (bộ (C\') -60,35°, chỉ nông hơn {e_max + 60.35:.2f}°)')
print('  => Phương án (b) vẫn LOẠI ở Z=315 (như K2 ở Z=318).')

# ================================================================ K3' — RÃNH ĐĨA (B) Ở Z=315
print()
print("=== K3'. RÃNH ĐĨA B14 — D5 + CẮM + NÂNG + LÙI Ở Z=315 ===")
print(f'    Cột Y=-183,9 (α=13°) / -188,5 (α=0°); WAIT elev {WAIT_ELEV}°;')
print('    cốc ở 328,5 mm dọc góc (cup_at từ trục Z=315).')
print('    Rãnh ứng viên: (A) kín [-21,82..+9,60] + nâng tay trước khi cắm;')
print('                    (B) mở mép trước [-26,00..+9,60] + lùi ở WAIT.')
for tag, (lo, hi) in (('(A) kín', (-21.82, 9.60)), ('(B) mở trước', (-26.0, 9.60))):
    worst_d5, worst_e = None, None
    e = 66.4
    while e >= WAIT_ELEV - 1e-9:
        _, cy, cz = cup_at(0.0, e)
        fs = flag_state(13.0)
        for r, z0, z1, nm in ((COL_R, *fs['col_z'], 'cột'),
                              (SLEEVE_R, *fs['sleeve_z'], 'ống')):
            p = slot_check(cy, cz, fs['axis_y'], r, z0, z1, lo, hi)
            if p is not None and (worst_d5 is None or p > worst_d5):
                worst_d5, worst_e = p, (round(e, 1), nm)
        e -= 0.1
    print(f'  {tag} D5 (elev +66,4° -> {WAIT_ELEV}°, α=13°): '
          f"{'SẠCH' if worst_d5 is None else f'XUYÊN max {worst_d5:.2f} mm tại {worst_e}'}")
    if tag.startswith('(B)'):
        check("K3'-B-D5", worst_d5 is None,
              f"rãnh (B) D5: {'0 cặp' if worst_d5 is None else f'xuyên {worst_d5:.2f} mm'}")
    worst_pl, worst_a = None, None
    a = 13.0
    _, cy, cz = cup_at(0.0, WAIT_ELEV)
    while a >= -1e-9:
        fs = flag_state(a)
        for r, z0, z1, nm in ((COL_R, *fs['col_z'], 'cột'),
                              (SLEEVE_R, *fs['sleeve_z'], 'ống')):
            p = slot_check(cy, cz, fs['axis_y'], r, z0, z1, lo, hi)
            if p is not None and (worst_pl is None or p > worst_pl):
                worst_pl, worst_a = p, (round(a, 1), nm)
        a -= 0.5
    print(f'  {tag} CẮM (α 13° -> 0°, cốc ở WAIT): '
          f"{'SẠCH' if worst_pl is None else f'XUYÊN max {worst_pl:.2f} mm tại α={worst_a}'}")
    if tag.startswith('(B)'):
        check("K3'-B-cam", worst_pl is None,
              f"rãnh (B) cắm: {'0 cặp' if worst_pl is None else f'xuyên {worst_pl:.2f} mm'}")
    worst_up, worst_e2 = None, None
    e = WAIT_ELEV
    while e <= -4.0 + 1e-9:
        _, cy, cz = cup_at(0.0, e)
        fs = flag_state(13.0)
        for r, z0, z1, nm in ((COL_R, *fs['col_z'], 'cột'),
                              (SLEEVE_R, *fs['sleeve_z'], 'ống')):
            p = slot_check(cy, cz, fs['axis_y'], r, z0, z1, lo, hi)
            if p is not None and (worst_up is None or p > worst_up):
                worst_up, worst_e2 = p, (round(e, 1), nm)
        e += 0.5
    print(f'  {tag} NÂNG (elev {WAIT_ELEV}° -> -4,0°, α=13°): '
          f"{'SẠCH' if worst_up is None else f'XUYÊN max {worst_up:.2f} mm tại {worst_e2}'}")
    if tag.startswith('(B)'):
        check("K3'-B-nang", worst_up is None,
              f"rãnh (B) nâng tới -4,0°: {'0 cặp' if worst_up is None else f'xuyên {worst_up:.2f} mm'}")
# lùi 22 mm ở WAIT với rãnh (B): 2 cách tính ΔY (điểm chờ cố định / cốc full-reach)
cy_full = cup_at(0.0, WAIT_ELEV)[1]
for label, cy0 in (('điểm chờ cố định', WAIT[0]), ('cốc full-reach', cy_full)):
    dy0 = -188.5 - cy0
    dy1 = dy0 - 22.0
    print(f'  Lùi 22 mm ở WAIT ({label}, cốc Y {cy0:.2f}): cột ΔY {dy0:.2f} -> {dy1:.2f};'
          f' rãnh (B) mở tới -26 -> {"THOÁT qua mép trước ✓" if dy1 + 5.0 < -26.0 else "CÒN KẸT"}')
check("K3'-B-lui", (-188.5 - WAIT[0] - 22.0) + 5.0 < -26.0,
      "rãnh (B) lùi 22 mm: cột thoát qua mép trước (ΔY -19,30 -> -41,30 với Y chờ -169,2; lệnh ghi -19,42 -> -41,42 với Y -169,08 — chênh 0,12 mm do làm tròn)")

# ================================================================ K4' — N-P1-18 Ở Z=315
print()
print("=== K4'. N-P1-18 — MÁNG x TAY Ở WAIT, yaw ±1° / ±0,5° (Z=315) ===")
print('    (máng mở A -12,5° / B -8°, tay 328,5, khe máng 2 X 149-163)')
print(f'    Dải dung sai elev quanh WAIT {WAIT_ELEV}°: {-21.26:.2f} / {WAIT_ELEV} / {-17.26:.2f}°')
for elev in (-21.26, -19.26, -17.26):
    for yaw in (0.0, 0.5, 1.0, -1.0):
        w = scan_pairs(chute_boxes(-12.5, 4.5), arm_boxes(yaw, elev))
        ax = ''
        if w and w[3] is not None:
            a = w[3]
            ax = (f' — trục tách ({a[0]:+.2f}, {a[1]:+.2f}, {a[2]:+.2f})'
                  f' ~ {"X (ngang)" if abs(a[0]) > 0.9 else ("Y (dọc)" if abs(a[1]) > 0.9 else "chéo")}')
        print(f'  elev {elev}° yaw {yaw:+.1f}°: '
              f"{'SẠCH' if w is None else f'XUYÊN {w[0]:.2f} mm ({w[1]} x {w[2]}){ax}'}")
        if yaw in (1.0, -1.0) and elev in (-21.26, -19.26):
            check(f"K4'-elev{elev}-yaw{yaw}", w is None,
                  f"elev {elev}° yaw {yaw:+.1f}°: {'0 cặp' if w is None else f'xuyên {w[0]:.2f} mm'}")
print('  Đối chứng dải cũ (Z=318: -21,8°/-19,8°/-17,8°):')
for elev in (-21.8, -19.8, -17.8):
    w = scan_pairs(chute_boxes(-12.5, 4.5), arm_boxes(1.0, elev))
    print(f'  [Z=318] elev {elev}° yaw +1,0°: '
          f"{'SẠCH' if w is None else f'XUYÊN {w[0]:.2f} mm ({w[1]} x {w[2]})'}")

# ================================================================ K5' — CỬA SỔ O-1 Ở Z=315
print()
print("=== K5'. CỬA SỔ O-1 — XÁC NHẬN Ở Z=315 (điểm chờ cố định Z 207) ===")
dy_a = 140.0 - (-169.08)
z_a_max = 207.0 + math.sqrt(ARM*ARM - dy_a**2)
print(f'  (a) Cờ/chờ: dy={dy_a:.2f} mm -> Z <= {z_a_max:.2f} mm'
      f' (Z=315: khoảng cách {math.hypot(dy_a, 207.0 - 315.0):.2f} mm, biên {ARM - math.hypot(dy_a, 207.0 - 315.0):.2f} mm)')
dy_b = 140.0 - (-24.6)
z_b_max = 25.0 + math.sqrt((ARM + 10.0)**2 - dy_b**2)
print(f'  (b) R1: bóng Y -24,6 (lái gần 40,4) -> Z <= {z_b_max:.2f} mm')
dy_c = 140.0 - (-91.7)
z_c_max = 100.0 + math.sqrt((ARM + 10.0)**2 - dy_c**2)
print(f'  (c) R2: bóng Y -91,7 (lái gần 28,3) -> Z <= {z_c_max:.2f} mm')
print(f'  => Cửa sổ mới: Z <= {min(z_a_max, z_b_max, z_c_max):.2f} mm'
      f' (chặn bởi (a)); cận dưới cũ 315,3 VOID — cận dưới mới là cơ khí'
      f' (cột B12 cao 177 mm, đế Z 150 ở Z=315)')
check("K5'-cua-so", abs(z_a_max - 318.27) < 0.01, f"cửa sổ Z <= {z_a_max:.2f} mm (lệnh 318,27)")
for z_new in (315.0,):
    print(f'  Z={z_new}: ', end='')
    for zone in ('R1', 'R2', 'FIRE'):
        cy, cz = PLACE[zone]
        e = -math.degrees(math.atan2(z_new - cz, 140.0 - cy))
        reach = math.hypot(140.0 - cy, z_new - cz)
        print(f'{zone} {e:.2f}° (với {reach:.1f} mm)  ', end='')
        check(f"K5'-{zone}-goc", abs(e - PLACE_ELEV_C[zone]) < 0.01,
              f"{zone} {e:.2f}° (lệnh (C') {PLACE_ELEV_C[zone]}°)")
    d_wait = math.hypot(dy_a, 207.0 - z_new)
    print(f'| WAIT với {d_wait:.2f} mm (biên {ARM - d_wait:.2f} mm)')
    check("K5'-WAIT-bien", abs(ARM - d_wait - 1.09) < 0.01,
          f"WAIT với {d_wait:.2f} mm, biên {ARM - d_wait:.2f} mm (lệnh 1,09)")
    e_wait = -math.degrees(math.atan2(z_new - 207.0, dy_a))
    print(f'  elev WAIT ở Z=315: {e_wait:.2f}° (điểm chờ cố định — không phải -19,8°)')
    check("K5'-WAIT-elev", abs(e_wait - WAIT_ELEV) < 0.01,
          f"elev WAIT {e_wait:.2f}° (dùng {WAIT_ELEV}°)")

# ================================================================ K6' — BAO R01 + QUÉT TOÀN ĐƯỜNG D5 Ở Z=315
print()
print("=== K6'. BAO R01 + QUÉT TOÀN ĐƯỜNG D5 Ở Z=315 (dải bậc thang + rãnh (B)) ===")
print('    Bao dài = 280 - (Y_cốc - 30); quét elev +66,4° -> -19,26° bước 0,5°')
worst_l, worst_e = 0.0, None
e = 66.4
while e >= WAIT_ELEV - 1e-9:
    _, cy, _ = cup_at(0.0, e)
    L = 280.0 - (cy - CUP_R)
    if L > worst_l:
        worst_l, worst_e = L, round(e, 1)
    e -= 0.5
print(f'  Bao dài max {worst_l:.1f} mm tại elev {worst_e}° (giới hạn 500, biên {500 - worst_l:.1f} mm)')
check("K6'-bao-D5", worst_l <= 500.0, f"bao D5 max {worst_l:.1f} mm (lệnh 498,5)")
print(f'  WAIT: bao {280.0 - (WAIT[0] - CUP_R):.1f} mm (biên {500 - (280.0 - (WAIT[0] - CUP_R)):.1f} mm)')
print('  Quét toàn đường D5 (mọi cặp: máng A/B x tay, máng x vách bậc thang, tay x vách,')
print('  cốc x máng/vách, cột/ống x đĩa-rãnh (B)):')
agg = {}
e = 66.4
while e >= WAIT_ELEV - 1e-9:
    ch = chute_boxes(-12.5, 4.5)
    arm = arm_boxes(0.0, e)
    wall = front_wall_stepped(17.0)
    cup = [cup_box(0.0, e)]
    for (a, b) in ((ch, arm), (ch, wall), (arm, wall), (cup, ch), (cup, wall)):
        w = scan_pairs(a, b)
        if w:
            k = (w[1], w[2])
            if k not in agg or w[0] > agg[k][0]:
                agg[k] = (w[0], round(e, 1))
    _, cy, cz = cup_at(0.0, e)
    fs = flag_state(13.0)
    for r, z0, z1, nm in ((COL_R, *fs['col_z'], 'cột'),
                          (SLEEVE_R, *fs['sleeve_z'], 'ống')):
        p = slot_check(cy, cz, fs['axis_y'], r, z0, z1, -26.0, 9.60)
        if p is not None:
            k = (f'Đĩa x {nm}', 'rãnh (B)')
            if k not in agg or p > agg[k][0]:
                agg[k] = (p, round(e, 1))
    e -= 0.5
if not agg:
    print('  0 cặp trên toàn đường D5 — SẠCH')
for (a, b), (pen, el) in sorted(agg.items(), key=lambda kv: -kv[1][0]):
    print(f'  {a} x {b}: {pen:.2f} mm tại elev {el}°')
check("K6'-D5-0-cap", not agg, f"toàn đường D5: {len(agg)} cặp xuyên")
print(f'  Quét đường NÂNG (elev {WAIT_ELEV}° -> -4,0°, máng mở, cờ α=13°):')
agg2 = {}
e = WAIT_ELEV
while e <= -4.0 + 1e-9:
    ch = chute_boxes(-12.5, 4.5)
    arm = arm_boxes(0.0, e)
    wall = front_wall_stepped(17.0)
    cup = [cup_box(0.0, e)]
    for (a, b) in ((ch, arm), (ch, wall), (arm, wall), (cup, ch), (cup, wall)):
        w = scan_pairs(a, b)
        if w:
            k = (w[1], w[2])
            if k not in agg2 or w[0] > agg2[k][0]:
                agg2[k] = (w[0], round(e, 1))
    _, cy, cz = cup_at(0.0, e)
    fs = flag_state(13.0)
    for r, z0, z1, nm in ((COL_R, *fs['col_z'], 'cột'),
                          (SLEEVE_R, *fs['sleeve_z'], 'ống')):
        p = slot_check(cy, cz, fs['axis_y'], r, z0, z1, -26.0, 9.60)
        if p is not None:
            k = (f'Đĩa x {nm}', 'rãnh (B)')
            if k not in agg2 or p > agg2[k][0]:
                agg2[k] = (p, round(e, 1))
    e += 0.5
if not agg2:
    print('  0 cặp trên toàn đường nâng — SẠCH')
for (a, b), (pen, el) in sorted(agg2.items(), key=lambda kv: -kv[1][0]):
    print(f'  {a} x {b}: {pen:.2f} mm tại elev {el}°')
check("K6'-nang-0-cap", not agg2, f"đường nâng tới -4,0°: {len(agg2)} cặp xuyên")

# ================================================================ K7' — B15 / B22 SAU KHI SỬA GỐC (Lệnh 08 §4)
print()
print("=== K7'. B15 / B22 — XÁC NHẬN GỐC LOCAL ĐÃ SỬA (Lệnh 08 §4) ===")
print('  B15 gốc (140,10,230); local z ĐÚNG = Y-10 (trụ +0 / khối -10 / chốt -20):')
for nm, zloc, y_dung in (('trụ', 0, 10), ('khối bản lề', -10, 0),
                         ('chốt', -20, -10), ('flagArmPivot', -20, -10)):
    y_that = 10 + zloc
    ok = (y_that == y_dung)
    print(f'  {nm}: local z {zloc:+.0f} -> Y thật {y_that} (đúng {y_dung})'
          f' -> {"ĐÚNG" if ok else f"LỆCH {y_that - y_dung:+.0f} mm"}')
    check(f"K7'-B15-{nm}", ok, f"{nm} Y thật {y_that} == {y_dung}")
print('  B22 gốc (140,208,32); local ĐÚNG theo bảng Lệnh 08 §4:')
for nm, loc, dung in (('bánh trái', (-120, 0.5, 0), (20, 32.5, 208)),
                      ('bánh phải', (120, 0.5, 0), (260, 32.5, 208)),
                      ('mô-tơ M1', (-84, 0, 0), (56, 32, 208)),
                      ('mô-tơ M2', (84, 0, 0), (224, 32, 208)),
                      ('bánh thụ động trước', (0, -23, -168), (140, 9, 40)),
                      ('bánh thụ động sau', (0, -23, 32), (140, 9, 240))):
    x = 140 + loc[0]; z = 32 + loc[1]; y = 208 + loc[2]
    ok = (x == dung[0] and y == dung[2] and abs(z - dung[1]) < 0.01)
    print(f'  {nm}: local {loc} -> thật (X {x}, Y {y}, Z {z})'
          f' vs đúng (X {dung[0]}, Y {dung[2]}, Z {dung[1]}) -> {"ĐÚNG" if ok else "LỆCH"}')
    check(f"K7'-B22-{nm}", ok, f"{nm} thật (X {x}, Y {y}, Z {z})")

print()
print('=== K8. CHẨN ĐOÁN BỔ SUNG Ở Z=315 (cho nghiên cứu) ===')
print("  K8a — Cặp nào chặn đỉnh dải? (dải Z 70 -> 28 / 20, R1 elev -62,35° = (C') -2°)")
for top in (28.0, 20.0):
    for dy in (0.0, 0.5):
        pairs = []
        for A in arm_boxes(dy, -62.35):
            for B in front_wall(top):
                pen, _ = sat(A, B)
                if pen is not None:
                    pairs.append((round(pen, 2), A.name, B.name))
        pairs.sort(reverse=True)
        print(f'  đỉnh Z {top:.0f} yaw {dy:+.1f}°: {pairs if pairs else "SẠCH"}')
print('  K8b — Dư ở elev -17,26° / yaw ±1° sau nới khe 2 (cấu hình cuối):')
for yaw in (1.0, -1.0):
    pairs = []
    for A in chute_boxes(-12.5, 4.5):
        for B in arm_boxes(yaw, -17.26):
            pen, ax = sat(A, B)
            if pen is not None:
                pairs.append((round(pen, 2), A.name, B.name))
    pairs.sort(reverse=True)
    print(f'  elev -17,26° yaw {yaw:+.1f}°: {pairs if pairs else "SẠCH"}')
print('  K8c — Đường nâng tới elev -4,0° (dải bậc thang mid_top=17, rãnh (B), Z=315):')
agg3 = {}
e = WAIT_ELEV
while e <= -4.0 + 1e-9:
    ch = chute_boxes(-12.5, 4.5)
    arm = arm_boxes(0.0, e)
    wall = front_wall_stepped(17.0)
    cup = [cup_box(0.0, e)]
    for (a, b) in ((ch, arm), (ch, wall), (arm, wall), (cup, ch), (cup, wall)):
        w = scan_pairs(a, b)
        if w:
            k = (w[1], w[2])
            if k not in agg3 or w[0] > agg3[k][0]:
                agg3[k] = (w[0], round(e, 1))
    _, cy, cz = cup_at(0.0, e)
    fs = flag_state(13.0)
    for r, z0, z1, nm in ((COL_R, *fs['col_z'], 'cột'),
                          (SLEEVE_R, *fs['sleeve_z'], 'ống')):
        p = slot_check(cy, cz, fs['axis_y'], r, z0, z1, -26.0, 9.60)
        if p is not None:
            k = (f'Đĩa x {nm}', 'rãnh (B)')
            if k not in agg3 or p > agg3[k][0]:
                agg3[k] = (p, round(e, 1))
    e += 0.5
print('  ' + ('0 cặp — SẠCH (dải bậc thang mid_top=17, rãnh (B))'
               if not agg3 else str(agg3)))
check("K8c-nang--4do", not agg3, "đường nâng tới -4,0°: 0 cặp")

print()
if fails:
    print(f'VERDICT SCRIPT Z=315: {len(fails)} kiểm tra KHÔNG ĐẠT: {fails}')
    sys.exit(1)
print('VERDICT SCRIPT Z=315: ĐẠT — toàn bộ SAT ở trục Z=315: dải bậc thang 0 cặp,'
      ' rãnh (B) D5/cắm/nâng/lùi SẠCH, bao D5 ≤ 500 mm, cửa sổ O-1 + bộ (C\') khớp lệnh.')
sys.exit(0)
