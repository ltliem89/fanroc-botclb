import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  Layers,
  ListChecks,
  Package,
  RefreshCw,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import {
  ASSEMBLY_STEPS,
  BOT2_CONSTANTS,
  BOT2_MODULES,
  LASER_PLATES,
  PORT_BUDGET,
  PRICED_BOM,
  R01_POSE_CHECKS,
  computeBomTotalVnd,
  type ModuleId,
} from "../data/bot2ModelBSpecs";
import type {
  CollisionScanResult,
  ScaleCheckResult,
} from "../three/bot2ModelBBuilder";
import {
  generateFullBlueprintJson,
  generatePlateDxf,
  generatePlateSvg,
  generatePricedBomCsv,
  triggerTextDownload,
} from "../utils/cadExporters";

export type EngineeringTab =
  | "modules"
  | "cad-files"
  | "bom"
  | "verification"
  | "assembly";

interface EngineeringDrawerProps {
  open: boolean;
  activeTab: EngineeringTab;
  onTabChange: (tab: EngineeringTab) => void;
  onClose: () => void;
  selectedModuleId: ModuleId | null;
  isolateSelected: boolean;
  onSelectModule: (id: ModuleId | null) => void;
  onToggleIsolate: () => void;
  assemblyStage: number;
  onAssemblyStageChange: (stage: number) => void;
  scaleChecks: ScaleCheckResult[];
  collisionScans: CollisionScanResult[];
  onRescanCollisions: () => void;
  onExportStl: (id: ModuleId) => void;
}

function formatVnd(n: number): string {
  return n.toLocaleString("vi-VN") + " ₫";
}

export function EngineeringDrawer({
  open,
  activeTab,
  onTabChange,
  onClose,
  selectedModuleId,
  isolateSelected,
  onSelectModule,
  onToggleIsolate,
  assemblyStage,
  onAssemblyStageChange,
  scaleChecks,
  collisionScans,
  onRescanCollisions,
  onExportStl,
}: EngineeringDrawerProps) {
  const [previewPlateCode, setPreviewPlateCode] = useState(
    LASER_PLATES[0].plateCode
  );

  if (!open) return null;

  const activePlate =
    LASER_PLATES.find((p) => p.plateCode === previewPlateCode) ??
    LASER_PLATES[0];
  const stlModules = BOT2_MODULES.filter((m) => m.hasStl);
  const bomTotalVnd = computeBomTotalVnd();
  const totalMassGrams = BOT2_MODULES.reduce((s, m) => s + m.massGrams, 0);

  return (
    <aside className="pointer-events-auto fixed top-14 right-3 bottom-4 z-30 flex w-[min(94vw,540px)] flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xl">
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Hồ sơ Kỹ thuật · Bot 2 Mẫu B (FANROC V4)
          </h2>
          <p className="font-mono text-[11px] text-slate-500">
            13 mảnh ghép · {totalMassGrams} g · {formatVnd(bomTotalVnd)}
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          aria-label="Đóng bảng kỹ thuật"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-2 pt-1.5">
        {(
          [
            { id: "modules", label: "13 Mảnh", icon: Layers },
            { id: "cad-files", label: "DXF / STL", icon: FileCode2 },
            { id: "bom", label: "BOM Giá", icon: Package },
            { id: "verification", label: "R01 · Cổng", icon: ShieldCheck },
            { id: "assembly", label: "Lắp ráp 7B", icon: Wrench },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onTabChange(t.id)}
              className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-cyan-700 text-cyan-800"
                  : "border-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* TAB 1: 13 MODULES */}
        {activeTab === "modules" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">
                Nhấn vào từng mảnh để chọn và đo kích thước trên mô hình 3D.
              </span>
              {selectedModuleId && (
                <button
                  onClick={onToggleIsolate}
                  className={`rounded border px-2 py-1 text-[11px] font-semibold ${
                    isolateSelected
                      ? "border-cyan-700 bg-cyan-700 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {isolateSelected ? "Hiện lại tất cả" : "Cô lập mảnh chọn"}
                </button>
              )}
            </div>

            <div className="space-y-2">
              {BOT2_MODULES.map((m) => {
                const isSelected = selectedModuleId === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => onSelectModule(isSelected ? null : m.id)}
                    className={`cursor-pointer rounded-lg border p-3 transition-colors ${
                      isSelected
                        ? "border-cyan-700 bg-cyan-50/50"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="font-bold text-cyan-800">{m.code}</span>
                          <span className="text-slate-500">{m.materialType}</span>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-slate-900">
                          {m.name}
                        </div>
                      </div>
                      <div className="text-right font-mono text-[11px] text-slate-600">
                        <div>
                          {m.dimensionsMm.length}×{m.dimensionsMm.width}×
                          {m.dimensionsMm.height} mm
                        </div>
                        <div className="text-slate-400">
                          Dày {m.thicknessMm} · {m.massGrams} g
                        </div>
                      </div>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      {m.jointMechanism}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-1.5 text-[11px]">
                      <span className="font-mono text-slate-500">{m.briefRef}</span>
                      {m.hasStl && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onExportStl(m.id);
                          }}
                          className="flex items-center gap-1 rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-semibold text-white hover:bg-cyan-800"
                        >
                          <Download className="h-3 w-3" />
                          Tải STL
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: DXF/SVG LASER & STL PETG */}
        {activeTab === "cad-files" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Hồ sơ Bản vẽ Chế tạo (Tỷ lệ 1:1 mm)
                </div>
                <div className="text-[11px] text-slate-600">
                  Mọi mảnh phẳng đều xuất DXF (AutoCAD R12) & SVG; 9 cụm PETG xuất STL trực tiếp từ 3D.
                </div>
              </div>
              <button
                onClick={() =>
                  triggerTextDownload(
                    "BOT2_MAU_B_BLUEPRINT.json",
                    generateFullBlueprintJson(),
                    "application/json"
                  )
                }
                className="flex shrink-0 items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-cyan-800"
              >
                <Download className="h-3.5 w-3.5" />
                JSON tổng
              </button>
            </div>

            {/* Laser Plates */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                1. Bản vẽ Cắt Laser Formex 10 mm / Mica 5 mm ({LASER_PLATES.length} bộ tấm)
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {LASER_PLATES.map((p) => (
                  <button
                    key={p.plateCode}
                    onClick={() => setPreviewPlateCode(p.plateCode)}
                    className={`rounded border px-2 py-1 font-mono text-[11px] font-semibold ${
                      activePlate.plateCode === p.plateCode
                        ? "border-cyan-700 bg-cyan-700 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {p.plateCode}
                  </button>
                ))}
              </div>

              {/* Inline SVG technical preview */}
              <div className="mt-2.5 rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      {activePlate.name}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500">
                      {activePlate.material} · {activePlate.widthMm}×
                      {activePlate.heightMm}×{activePlate.thicknessMm} mm · SL:{" "}
                      {activePlate.quantity} · {activePlate.holes.length} lỗ M3/M4
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() =>
                        triggerTextDownload(
                          `${activePlate.plateCode}.dxf`,
                          generatePlateDxf(activePlate),
                          "application/dxf"
                        )
                      }
                      className="flex items-center gap-1 rounded bg-cyan-700 px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-cyan-800"
                    >
                      <Download className="h-3 w-3" />
                      DXF
                    </button>
                    <button
                      onClick={() =>
                        triggerTextDownload(
                          `${activePlate.plateCode}.svg`,
                          generatePlateSvg(activePlate),
                          "image/svg+xml"
                        )
                      }
                      className="flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Download className="h-3 w-3" />
                      SVG
                    </button>
                  </div>
                </div>

                <div
                  className="mt-2.5 overflow-hidden rounded border border-slate-200 bg-slate-50 p-2 [&>svg]:h-auto [&>svg]:max-h-56 [&>svg]:w-full"
                  dangerouslySetInnerHTML={{
                    __html: generatePlateSvg(activePlate),
                  }}
                />
                <div className="mt-2 space-y-1 text-[11px] text-slate-600">
                  <div>
                    <span className="font-semibold text-slate-800">Gốc (0,0): </span>
                    {activePlate.originNote}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Dung sai: </span>
                    {activePlate.toleranceMm}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Lắp ghép: </span>
                    {activePlate.assemblyNote}
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Printed PETG STL Files */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                2. Chi tiết In 3D PETG ({stlModules.length} cụm file .STL thật)
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Khuyến nghị in FDM PETG 0.2 mm, 4 wall, 35–40% infill (riêng Móc leo B2-10 và Bánh răng S1/M4 in 60% infill).
              </p>
              <div className="mt-2 divide-y divide-slate-200 rounded-lg border border-slate-200">
                {stlModules.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-bold text-slate-900">
                        {m.code}_{m.id}.stl
                      </div>
                      <div className="truncate text-[11px] text-slate-500">
                        {m.name} ({m.dimensionsMm.length}×{m.dimensionsMm.width}×
                        {m.dimensionsMm.height} mm)
                      </div>
                    </div>
                    <button
                      onClick={() => onExportStl(m.id)}
                      className="flex shrink-0 items-center gap-1 rounded bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-cyan-800"
                    >
                      <Download className="h-3 w-3" />
                      STL
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PRICED BOM */}
        {activeTab === "bom" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Tổng chi phí dự toán (Đã cộng khớp)
                </div>
                <div className="font-mono text-base font-bold text-cyan-800">
                  {formatVnd(bomTotalVnd)}
                </div>
              </div>
              <button
                onClick={() =>
                  triggerTextDownload(
                    "BOM_BOT2_MAU_B.csv",
                    generatePricedBomCsv(),
                    "text/csv;charset=utf-8"
                  )
                }
                className="flex items-center gap-1.5 rounded-md bg-cyan-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-800"
              >
                <Download className="h-3.5 w-3.5" />
                Tải BOM .CSV
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-[11px]">
                <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                  <tr>
                    <th className="px-2.5 py-2">Mã / Hạng mục</th>
                    <th className="px-2 py-2 text-right">SL</th>
                    <th className="px-2.5 py-2 text-right">Thành tiền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRICED_BOM.map((item) => (
                    <tr key={item.code} className="align-top">
                      <td className="px-2.5 py-2">
                        <div className="font-semibold text-slate-900">
                          <span className="mr-1.5 font-mono text-cyan-800">
                            {item.code}
                          </span>
                          {item.name}
                        </div>
                        <div className="mt-0.5 text-[10px] text-slate-500">
                          {item.spec} · Nguồn: {item.source} ({item.priceStatus})
                        </div>
                      </td>
                      <td className="px-2 py-2 text-right font-mono text-slate-700">
                        {item.qty}
                      </td>
                      <td className="px-2.5 py-2 text-right font-mono font-semibold text-slate-900">
                        {formatVnd(item.qty * item.unitPriceVnd)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: R01, PORT BUDGET, SCALE & COLLISION VERIFICATION */}
        {activeTab === "verification" && (
          <div className="space-y-5">
            {/* 1. R01 4-Pose Table */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                1. Bảng kiểm R01 mọi tư thế (Worst-Case + Dung sai)
              </h3>
              <div className="mt-2 space-y-2">
                {R01_POSE_CHECKS.map((r) => (
                  <div
                    key={r.poseId}
                    className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {r.poseName}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-emerald-700">
                        {r.status} (biên {r.minMarginMm} mm)
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-3 font-mono text-[11px] text-slate-600">
                      <span>
                        Danh nghĩa: {r.lengthMm}×{r.widthMm}×{r.heightMm} mm
                      </span>
                      <span>
                        Worst-case: {r.worstCaseLengthMm}×{r.worstCaseWidthMm}×
                        {r.worstCaseHeightMm} mm
                      </span>
                      <span className="text-slate-500">Luật: {r.limitText}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">{r.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Port Budget (4 TT + 5 Servo with S5 Reserve) */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                <Cpu className="h-4 w-4 text-cyan-700" />
                2. Ngân sách cổng ThingBot (4/4 TT · 4/5 Servo · S5 Trống)
              </h3>
              <div className="mt-2 overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full text-left text-[11px]">
                  <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                    <tr>
                      <th className="px-2.5 py-1.5">Cổng</th>
                      <th className="px-2 py-1.5">Thiết bị & Chức năng</th>
                      <th className="px-2 py-1.5 text-right">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PORT_BUDGET.map((p) => (
                      <tr key={p.port}>
                        <td className="px-2.5 py-1.5 font-mono font-bold text-slate-900">
                          {p.port}
                        </td>
                        <td className="px-2 py-1.5">
                          <div className="font-semibold text-slate-800">
                            {p.device}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {p.functionDesc}
                          </div>
                        </td>
                        <td className="px-2 py-1.5 text-right font-mono text-[10px] font-bold">
                          <span
                            className={
                              p.status === "DỰ PHÒNG TRỐNG"
                                ? "text-amber-700"
                                : "text-emerald-700"
                            }
                          >
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Scale 1:1 mm & Live AABB Collision Scan */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                  <ListChecks className="h-4 w-4 text-slate-700" />
                  3. Kiểm định Tỷ lệ 1:1 mm & Quét Va chạm AABB
                </h3>
                <button
                  onClick={onRescanCollisions}
                  className="flex items-center gap-1 rounded border border-slate-300 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RefreshCw className="h-3 w-3" />
                  Quét lại
                </button>
              </div>

              <div className="mt-2 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-[11px]">
                {scaleChecks.map((sc) => (
                  <div
                    key={sc.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-slate-700">{sc.name}</span>
                    <span className="font-mono font-semibold text-emerald-700">
                      Đo {sc.measuredMm} ({sc.pass ? "ĐẠT" : "LỆCH"})
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                {collisionScans.map((scan) => (
                  <div
                    key={scan.explodePercent}
                    className={`rounded-lg border p-2 text-[11px] ${
                      scan.pass
                        ? "border-emerald-200 bg-emerald-50/60"
                        : "border-red-300 bg-red-50"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono font-bold">
                      <span>Trạng thái {scan.explodePercent}%</span>
                      <span
                        className={
                          scan.pass ? "text-emerald-700" : "text-red-700"
                        }
                      >
                        {scan.collisions.length} va chạm
                      </span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-600">
                      Đã kiểm {scan.pairsChecked} cặp mảnh ghép (ngưỡng &gt;2 mm)
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Honest Engineering Caveats (P0-09, P1-08, V-1, V-29, P12) */}
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="h-4 w-4 text-amber-700" />
                Lưu ý kiểm thử thực tế bắt buộc (K-B2, K-B4, V-1, V-29)
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>
                  <strong>Tốc độ vít tải K-B2 (P1-08):</strong> Để nâng 1 bóng cao 300 mm trong ≤ 3 s (bước vít 45 mm), trục vít cần duy trì{" "}
                  <strong>≥ {BOT2_CONSTANTS.augerMinRpmRequired} RPM có tải</strong>. Cần đo thực tế dưới tải M3 chung đai GT2.
                </li>
                <li>
                  <strong>Ngân sách thời gian leo 20 s (P0-09):</strong> Tời vít vô tận 20:1 tự khóa (KHÔNG pawl) tạo lực kéo làm việc{" "}
                  <strong>{BOT2_CONSTANTS.winchPullForceKgf} kgf</strong> (biên 2.17× trên robot {BOT2_CONSTANTS.estimatedRobotMassKg} kg). Dùng tang cáp{" "}
                  <strong>Ø{BOT2_CONSTANTS.winchDrumDiaMm} mm</strong> cho thời gian kéo 13.6 s + 5.9 s tiếp cận ={" "}
                  <strong>{BOT2_CONSTANTS.climbTotalEstimatedSec} s ≤ 20 s</strong>. Nếu dùng tang Ø18 mm (~25 s) hoặc quãng tiếp cận &gt; 1 m, phải báo nhóm thiết kế điều chỉnh chiến thuật sớm hơn giây 160.
                </li>
                <li>
                  <strong>V-1 & V-29 & P12:</strong> Mạch ThingBot bắt trên 4 rãnh trượt ±15 mm chờ đo lỗ thực tế; biên R01 cắm cờ đạt 28 mm với lỗ cờ cách chân núi ≤ 200 mm; robot chỉ móc thanh thang 650 mm ở Khu Đất, không trèo lên núi (đạt P12).
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* TAB 5: 7-STEP ASSEMBLY */}
        {activeTab === "assembly" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs font-semibold text-slate-800">
                Bước hiển thị 3D: {assemblyStage} / {ASSEMBLY_STEPS.length}
              </div>
              <button
                onClick={() => onAssemblyStageChange(ASSEMBLY_STEPS.length)}
                className="text-xs font-semibold text-cyan-700 hover:underline"
              >
                Hiện đủ 13 mảnh
              </button>
            </div>

            <div className="space-y-2">
              {ASSEMBLY_STEPS.map((step) => {
                const isActive = assemblyStage === step.stage;
                const isDone = assemblyStage >= step.stage;
                return (
                  <div
                    key={step.stage}
                    onClick={() => onAssemblyStageChange(step.stage)}
                    className={`cursor-pointer rounded-lg border p-3 transition-colors ${
                      isActive
                        ? "border-cyan-700 bg-cyan-50/60"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            isDone ? "text-emerald-600" : "text-slate-300"
                          }`}
                        />
                        Bước {step.stage}: {step.title}
                      </div>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                      {step.instruction}
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-1 border-t border-slate-100 pt-1.5 font-mono text-[10px] text-slate-500">
                      <div>Ốc vít: {step.fasteners}</div>
                      <div>Dụng cụ: {step.tools}</div>
                      <div className="font-semibold text-emerald-700">
                        Kiểm tra: {step.checkNote}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
