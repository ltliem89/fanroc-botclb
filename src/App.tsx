import { useCallback, useRef, useState } from "react";
import {
  FileCode2,
  FlaskConical,
  Package,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";
import { AiEngineerDrawer } from "./components/AiEngineerDrawer";
import { BottomControlDock } from "./components/BottomControlDock";
import {
  CadViewport,
  type CadViewportHandle,
  type CameraPreset,
} from "./components/CadViewport";
import {
  EngineeringDrawer,
  type EngineeringTab,
} from "./components/EngineeringDrawer";
import {
  ASSEMBLY_STEPS,
  BOT2_MODULES,
  DEFAULT_BOT2_PARAMS,
  type Bot2ParametricConfig,
  type ModuleId,
  type SimulationState,
} from "./data/bot2ModelBSpecs";
import type {
  CollisionScanResult,
  ScaleCheckResult,
  SimulationReadout,
} from "./three/bot2ModelBBuilder";
import { triggerTextDownload } from "./utils/cadExporters";

export default function App() {
  const viewportRef = useRef<CadViewportHandle>(null);

  const [explodeProgress, setExplodeProgress] = useState(0);
  const [assemblyStage, setAssemblyStage] = useState(ASSEMBLY_STEPS.length);
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId | null>(
    null
  );
  const [isolateSelected, setIsolateSelected] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("iso");
  const [cameraTrigger, setCameraTrigger] = useState(0);

  const [parametricConfig, setParametricConfig] =
    useState<Bot2ParametricConfig>(DEFAULT_BOT2_PARAMS);

  const [simulation, setSimulation] = useState<SimulationState>({
    playing: false,
    timeSec: 0,
    speed: 2,
    showArena: true,
  });
  const [simReadout, setSimReadout] = useState<SimulationReadout | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<EngineeringTab>("b24-parts");
  const [aiOpen, setAiOpen] = useState(false);

  const [scaleChecks, setScaleChecks] = useState<ScaleCheckResult[]>([]);
  const [collisionScans, setCollisionScans] = useState<CollisionScanResult[]>(
    []
  );

  const handleOpenDrawerTab = (tab: EngineeringTab) => {
    setAiOpen(false);
    if (drawerOpen && drawerTab === tab) {
      setDrawerOpen(false);
    } else {
      setDrawerTab(tab);
      setDrawerOpen(true);
    }
  };

  const handleSelectCamera = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraTrigger((c) => c + 1);
  };

  const handleReadyDiagnostics = useCallback(
    (scales: ScaleCheckResult[], collisions: CollisionScanResult[]) => {
      setScaleChecks(scales);
      setCollisionScans(collisions);
    },
    []
  );

  const handleRescanCollisions = () => {
    const results = viewportRef.current?.runCollisionSuite();
    if (results) setCollisionScans(results);
    const scales = viewportRef.current?.getScaleChecks();
    if (scales) setScaleChecks(scales);
  };

  const handleExportStl = (id: ModuleId) => {
    const stl = viewportRef.current?.exportModuleStl(id);
    if (!stl) return;
    const mod = BOT2_MODULES.find((m) => m.id === id);
    const fname = `${mod?.code ?? id}_${id}.stl`;
    triggerTextDownload(fname, stl, "model/stl");
  };

  const handleSimTogglePlay = () => {
    setExplodeProgress(0);
    setAssemblyStage(ASSEMBLY_STEPS.length);
    setIsolateSelected(false);
    setSimulation((s) => ({
      ...s,
      playing: !s.playing,
      timeSec: s.timeSec >= 180 ? 0 : s.timeSec,
      showArena: true,
    }));
  };

  const handleSimSeek = (timeSec: number) => {
    setExplodeProgress(0);
    setSimulation((s) => ({ ...s, timeSec, showArena: true }));
  };

  const handleSimReset = () => {
    setSimulation((s) => ({ ...s, playing: false, timeSec: 0 }));
    handleSelectCamera("iso");
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      viewportRef.current?.stopRecordingWebm();
    } else {
      const started = viewportRef.current?.startRecordingWebm();
      if (started && !simulation.playing) {
        handleSimTogglePlay();
      }
    }
  };

  const handleToggleClimbMode = () => {
    setParametricConfig((prev) => ({
      ...prev,
      climbMode:
        prev.climbMode === "keep-climb" ? "defer-climb-t4" : "keep-climb",
    }));
  };

  const handleSimTick = useCallback(
    (nextSec: number, readout: SimulationReadout) => {
      setSimReadout(readout);
      setSimulation((prev) =>
        Math.abs(prev.timeSec - nextSec) > 0.05
          ? { ...prev, timeSec: nextSec }
          : prev
      );
    },
    []
  );

  const handleSimFinished = useCallback(() => {
    setSimulation((prev) => ({ ...prev, playing: false, timeSec: 180 }));
    if (isRecording) {
      viewportRef.current?.stopRecordingWebm();
    }
  }, [isRecording]);

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#eef3f8] text-slate-900">
      {/* Clean Top Engineering Bar (Zero backdrop-filter over WebGL, P2-02 title visible) */}
      <header className="z-30 flex h-12 shrink-0 items-center justify-between border-b border-slate-300 bg-white px-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-cyan-800 font-mono text-xs font-bold text-white">
            B2
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold tracking-tight text-slate-900">
              FANROC 2026–2027 · CYAN FLAMES · Bot 2 — Mẫu B (Lệnh 02 · B01–B24)
            </h1>
            <p className="hidden truncate font-mono text-[10px] text-slate-500 md:block">
              Vít tải Ø50/56 ≥133 rpm + Khóa xoay ≥66.4° + Cốc Gimbal 188.5 mm (187–190) + Cờ B15 + Leo xà 657.4 mm / Hoãn leo T4 · 1:1 mm
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-1">
          {(
            [
              { id: "b24-parts", label: "24 Mảnh B01–B24", icon: Sliders },
              { id: "tests-modules", label: "T1–T8 & 13 Cụm", icon: FlaskConical },
              { id: "cad-files", label: "DXF / STL", icon: FileCode2 },
              { id: "bom", label: "BOM Giá", icon: Package },
              { id: "verification", label: "R01 · Cổng · 8B", icon: ShieldCheck },
            ] as const
          ).map((btn) => {
            const Icon = btn.icon;
            const active = drawerOpen && drawerTab === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => handleOpenDrawerTab(btn.id)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{btn.label}</span>
              </button>
            );
          })}

          <div className="mx-1 h-4 w-px bg-slate-200" />

          <button
            onClick={() => {
              setDrawerOpen(false);
              setAiOpen((o) => !o);
            }}
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              aiOpen
                ? "border-cyan-700 bg-cyan-700 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Cố vấn AI</span>
          </button>
        </nav>
      </header>

      {/* Main 3D WebGL Viewport */}
      <main className="relative flex-1 overflow-hidden">
        <CadViewport
          ref={viewportRef}
          explodeProgress={explodeProgress}
          assemblyStage={assemblyStage}
          selectedModuleId={selectedModuleId}
          isolateSelected={isolateSelected}
          xrayMode={xrayMode}
          showEnvelope={showEnvelope}
          cameraPreset={cameraPreset}
          cameraTrigger={cameraTrigger}
          simulation={simulation}
          parametricConfig={parametricConfig}
          onSelectModule={(id) => {
            setSelectedModuleId(id);
            if (!id) setIsolateSelected(false);
          }}
          onSimTimeTick={handleSimTick}
          onSimFinished={handleSimFinished}
          onRecordingChange={setIsRecording}
          onReadyDiagnostics={handleReadyDiagnostics}
        />

        {/* Bottom Collapsible Control Dock */}
        <BottomControlDock
          explodeProgress={explodeProgress}
          onExplodeChange={(v) => {
            setExplodeProgress(v);
            if (v > 0 && simulation.playing) {
              setSimulation((s) => ({ ...s, playing: false }));
            }
          }}
          xrayMode={xrayMode}
          onToggleXray={() => setXrayMode((x) => !x)}
          showEnvelope={showEnvelope}
          onToggleEnvelope={() => setShowEnvelope((e) => !e)}
          onSelectCamera={handleSelectCamera}
          simulation={simulation}
          simReadout={simReadout}
          parametricConfig={parametricConfig}
          onToggleClimbMode={handleToggleClimbMode}
          onSimTogglePlay={handleSimTogglePlay}
          onSimSeek={handleSimSeek}
          onSimSpeedChange={(speed) => setSimulation((s) => ({ ...s, speed }))}
          onSimToggleArena={() =>
            setSimulation((s) => ({ ...s, showArena: !s.showArena }))
          }
          onSimReset={handleSimReset}
          isRecording={isRecording}
          onToggleRecording={handleToggleRecording}
        />

        {/* Unified Engineering Slide-Over Drawer */}
        <EngineeringDrawer
          open={drawerOpen}
          activeTab={drawerTab}
          onTabChange={setDrawerTab}
          onClose={() => setDrawerOpen(false)}
          selectedModuleId={selectedModuleId}
          isolateSelected={isolateSelected}
          onSelectModule={setSelectedModuleId}
          onToggleIsolate={() => setIsolateSelected((i) => !i)}
          assemblyStage={assemblyStage}
          onAssemblyStageChange={(stage) => {
            setAssemblyStage(stage);
            setIsolateSelected(false);
          }}
          parametricConfig={parametricConfig}
          onParametricChange={setParametricConfig}
          scaleChecks={scaleChecks}
          collisionScans={collisionScans}
          onRescanCollisions={handleRescanCollisions}
          onExportStl={handleExportStl}
        />

        {/* Optional Non-Blocking AI Engineer Drawer */}
        <AiEngineerDrawer
          open={aiOpen}
          onClose={() => setAiOpen(false)}
          selectedModuleId={selectedModuleId}
        />
      </main>
    </div>
  );
}
