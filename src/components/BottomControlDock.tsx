import React from "react";
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Eye,
  Focus,
  FileSpreadsheet,
  X,
  RotateCcw,
} from "lucide-react";
import type { ModuleSpec } from "../data/thingbotSpecs";
import type { CameraPreset } from "./CadViewport";

interface BottomControlDockProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  explodeFactor: number;
  onChangeExplode: (val: number) => void;
  cameraPreset: CameraPreset;
  onSelectCameraPreset: (preset: CameraPreset) => void;
  showDimensions: boolean;
  onToggleDimensions: () => void;
  showGuideLines: boolean;
  onToggleGuideLines: () => void;
  showLimitBox: boolean;
  onToggleLimitBox: () => void;
  xRayMode: boolean;
  onToggleXRay: () => void;
  selectedModule: ModuleSpec | null;
  isolatedModuleId: string | null;
  onToggleIsolate: () => void;
  onClearSelection: () => void;
  onOpenSpecsForSelected: () => void;
  activeAssemblyStage: number | null;
  onExitAssemblyStage: () => void;
}

const CAMERA_OPTIONS: Array<{ id: CameraPreset; label: string }> = [
  { id: "iso", label: "Phối cảnh" },
  { id: "top", label: "Trên" },
  { id: "front", label: "Trước" },
  { id: "side", label: "Cạnh" },
  { id: "joint", label: "Khớp nối" },
];

export const BottomControlDock: React.FC<BottomControlDockProps> = ({
  collapsed,
  onToggleCollapse,
  explodeFactor,
  onChangeExplode,
  cameraPreset,
  onSelectCameraPreset,
  showDimensions,
  onToggleDimensions,
  showGuideLines,
  onToggleGuideLines,
  showLimitBox,
  onToggleLimitBox,
  xRayMode,
  onToggleXRay,
  selectedModule,
  isolatedModuleId,
  onToggleIsolate,
  onClearSelection,
  onOpenSpecsForSelected,
  activeAssemblyStage,
  onExitAssemblyStage,
}) => {
  const explodePct = Math.round(explodeFactor * 100);
  const isExploded = explodeFactor > 0.05;

  return (
    <div
      className="fixed bottom-4 left-1/2 z-20 w-[min(940px,94vw)] transition-transform duration-200 ease-out"
      style={{
        transform: collapsed
          ? "translate(-50%, calc(100% + 16px))"
          : "translate(-50%, 0)",
      }}
    >
      {/* Attached collapse/expand handle */}
      <div className="flex justify-center mb-1.5 pointer-events-auto">
        <button
          type="button"
          onClick={onToggleCollapse}
          style={{
            transform: collapsed ? "translateY(-44px)" : "translateY(0)",
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-300 text-xs font-medium text-slate-700 hover:text-slate-950 hover:border-slate-400 shadow-sm transition-all whitespace-nowrap cursor-pointer"
          title="Phím tắt H"
        >
          {collapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Hiện bảng điều khiển (H)</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Ẩn điều khiển (H)</span>
            </>
          )}
        </button>
      </div>

      {/* Main unified dock container (solid/rgba, zero backdrop-filter over WebGL) */}
      <div className="pointer-events-auto rounded-xl bg-white/96 border border-slate-300/90 shadow-lg overflow-hidden">
        {/* Contextual single-row readout when a 3D part is selected or assembly stage is active */}
        {(selectedModule || activeAssemblyStage !== null) && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-slate-50 border-b border-slate-200 text-xs">
            {selectedModule ? (
              <>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono-tabular font-semibold text-blue-700 shrink-0">
                    {selectedModule.code}
                  </span>
                  <span className="font-semibold text-slate-900 truncate">
                    {selectedModule.name}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-tabular text-slate-700 whitespace-nowrap shrink-0">
                    {selectedModule.dimensionsMm.length} ×{" "}
                    {selectedModule.dimensionsMm.width} ×{" "}
                    {selectedModule.dimensionsMm.height} mm
                  </span>
                  <span className="hidden md:inline text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="hidden md:inline text-slate-600 truncate">
                    {selectedModule.joint.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={onToggleIsolate}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isolatedModuleId === selectedModule.id
                        ? "bg-blue-700 text-white"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Focus className="w-3.5 h-3.5" />
                    <span>
                      {isolatedModuleId === selectedModule.id
                        ? "Hiện lại toàn bộ"
                        : "Cô lập chi tiết"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSpecsForSelected}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Thông số chế tạo</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="p-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
                    aria-label="Bỏ chọn chi tiết"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-slate-700 font-medium">
                  Đang xem chế độ lắp ráp từng bước — Bước {activeAssemblyStage}/7
                </span>
                <button
                  type="button"
                  onClick={onExitAssemblyStage}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Hiện đủ 10 mô-đun</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Primary CAD control row */}
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 px-4 py-3">
          {/* Explode / Assemble Slider */}
          <div className="flex items-center gap-3 flex-1 min-w-[240px]">
            <button
              type="button"
              onClick={() => onChangeExplode(isExploded ? 0 : 1)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isExploded
                  ? "bg-blue-700 text-white hover:bg-blue-800"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
              title="Phím tắt Space"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isExploded ? "Kết hợp lại" : "Phân rã 3D"}</span>
            </button>

            <div className="flex items-center gap-2.5 flex-1">
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={explodePct}
                onChange={(e) => onChangeExplode(Number(e.target.value) / 100)}
                aria-label="Mức độ phân rã cụm lắp ráp"
                className="cad-slider w-full"
              />
              <span className="font-mono-tabular text-xs font-semibold text-slate-700 w-9 text-right shrink-0">
                {explodePct}%
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-6 bg-slate-200" />

          {/* Camera Viewpoint Segmented Control */}
          <div
            className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 border border-slate-200 shrink-0"
            role="group"
            aria-label="Góc nhìn CAD"
          >
            {CAMERA_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCameraPreset(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cameraPreset === opt.id
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Technical Overlay Toggles */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleDimensions}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showDimensions
                  ? "bg-blue-50 border-blue-300 text-blue-800"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              Kích thước
            </button>
            <button
              type="button"
              onClick={onToggleGuideLines}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showGuideLines
                  ? "bg-blue-50 border-blue-300 text-blue-800"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              Đường lắp
            </button>
            <button
              type="button"
              onClick={onToggleLimitBox}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showLimitBox
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              Khung 300
            </button>
            <button
              type="button"
              onClick={onToggleXRay}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                xRayMode
                  ? "bg-slate-900 border-slate-900 text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
              title="Làm trong suốt khung để soi khớp nối và dây dẫn bên trong"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>X-Ray</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
