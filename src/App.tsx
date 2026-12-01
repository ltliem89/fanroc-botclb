import React, { useEffect, useMemo, useState } from "react";
import { Ruler, Wrench, Sparkles } from "lucide-react";
import {
  DEFAULT_CALIBRATION,
  computeAssemblySummary,
  computeModules,
  type CalibrationParams,
  type ModuleId,
} from "./data/thingbotSpecs";
import { CadViewport, type CameraPreset } from "./components/CadViewport";
import { BottomControlDock } from "./components/BottomControlDock";
import { SpecsAndCalibrationDrawer } from "./components/SpecsAndCalibrationDrawer";
import { AssemblyGuideDrawer } from "./components/AssemblyGuideDrawer";
import { AiEngineerDrawer } from "./components/AiEngineerDrawer";

type ActiveDrawer = "none" | "specs" | "assembly" | "ai";

export default function App() {
  const [calibration, setCalibration] =
    useState<CalibrationParams>(DEFAULT_CALIBRATION);
  const [explodeFactor, setExplodeFactor] = useState<number>(0);
  const [activeAssemblyStage, setActiveAssemblyStage] = useState<number | null>(
    null
  );
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId | null>(
    null
  );
  const [isolatedModuleId, setIsolatedModuleId] = useState<ModuleId | null>(
    null
  );
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("iso");
  const [cameraPresetNonce, setCameraPresetNonce] = useState<number>(0);
  const [showDimensions, setShowDimensions] = useState<boolean>(true);
  const [showGuideLines, setShowGuideLines] = useState<boolean>(true);
  const [showLimitBox, setShowLimitBox] = useState<boolean>(true);
  const [xRayMode, setXRayMode] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>("none");

  const modules = useMemo(() => computeModules(calibration), [calibration]);
  const summary = useMemo(
    () => computeAssemblySummary(calibration, modules),
    [calibration, modules]
  );

  const selectedModule = useMemo(
    () => modules.find((m) => m.id === selectedModuleId) ?? null,
    [modules, selectedModuleId]
  );

  const handleSelectCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraPresetNonce((n) => n + 1);
  };

  // Global keyboard shortcuts (H = toggle HUD, Space = toggle explode, Escape = close drawer/isolation)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isTyping) return;

      if (e.key === "h" || e.key === "H") {
        setDockCollapsed((prev) => !prev);
      } else if (e.code === "Space") {
        e.preventDefault();
        setExplodeFactor((prev) => (prev > 0.05 ? 0 : 1));
      } else if (e.key === "Escape") {
        if (activeDrawer !== "none") {
          setActiveDrawer("none");
        } else if (isolatedModuleId !== null) {
          setIsolatedModuleId(null);
        } else if (selectedModuleId !== null) {
          setSelectedModuleId(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDrawer, isolatedModuleId, selectedModuleId]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#e8edf3]">
      {/* Full-bleed 100vw x 100vh 3D CAD Viewport */}
      <CadViewport
        calibration={calibration}
        modulesSpec={modules}
        summary={summary}
        explodeFactor={explodeFactor}
        activeAssemblyStage={activeAssemblyStage}
        selectedModuleId={selectedModuleId}
        isolatedModuleId={isolatedModuleId}
        cameraPreset={cameraPreset}
        cameraPresetNonce={cameraPresetNonce}
        showDimensions={showDimensions}
        showGuideLines={showGuideLines}
        showLimitBox={showLimitBox}
        xRayMode={xRayMode}
        onSelectModule={(id) => {
          setSelectedModuleId(id);
          if (id === null) setIsolatedModuleId(null);
        }}
      />

      {/* Top Overlay Header (Minimal, zero viewport occlusion, zero pill clutter) */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-5 py-3.5">
        <div className="pointer-events-auto flex items-baseline gap-3 bg-white/94 border border-slate-300/80 rounded-xl px-4 py-2 shadow-sm">
          <h1 className="text-sm font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0">
            ThingBot CAD 3D
          </h1>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 font-mono-tabular whitespace-nowrap">
            <span>
              {summary.totalLengthMm} × {summary.totalWidthMm} ×{" "}
              {summary.totalHeightMm} mm
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span
              className={
                summary.withinGreenStemLimit
                  ? "text-emerald-700 font-medium"
                  : "text-red-700 font-medium"
              }
            >
              {summary.withinGreenStemLimit
                ? "Đạt chuẩn D2 ≤300 mm"
                : "Vượt chuẩn 300 mm"}
            </span>
          </div>
        </div>

        {/* Clean single-line utility drawer triggers */}
        <nav
          aria-label="Công cụ kỹ thuật"
          className="pointer-events-auto flex items-center gap-2 shrink-0"
        >
          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === "specs" ? "none" : "specs")
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer ${
              activeDrawer === "specs"
                ? "bg-slate-900 border-slate-900 text-white"
                : "bg-white/94 border-slate-300/90 text-slate-800 hover:bg-white hover:border-slate-400"
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Thông số & Chế tạo</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === "assembly" ? "none" : "assembly")
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer ${
              activeDrawer === "assembly"
                ? "bg-slate-900 border-slate-900 text-white"
                : "bg-white/94 border-slate-300/90 text-slate-800 hover:bg-white hover:border-slate-400"
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Trình lắp ráp</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === "ai" ? "none" : "ai")
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer ${
              activeDrawer === "ai"
                ? "bg-blue-700 border-blue-700 text-white"
                : "bg-white/94 border-slate-300/90 text-slate-800 hover:bg-white hover:border-slate-400"
            }`}
          >
            <Sparkles
              className={`w-3.5 h-3.5 ${
                activeDrawer === "ai" ? "text-white" : "text-blue-600"
              }`}
            />
            <span>Kỹ sư AI</span>
          </button>
        </nav>
      </header>

      {/* Collapsible Unified Bottom CAD Control Dock */}
      <BottomControlDock
        collapsed={dockCollapsed}
        onToggleCollapse={() => setDockCollapsed((v) => !v)}
        explodeFactor={explodeFactor}
        onChangeExplode={setExplodeFactor}
        cameraPreset={cameraPreset}
        onSelectCameraPreset={handleSelectCameraPreset}
        showDimensions={showDimensions}
        onToggleDimensions={() => setShowDimensions((v) => !v)}
        showGuideLines={showGuideLines}
        onToggleGuideLines={() => setShowGuideLines((v) => !v)}
        showLimitBox={showLimitBox}
        onToggleLimitBox={() => setShowLimitBox((v) => !v)}
        xRayMode={xRayMode}
        onToggleXRay={() => setXRayMode((v) => !v)}
        selectedModule={selectedModule}
        isolatedModuleId={isolatedModuleId}
        onToggleIsolate={() => {
          if (!selectedModuleId) return;
          setIsolatedModuleId((prev) =>
            prev === selectedModuleId ? null : selectedModuleId
          );
        }}
        onClearSelection={() => {
          setSelectedModuleId(null);
          setIsolatedModuleId(null);
        }}
        onOpenSpecsForSelected={() => setActiveDrawer("specs")}
        activeAssemblyStage={activeAssemblyStage}
        onExitAssemblyStage={() => setActiveAssemblyStage(null)}
      />

      {/* On-Demand Slide-Over Engineering Drawers */}
      <SpecsAndCalibrationDrawer
        open={activeDrawer === "specs"}
        onClose={() => setActiveDrawer("none")}
        modules={modules}
        summary={summary}
        calibration={calibration}
        onChangeCalibration={setCalibration}
        selectedModuleId={selectedModuleId}
        isolatedModuleId={isolatedModuleId}
        onSelectModule={(id) => {
          setSelectedModuleId(id);
          setActiveAssemblyStage(null);
        }}
        onIsolateModule={(id) => {
          setIsolatedModuleId(id);
          if (id) setSelectedModuleId(id);
        }}
      />

      <AssemblyGuideDrawer
        open={activeDrawer === "assembly"}
        onClose={() => setActiveDrawer("none")}
        activeStage={activeAssemblyStage}
        onSelectStage={(stage) => {
          setActiveAssemblyStage(stage);
          setIsolatedModuleId(null);
        }}
        explodeFactor={explodeFactor}
        onChangeExplode={setExplodeFactor}
      />

      <AiEngineerDrawer
        open={activeDrawer === "ai"}
        onClose={() => setActiveDrawer("none")}
        calibration={calibration}
        summary={summary}
        selectedModule={selectedModule}
      />
    </main>
  );
}
