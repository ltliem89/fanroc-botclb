import React, { useState } from "react";
import { X, Send, Brain, Zap, Loader2, AlertCircle } from "lucide-react";
import type {
  AssemblySummary,
  CalibrationParams,
  ModuleSpec,
} from "../data/thingbotSpecs";

interface AiEngineerDrawerProps {
  open: boolean;
  onClose: () => void;
  calibration: CalibrationParams;
  summary: AssemblySummary;
  selectedModule: ModuleSpec | null;
}

interface ChatEntry {
  id: string;
  role: "user" | "assistant" | "error";
  text: string;
  meta?: string;
}

const QUICK_PROMPTS = [
  "Kiểm tra dung sai khớp mộng đuôi én 60° khi in 3D bằng PETG và cắt laser Mica 4mm.",
  "Với 4 động cơ TT 1:48 (stall 0.8 kg·cm @ 6V) và khối lượng xe hiện tại, robot leo dốc và đẩy vật có ổn không?",
  "Đề xuất quy trình đo tay 6 kích thước mạch ThingBot thật và cách khóa trụ đồng trên ray chữ thập chống rung.",
  "Kiểm tra khe thoáng chiều cao giữa mô-tơ tròn 130 (36.9mm) và tấm tầng trên để đi dây M1–M4 an toàn.",
];

export const AiEngineerDrawer: React.FC<AiEngineerDrawerProps> = ({
  open,
  onClose,
  calibration,
  summary,
  selectedModule,
}) => {
  const [mode, setMode] = useState<"deep" | "quick">("deep");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Tôi đã nạp toàn bộ báo cáo kỹ thuật ThingBot Green STEM và thông số CAD 3D hiện tại của bạn. Bạn có thể hỏi về dung sai khớp đuôi én 60°, bù kerf cắt laser Mica, hướng đặt lớp in 3D FDM hoặc kiểm tra tải động cơ TT 1:48.",
      meta: "Kỹ sư CAD/CAM · Sẵn sàng phân tích",
    },
  ]);

  if (!open) return null;

  const submitQuery = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatEntry = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch("/api/engineering/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          mode,
          calibration,
          assemblySummary: summary,
          selectedModule: selectedModule
            ? {
                code: selectedModule.code,
                name: selectedModule.name,
                dimensionsMm: selectedModule.dimensionsMm,
                material: selectedModule.material,
                joint: selectedModule.joint,
              }
            : null,
        }),
      });

      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(
          data?.error || `Lỗi máy chủ (${resp.status}). Vui lòng thử lại.`
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.answer,
          meta:
            data.mode === "deep"
              ? "Phân tích sâu · Suy luận kỹ thuật cao"
              : "Phản hồi nhanh · Kiểm tra cơ khí",
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể kết nối máy chủ phân tích kỹ thuật.";
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "error",
          text: msg,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside
      aria-label="Trợ lý kỹ sư cơ khí AI"
      className="fixed top-0 right-0 bottom-0 z-30 w-full max-w-[480px] bg-white border-l border-slate-200 shadow-2xl flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
        <div>
          <h2 className="text-base font-bold text-slate-950">
            Kỹ sư Kiểm tra Dung sai & Chế tạo
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {selectedModule
              ? `Ngữ cảnh: ${selectedModule.code} — ${selectedModule.name}`
              : `Ngữ cảnh: Toàn cụm ${summary.totalLengthMm}×${summary.totalWidthMm}×${summary.totalHeightMm} mm`}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          aria-label="Đóng trợ lý kỹ thuật"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mode switcher */}
      <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <span className="text-xs font-medium text-slate-600">
          Chế độ phân tích
        </span>
        <div className="inline-flex p-0.5 rounded-lg bg-slate-200/80">
          <button
            type="button"
            onClick={() => setMode("deep")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              mode === "deep"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Brain className="w-3.5 h-3.5 text-blue-700" />
            <span>Suy luận sâu</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("quick")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              mode === "quick"
                ? "bg-white text-slate-950 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-600" />
            <span>Hỏi nhanh</span>
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={
              m.role === "user"
                ? "ml-8 rounded-xl bg-slate-900 text-white px-3.5 py-2.5 text-xs leading-relaxed"
                : m.role === "error"
                ? "rounded-xl bg-red-50 border border-red-200 text-red-800 px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2"
                : "mr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 px-4 py-3 text-xs leading-relaxed"
            }
          >
            {m.role === "error" && (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0">
              {m.meta && (
                <div className="text-[11px] font-medium text-slate-500 mb-1.5">
                  {m.meta}
                </div>
              )}
              <div className="whitespace-pre-wrap break-words">{m.text}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="mr-4 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
            <span>
              {mode === "deep"
                ? "Đang suy luận dung sai lắp ghép & bền kết cấu..."
                : "Đang xử lý câu hỏi kỹ thuật..."}
            </span>
          </div>
        )}

        {/* Quick prompt starters when conversation is fresh */}
        {messages.length <= 1 && !loading && (
          <div className="pt-2 space-y-2">
            <div className="text-[11px] font-semibold text-slate-500">
              Gợi ý kiểm tra nhanh
            </div>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => submitQuery(q)}
                className="w-full text-left px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-xs text-slate-700 leading-relaxed transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input footer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitQuery(input);
        }}
        className="p-4 border-t border-slate-200 bg-white shrink-0"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi về dung sai, khớp đuôi én, cắt laser mica..."
            className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center p-2.5 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 transition-colors cursor-pointer"
            aria-label="Gửi câu hỏi kỹ thuật"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </aside>
  );
};
