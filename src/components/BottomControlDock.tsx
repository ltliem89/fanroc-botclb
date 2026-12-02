// Dock điều khiển dưới viewport — Bot 1 Mẫu A.
import { useState } from "react";
import {
  Box,
  Camera,
  ChevronDown,
  ChevronUp,
  Circle,
  Eye,
  EyeOff,
  Flag,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Video,
} from "lucide-react";
import { BOT1_POSES, type SimulationState } from "../data/bot1ModelASpecs";
import type { CameraPreset, SimulationReadout } from "./CadViewport";

interface BottomControlDockProps {
  explodeProgress: number;
  onExplodeChange: (v: number) => void;
  poseId: string;
  onPoseChange: (id: string) => void;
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

function fmtTime(t: number): string {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const POSE_ICON: Record<string, typeof Flag> = {
  stow: Box,
  flag: Flag,
  placeR1: Circle,
  placeR2: Circle,
  placeR3: Circle,
  fireZone: Circle,
};

export function BottomControlDock(props: BottomControlDockProps) {
  const [open, setOpen] = useState(true);
  const sim = props.simulation;
  const readout = props.simReadout;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-3">
      <div className="pointer-events-auto w-full max-w-4xl rounded-xl border border-slate-300 bg-white/95 shadow-lg">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <span className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5" />
            Bot 1 · Mẫu A — băng nghiêng + tay 2 bậc · 1 unit = 1 mm
          </span>
          <span className="flex items-center gap-2">
            {readout && (
              <span className="font-mono font-normal text-slate-500">
                {fmtTime(readout.timeSec)} · {readout.phaseName} · {readout.score}/110đ
                {readout.flagPlanted ? " · cờ đã cắm" : ""}
              </span>
            )}
            {open ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </span>
        </button>

        {open && (
          <div className="space-y-2 border-t border-slate-200 px-3 py-2.5">
            {/* Mô phỏng 180 s */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={props.onSimTogglePlay}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold text-white ${
                  sim.playing ? "bg-amber-600" : "bg-cyan-800"
                }`}
              >
                {sim.playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {sim.playing ? "Tạm dừng" : sim.timeSec >= 180 ? "Chạy lại 180 s" : "Chạy mô phỏng 180 s"}
              </button>
              <button
                onClick={props.onSimReset}
                className="flex items-center gap-1 rounded-md border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Đặt lại
              </button>
              <input
                type="range"
                min={0}
                max={180}
                step={0.1}
                value={sim.timeSec}
                onChange={(e) => props.onSimSeek(Number(e.target.value))}
                className="cad-slider min-w-36 flex-1"
                aria-label="Thời gian mô phỏng"
              />
              <span className="font-mono text-xs tabular-nums text-slate-700">
                {fmtTime(sim.timeSec)} / 3:00
              </span>
              <select
                value={sim.speed}
                onChange={(e) => props.onSimSpeedChange(Number(e.target.value))}
                className="rounded-md border border-slate-300 px-1.5 py-1 text-xs font-semibold text-slate-700"
                aria-label="Tốc độ mô phỏng"
              >
                {[0.5, 1, 2, 4].map((s) => (
                  <option key={s} value={s}>×{s}</option>
                ))}
              </select>
              <button
                onClick={props.onSimToggleArena}
                className={`rounded-md border px-2 py-1.5 text-xs font-semibold ${
                  sim.showArena ? "border-cyan-700 bg-cyan-50 text-cyan-800" : "border-slate-300 text-slate-700"
                }`}
              >
                Sân minh họa
              </button>
              <button
                onClick={props.onToggleRecording}
                className={`flex items-center gap-1 rounded-md border px-2 py-1.5 text-xs font-semibold ${
                  props.isRecording
                    ? "border-red-600 bg-red-50 text-red-700"
                    : "border-slate-300 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Video className="h-3.5 w-3.5" />
                {props.isRecording ? "Đang quay… bấm để dừng" : "Quay video (WebM)"}
              </button>
            </div>

            {/* Tư thế tay */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500">Tư thế:</span>
              {BOT1_POSES.map((p) => {
                const Icon = POSE_ICON[p.id] ?? Circle;
                const active = props.poseId === p.id && !sim.playing;
                return (
                  <button
                    key={p.id}
                    onClick={() => props.onPoseChange(p.id)}
                    className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold ${
                      active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                    title={p.note}
                  >
                    <Icon className="h-3 w-3" />
                    {p.label}
                  </button>
                );
              })}
              <span className="ml-1 font-mono text-[11px] text-slate-500">
                {readout
                  ? `Vai ${readout.armA1Deg.toFixed(1)}° · Khuỷu ${readout.armA2Deg.toFixed(1)}°`
                  : ""}
              </span>
            </div>

            {/* Phân rã + góc nhìn */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Phân rã:</span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(props.explodeProgress * 100)}
                onChange={(e) => props.onExplodeChange(Number(e.target.value) / 100)}
                className="cad-slider w-40"
                aria-label="Phân rã"
              />
              <span className="font-mono text-xs tabular-nums text-slate-700">
                {Math.round(props.explodeProgress * 100)}%
              </span>
              <div className="mx-1 h-4 w-px bg-slate-200" />
              <span className="text-xs font-semibold text-slate-500">Góc nhìn:</span>
              {(
                [
                  ["iso", "Iso"],
                  ["front", "Trước"],
                  ["side", "Hông"],
                  ["top", "Trên"],
                  ["flag", "Cắm cờ"],
                ] as Array<[CameraPreset, string]>
              ).map(([preset, label]) => (
                <button
                  key={preset}
                  onClick={() => props.onSelectCamera(preset)}
                  className="flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  <Camera className="h-3 w-3" />
                  {label}
                </button>
              ))}
              <button
                onClick={props.onToggleXray}
                className={`flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold ${
                  props.xrayMode ? "border-cyan-700 bg-cyan-50 text-cyan-800" : "border-slate-300 text-slate-700"
                }`}
              >
                {props.xrayMode ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                X-quang
              </button>
              <button
                onClick={props.onToggleEnvelope}
                className={`rounded-md border px-2 py-1 text-xs font-semibold ${
                  props.showEnvelope ? "border-cyan-700 bg-cyan-50 text-cyan-800" : "border-slate-300 text-slate-700"
                }`}
              >
                Hộp R01
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
