import {
  BOT2_CONSTANTS,
  BOT2_MODULES,
  BOT2_PARTS_B24,
  LASER_PLATES,
  MANDATORY_TESTS_T1_T8,
  PORT_BUDGET,
  PRICED_BOM,
  R01_POSE_CHECKS,
  computeBomKnownTotalVnd,
  countBomUnpricedItems,
  type LaserPlateSpec,
} from "../data/bot2ModelBSpecs";

/**
 * Generate a clean, accurate SVG technical laser-cut drawing for a flat Formex/Mica plate.
 * Scale: 1 user unit = 1 mm with millimeter coordinate grid, origin datum (0,0), M3 holes,
 * parametric hole annotations ("CHỜ ĐO T..."), and tolerance notes.
 */
export function generatePlateSvg(plate: LaserPlateSpec): string {
  const pad = 32;
  const viewW = plate.widthMm + pad * 2;
  const viewH = plate.heightMm + pad * 2 + 34;
  const ox = pad;
  const oy = pad + plate.heightMm; // Y-up mechanical datum -> SVG Y-down

  const holesSvg = plate.holes
    .map((h) => {
      const cx = ox + h.xMm;
      const cy = oy - h.yMm;
      const r = h.diameterMm / 2;
      const strokeColor = h.isParametric ? "#d97706" : "#dc2626";
      const dashAttr = h.isParametric ? ` stroke-dasharray="1.2,0.8"` : "";
      return `
    <g>
      <circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="none" stroke="${strokeColor}" stroke-width="0.5"${dashAttr} />
      <line x1="${(cx - r - 2).toFixed(2)}" y1="${cy.toFixed(2)}" x2="${(cx + r + 2).toFixed(2)}" y2="${cy.toFixed(2)}" stroke="#64748b" stroke-width="0.2" />
      <line x1="${cx.toFixed(2)}" y1="${(cy - r - 2).toFixed(2)}" x2="${cx.toFixed(2)}" y2="${(cy + r + 2).toFixed(2)}" stroke="#64748b" stroke-width="0.2" />
      <text x="${(cx + r + 1.5).toFixed(2)}" y="${(cy - 1.5).toFixed(2)}" font-family="monospace" font-size="3.1" fill="${h.isParametric ? "#b45309" : "#334155"}">${h.label} (${h.xMm},${h.yMm}) Ø${h.diameterMm}${h.isParametric ? " [THAM SỐ]" : ""}</text>
    </g>`;
    })
    .join("");

  const cutoutsSvg = (plate.cutouts ?? [])
    .map((c) => {
      const x = ox + c.xMm;
      const y = oy - c.yMm - c.hMm;
      return `
    <g>
      <rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${c.wMm.toFixed(2)}" height="${c.hMm.toFixed(2)}" fill="none" stroke="#dc2626" stroke-width="0.55" />
      <text x="${(x + c.wMm / 2).toFixed(2)}" y="${(y + c.hMm / 2 + 1.2).toFixed(2)}" text-anchor="middle" font-family="monospace" font-size="3.4" fill="#475569">${c.label} (${c.wMm}×${c.hMm})</text>
    </g>`;
    })
    .join("");

  const statusBanner =
    plate.measureStatus === "ĐÃ CHỐT (Đủ số cắt/vẽ)"
      ? `TRẠNG THÁI: ĐÃ CHỐT KÍCH THƯỚC CHÍNH — ĐỦ SỐ CẮT LASER`
      : `TRẠNG THÁI: CÓ THAM SỐ CHỜ ĐO THẬT (${plate.pendingTestRef ?? "Xem Phần 3 T1–T8"}) — KHÔNG CẮT LỖ CỐ ĐỊNH THEO SỐ BỊA`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${viewW}mm" height="${viewH}mm" viewBox="0 0 ${viewW} ${viewH}">
  <rect x="0" y="0" width="${viewW}" height="${viewH}" fill="#ffffff" />
  <!-- Outer cut line (Laser Red) -->
  <rect x="${ox}" y="${pad}" width="${plate.widthMm}" height="${plate.heightMm}" fill="#f8fafc" stroke="#dc2626" stroke-width="0.7" />
  <!-- Origin datum (0,0) -->
  <circle cx="${ox}" cy="${oy}" r="2.2" fill="#1d4ed8" />
  <text x="${ox - 2}" y="${oy + 6}" font-family="monospace" font-size="4.2" font-weight="bold" fill="#1d4ed8">O(0,0)</text>
  <!-- Overall dimensions & part code -->
  <text x="${ox + plate.widthMm / 2}" y="${pad - 11}" text-anchor="middle" font-family="monospace" font-size="4.8" font-weight="bold" fill="#0f172a">[${plate.partCode}] ${plate.plateCode} · ${plate.name}</text>
  <text x="${ox + plate.widthMm / 2}" y="${pad - 4.5}" text-anchor="middle" font-family="monospace" font-size="3.9" font-weight="bold" fill="${plate.measureStatus === "ĐÃ CHỐT (Đủ số cắt/vẽ)" ? "#047857" : "#b45309"}">${plate.widthMm}×${plate.heightMm}×${plate.thicknessMm} mm (${plate.material}) · SL: ${plate.quantity} · ${statusBanner}</text>
  <text x="${ox + plate.widthMm / 2}" y="${oy + 12}" text-anchor="middle" font-family="monospace" font-size="3.6" fill="#334155">Dung sai cat laser: ${plate.toleranceMm} | ${plate.originNote}</text>
  <text x="${ox + plate.widthMm / 2}" y="${oy + 19}" text-anchor="middle" font-family="monospace" font-size="3.4" fill="#475569">Lap rap: ${plate.assemblyNote}</text>
  ${cutoutsSvg}
  ${holesSvg}
</svg>`;
}

/**
 * Generate a real, valid AutoCAD R12 DXF (AC1009) laser-cut drawing with CUT layer (outer + cutouts + M3 holes),
 * PARAMETRIC_HOLES layer, and TEXT annotations in exact millimeter coordinates.
 */
export function generatePlateDxf(plate: LaserPlateSpec): string {
  const lines: string[] = [
    "0",
    "SECTION",
    "2",
    "HEADER",
    "9",
    "$ACADVER",
    "1",
    "AC1009",
    "9",
    "$INSUNITS",
    "70",
    "4", // Millimeters
    "0",
    "ENDSEC",
    "0",
    "SECTION",
    "2",
    "ENTITIES",
  ];

  const addLine = (
    layer: string,
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ) => {
    lines.push(
      "0",
      "LINE",
      "8",
      layer,
      "10",
      x1.toFixed(3),
      "20",
      y1.toFixed(3),
      "30",
      "0.0",
      "11",
      x2.toFixed(3),
      "21",
      y2.toFixed(3),
      "31",
      "0.0"
    );
  };

  const addRect = (
    layer: string,
    x: number,
    y: number,
    w: number,
    h: number
  ) => {
    addLine(layer, x, y, x + w, y);
    addLine(layer, x + w, y, x + w, y + h);
    addLine(layer, x + w, y + h, x, y + h);
    addLine(layer, x, y + h, x, y);
  };

  const addCircle = (layer: string, cx: number, cy: number, r: number) => {
    lines.push(
      "0",
      "CIRCLE",
      "8",
      layer,
      "10",
      cx.toFixed(3),
      "20",
      cy.toFixed(3),
      "30",
      "0.0",
      "40",
      r.toFixed(3)
    );
  };

  const addText = (
    layer: string,
    x: number,
    y: number,
    height: number,
    text: string
  ) => {
    lines.push(
      "0",
      "TEXT",
      "8",
      layer,
      "10",
      x.toFixed(3),
      "20",
      y.toFixed(3),
      "30",
      "0.0",
      "40",
      height.toFixed(2),
      "1",
      text
    );
  };

  // Outer perimeter contour
  addRect("CUT_OUTER", 0, 0, plate.widthMm, plate.heightMm);

  // Inner cutouts
  for (const c of plate.cutouts ?? []) {
    addRect("CUT_INNER", c.xMm, c.yMm, c.wMm, c.hMm);
    addText("NOTES", c.xMm + 2, c.yMm + 2, 3.0, c.label);
  }

  // M3/M4 screw holes
  for (const h of plate.holes) {
    const layer = h.isParametric ? "HOLES_PARAMETRIC_WAIT_TEST" : "HOLES_M3_LOCKED";
    addCircle(layer, h.xMm, h.yMm, h.diameterMm / 2);
    addText(
      "NOTES",
      h.xMm + h.diameterMm,
      h.yMm,
      2.4,
      `${h.label} (${h.xMm},${h.yMm}) D${h.diameterMm}${h.isParametric ? " [PARAM]" : ""}`
    );
  }

  // Title block text
  addText(
    "NOTES",
    0,
    -10,
    4.2,
    `[${plate.partCode}] ${plate.plateCode} | ${plate.material} | ${plate.widthMm}x${plate.heightMm}x${plate.thicknessMm}mm | ${plate.measureStatus}`
  );
  addText("NOTES", 0, -17, 3.3, `TOL: ${plate.toleranceMm} | ${plate.originNote}`);
  if (plate.pendingTestRef) {
    addText("NOTES", 0, -24, 3.3, `NOTE: ${plate.pendingTestRef}`);
  }

  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\n");
}

/**
 * Generate Real Priced BOM CSV (P0-05 & CG-5 Lệnh 02) with verified Vietnamese prices & honest "chưa có giá" items
 */
export function generatePricedBomCsv(): string {
  const header = [
    "Ma_BOM",
    "Ma_Manh_B01_B24",
    "Ten_Hang_Muc",
    "Nhom",
    "Quy_Cach_Va_Ghi_Chu",
    "Don_Vi",
    "So_Luong",
    "Don_Gia_VND",
    "Thanh_Tien_VND",
    "Trang_Thai_Gia",
    "Nguon_Gia",
  ];

  const rows = PRICED_BOM.map((item) => [
    item.code,
    `"${item.partCodes.join(", ")}"`,
    `"${item.name}"`,
    `"${item.category}"`,
    `"${item.spec}"`,
    item.unit,
    String(item.qty),
    item.unitPriceVnd !== null ? String(item.unitPriceVnd) : `"chưa có giá"`,
    item.unitPriceVnd !== null
      ? String(item.qty * item.unitPriceVnd)
      : `"chưa có giá"`,
    `"${item.priceStatus}"`,
    `"${item.source}"`,
  ]);

  const knownTotal = computeBomKnownTotalVnd();
  const unpricedCount = countBomUnpricedItems();

  rows.push([
    "TONG_DA_CO_GIA",
    `"B01..B24"`,
    `"TONG CONG PHAN DA CO GIA CONG KHAI / NHA CUNG CAP (Chua chot tong tuyet doi vi con ${unpricedCount} mon chua co gia theo CG-5)"`,
    "",
    `"24 manh B01-B24 · 13 cum 3D · 4 TT + 5 Servo (S5 du phong)"`,
    "VND",
    "1",
    String(knownTotal),
    String(knownTotal),
    `"Da cong khop phan co gia + ${unpricedCount} mon cho bao gia T4"`,
    `"Thing Edges + HShop/NShop/Xuong CNC VN"`,
  ]);

  return [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

/**
 * Generate complete Machine-Readable Blueprint JSON (24 Parts B01-B24 + T1-T8 + BOM + R01 + Ports + 13 Modules + Laser Plates)
 */
export function generateFullBlueprintJson(): string {
  const payload = {
    generatedAt: new Date().toISOString(),
    constants: BOT2_CONSTANTS,
    partsB01ToB24: {
      totalCount: BOT2_PARTS_B24.length,
      lockedCount: BOT2_PARTS_B24.filter(
        (p) => p.measureStatus === "ĐÃ CHỐT (Đủ số cắt/vẽ)"
      ).length,
      parametricUnmeasuredCount: BOT2_PARTS_B24.filter(
        (p) => p.measureStatus !== "ĐÃ CHỐT (Đủ số cắt/vẽ)"
      ).length,
      items: BOT2_PARTS_B24,
    },
    mandatoryTestsT1ToT8: MANDATORY_TESTS_T1_T8,
    r01Checks: R01_POSE_CHECKS,
    portBudget: PORT_BUDGET,
    modules13: BOT2_MODULES,
    laserPlates: LASER_PLATES,
    pricedBom: {
      items: PRICED_BOM,
      knownTotalVnd: computeBomKnownTotalVnd(),
      unpricedItemCount: countBomUnpricedItems(),
      note: "Theo CG-5 Lệnh 02: món chưa chốt thông số (B17–B19 chờ T4) ghi rõ 'chưa có giá', không chốt tổng tuyệt đối khi còn món chưa có giá.",
    },
  };
  return JSON.stringify(payload, null, 2);
}

export function triggerTextDownload(
  filename: string,
  content: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
