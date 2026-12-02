import { useState } from "react";
import { Loader2, Send, Sparkles, X } from "lucide-react";
import {
  BOT2_CONSTANTS,
  BOT2_MODULES,
  type ModuleId,
} from "../data/bot2ModelBSpecs";

interface AiEngineerDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedModuleId: ModuleId | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  model?: string;
}

const QUICK_PROMPTS = [
  "Kiểm tra biên R01 khi cắm cờ (tháp lùi 155 mm, tay 335 mm) và điều kiện V-29.",
  "Phân tích tốc độ vít tải đứng Ø50/56 (bước 45, ≥133 RPM K-B2) và chống kẹt 2 bóng.",
  "Tính lại thời gian leo 120 mm với tời vít vô tận M4 20:1 tang Ø24 mm so với Ø18 mm.",
  "Hướng dẫn đấu dây 4 TT (M1–M4) + 4 Servo (S1–S4) chừa S5 trống & TCS3200 trên ThingBot.",
];

export function AiEngineerDrawer({
  open,
  onClose,
  selectedModuleId,
}: AiEngineerDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"quick" | "deep">("quick");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const selectedModule = selectedModuleId
    ? BOT2_MODULES.find((m) => m.id === selectedModuleId) ?? null
    : null;

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/engineering/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          mode,
          selectedModule,
          assemblySummary: BOT2_CONSTANTS,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Không thể kết nối máy chủ phân tích.");
      }
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, model: data.model },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Đã xảy ra lỗi phân tích kỹ thuật."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="pointer-events-auto fixed top-14 right-3 bottom-4 z-30 flex w-[min(94vw,460px)] flex-col overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan-700" />
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Cố vấn Kỹ thuật CAD (Tùy chọn)
            </h2>
            <p className="text-[11px] text-slate-500">
              Đồng bộ luật FANROC V4 · Mẫu B (§B + §7)
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Mode switch */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs">
        <span className="text-slate-600">Chế độ phân tích:</span>
        <div className="flex gap-1">
          <button
            onClick={() => setMode("quick")}
            className={`rounded px-2 py-0.5 font-semibold ${
              mode === "quick"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-200"
            }`}
          >
            Nhanh
          </button>
          <button
            onClick={() => setMode("deep")}
            className={`rounded px-2 py-0.5 font-semibold ${
              mode === "deep"
                ? "bg-cyan-700 text-white"
                : "text-slate-600 hover:bg-slate-200"
            }`}
          >
            Chuyên sâu
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-slate-600">
              Chọn câu hỏi nhanh về Bot 2 Mẫu B hoặc nhập yêu cầu tính toán cơ khí:
            </p>
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                onClick={() => sendPrompt(qp)}
                className="block w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-left text-slate-700 hover:border-cyan-600 hover:bg-cyan-50"
              >
                {qp}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-lg p-3 leading-relaxed ${
              m.role === "user"
                ? "ml-6 bg-slate-900 text-white"
                : "mr-4 border border-slate-200 bg-slate-50 text-slate-800"
            }`}
          >
            <div className="whitespace-pre-wrap">{m.content}</div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Đang tính toán thông số kỹ thuật Mẫu B...
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-red-700">
            {error}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="flex items-center gap-2 border-t border-slate-200 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Hỏi về dung sai laser, vít tải, tời M4, R01..."
          className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-xs focus:border-cyan-700 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-md bg-cyan-700 p-2 text-white hover:bg-cyan-800 disabled:opacity-40"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </aside>
  );
}
