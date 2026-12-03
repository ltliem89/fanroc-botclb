import fs from "fs";
import path from "path";
import * as THREE from "three";
import {
  BOT2_CONSTANTS,
  BOT2_MODULES,
  BOT2_PARTS_B24,
  LASER_PLATES,
  MANDATORY_TESTS_T1_T8,
  PORT_BUDGET,
  R01_POSE_CHECKS,
  computeBomKnownTotalVnd,
  countBomUnpricedItems,
} from "../src/data/bot2ModelBSpecs";
import { buildBot2ModelBAssembly } from "../src/three/bot2ModelBBuilder";
import type { CadMaterialLibrary } from "../src/three/materials";
import {
  generateFullBlueprintJson,
  generatePlateDxf,
  generatePlateSvg,
  generatePricedBomCsv,
} from "../src/utils/cadExporters";

/**
 * Headless Node material stub (no DOM/Canvas needed) so Three.js builds the exact 1:1 mm
 * geometry tree in Node to export valid ASCII .STL files & run AABB collision + scale scans!
 */
function createHeadlessMaterials(): CadMaterialLibrary {
  const mat = () => new THREE.MeshStandardMaterial({ color: 0x64748b });
  const phys = () => new THREE.MeshPhysicalMaterial({ color: 0x94a3b8 });
  return {
    formexDark: mat(),
    formexWhite: mat(),
    micaClear: phys(),
    augerTubeClear: phys(),
    petgSlate: mat(),
    petgDark: mat(),
    petgOrange: mat(),
    petgCyan: mat(),
    ttYellowAbs: mat(),
    ttWhiteShaft: mat(),
    motorSteel: phys(),
    wormGearBrass: phys(),
    wormShaftSteel: phys(),
    brassStandoff: phys(),
    steelFastener: phys(),
    rubberTire: mat(),
    wheelRimYellow: mat(),
    gt2BeltBlack: mat(),
    dyneemaCable: mat(),
    batteryCellBlue: mat(),
    pcbShield: mat(),
    pcbCore: mat(),
    tcsSensorBlue: mat(),
    connectorWhite: mat(),
    servoMg996Black: mat(),
    servoSg90Blue: mat(),
    ballOrange: mat(),
    ballBlue: mat(),
    flagRed: mat(),
    arenaMountain: mat(),
    arenaFireZone: mat(),
    arenaLadderSteel: mat(),
    setXRayMode: () => {},
    dispose: () => {},
  };
}

function main() {
  const outRoot = path.resolve(process.cwd(), "public/deliverables");
  const laserDir = path.join(outRoot, "laser");
  const stlDir = path.join(outRoot, "stl");
  fs.mkdirSync(laserDir, { recursive: true });
  fs.mkdirSync(stlDir, { recursive: true });

  // 1. Export all 8 flat laser-cut plates to DXF (AC1009) & SVG (1:1 mm)
  for (const plate of LASER_PLATES) {
    fs.writeFileSync(
      path.join(laserDir, `${plate.plateCode}.dxf`),
      generatePlateDxf(plate),
      "utf-8"
    );
    fs.writeFileSync(
      path.join(laserDir, `${plate.plateCode}.svg`),
      generatePlateSvg(plate),
      "utf-8"
    );
  }

  // 2. Build headless 1:1 mm Three.js assembly
  const materials = createHeadlessMaterials();
  const assembly = buildBot2ModelBAssembly(materials);

  // 3. Export real ASCII STL files for all PETG 3D-printed modules
  const stlModules = BOT2_MODULES.filter((m) => m.hasStl);
  const stlSummary: string[] = [];
  for (const mod of stlModules) {
    const stlText = assembly.exportModuleStl(mod.id);
    const filename = `${mod.code}_${mod.id}.stl`;
    fs.writeFileSync(path.join(stlDir, filename), stlText, "utf-8");
    const facets = (stlText.match(/facet normal/g) || []).length;
    stlSummary.push(
      `- \`stl/${filename}\` — [${mod.b24Codes.join(", ")}] ${mod.name} (${mod.dimensionsMm.length}×${mod.dimensionsMm.width}×${mod.dimensionsMm.height} mm, ${facets} tam giác)`
    );
  }

  // 4. Priced BOM CSV & Blueprint JSON
  fs.writeFileSync(
    path.join(outRoot, "BOM_BOT2_MAU_B.csv"),
    generatePricedBomCsv(),
    "utf-8"
  );
  fs.writeFileSync(
    path.join(outRoot, "BOT2_MAU_B_BLUEPRINT.json"),
    generateFullBlueprintJson(),
    "utf-8"
  );

  // 5. Real Scale 1:1 mm Verification + Live AABB Collision Scans at 0/25/50/75%
  const scaleChecks = assembly.verifyScaleChecks();
  const collisionScans = [0, 25, 50, 75].map((pct) =>
    assembly.scanCollisions(pct)
  );

  const lockedCount = BOT2_PARTS_B24.filter((p) =>
    p.measureStatus.startsWith("ĐÃ CHỐT")
  ).length;
  const unmeasuredCount = BOT2_PARTS_B24.filter((p) =>
    p.measureStatus.startsWith("CHƯA ĐO")
  ).length;

  const reportLines: string[] = [
    `# Báo Cáo Kiểm Định Lệnh 02 · Bot 2 — Mẫu B (FANROC 2026–2027 · CYAN FLAMES · Luật V4)`,
    ``,
    `- **Định danh Bot**: Bot 2 ("ThingBot 02") · Repo \`ltliem89/fanroc-bot2\` · Thiết kế Mẫu B (§B + §0 + §7)`,
    `- **Tỷ lệ 3D chuẩn**: 1 Three.js unit = 1.0 mm`,
    `- **Bảng 24 mảnh B01–B24**: ${lockedCount} mảnh \`ĐÃ CHỐT\` + ${unmeasuredCount} mảnh \`CHƯA ĐO — PHẢI ĐO THẬT\` (để dạng tham số chỉnh được + gắn phép thử T1–T8)`,
    `- **Tổng số cụm 3D phân rã**: ${BOT2_MODULES.length} cụm (\`B2-01\` .. \`B2-13\`)`,
    `- **Tổng dự toán BOM đã có giá công khai (CG-5)**: ${computeBomKnownTotalVnd().toLocaleString("vi-VN")} ₫ (+ ${countBomUnpricedItems()} mục ghi rõ \`chưa có giá\`)`,
    `- **Cửa sổ tâm cốc nhả (§2.3)**: Trục tháp lùi \`${BOT2_CONSTANTS.turretSetbackFromFrontMm} mm\`, tầm với hiệu dụng \`L_eff = ${BOT2_CONSTANTS.armEffectiveLengthMm} mm\` → tâm cốc ở \`${BOT2_CONSTANTS.cupCenterExtensionNominalMm} mm\` ngoài mặt trước (nằm chính giữa cửa sổ \`187–190 mm\`)`,
    `- **P12 Compliance**: Robot chỉ móc vào xà leo \`657.4 mm\` (ống Ø20 mm) tại Khu Đất hoặc hoãn leo theo phép thử T4 (\`242đ → 220đ\`), tuyệt đối không trèo lên núi.`,
    ``,
    `## 1. Bảng 24 Mảnh B01–B24 (12 Đã chốt + 12 Chưa đo — Phải đo thật)`,
    `| Mã | Tên & Hình dạng mảnh | Cụm 3D | Vật liệu & Độ dày | Kích thước Lệnh 02 | Trạng thái | Phép thử |`,
    `|---|---|---|---|---|---|---|`,
    ...BOT2_PARTS_B24.map(
      (p) =>
        `| **${p.partCode}** | ${p.nameAndShape} | \`${p.moduleId}\` | ${p.materialAndThickness} | ${p.fullDimensionsText} | **${p.measureStatus}** | ${p.pendingTestCode ?? "—"} |`
    ),
    ``,
    `## 2. Bảng 8 Phép Thử Bắt Buộc T1–T8`,
    ...MANDATORY_TESTS_T1_T8.map(
      (t) =>
        `- **${t.testCode} (${t.title})** [${t.blockedParts.join(", ")}]: ${t.methodAndTools} → **Ngưỡng ĐẠT**: ${t.passCriteria} | **Nếu trượt**: ${t.fallbackIfFail}`
    ),
    ``,
    `## 3. Kiểm định tỷ lệ 1:1 mm (3 phép đo trực tiếp trên Box3 Three.js)`,
    ...scaleChecks.map(
      (s) =>
        `- **${s.name}**: kỳ vọng \`${s.expectedMm}\` · đo thực tế \`${s.measuredMm}\` → **${s.pass ? "ĐẠT" : "LỖI"}**`
    ),
    ``,
    `## 4. Kết quả quét va chạm AABB (0% / 25% / 50% / 75% phân rã)`,
    ...collisionScans.map((c) => {
      const details =
        c.collisions.length === 0
          ? "0 va chạm ngoài ý muốn"
          : c.collisions
              .map(
                (p) =>
                  `${p.moduleA} ↔ ${p.moduleB} (${p.overlapMm.join("×")} mm)`
              )
              .join("; ");
      return `- **Phân rã ${c.explodePercent}%**: kiểm ${c.pairsChecked} cặp mảnh → **${c.pass ? "ĐẠT" : "CẦN SỬA"}** (${details})`;
    }),
    ``,
    `## 5. Bảng kiểm R01 mọi tư thế (§4.5 Lệnh 02 — Kể cả khóa xoay ≥66.4° & leo xà 657.4 mm)`,
    ...R01_POSE_CHECKS.map(
      (r) =>
        `- **${r.poseName}**: Danh nghĩa \`${r.lengthMm}×${r.widthMm}×${r.heightMm} mm\`, Worst-case \`${r.worstCaseLengthMm}×${r.worstCaseWidthMm}×${r.worstCaseHeightMm} mm\` (Luật: ${r.limitText}, biên ${r.minMarginMm} mm) → **${r.status}** (${r.note})`
    ),
    ``,
    `## 6. Ngân sách cổng ThingBot (4/4 TT · 4/5 Servo · S5 Dự Phòng Trống)`,
    ...PORT_BUDGET.map(
      (p) => `- **${p.port}**: ${p.device} — ${p.functionDesc} (**${p.status}**)`
    ),
    ``,
    `## 7. Danh sách file Laser DXF/SVG (${LASER_PLATES.length} tấm) & STL PETG (${stlModules.length} file)`,
    ...LASER_PLATES.map(
      (lp) =>
        `- \`laser/${lp.plateCode}.dxf\` & \`.svg\` — [${lp.partCode}] ${lp.name} (${lp.widthMm}×${lp.heightMm}×${lp.thicknessMm} mm, **${lp.measureStatus}**)`
    ),
    ...stlSummary,
  ];

  fs.writeFileSync(
    path.join(outRoot, "R01_PORT_COLLISION_REPORT.md"),
    reportLines.join("\n"),
    "utf-8"
  );

  // Print concise verification stdout
  console.log("=== DELIVERABLES GENERATED (LENH 02) ===");
  console.log(
    `B01-B24 catalog: ${BOT2_PARTS_B24.length} parts (${lockedCount} locked, ${unmeasuredCount} parametric)`
  );
  console.log(`Laser plates: ${LASER_PLATES.length * 2} files (DXF + SVG)`);
  console.log(`PETG STL files: ${stlModules.length} files`);
  console.log("Scale checks:");
  for (const s of scaleChecks) {
    console.log(`  [${s.pass ? "PASS" : "FAIL"}] ${s.name}: ${s.measuredMm}`);
  }
  console.log("AABB Collision scans:");
  for (const c of collisionScans) {
    console.log(
      `  [${c.pass ? "PASS" : "FAIL"}] ${c.explodePercent}% (${c.pairsChecked} pairs): ${c.collisions.length} collisions`
    );
    for (const col of c.collisions) {
      console.log(
        `     CLASH: ${col.moduleA} <-> ${col.moduleB} overlap=${col.overlapMm.join("x")}mm`
      );
    }
  }

  assembly.dispose();
}

main();
