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

function loadReferenceBriefs(): string {
  const docFiles = [
    "public/assets/aistudio/concepts_3_mau_24abd62f.md",
    "public/assets/aistudio/HUONG_DAN_GG_STUDIO_02d4c189.md",
    "public/assets/aistudio/BAO_CAO_THONG_SO_MACH_THINGBOT_WEB_dad8bb48.md",
    "public/assets/aistudio/lenh-cai-tien-01-bot2_def97016.md",
  ];
  const sections: string[] = [];
  for (const rel of docFiles) {
    const full = path.resolve(__dirname, rel);
    try {
      if (fs.existsSync(full)) {
        const text = fs.readFileSync(full, "utf-8");
        sections.push(`=== ${path.basename(rel)} ===\n${text.slice(0, 7000)}`);
      }
    } catch {
      // Ignore missing individual doc
    }
  }
  if (sections.length > 0) return sections.join("\n\n");
  return "FANROC 2026-2027 CYAN FLAMES Luật V4 — Bot 2 Mẫu B: Hút hông trái + Vít tải đứng Ø50/56 (bước 45, cao 300) + Khay chờ 2 ngăn Z=300 (TCS3200 + S4) + Tháp xoay ±180° (S1 MG996R 2:1 lùi 155 mm) + Tay 1 bậc 335 mm (S2) & Cốc nhả Ø60 (S3) + Giá giữ cờ B2-09 + Móc leo 650 mm (B2-10) & Tời vít vô tận 20:1 tự khóa M4 (không pawl) + S5 dự phòng trống.";
}

const REFERENCE_CONTEXT = loadReferenceBriefs();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // Serve generated deliverables directly (DXF, SVG, STL, CSV, JSON, MD)
  const deliverablesDir = path.resolve(__dirname, "public/deliverables");
  if (fs.existsSync(deliverablesDir)) {
    app.use("/deliverables", express.static(deliverablesDir));
  }

  app.post("/api/engineering/analyze", async (req, res) => {
    try {
      const { prompt, mode, selectedModule, assemblySummary } = req.body ?? {};

      if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        return res.status(400).json({
          error: "Vui lòng nhập câu hỏi hoặc yêu cầu phân tích kỹ thuật.",
        });
      }

      const ai = getGeminiClient();
      const isDeep = mode === "deep";
      // Free-tier safe models (user declined paid API key flow)
      const model = isDeep ? "gemini-4-hydrogen" : "gemini-3.1-flash-lite";

      const systemInstruction = `Bạn là Kỹ sư Cơ khí Chế tạo & CAD/CAM cao cấp phụ trách Bot 2 (ThingBot 02 — Mẫu B) cho cuộc thi FANROC 2026–2027 (Bảng Robotics, Luật V4, chủ đề CYAN FLAMES / THANH HỎA).

NGUỒN SỰ THẬT DUY NHẤT (Single Source of Truth — §B + §7):
- Thân thu gọn: 280 × 280 × 450 mm (≤ 300×300×850 mm R01). Không còn "Bảng D2", không còn tay kẹp SG92R hay càng chống lật SG90.
- 4 Động cơ TT 1:48 (4/4): M1/M2 bánh lái Ø65; M3 CHUNG ĐAI GT2 cho con lăn hút hông trái (scoop 120 mm, cửa nạp 55 mm) & vít tải đứng Ø50/ống Ø56 (bước 45 mm, cao 300 mm); M4 tời vít vô tận 20:1 TỰ KHÓA (KHÔNG dùng chốt pawl), tang Ø24 mm (lực kéo 3.21 kgf = 2.17× tải 1.48 kg, thời gian leo 19.5 s ≤ 20 s).
- 5 Servo (4/5 + S5 DỰ PHÒNG TRỐNG): S1 MG996R 180° + bánh răng 2:1 = ±180° (trục tháp lùi 155 mm ≥ 150 mm); S2 MG996R tay 1 bậc 335 mm ≤ 340 mm (cắm cờ dài tổng 465 mm / worst-case 472 mm ≤ 500 mm); S3 SG90 cốc nhả Ø60 mm + kẹp cờ; S4 SG90 nắp lật phân loại 2 ngăn Z=300 sau TCS3200 đọc dừng; S5 ĐỂ TRỐNG DỰ PHÒNG.
- Cờ: Giá giữ cờ B2-09 trên thân, rút cờ ở Lượt 4 (148–152 s) rồi cắm lỗ Ø45 trên đỉnh núi.
- Cảnh báo trung thực: Vít tải cần ≥ 133 RPM có tải để đạt K-B2 (≤ 3 s/bóng); V-1 kích thước lỗ ThingBot thật cần đo (gá rãnh ±15 mm); V-29 lỗ cờ cách chân núi 200 ± 20 mm; P12 robot chỉ móc thanh thang 650 mm ở Khu Đất, không trèo lên núi.

Trả lời tiếng Việt kỹ thuật ngắn gọn, chính xác, có số liệu mm / kgf / giây cụ thể.

--- TÀI LIỆU THAM CHIẾU ---
${REFERENCE_CONTEXT}`;

      const contextBlock = [
        "--- CẤU HÌNH MẪU B HIỆN TẠI ---",
        assemblySummary ? `Thông số chính: ${JSON.stringify(assemblySummary)}` : "",
        selectedModule
          ? `Mảnh đang chọn: ${JSON.stringify(selectedModule)}`
          : "Đang xem toàn bộ 13 mảnh ghép Bot 2 Mẫu B.",
        "",
        "--- YÊU CẦU ---",
        prompt.trim(),
      ]
        .filter(Boolean)
        .join("\n");

      const config: {
        systemInstruction: string;
        thinkingConfig?: { thinkingLevel: ThinkingLevel };
      } = { systemInstruction };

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
        return res.status(502).json({
          error: "Mô hình không trả về nội dung phân tích. Vui lòng thử lại.",
        });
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
    console.log(
      `FANROC Bot 2 Model B CAD 3D server running on http://localhost:${PORT}`
    );
  });
}

startServer();
