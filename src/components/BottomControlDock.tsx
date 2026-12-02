import { useState } from "react";
import {
  Box,
  ChevronDown,
  ChevronUp,
  Eye,
  Film,
  Layers,
  Map,
  Pause,
  Play,
  RotateCcw,
  Square,
} from "lucide-react";
import type { SimulationState } from "../data/bot2ModelBSpecs";
import type { SimulationReadout } from "../three/bot2ModelBBuilder";
import type { CameraPreset } from "./CadViewport";

interface BottomControlDockProps {
  explodeProgress: number;
  onExplodeChange: (v: number) => void;
  xrayMode: boolean;
  onToggleXray: () => void;
  showEnvelope: boolean;
  onToggleEnvelope: () => void;
  onSelectCamera: (preset: CameraPreset) => void;
  simulation: SimulationState;
  simReadout: SimulationReadout | null;
  onSimTogglePlay: () => void;
  onSimSeek: (timeSec: number) => void;
  onSimSpeedChange: (speed: number) => void;
  onSimToggleArena: () => void;
  onSimReset: () => void;
  isRecording: boolean;
  onToggleRecording: () => void;
}

const EXPLODE_STOPS = [0, 25, 50, 75, 100];

const CAMERA_BUTTONS: Array<{ id: CameraPreset; label: string }> = [
  { id: "iso", label: "Phối cảnh" },
  { id: "auger", label: "Vít tải" },
  { id: "hopper", label: "Khay TCS" },
  { id: "turret", label: "Tháp & Cờ" },
  { id: "climb", label: "Móc leo" },
  { id: "arena", label: "Toàn sân" },
];

const SIM_PHASE_JUMPS = [
  { label: "Xuất phát", sec: 0 },
  { label: "L1 (4 Cam)", sec: 12 },
  { label: "L2 (R1)", sec: 66 },
  { label: "L4 (R2)", sec: 132 },
  { label: "Rút & Cắm cờ", sec: 149 },
  { label: "Leo 650 mm", sec: 164 },
];

export function BottomControlDock({
  explodeProgress,
  onExplodeChange,
  xrayMode,
  onToggleXray,
  showEnvelope,
  onToggleEnvelope,
  onSelectCamera,
  simulation,
  simReadout,
  onSimTogglePlay,
  onSimSeek,
  onSimSpeedChange,
  onSimToggleArena,
  onSimReset,
  isRecording,
  onToggleRecording,
}: BottomControlDockProps) {
  const [activeTab, setActiveTab] = useState<"cad" | "sim">("cad");
  const [collapsed, setCollapsed] = useState(false);

  const explodePct = Math.round(explodeProgress * 100);

  return (
    <div className="pointer-events-auto fixed bottom-4 left-1/2 z-20 w-[min(94vw,860px)] -translate-x-1/2 rounded-xl border border-slate-300 bg-white shadow-lg">
      {/* Top tab bar */}
      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-1.5">
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              setActiveTab("cad");
              setCollapsed(false);
            }}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === "cad"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Phân rã 13 mảnh & Góc nhìn
          </button>
          <button
            onClick={() => {
              setActiveTab("sim");
              setCollapsed(false);
            }}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === "sim"
                ? "bg-cyan-700 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            Mô phỏng trận 180 s
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
            {activeTab === "cad"
              ? `Phân rã: ${explodePct}% · Tỷ lệ 1:1 mm`
              : `${simulation.timeSec.toFixed(1)}s / 180s · ${simReadout?.robotPoints ?? 0}đ robot (${simReadout?.matchScoreProjected ?? 120}đ trận)`}
          </span>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            title={collapsed ? "Mở thanh điều khiển" : "Thu gọn thanh điều khiển"}
          >
            {collapsed ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {!collapsed && activeTab === "cad" && (
        <div className="space-y-2.5 p-3">
          {/* Row 1: Explode slider & exact % stops */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-20 font-mono text-xs font-semibold text-slate-700">
              Phân rã {explodePct}%
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={explodePct}
              onChange={(e) => onExplodeChange(Number(e.target.value) / 100)}
              className="h-1.5 flex-1 cursor-pointer accent-cyan-700"
            />
            <div className="flex items-center gap-1">
              {EXPLODE_STOPS.map((stop) => (
                <button
                  key={stop}
                  onClick={() => onExplodeChange(stop / 100)}
                  className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                    explodePct === stop
                      ? "bg-cyan-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {stop}%
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Camera presets & Display toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
            <div className="flex flex-wrap items-center gap-1">
              {CAMERA_BUTTONS.map((cam) => (
                <button
                  key={cam.id}
                  onClick={() => onSelectCamera(cam.id)}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                >
                  {cam.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={onToggleXray}
                className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium ${
                  xrayMode
                    ? "border-cyan-700 bg-cyan-50 text-cyan-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Eye className="h-3 w-3" />
                X-Ray
              </button>
              <button
                onClick={onToggleEnvelope}
                className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium ${
                  showEnvelope
                    ? "border-amber-600 bg-amber-50 text-amber-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Box className="h-3 w-3" />
                Bao R01
              </button>
              <button
                onClick={onSimToggleArena}
                className={`flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium ${
                  simulation.showArena
                    ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Map className="h-3 w-3" />
                Sân FANROC
              </button>
            </div>
          </div>
        </div>
      )}

      {!collapsed && activeTab === "sim" && (
        <div className="space-y-2.5 p-3">
          {/* Live simulation stage description & metrics */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs">
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-slate-900">
                {simReadout?.stageLabel ?? "Sẵn sàng xuất phát tại ô 300×300 mm"}
              </div>
              <div className="mt-0.5 truncate text-[11px] text-slate-600">
                {simReadout?.actionDesc ??
                  "Nhấn Phát để xem chuỗi hút bóng → vít tải đứng Ø50 → TCS3200/S4 → tháp ±180° → rút/cắm cờ → tời leo M4."}
              </div>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <div>
                <span className="text-slate-500">TCS: </span>
                <span className="font-bold text-slate-900">
                  {simReadout?.tcsColor ?? "IDLE"}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Cờ: </span>
                <span className="font-bold text-cyan-800">
                  {simReadout?.flagState ?? "TRÊN GIÁ B2-09"}
                </span>
              </div>
              <div>
                <span className="text-slate-500">R01: </span>
                <span className="font-bold text-emerald-700">
                  {simReadout?.activeLengthMm ?? 280}×{simReadout?.activeHeightMm ?? 446}
                </span>
              </div>
            </div>
          </div>

          {/* Playback controls + 180s timeline scrubber */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onSimTogglePlay}
              className="flex items-center gap-1.5 rounded-md bg-cyan-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-800"
            >
              {simulation.playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Tạm dừng
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Phát 180 s
                </>
              )}
            </button>

            <button
              onClick={onSimReset}
              className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
              title="Đưa về 0 s"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <input
              type="range"
              min={0}
              max={180}
              step={0.5}
              value={simulation.timeSec}
              onChange={(e) => onSimSeek(Number(e.target.value))}
              className="h-1.5 flex-1 cursor-pointer accent-cyan-700"
            />

            <span className="w-16 text-right font-mono text-xs font-semibold text-slate-800">
              {simulation.timeSec.toFixed(1)} s
            </span>

            <div className="flex items-center gap-0.5 rounded-md border border-slate-200 p-0.5">
              {[0.5, 1, 2, 4].map((spd) => (
                <button
                  key={spd}
                  onClick={() => onSimSpeedChange(spd)}
                  className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                    simulation.speed === spd
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {spd}×
                </button>
              ))}
            </div>

            <button
              onClick={onToggleRecording}
              className={`flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                isRecording
                  ? "border-red-600 bg-red-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
              title="Quay video mô phỏng 3D thành file .webm tải về máy"
            >
              {isRecording ? (
                <>
                  <Square className="h-3 w-3" /> Dừng & Lưu
                </>
              ) : (
                <>
                  <Film className="h-3.5 w-3.5" /> Quay WebM
                </>
              )}
            </button>
          </div>

          {/* Quick phase jump buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
            <div className="flex flex-wrap items-center gap-1">
              {SIM_PHASE_JUMPS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    onSimSeek(p.sec);
                    onSelectCamera(p.sec >= 160 ? "arena" : "iso");
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:border-cyan-600 hover:bg-cyan-50"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => onSelectCamera("arena")}
              className="text-[11px] font-semibold text-cyan-700 hover:underline"
            >
              Góc nhìn toàn sân →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
