import React from "react";
import { X, ChevronLeft, ChevronRight, Wrench, RotateCcw } from "lucide-react";
import { ASSEMBLY_STEPS } from "../data/thingbotSpecs";

interface AssemblyGuideDrawerProps {
  open: boolean;
  onClose: () => void;
  activeStage: number | null;
  onSelectStage: (stage: number | null) => void;
  explodeFactor: number;
  onChangeExplode: (val: number) => void;
}

export const AssemblyGuideDrawer: React.FC<AssemblyGuideDrawerProps> = ({
  open,
  onClose,
  activeStage,
  onSelectStage,
  explodeFactor,
  onChangeExplode,
}) => {
  if (!open) return null;

  const currentStage = activeStage ?? 7;
  const activeStep =
    ASSEMBLY_STEPS.find((s) => s.stage === currentStage) ?? ASSEMBLY_STEPS[0];

  const handleGoStep = (stage: number) => {
    onSelectStage(stage);
    // Give a gentle partial separation so user sees how the current joint engages
    if (explodeFactor < 0.15) {
      onChangeExplode(0.32);
    }
  };

  return (
    <aside
      aria-label="Trình tự lắp ráp khớp nối cơ học"
      className="fixed top-0 right-0 bottom-0 z-30 w-full max-w-[460px] bg-white border-l border-slate-200 shadow-2xl flex flex-col"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
        <div>
          <h2 className="text-base font-bold text-slate-950">
            Trình lắp ráp 7 bước có khớp định vị
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Chọn từng bước để xem đúng mảnh ghép và khớp nối ăn khớp trên 3D
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          aria-label="Đóng trình lắp ráp"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Stepper Header */}
      <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentStage <= 1}
            onClick={() => handleGoStep(Math.max(1, currentStage - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Trước</span>
          </button>
          <button
            type="button"
            disabled={currentStage >= 7}
            onClick={() => handleGoStep(Math.min(7, currentStage + 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 disabled:opacity-40 cursor-pointer"
          >
            <span>Tiếp theo</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectStage(null);
            onChangeExplode(0);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:text-slate-950 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Khóa khớp hoàn chỉnh</span>
        </button>
      </div>

      {/* Active step detail */}
      <div className="px-6 py-4 bg-blue-50/60 border-b border-blue-200/70 shrink-0">
        <div className="text-xs font-mono-tabular font-semibold text-blue-700">
          Bước 0{activeStep.stage} / 07 · {activeStep.jointUsed}
        </div>
        <h3 className="text-sm font-bold text-slate-950 mt-1">
          {activeStep.title}
        </h3>
        <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
          {activeStep.instruction}
        </p>
        <div className="mt-2.5 pt-2.5 border-t border-blue-200/60 space-y-1 text-xs">
          <div className="text-slate-800">
            <span className="font-semibold">Ốc vít sử dụng: </span>
            <span>{activeStep.fasteners}</span>
          </div>
          <div className="text-slate-600">
            <span className="font-semibold text-slate-800">
              Lưu ý dung sai:{" "}
            </span>
            <span>{activeStep.toleranceTip}</span>
          </div>
        </div>
      </div>

      {/* Full step timeline list */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
        {ASSEMBLY_STEPS.map((step) => {
          const isCurrent = activeStage === step.stage;
          const isCompleted = activeStage !== null && step.stage < activeStage;
          return (
            <button
              key={step.stage}
              type="button"
              onClick={() => handleGoStep(step.stage)}
              className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                isCurrent
                  ? "bg-slate-900 border-slate-900 text-white"
                  : isCompleted
                  ? "bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-tabular text-xs font-semibold ${
                    isCurrent ? "text-blue-300" : "text-blue-700"
                  }`}
                >
                  0{step.stage}. {step.jointUsed}
                </span>
                <Wrench
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isCurrent ? "text-slate-300" : "text-slate-400"
                  }`}
                />
              </div>
              <div className="text-xs font-semibold mt-1">{step.title}</div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
