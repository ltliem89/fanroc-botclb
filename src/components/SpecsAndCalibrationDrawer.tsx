import React, { useState } from "react";
import {
  X,
  Download,
  Focus,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Crosshair,
} from "lucide-react";
import {
  DEFAULT_CALIBRATION,
  FASTENER_BOM,
  exportBomCsv,
  type AssemblySummary,
  type CalibrationParams,
  type ModuleId,
  type ModuleSpec,
} from "../data/thingbotSpecs";

type DrawerTab = "parts" | "calibration" | "bom";

interface SpecsAndCalibrationDrawerProps {
  open: boolean;
  onClose: () => void;
  modules: ModuleSpec[];
  summary: AssemblySummary;
  calibration: CalibrationParams;
  onChangeCalibration: (next: CalibrationParams) => void;
  selectedModuleId: ModuleId | null;
  isolatedModuleId: ModuleId | null;
  onSelectModule: (id: ModuleId) => void;
  onIsolateModule: (id: ModuleId | null) => void;
}

export const SpecsAndCalibrationDrawer: React.FC<
  SpecsAndCalibrationDrawerProps
> = ({
  open,
  onClose,
  modules,
  summary,
  calibration,
  onChangeCalibration,
  selectedModuleId,
  isolatedModuleId,
  onSelectModule,
  onIsolateModule,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>("parts");

  if (!open) return null;

  const handleField = (key: keyof CalibrationParams, val: number) => {
    if (Number.isNaN(val)) return;
    onChangeCalibration({ ...calibration, [key]: val });
  };

  const handleDownloadCsv = () => {
    const csv = exportBomCsv(calibration, modules, summary);
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thingbot_thong_so_che_tao_BOM.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      standard: "Green STEM Challenge - Bang D2 ThingBot",
      calibrationMm: calibration,
      summary,
      modules,
      fasteners: FASTENER_BOM,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thingbot_cad_blueprint.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside
      aria-label="Thông số chế tạo và hiệu chỉnh kích thước"
      className="fixed top-0 right-0 bottom-0 z-30 w-full max-w-[540px] bg-white border-l border-slate-200 shadow-2xl flex flex-col"
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
        <div>
          <h2 className="text-base font-bold text-slate-950">
            Thông số kích thước & Chế tạo thực tế
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 font-mono-tabular">
            {summary.totalLengthMm} × {summary.totalWidthMm} ×{" "}
            {summary.totalHeightMm} mm · ~{summary.estimatedMassGrams} g ·{" "}
            {summary.withinGreenStemLimit ? "Đạt chuẩn ≤300mm" : "Vượt chuẩn"}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          aria-label="Đóng bảng thông số"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Segmented Tab Bar */}
      <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 shrink-0">
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab("parts")}
            className={`py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "parts"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            10 Mảnh ghép
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("calibration")}
            className={`py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "calibration"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Hiệu chỉnh đo tay
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bom")}
            className={`py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "bom"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            BOM & Xuất file
          </button>
        </div>
      </div>

      {/* Scrollable Tab Body */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
        {activeTab === "parts" && (
          <div className="divide-y divide-slate-200">
            {modules.map((m) => {
              const isSelected = selectedModuleId === m.id;
              const isIsolated = isolatedModuleId === m.id;
              return (
                <div
                  key={m.id}
                  className={`py-4 first:pt-0 transition-colors ${
                    isSelected ? "bg-blue-50/50 -mx-4 px-4 rounded-lg" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono-tabular font-semibold text-blue-700">
                          {m.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>SL: {m.quantity}</span>
                        <span aria-hidden="true">·</span>
                        <span>{m.method}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                        {m.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectModule(m.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                        title="Chọn và đánh dấu trên mô hình 3D"
                      >
                        <Crosshair className="w-3 h-3" />
                        <span>Soi</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onIsolateModule(isIsolated ? null : m.id)
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                          isIsolated
                            ? "bg-blue-700 text-white"
                            : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                        }`}
                        title="Chỉ hiển thị mảnh ghép này"
                      >
                        <Focus className="w-3 h-3" />
                        <span>{isIsolated ? "Hiện hết" : "Cô lập"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Key Fabrication Dimension Strip */}
                  <div className="mt-3 grid grid-cols-3 gap-3 text-xs bg-slate-50 rounded-lg p-2.5 border border-slate-200/70">
                    <div>
                      <div className="text-slate-500">Kích thước (D×R×C)</div>
                      <div className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                        {m.dimensionsMm.length} × {m.dimensionsMm.width} ×{" "}
                        {m.dimensionsMm.height} mm
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Vật liệu</div>
                      <div className="font-medium text-slate-800 mt-0.5 truncate" title={m.material}>
                        {m.material}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Khối lượng</div>
                      <div className="font-mono-tabular font-semibold text-slate-900 mt-0.5">
                        {m.massGramsEach * m.quantity} g
                      </div>
                    </div>
                  </div>

                  {/* Mechanical Joint Specification */}
                  <div className="mt-3 space-y-1 text-xs text-slate-700">
                    <div>
                      <span className="font-semibold text-slate-900">
                        Khớp nối cơ học:{" "}
                      </span>
                      <span className="font-medium text-blue-800">
                        {m.joint.name}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      {m.joint.mechanism}
                    </p>
                    <div className="font-mono-tabular text-[11px] text-slate-600 pt-0.5">
                      Hình học: {m.joint.nominalGeometry} · Dung sai:{" "}
                      {m.joint.tolerance}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      <span className="font-medium text-slate-800">
                        Liên kết vít:{" "}
                      </span>
                      {m.joint.fastener}
                    </div>
                  </div>

                  {/* Verification honesty line grounded in the ThingBot report */}
                  <div className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed">
                    {m.verification === "parametric" ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    <span
                      className={
                        m.verification === "parametric"
                          ? "text-amber-800"
                          : "text-slate-600"
                      }
                    >
                      {m.verificationNote}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "calibration" && (
          <div className="space-y-6">
            <div className="rounded-lg bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 leading-relaxed">
              <div className="font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Căn cứ Mục 4 & 5 Báo cáo ThingBot</span>
              </div>
              <p className="mt-1">
                ThingEdu chưa công bố file STEP hoặc kích thước mạch ThingBot
                chính thức. Thay đổi số đo tay bên dưới sẽ cập nhật ngay mô hình
                3D, vị trí trụ đồng trượt và bảng thông số chế tạo.
              </p>
            </div>

            {/* Section 1: ThingBot PCB measurements */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  1. Số đo tay Mạch ThingBot (Core + Shield)
                </h3>
                <button
                  type="button"
                  onClick={() => onChangeCalibration(DEFAULT_CALIBRATION)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-950 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Mặc định</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <NumberField
                  label="Chiều dài Shield (mm)"
                  value={calibration.shieldLengthMm}
                  min={55}
                  max={110}
                  step={0.5}
                  onChange={(v) => handleField("shieldLengthMm", v)}
                />
                <NumberField
                  label="Chiều rộng Shield (mm)"
                  value={calibration.shieldWidthMm}
                  min={42}
                  max={85}
                  step={0.5}
                  onChange={(v) => handleField("shieldWidthMm", v)}
                />
                <NumberField
                  label="Tâm 2 lỗ vít dọc (mm)"
                  value={calibration.holePitchZMm}
                  min={40}
                  max={96}
                  step={0.5}
                  onChange={(v) => handleField("holePitchZMm", v)}
                />
                <NumberField
                  label="Tâm 2 lỗ vít ngang (mm)"
                  value={calibration.holePitchXMm}
                  min={32}
                  max={76}
                  step={0.5}
                  onChange={(v) => handleField("holePitchXMm", v)}
                />
                <NumberField
                  label="Chiều cao chồng Core+Shield (mm)"
                  value={calibration.stackHeightMm}
                  min={16}
                  max={48}
                  step={0.5}
                  onChange={(v) => handleField("stackHeightMm", v)}
                />
              </div>
            </div>

            {/* Section 2: 2S 18650 Battery Bay */}
            <div className="pt-4 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                2. Kích thước Khay 2 Pin 18650 thực tế
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <NumberField
                  label="Dài khay (mm)"
                  value={calibration.batteryLengthMm}
                  min={70}
                  max={88}
                  step={0.5}
                  onChange={(v) => handleField("batteryLengthMm", v)}
                />
                <NumberField
                  label="Rộng khay (mm)"
                  value={calibration.batteryWidthMm}
                  min={37}
                  max={50}
                  step={0.5}
                  onChange={(v) => handleField("batteryWidthMm", v)}
                />
                <NumberField
                  label="Cao khay (mm)"
                  value={calibration.batteryHeightMm}
                  min={18}
                  max={30}
                  step={0.5}
                  onChange={(v) => handleField("batteryHeightMm", v)}
                />
              </div>
            </div>

            {/* Section 3: Manufacturing Tolerances */}
            <div className="pt-4 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                3. Dung sai Máy cắt Laser & Máy in 3D
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <NumberField
                  label="Độ dày Mica (mm)"
                  value={calibration.micaThicknessMm}
                  min={2.5}
                  max={5.0}
                  step={0.5}
                  onChange={(v) => handleField("micaThicknessMm", v)}
                />
                <NumberField
                  label="Kerf Laser (mm)"
                  value={calibration.laserKerfMm}
                  min={0.08}
                  max={0.25}
                  step={0.01}
                  onChange={(v) => handleField("laserKerfMm", v)}
                />
                <NumberField
                  label="Khe hở in 3D (mm)"
                  value={calibration.fdmClearanceMm}
                  min={0.12}
                  max={0.4}
                  step={0.02}
                  onChange={(v) => handleField("fdmClearanceMm", v)}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "bom" && (
          <div className="space-y-6">
            {/* Overall Compliance Summary */}
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <div>
                <div className="text-slate-500">Kích thước bao tổng thể</div>
                <div className="font-mono-tabular text-sm font-bold text-slate-950 mt-0.5">
                  {summary.totalLengthMm} × {summary.totalWidthMm} ×{" "}
                  {summary.totalHeightMm} mm
                </div>
              </div>
              <div>
                <div className="text-slate-500">Khoảng sáng gầm / Chiều dài cơ sở</div>
                <div className="font-mono-tabular text-sm font-bold text-slate-950 mt-0.5">
                  {summary.groundClearanceMm} mm / {summary.wheelbaseMm} mm
                </div>
              </div>
              <div>
                <div className="text-slate-500">Khối lượng dự kiến toàn xe</div>
                <div className="font-mono-tabular text-sm font-bold text-slate-950 mt-0.5">
                  {summary.estimatedMassGrams} g (4× TT stall 3.2 kg·cm)
                </div>
              </div>
              <div>
                <div className="text-slate-500">Luật Bảng D2-GreenRobot</div>
                <div
                  className={`text-xs font-semibold mt-1 ${
                    summary.withinGreenStemLimit
                      ? "text-emerald-700"
                      : "text-red-700"
                  }`}
                >
                  {summary.limitNote}
                </div>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải Bảng kích thước & BOM (.CSV)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Xuất thông số CAD (.JSON)</span>
              </button>
            </div>

            {/* Fastener & Hardware BOM Table */}
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-2.5">
                Danh mục Ốc vít & Phụ kiện cơ khí (Hardware BOM)
              </h3>
              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2 px-3 font-semibold">Chi tiết</th>
                      <th className="py-2 px-2 font-semibold text-right">SL</th>
                      <th className="py-2 px-3 font-semibold">Vị trí lắp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {FASTENER_BOM.map((item) => (
                      <tr key={item.code} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-3 align-top">
                          <div className="font-semibold text-slate-900">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {item.spec}
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-tabular font-bold text-slate-900 align-top">
                          {item.quantity}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 align-top leading-relaxed">
                          {item.usage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

interface NumberFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
}

const NumberField: React.FC<NumberFieldProps> = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
}) => (
  <label className="block">
    <span className="block text-[11px] font-medium text-slate-600 mb-1">
      {label}
    </span>
    <input
      type="number"
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => {
        const parsed = parseFloat(e.target.value);
        if (!Number.isNaN(parsed)) {
          onChange(Math.min(max, Math.max(min, parsed)));
        }
      }}
      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono-tabular font-semibold text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
    />
  </label>
);
