import fs from "fs";
import path from "path";
import * as THREE from "three";
import {
  BOT2_CONSTANTS,
  BOT2_MODULES,
  LASER_PLATES,
  PORT_BUDGET,
  R01_POSE_CHECKS,
  computeBomTotalVnd,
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

  // 1. Export all 5 flat laser-cut plates to DXF (AC1009) & SVG (1:1 mm)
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
      `- \`stl/${filename}\` — ${mod.name} (${mod.dimensionsMm.length}×${mod.dimensionsMm.width}×${mod.dimensionsMm.height} mm, ${facets} tam giác)`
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

  const reportLines: string[] = [
    `# Báo Cáo Kiểm Định Bot 2 — Mẫu B (FANROC 2026–2027 · CYAN FLAMES · Luật V4)`,
    ``,
    `- **Tỷ lệ 3D chuẩn**: 1 Three.js unit = 1.0 mm`,
    `- **Tổng số mảnh ghép phân rã**: ${BOT2_MODULES.length} cụm (\`B2-01\` .. \`B2-13\`)`,
    `- **Tổng dự toán BOM (đã cộng khớp)**: ${computeBomTotalVnd().toLocaleString("vi-VN")} ₫`,
    `- **P12 Compliance**: Robot chỉ móc vào thanh thang 650 mm trong Khu Đất, tuyệt đối không trèo lên núi.`,
    ``,
    `## 1. Kiểm định tỷ lệ 1:1 mm (3 phép đo trực tiếp trên Box3 Three.js)`,
    ...scaleChecks.map(
      (s) =>
        `- **${s.name}**: kỳ vọng \`${s.expectedMm}\` · đo thực tế \`${s.measuredMm}\` → **${s.pass ? "ĐẠT" : "LỖI"}**`
    ),
    ``,
    `## 2. Kết quả quét va chạm AABB (0% / 25% / 50% / 75% phân rã)`,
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
    `## 3. Bảng kiểm R01 mọi tư thế (Worst-Case + Dung sai)`,
    ...R01_POSE_CHECKS.map(
      (r) =>
        `- **${r.poseName}**: Danh nghĩa \`${r.lengthMm}×${r.widthMm}×${r.heightMm} mm\`, Worst-case \`${r.worstCaseLengthMm}×${r.worstCaseWidthMm}×${r.worstCaseHeightMm} mm\` (Luật: ${r.limitText}, biên ${r.minMarginMm} mm) → **${r.status}**`
    ),
    ``,
    `## 4. Ngân sách cổng ThingBot (4/4 TT · 4/5 Servo · S5 Dự Phòng Trống)`,
    ...PORT_BUDGET.map(
      (p) => `- **${p.port}**: ${p.device} — ${p.functionDesc} (**${p.status}**)`
    ),
    ``,
    `## 5. Danh sách file STL PETG đã xuất (${stlModules.length} file)`,
    ...stlSummary,
    ``,
    `## 6. Ghi chú kiểm thử thực tế bắt buộc`,
    `- **K-B2 (Vít tải đứng)**: Yêu cầu tốc độ có tải ≥ ${BOT2_CONSTANTS.augerMinRpmRequired} RPM để nâng 1 bóng cao 300 mm trong ≤ 3 s (bước vít 45 mm).`,
    `- **K-B4 / P0-09 (Tời leo M4)**: Bộ truyền trục vít – bánh vít 20:1 tự khóa 100% (không pawl), lực kéo ${BOT2_CONSTANTS.winchPullForceKgf} kgf (2.17× tải ${BOT2_CONSTANTS.estimatedRobotMassKg} kg). Dùng tang cáp Ø${BOT2_CONSTANTS.winchDrumDiaMm} mm cho tổng thời gian leo ${BOT2_CONSTANTS.climbTotalEstimatedSec} s ≤ 20 s (cảnh báo: tang Ø18 mm mất ~25 s; nếu quãng tiếp cận > 1 m phải báo nhóm thiết kế chỉnh chiến thuật).`,
    `- **V-1 & V-29**: Mạch ThingBot lắp trên 4 rãnh trượt ±15 mm chờ đo lỗ thực tế; biên R01 cắm cờ đạt 28 mm với điều kiện lỗ cờ cách chân núi ≤ 200 mm.`,
  ];

  fs.writeFileSync(
    path.join(outRoot, "R01_PORT_COLLISION_REPORT.md"),
    reportLines.join("\n"),
    "utf-8"
  );

  // Print concise verification stdout
  console.log("=== DELIVERABLES GENERATED ===");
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
