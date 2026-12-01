import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Thiếu GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra mục Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function loadHardwareReport(): string {
  const reportPath = path.resolve(
    __dirname,
    "public/assets/aistudio/BAO_CAO_THONG_SO_MACH_THINGBOT_WEB_dad8bb48.md"
  );
  try {
    if (fs.existsSync(reportPath)) {
      return fs.readFileSync(reportPath, "utf-8");
    }
  } catch {
    // Fallback below if file cannot be read
  }
  return "Báo cáo ThingBot Green STEM: 4 động cơ TT 1:48 (70x22.3x36.9mm, hộp số 70x22x18mm, trục Ø5.4mm vát 3.7mm, 200RPM@6V, stall 0.8kg.cm), bánh Ø65mm, 1 mạch ThingBot (Core ESP32-C3 + Shield, chưa có kích thước cơ khí công khai nên cần gá rãnh trượt điều chỉnh), pin 2S 18650 7.4V, giới hạn luật <= 300x300x850mm.";
}

const HARDWARE_REPORT_CONTEXT = loadHardwareReport();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.post("/api/engineering/analyze", async (req, res) => {
    try {
      const { prompt, mode, calibration, selectedModule, assemblySummary } =
        req.body ?? {};

      if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        return res
          .status(400)
          .json({ error: "Vui lòng nhập câu hỏi hoặc yêu cầu phân tích kỹ thuật." });
      }

      const ai = getGeminiClient();
      const isDeep = mode === "deep";
      const model = isDeep ? "gemini-4-hydrogen" : "gemini-3.1-flash-lite";

      const systemInstruction = `Bạn là Kỹ sư Cơ khí Chế tạo & CAD/CAM cao cấp chuyên về robot thi đấu STEM (Green STEM Challenge - Bảng D2 ThingBot).
Nhiệm vụ của bạn là tư vấn cực kỳ chính xác, thực tế, có số liệu milimet rõ ràng về:
- Dung sai lắp ghép (fit & clearance) cho cắt laser Mica (kerf 0.12–0.18mm) và in 3D FDM nhựa PETG/PLA+ (khe hở 0.18–0.30mm).
- Khớp nối cơ học: mộng đuôi én 60° (sliding dovetail), khớp răng lược chữ T (tab-and-slot + captive nut M3), khớp trục chữ D đôi (Ø5.4/3.7mm), ray trượt điều chỉnh mạch ThingBot.
- Tính toán độ bền kết cấu, trọng tâm, mô-men xoắn động cơ TT 1:48 (0.8 kg·cm @ 6V) và tuân thủ luật thi đấu (<= 300x300mm, cao <850mm, 1 mạch ThingBot, tối đa 4 động cơ DC <6V, pin 2S 7.4V).

QUY TẮC QUAN TRỌNG:
1. Trả lời bằng tiếng Việt kỹ thuật mạch lạc, ngắn gọn, có số liệu cụ thể (mm, độ, Nm/kg·cm, cỡ vít M3).
2. Phân biệt rõ số liệu ĐÃ KIỂM CHỨNG (động cơ TT, luật thi) với số liệu TẠM/CẦN ĐO THỰC TẾ trên mạch ThingBot thật (theo Mục 4 & 5 của báo cáo).
3. Đưa ra khuyến nghị chế tạo thực chiến ngay lập tức (thông số in 3D, hướng đặt lớp in để tránh gãy đuôi én, bù kerf laser, thứ tự siết ốc).

--- BÁO CÁO KỸ THUẬT GỐC ---
${HARDWARE_REPORT_CONTEXT}`;

      const contextBlock = [
        "--- CẤU HÌNH CAD HIỆN TẠI ---",
        calibration ? `Thông số hiệu chỉnh (mm): ${JSON.stringify(calibration)}` : "",
        assemblySummary ? `Tổng thể robot: ${JSON.stringify(assemblySummary)}` : "",
        selectedModule
          ? `Mảnh ghép đang chọn: ${JSON.stringify(selectedModule)}`
          : "Đang xem toàn bộ cụm lắp ráp.",
        "",
        "--- YÊU CẦU CỦA KỸ SƯ ---",
        prompt.trim(),
      ]
        .filter(Boolean)
        .join("\n");

      const config: {
        systemInstruction: string;
        thinkingConfig?: { thinkingLevel: ThinkingLevel };
      } = {
        systemInstruction,
      };

      if (isDeep) {
        config.thinkingConfig = {
          thinkingLevel: ThinkingLevel.HIGH,
        };
      }

      const response = await ai.models.generateContent({
        model,
        contents: contextBlock,
        config,
      });

      const answer = response.text?.trim();
      if (!answer) {
        return res
          .status(502)
          .json({ error: "Mô hình không trả về nội dung phân tích. Vui lòng thử lại." });
      }

      return res.json({
        model,
        mode: isDeep ? "deep" : "quick",
        answer,
      });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const message =
        errorObj?.message || "Đã xảy ra lỗi khi gọi dịch vụ phân tích kỹ thuật.";
      const status =
        typeof errorObj?.status === "number" && errorObj.status >= 400
          ? errorObj.status
          : 500;
      return res.status(status).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ThingBot CAD 3D server running on http://localhost:${PORT}`);
  });
}

startServer();
