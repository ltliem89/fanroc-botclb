// Xuất bản vẽ laser (SVG/DXF), BOM CSV và blueprint JSON cho Bot 1 — Mẫu A.
import {
  BELT_FIT_CONFLICT,
  BOT1_CONSTANTS,
  BOT1_PARTS,
  LASER_PLATES,
  MATCH_SCORE,
  MEASUREMENTS,
  PORT_BUDGET,
  PRICED_BOM,
  R01_ROWS,
  bomHasUnpriced,
  computeBomPricedTotalVnd,
  type LaserPlateSpec,
} from "../data/bot1ModelASpecs";

/**
 * Generate a clean, accurate SVG technical laser-cut drawing for a flat Formex/Mica plate.
 * Scale: 1 user unit = 1 mm with millimeter coordinate grid, origin datum (0,0), M3 holes & tolerance notes.
 */
export function generatePlateSvg(plate: LaserPlateSpec): string {
  const pad = 28;
  const viewW = plate.widthMm + pad * 2;
  const viewH = plate.heightMm + pad * 2 + 28;
  const ox = pad;
  const oy = pad + plate.heightMm; // Y-up mechanical datum -> SVG Y-down

  const holesSvg = plate.holes
    .map((h) => {
      const cx = ox + h.xMm;
      const cy = oy - h.yMm;
      const r = h.diameterMm / 2;
      return `
    <g>
      <circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="none" stroke="#dc2626" stroke-width="0.45" />
      <line x1="${(cx - r - 2).toFixed(2)}" y1="${cy.toFixed(2)}" x2="${(cx + r + 2).toFixed(2)}" y2="${cy.toFixed(2)}" stroke="#64748b" stroke-width="0.2" />
      <line x1="${cx.toFixed(2)}" y1="${(cy - r - 2).toFixed(2)}" x2="${cx.toFixed(2)}" y2="${(cy + r + 2).toFixed(2)}" stroke="#64748b" stroke-width="0.2" />
      <text x="${(cx + r + 1.5).toFixed(2)}" y="${(cy - 1.5).toFixed(2)}" font-family="monospace" font-size="3.2" fill="#334155">${h.label} (${h.xMm},${h.yMm}) Ø${h.diameterMm}</text>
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
      <text x="${(x + c.wMm / 2).toFixed(2)}" y="${(y + c.hMm / 2 + 1.2).toFixed(2)}" text-anchor="middle" font-family="monospace" font-size="3.5" fill="#475569">${c.label} (${c.wMm}×${c.hMm})</text>
    </g>`;
    })
    .join("");

  const paramNote = plate.parametricNote
    ? `<text x="${ox + plate.widthMm / 2}" y="${oy + 26}" text-anchor="middle" font-family="monospace" font-size="4" font-weight="bold" fill="#dc2626">${plate.parametricNote}</text>`
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${viewW}mm" height="${viewH}mm" viewBox="0 0 ${viewW} ${viewH}">
  <rect x="0" y="0" width="${viewW}" height="${viewH}" fill="#ffffff" />
  <!-- Outer cut line (Laser Red) -->
  <rect x="${ox}" y="${pad}" width="${plate.widthMm}" height="${plate.heightMm}" fill="#f8fafc" stroke="#dc2626" stroke-width="0.7" />
  <!-- Origin datum (0,0) -->
  <circle cx="${ox}" cy="${oy}" r="2.2" fill="#1d4ed8" />
  <text x="${ox - 2}" y="${oy + 6}" font-family="monospace" font-size="4.2" font-weight="bold" fill="#1d4ed8">O(0,0)</text>
  <!-- Overall dimensions -->
  <text x="${ox + plate.widthMm / 2}" y="${pad - 6}" text-anchor="middle" font-family="monospace" font-size="5" font-weight="bold" fill="#0f172a">${plate.plateCode} · ${plate.name} · ${plate.widthMm}×${plate.heightMm}×${plate.thicknessMm} mm (${plate.material}) · SL: ${plate.quantity}</text>
  <text x="${ox + plate.widthMm / 2}" y="${oy + 12}" text-anchor="middle" font-family="monospace" font-size="3.8" fill="#334155">Dung sai cat laser: ${plate.toleranceMm} | ${plate.originNote}</text>
  <text x="${ox + plate.widthMm / 2}" y="${oy + 19}" text-anchor="middle" font-family="monospace" font-size="3.5" fill="#475569">Lap rap: ${plate.assemblyNote}</text>
  ${paramNote}
  ${cutoutsSvg}
  ${holesSvg}
</svg>`;
}

/**
 * Generate a real, valid AutoCAD R12 DXF (AC1009) laser-cut drawing with CUT layer (outer + cutouts + M3 holes)
 * and TEXT annotations in exact millimeter coordinates.
 */
export function generatePlateDxf(plate: LaserPlateSpec): string {
  const lines: string[] = [
    "0", "SECTION", "2", "HEADER",
    "9", "$ACADVER", "1", "AC1009",
    "9", "$INSUNITS", "70", "4", // Millimeters
    "0", "ENDSEC",
    "0", "SECTION", "2", "ENTITIES",
  ];

  const addLine = (layer: string, x1: number, y1: number, x2: number, y2: number) => {
    lines.push("0", "LINE", "8", layer,
      "10", x1.toFixed(3), "20", y1.toFixed(3), "30", "0.0",
      "11", x2.toFixed(3), "21", y2.toFixed(3), "31", "0.0");
  };

  const addRect = (layer: string, x: number, y: number, w: number, h: number) => {
    addLine(layer, x, y, x + w, y);
    addLine(layer, x + w, y, x + w, y + h);
    addLine(layer, x + w, y + h, x, y + h);
    addLine(layer, x, y + h, x, y);
  };

  const addCircle = (layer: string, cx: number, cy: number, r: number) => {
    lines.push("0", "CIRCLE", "8", layer,
      "10", cx.toFixed(3), "20", cy.toFixed(3), "30", "0.0", "40", r.toFixed(3));
  };

  const addText = (layer: string, x: number, y: number, height: number, text: string) => {
    lines.push("0", "TEXT", "8", layer,
      "10", x.toFixed(3), "20", y.toFixed(3), "30", "0.0",
      "40", height.toFixed(2), "1", text);
  };

  addRect("CUT_OUTER", 0, 0, plate.widthMm, plate.heightMm);
  for (const c of plate.cutouts ?? []) {
    addRect("CUT_INNER", c.xMm, c.yMm, c.wMm, c.hMm);
    addText("NOTES", c.xMm + 2, c.yMm + 2, 3.0, c.label);
  }
  for (const h of plate.holes) {
    addCircle("HOLES_M3", h.xMm, h.yMm, h.diameterMm / 2);
    addText("NOTES", h.xMm + h.diameterMm, h.yMm, 2.5, `${h.label} D${h.diameterMm}`);
  }
  addText("NOTES", 0, -10, 4.5,
    `${plate.plateCode} | ${plate.material} | ${plate.widthMm}x${plate.heightMm}x${plate.thicknessMm}mm | TOL ${plate.toleranceMm}`);
  addText("NOTES", 0, -18, 3.5, plate.originNote);
  if (plate.parametricNote) addText("NOTES", 0, -26, 4.0, plate.parametricNote);

  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\n");
}

/**
 * BOM CSV — chỉ món có giá thật mới có đơn giá; món chưa có giá ghi rõ.
 * Không chốt tổng tuyệt đối khi còn món chưa có giá (CG-5).
 */
export function generatePricedBomCsv(): string {
  const header = [
    "Ma_Vat_Tu", "Ten_Hang_Muc", "Quy_Cach", "Don_Vi", "So_Luong",
    "Don_Gia_VND", "Thanh_Tien_VND", "Trang_Thai_Gia", "Nguon_Gia",
  ];
  const rows = PRICED_BOM.map((item) => [
    item.code,
    `"${item.name}"`,
    `"${item.spec}"`,
    item.unit,
    String(item.qty),
    item.unitPriceVnd === null ? "" : String(item.unitPriceVnd),
    item.unitPriceVnd === null ? "" : String(item.qty * item.unitPriceVnd),
    `"${item.unitPriceVnd === null ? "chưa có giá" : "giá thật"}"`,
    `"${item.source}"`,
  ]);
  const pricedTotal = computeBomPricedTotalVnd();
  rows.push([
    "TONG_DA_CO_GIA",
    `"TONG CAC MON DA CO GIA - BOT 1 MAU A (FANROC V4)"`,
    `"${bomHasUnpriced() ? "CHUA CHOT TONG TUYET DOI - con mon chua co gia" : "Da cong khop"}"`,
    "VND", "1", String(pricedTotal), String(pricedTotal),
    `"${bomHasUnpriced() ? "chưa chốt" : "Đã cộng khớp"}"`,
    `"thingedges.com + gia cong khai"`,
  ]);
  return [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

/** Blueprint JSON đầy đủ: hằng số + 23 mảnh + R01 + cổng + BOM + phép đo. */
export function generateFullBlueprintJson(): string {
  const payload = {
    generatedAt: new Date().toISOString(),
    bot: "Bot 1 — ThingBot 01 — Mẫu A (băng nghiêng + tay 2 bậc, không leo)",
    repo: "ltliem89/fanroc-botclb",
    constants: BOT1_CONSTANTS,
    beltFitConflict: BELT_FIT_CONFLICT,
    parts: BOT1_PARTS,
    laserPlates: LASER_PLATES,
    r01Checks: R01_ROWS,
    portBudget: PORT_BUDGET,
    matchScore: MATCH_SCORE,
    measurements: MEASUREMENTS,
    pricedBom: {
      items: PRICED_BOM,
      pricedSubtotalVnd: computeBomPricedTotalVnd(),
      hasUnpricedItems: bomHasUnpriced(),
      note: "Chỉ cộng các món đã có giá thật. Không chốt tổng tuyệt đối khi còn món chưa có giá (CG-5).",
    },
  };
  return JSON.stringify(payload, null, 2);
}

export function triggerTextDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
