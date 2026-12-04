import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  FlaskConical,
  Layers,
  ListChecks,
  Package,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Wrench,
  X,
} from "lucide-react";
import {
  ASSEMBLY_STEPS,
  BOT2_MODULES,
  BOT2_PARTS_B24,
  DEFAULT_BOT2_PARAMS,
  LASER_PLATES,
  MANDATORY_TESTS_T1_T8,
  PORT_BUDGET,
  PRICED_BOM,
  computeBomKnownTotalVnd,
  computeR01PoseChecks,
  countBomUnpricedItems,
  type Bot2ParametricConfig,
  type ModuleId,
  type PartMeasureStatus,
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
  | "b24-parts"
  | "tests-modules"
  | "cad-files"
  | "bom"
  | "verification";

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
  parametricConfig: Bot2ParametricConfig;
  onParametricChange: (next: Bot2ParametricConfig) => void;
  scaleChecks: ScaleCheckResult[];
  collisionScans: CollisionScanResult[];
  onRescanCollisions: () => void;
  onExportStl: (id: ModuleId) => void;
}

function formatVnd(n: number | null): string {
  if (n === null) return "chưa có giá";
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
  parametricConfig,
  onParametricChange,
  scaleChecks,
  collisionScans,
  onRescanCollisions,
  onExportStl,
}: EngineeringDrawerProps) {
  const [previewPlateCode, setPreviewPlateCode] = useState(
    LASER_PLATES[0].plateCode
  );
  const [partFilter, setPartFilter] = useState<"ALL" | PartMeasureStatus>("ALL");

  if (!open) return null;

  const activePlate =
    LASER_PLATES.find((p) => p.plateCode === previewPlateCode) ??
    LASER_PLATES[0];
  const stlModules = BOT2_MODULES.filter((m) => m.hasStl);
  const bomKnownTotalVnd = computeBomKnownTotalVnd();
  const bomUnpricedCount = countBomUnpricedItems();
  const totalMassGrams = BOT2_MODULES.reduce((s, m) => s + m.massGrams, 0);

  const lockedCount = BOT2_PARTS_B24.filter((p) =>
    p.measureStatus.startsWith("ĐÃ CHỐT")
  ).length;
  const unmeasuredCount = BOT2_PARTS_B24.filter((p) =>
    p.measureStatus.startsWith("CHƯA ĐO")
  ).length;

  const filteredB24 =
    partFilter === "ALL"
      ? BOT2_PARTS_B24
      : BOT2_PARTS_B24.filter((p) => p.measureStatus === partFilter);

  const cupCenterExtensionMm = Number(
    (
      parametricConfig.armEffectiveLengthMm -
      parametricConfig.turretSetbackFromFrontMm
    ).toFixed(1)
  );
  const cupWindowPass =
    cupCenterExtensionMm >= 187 && cupCenterExtensionMm <= 190;
  const dynamicR01Checks = computeR01PoseChecks(parametricConfig);

  return (
    <aside className="pointer-events-auto fixed top-14 right-3 bottom-4 z-30 flex w-[min(95vw,580px)] flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xl">
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Hồ sơ Kỹ thuật Lệnh 02 · Bot 2 Mẫu B (FANROC V4)
          </h2>
          <p className="font-mono text-[11px] text-slate-500">
            24 mảnh B01–B24 ({lockedCount} đã chốt · {unmeasuredCount} tham số chờ đo) ·{" "}
            {totalMassGrams} g · {formatVnd(bomKnownTotalVnd)} (+{bomUnpricedCount} mục chưa có giá)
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
            { id: "b24-parts", label: "24 Mảnh B01–B24", icon: Sliders },
            { id: "tests-modules", label: "T1–T8 & 13 Cụm", icon: FlaskConical },
            { id: "cad-files", label: "DXF / STL", icon: FileCode2 },
            { id: "bom", label: "BOM Giá (CG-5)", icon: Package },
            { id: "verification", label: "R01 · Cổng · Lắp 8B", icon: ShieldCheck },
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
        {/* TAB 1: 24 MẢNH B01–B24 + THANH CHỈNH THAM SỐ 12 MẢNH CHƯA ĐO */}
        {activeTab === "b24-parts" && (
          <div className="space-y-4">
            {/* Interactive Parametric Tuning Box for the 12 "CHƯA ĐO — PHẢI ĐO THẬT" items */}
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
                  <Sliders className="h-3.5 w-3.5 text-amber-700" />
                  Bộ chỉnh tham số 3D trực tiếp (12 mảnh &quot;chưa đo — phải đo thật&quot;)
                </div>
                <button
                  onClick={() => onParametricChange(DEFAULT_BOT2_PARAMS)}
                  className="flex items-center gap-1 rounded border border-amber-400 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-900 hover:bg-amber-100"
                >
                  <RotateCcw className="h-3 w-3" />
                  Mặc định 188.5 mm
                </button>
              </div>
              <p className="mt-1 text-[11px] text-amber-900">
                Theo Điều khoản cấm bịa số Lệnh 02: các kích thước chưa có báo cáo đo thật được để dạng tham số chỉnh trực tiếp trên mô hình 3D kèm phép thử T1–T8.
              </p>

              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {/* 1. Turret setback (B03/B12) */}
                <div className="rounded border border-amber-200 bg-white p-2">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-slate-800">
                      B03/B12 Lùi trục tháp [T2]
                    </span>
                    <span className="font-bold text-cyan-800">
                      {parametricConfig.turretSetbackFromFrontMm} mm (≥150)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={150}
                    max={162}
                    step={0.5}
                    value={parametricConfig.turretSetbackFromFrontMm}
                    onChange={(e) =>
                      onParametricChange({
                        ...parametricConfig,
                        turretSetbackFromFrontMm: Number(e.target.value),
                      })
                    }
                    className="mt-1 h-1.5 w-full cursor-pointer accent-cyan-700"
                  />
                </div>

                {/* 2. Effective arm length L_eff (B13/B14) */}
                <div className="rounded border border-amber-200 bg-white p-2">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-slate-800">
                      B13 Tầm với L_eff [T2]
                    </span>
                    <span className="font-bold text-cyan-800">
                      {parametricConfig.armEffectiveLengthMm} mm (≤340)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={335}
                    max={340}
                    step={0.5}
                    value={parametricConfig.armEffectiveLengthMm}
                    onChange={(e) =>
                      onParametricChange({
                        ...parametricConfig,
                        armEffectiveLengthMm: Number(e.target.value),
                      })
                    }
                    className="mt-1 h-1.5 w-full cursor-pointer accent-cyan-700"
                  />
                </div>

                {/* 3. Turret shoulder axis height (<=221.8 mm) */}
                <div className="rounded border border-amber-200 bg-white p-2">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-slate-800">
                      B12 Cao độ trục vai [§2.5]
                    </span>
                    <span className="font-bold text-cyan-800">
                      {parametricConfig.turretAxisHeightMm} mm (≤221.8)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={155}
                    max={221}
                    step={1}
                    value={parametricConfig.turretAxisHeightMm}
                    onChange={(e) =>
                      onParametricChange({
                        ...parametricConfig,
                        turretAxisHeightMm: Number(e.target.value),
                      })
                    }
                    className="mt-1 h-1.5 w-full cursor-pointer accent-cyan-700"
                  />
                </div>

                {/* 4. Hook reach above 450mm top (>=207.4mm onto 657.4mm bar) */}
                <div className="rounded border border-amber-200 bg-white p-2">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-slate-800">
                      B17 Móc vươn trên đỉnh [T4]
                    </span>
                    <span className="font-bold text-cyan-800">
                      {parametricConfig.hookReachAboveTopMm} mm (≥207.4)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={208}
                    max={235}
                    step={1}
                    value={parametricConfig.hookReachAboveTopMm}
                    onChange={(e) =>
                      onParametricChange({
                        ...parametricConfig,
                        hookReachAboveTopMm: Number(e.target.value),
                      })
                    }
                    className="mt-1 h-1.5 w-full cursor-pointer accent-cyan-700"
                  />
                </div>

                {/* 5. TCS3200 Read gap (10–20mm) */}
                <div className="rounded border border-amber-200 bg-white p-2">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-slate-800">
                      B11 Khe đọc TCS3200 [T5]
                    </span>
                    <span className="font-bold text-cyan-800">
                      {parametricConfig.tcsReadDistanceMm} mm (10–20)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={20}
                    step={1}
                    value={parametricConfig.tcsReadDistanceMm}
                    onChange={(e) =>
                      onParametricChange({
                        ...parametricConfig,
                        tcsReadDistanceMm: Number(e.target.value),
                      })
                    }
                    className="mt-1 h-1.5 w-full cursor-pointer accent-cyan-700"
                  />
                </div>

                {/* 6. Auger loaded RPM (>=133.3 rpm) */}
                <div className="rounded border border-amber-200 bg-white p-2">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-slate-800">
                      B05/B23 Vít tải có tải [T1/T8]
                    </span>
                    <span className="font-bold text-cyan-800">
                      {parametricConfig.augerLoadedRpm} RPM (≥133.3)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={134}
                    max={175}
                    step={1}
                    value={parametricConfig.augerLoadedRpm}
                    onChange={(e) =>
                      onParametricChange({
                        ...parametricConfig,
                        augerLoadedRpm: Number(e.target.value),
                      })
                    }
                    className="mt-1 h-1.5 w-full cursor-pointer accent-cyan-700"
                  />
                </div>
              </div>

              {/* Cup Mount Type (Gimbal vs Fixed) + T4 Climb Mode Switch */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded border border-amber-200 bg-white p-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-800">B14 Cốc Ø60:</span>
                  <button
                    onClick={() =>
                      onParametricChange({
                        ...parametricConfig,
                        cupMountType:
                          parametricConfig.cupMountType === "gimbal"
                            ? "fixed"
                            : "gimbal",
                      })
                    }
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                      parametricConfig.cupMountType === "gimbal"
                        ? "bg-cyan-700 text-white"
                        : "bg-slate-200 text-slate-800"
                    }`}
                  >
                    {parametricConfig.cupMountType === "gimbal"
                      ? "Gimbal 1 trục (Luôn thẳng đứng)"
                      : "Gắn cứng (So sánh nghiêng)"}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-800">Nhánh T4:</span>
                  <button
                    onClick={() =>
                      onParametricChange({
                        ...parametricConfig,
                        climbMode:
                          parametricConfig.climbMode === "keep-climb"
                            ? "defer-climb-t4"
                            : "keep-climb",
                      })
                    }
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                      parametricConfig.climbMode === "keep-climb"
                        ? "bg-emerald-700 text-white"
                        : "bg-amber-600 text-white"
                    }`}
                  >
                    {parametricConfig.climbMode === "keep-climb"
                      ? "Giữ leo 657.4mm (242đ)"
                      : "Hoãn leo Mẫu C (220đ, tháo B17–19)"}
                  </button>
                </div>
              </div>

              {/* Live Window Verification Banner */}
              <div
                className={`mt-2 flex items-center justify-between rounded px-2.5 py-1.5 font-mono text-[11px] font-semibold ${
                  cupWindowPass
                    ? "bg-emerald-100 text-emerald-950"
                    : "bg-red-100 text-red-900"
                }`}
              >
                <span>
                  Tâm cốc nhả ngoài mặt trước = {cupCenterExtensionMm} mm (Cửa sổ §2.3: 187–190 mm)
                </span>
                <span>{cupWindowPass ? "ĐẠT CẢ R01 & LỖ CỜ" : "NGOÀI CỬA SỔ 187–190"}</span>
              </div>
            </div>

            {/* Filter buttons for 24 Parts */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setPartFilter("ALL")}
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    partFilter === "ALL"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Tất cả 24 mảnh
                </button>
                <button
                  onClick={() => setPartFilter("ĐÃ CHỐT (Đủ số cắt/vẽ)")}
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    partFilter === "ĐÃ CHỐT (Đủ số cắt/vẽ)"
                      ? "bg-emerald-700 text-white"
                      : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                  }`}
                >
                  12 Đã chốt
                </button>
                <button
                  onClick={() =>
                    setPartFilter("CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)")
                  }
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    partFilter === "CHƯA ĐO — PHẢI ĐO THẬT (Để tham số)"
                      ? "bg-amber-600 text-white"
                      : "bg-amber-50 text-amber-900 hover:bg-amber-100"
                  }`}
                >
                  12 Chưa đo — Phải đo thật
                </button>
              </div>

              {selectedModuleId && (
                <button
                  onClick={onToggleIsolate}
                  className={`rounded border px-2 py-1 text-[11px] font-semibold ${
                    isolateSelected
                      ? "border-cyan-700 bg-cyan-700 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {isolateSelected ? "Hiện lại tất cả" : "Cô lập cụm chọn"}
                </button>
              )}
            </div>

            {/* Full B01–B24 Cards */}
            <div className="space-y-2.5">
              {filteredB24.map((part) => {
                const isSelected = selectedModuleId === part.moduleId;
                const isLocked = part.measureStatus.startsWith("ĐÃ CHỐT");
                return (
                  <div
                    key={part.partCode}
                    onClick={() =>
                      onSelectModule(isSelected ? null : part.moduleId)
                    }
                    className={`cursor-pointer rounded-lg border p-3 transition-colors ${
                      isSelected
                        ? "border-cyan-700 bg-cyan-50/50"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                          <span className="rounded bg-slate-900 px-1.5 py-0.5 font-bold text-white">
                            {part.partCode}
                          </span>
                          <span className="font-semibold text-cyan-800">
                            Cụm 3D: {part.moduleId}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                              isLocked
                                ? "bg-emerald-100 text-emerald-900"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {part.measureStatus}
                          </span>
                          {part.pendingTestCode && (
                            <span className="rounded bg-cyan-100 px-1.5 py-0.5 text-[10px] font-bold text-cyan-900">
                              Phép thử {part.pendingTestCode}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 text-xs font-bold text-slate-900">
                          {part.nameAndShape}
                        </div>
                      </div>
                      <div className="text-right font-mono text-[10px] text-slate-500">
                        {part.sourceRef}
                      </div>
                    </div>

                    <div className="mt-2 grid grid-cols-1 gap-1.5 rounded bg-slate-50 p-2 text-[11px] sm:grid-cols-2">
                      <div>
                        <span className="font-semibold text-slate-700">
                          Nhóm:{" "}
                        </span>
                        <span className="text-slate-600">{part.groupName}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700">
                          Vật liệu & Dày:{" "}
                        </span>
                        <span className="text-slate-600">
                          {part.materialAndThickness}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1.5 font-mono text-[11px] text-slate-800">
                      <span className="font-semibold text-cyan-900">
                        Kích thước Lệnh 02:{" "}
                      </span>
                      {part.fullDimensionsText}
                    </div>

                    <div className="mt-1 text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">
                        Bản cũ → Lệnh 02:{" "}
                      </span>
                      {part.oldToNewComparison}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: PHÉP THỬ BẮT BUỘC T1–T8 & 13 CỤM 3D */}
        {activeTab === "tests-modules" && (
          <div className="space-y-5">
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                <FlaskConical className="h-4 w-4 text-cyan-700" />
                1. Bảng 8 Phép thử bắt buộc T1–T8 (Trước khi cắt thật / Chốt leo)
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-600">
                Mọi mảnh &quot;chưa đo — phải đo thật&quot; chỉ được khóa kích thước cắt sau khi vượt qua phép thử tương ứng dưới đây.
              </p>

              <div className="mt-2.5 space-y-2">
                {MANDATORY_TESTS_T1_T8.map((t) => (
                  <div
                    key={t.testCode}
                    className="rounded-lg border border-slate-200 bg-white p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-cyan-800 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">
                          {t.testCode}
                        </span>
                        <span className="font-bold text-slate-900">
                          {t.title}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-cyan-800">
                        Mảnh chờ: {t.blockedParts.join(", ")}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Quyết định:{" "}
                      </span>
                      {t.decidesWhat}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Cách thử & Dụng cụ:{" "}
                      </span>
                      {t.methodAndTools}
                    </p>
                    <div className="mt-1.5 grid grid-cols-1 gap-1 rounded bg-slate-50 p-2 text-[11px] sm:grid-cols-2">
                      <div>
                        <span className="font-semibold text-emerald-800">
                          Ngưỡng ĐẠT:{" "}
                        </span>
                        <span className="text-slate-700">{t.passCriteria}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-amber-800">
                          Nếu TRƯỢT:{" "}
                        </span>
                        <span className="text-slate-700">{t.fallbackIfFail}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 13 3D Explodable Sub-Assemblies */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                <Layers className="h-4 w-4 text-slate-700" />
                2. 13 Cụm Mô hình 3D Phân rã (Ánh xạ B01–B24)
              </h3>
              <div className="mt-2 space-y-2">
                {BOT2_MODULES.map((m) => {
                  const isSelected = selectedModuleId === m.id;
                  return (
                    <div
                      key={m.id}
                      onClick={() => onSelectModule(isSelected ? null : m.id)}
                      className={`cursor-pointer rounded-lg border p-2.5 transition-colors ${
                        isSelected
                          ? "border-cyan-700 bg-cyan-50/50"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 font-mono text-[11px]">
                            <span className="font-bold text-cyan-800">
                              {m.code}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                              {m.b24Codes.join(", ")}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                m.measureStatus.startsWith("ĐÃ CHỐT")
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "bg-amber-100 text-amber-900"
                              }`}
                            >
                              {m.measureStatus}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-slate-900">
                            {m.name}
                          </div>
                        </div>
                        <div className="text-right font-mono text-[11px] text-slate-600">
                          {m.dimensionsMm.length}×{m.dimensionsMm.width}×
                          {m.dimensionsMm.height} mm
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DXF/SVG LASER (8 TẤM) & STL PETG */}
        {activeTab === "cad-files" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Hồ sơ Bản vẽ Chế tạo Lệnh 02 (Tỷ lệ 1:1 mm)
                </div>
                <div className="text-[11px] text-slate-600">
                  8 bộ tấm phẳng xuất DXF (R12) & SVG (tách lớp lỗ cố định và lỗ [THAM SỐ]); 9 cụm PETG xuất STL trực tiếp từ 3D.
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
                1. Bản vẽ Cắt Laser Formex 10 mm / Mica 3–5 mm ({LASER_PLATES.length} bộ tấm)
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
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">
                        {activePlate.name}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          activePlate.measureStatus.startsWith("ĐÃ CHỐT")
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {activePlate.measureStatus}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-slate-500">
                      Mảnh {activePlate.partCode} · {activePlate.material} ·{" "}
                      {activePlate.widthMm}×{activePlate.heightMm}×
                      {activePlate.thicknessMm} mm · SL: {activePlate.quantity} ·{" "}
                      {activePlate.holes.length} lỗ M3/M4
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
                In FDM PETG 0.2 mm, 4 wall, 35–40% infill (riêng Móc leo B17 và Bánh răng B24/B18 in 60% infill).
              </p>
              <div className="mt-2 divide-y divide-slate-200 rounded-lg border border-slate-200">
                {stlModules.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-bold text-slate-900">
                        {m.code}_{m.id}.stl{" "}
                        <span className="text-cyan-800">
                          [{m.b24Codes.join(", ")}]
                        </span>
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

        {/* TAB 4: PRICED BOM (CG-5 COMPLIANT) */}
        {activeTab === "bom" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Tổng mục đã có giá công khai (CG-5)
                </div>
                <div className="font-mono text-base font-bold text-cyan-800">
                  {formatVnd(bomKnownTotalVnd)}{" "}
                  <span className="text-xs font-normal text-amber-800">
                    (+ {bomUnpricedCount} mục ghi rõ &quot;chưa có giá&quot;)
                  </span>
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
                    <th className="px-2.5 py-2">Mã / Hạng mục (Mã B01–B24)</th>
                    <th className="px-2 py-2 text-right">SL</th>
                    <th className="px-2.5 py-2 text-right">Thành tiền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRICED_BOM.map((item) => {
                    const lineTotal =
                      item.unitPriceVnd !== null
                        ? item.qty * item.unitPriceVnd
                        : null;
                    return (
                      <tr key={item.code} className="align-top">
                        <td className="px-2.5 py-2">
                          <div className="font-semibold text-slate-900">
                            <span className="mr-1.5 font-mono text-cyan-800">
                              {item.code} [{item.partCodes.join(",")}]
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
                        <td className="px-2.5 py-2 text-right font-mono font-semibold">
                          {lineTotal !== null ? (
                            <span className="text-slate-900">
                              {formatVnd(lineTotal)}
                            </span>
                          ) : (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                              chưa có giá
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: R01 6-POSE TABLE, PORT BUDGET, COLLISION & 8-STEP ASSEMBLY */}
        {activeTab === "verification" && (
          <div className="space-y-5">
            {/* 1. Dynamic R01 6-Pose Table (§4.5 Lệnh 02) */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                1. Bảng kiểm R01 mọi tư thế (§4.5 Lệnh 02 — Kể cả khóa xoay & leo xà 657.4 mm)
              </h3>
              <div className="mt-2 space-y-2">
                {dynamicR01Checks.map((r) => (
                  <div
                    key={r.poseId}
                    className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {r.poseName}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          r.status === "VI PHẠM"
                            ? "text-red-600"
                            : r.status.includes("CẢNH BÁO")
                              ? "text-amber-700"
                              : "text-emerald-700"
                        }`}
                      >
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
                2. Ngân sách cổng ThingBot (4/4 TT · 4/5 Servo · S5 Dự phòng trống)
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

            {/* 4. Honest Engineering Caveats from Lệnh 02 (G-P0-01, S-P0-05, T8, CAD TiFa) */}
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-950">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="h-4 w-4 text-amber-700" />
                Báo cáo trung thực Cửa sổ Lực–Tốc độ leo (G-P0-01) & CAD TiFa
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>
                  <strong>Cửa sổ Lực–Tốc độ tời leo M4 (G-P0-01 / §2.7):</strong> Với khối lượng giả định 3 kg và tang r = 10 mm, điều kiện đủ lực đòi hỏi tỉ số truyền trục vít{" "}
                  <strong>≥ 18.8:1</strong>, trong khi điều kiện kéo cao 650 mm trong ≤ 20 s đòi hỏi tỉ số{" "}
                  <strong>≤ 6.4:1</strong> (tỉ số 7.35:1 mất 22.8 s &gt; 20 s). Không có tỉ số đơn nào thỏa đồng thời cả hai ở 3 kg! Do đó bắt buộc chạy{" "}
                  <strong>Phép thử T4</strong> (treo tĩnh 30 s không tụt + leo thật ≤ 20 s ở ~1.5 kg); nếu trượt T4, chuyển ngay sang nhánh{" "}
                  <strong>Hoãn leo như Mẫu C (220đ, tháo B17–B19)</strong>.
                </li>
                <li>
                  <strong>Liên động xoay tháp R01 (S-P0-05 / §2.2):</strong> Tay 350 mm duỗi ngang xoay ở góc 23.6°–66.4° sẽ vượt R01 cả X lẫn Z (387×387 mm ở 45°). Phần mềm khóa cứng: chỉ xoay S1 khi tay S2 dựng{" "}
                  <strong>≥ 66.4°</strong> hoặc đã thu.
                </li>
                <li>
                  <strong>Thử dừng vít tải giữa chừng (T8 / §2.1):</strong> Góc nâng xoắn 16.0° có gia tốc trượt ngược ~1.93 m/s² khi dừng motor; bắt buộc thử dừng 10 s giữa chừng (0 bóng tụt quá 45 mm).
                </li>
              </ul>
            </div>

            {/* 5. 8-Step Assembly Sequence (§4.4 Lệnh 02) */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-800">
                  <Wrench className="h-4 w-4 text-cyan-700" />
                  4. Trình tự lắp ráp 8 bước (§4.4 Lệnh 02 — B01..B24)
                </h3>
                <button
                  onClick={() => onAssemblyStageChange(ASSEMBLY_STEPS.length)}
                  className="text-xs font-semibold text-cyan-700 hover:underline"
                >
                  Hiện đủ {ASSEMBLY_STEPS.length}/8 bước
                </button>
              </div>
              <div className="mt-2 space-y-2">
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
                        <span className="font-mono text-[10px] font-semibold text-cyan-800">
                          {step.b24Codes.join(", ")}
                        </span>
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
          </div>
        )}
      </div>
    </aside>
  );
}
