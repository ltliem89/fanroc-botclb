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
    "public/assets/aistudio/bot2-lenh-cai-tien-02_aa29c3e9.md",
  ];
  const sections: string[] = [];
  for (const rel of docFiles) {
    const full = path.resolve(__dirname, rel);
    try {
      if (fs.existsSync(full)) {
        const text = fs.readFileSync(full, "utf-8");
        sections.push(`=== ${path.basename(rel)} ===\n${text.slice(0, 6500)}`);
      }
    } catch {
      // Ignore missing individual doc
    }
  }
  if (sections.length > 0) return sections.join("\n\n");
  return "FANROC 2026-2027 CYAN FLAMES Luật V4 — Bot 2 Mẫu B (Lệnh 01 + Lệnh 02 B01–B24): Hút hông trái + Vít tải đứng Ø50/56 (bước 45, góc nâng 16.0°, ≥133.3 RPM có tải, thử dừng T8 0 bóng tụt quá 45 mm, nắp đáy tháo tay ≥60 mm) + Khay chờ 2 ngăn Z=300 (TCS3200 + S4) + Tháp xoay ±180° (S1 MG996R 2:1 lùi 150 mm, cao độ vai ≤221.8 mm, khóa liên động chỉ xoay khi tay dựng ≥66.4°) + Tay 1 bậc L_eff=338.5 mm ≤340 mm (S2) & Cốc nhả Gimbal Ø60 (S3, tâm cốc ở 188.5 mm trong cửa sổ 187–190 mm ngoài mặt trước) + Giá giữ cờ B15 + Móc leo ≥207.4 mm lên xà 657.4 mm (B17–B19) HOẶC hoãn leo theo phép thử T4 (242đ -> 220đ) + S5 dự phòng trống.";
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

NGUỒN SỰ THẬT DUY NHẤT (Single Source of Truth — §B + §0 + §7 + Lệnh 01 + Lệnh 02 B01–B24):
- Thân thu gọn: 280 × 280 × 450 mm (≤ 300×300×850 mm R01). Không còn "Bảng D2", không còn tay kẹp SG92R hay càng chống lật SG90.
- Bảng 24 mảnh B01–B24: 12 mảnh ĐÃ CHỐT (B01, B02, B04, B05, B07 [miệng 120 mm], B08, B09 [Z~300 + 2 ngăn 44 mm], B12 [góc ±180°], B13, B14, B16, B21) và 12 mảnh CHƯA ĐO — PHẢI ĐO THẬT (B03 [vị trí trục tháp], B06, B10, B11, B15, B17, B18, B19, B20 [kích thước mạch], B22, B23 [tỉ số đai], B24 [loại S1 + stall]) để dạng tham số gắn với phép thử T1–T8.
- Vít tải đứng (B04–B08, B23): Ống trong Ø56×300 mm, ruột vít Ø50, bước 45 mm, góc nâng xoắn 16.0°, tốc độ có tải ≥133.3 RPM (≤3 s/bóng), bắt buộc thử dừng giữa chừng 10 s (T8: 0 bóng tụt quá 45 mm), nắp đáy tháo nhanh bằng tay ≥60 mm (B08), ổ dừng bóng đỉnh ống cho TCS3200 (B11) và nắp lật S4 (B10, mặc định về ngăn Cam nếu đọc lỗi).
- Liên động xoay tháp R01 (S-P0-05 / §2.2): Tay 350 mm duỗi ngang xoay ở 23.6°–66.4° vượt R01 (387×387 mm ở 45°), nên tháp CHỈ xoay khi tay dựng ≥66.4° hoặc đã thu.
- Cửa sổ tâm cốc nhả (§2.3) & Gimbal (B14): Cao độ trục vai tháp ≤221.8 mm (chọn 185 mm); tâm cốc nhả phải nằm trong cửa sổ 187–190 mm ngoài mặt trước (mặc định: trục tháp lùi 150 mm, L_eff = 338.5 mm -> tâm cốc 188.5 mm). Mặt trước nhất thật khi cắm cờ là vành gimbal B14 (R=35 mm, lồi hơn mép cốc Ø60): dài tổng cắm cờ 503,5 mm — VI PHẠM R01 500 mm, biên −3,5 mm (số cũ 468,5 mm / biên 31,5 mm là sai vì bỏ qua vành gimbal; cần rút tay ngắn lại hoặc thu gọn vành gimbal). Cốc nhả B14 là loại Gimbal 1 trục trọng lực luôn giữ thẳng đứng.
- Móc leo & Phép thử T4 (B17–B19, G-P0-01): Xà leo CAD TiFa cao 657.4 mm (ống Ø20 mm) -> móc vươn ≥207.4 mm trên đỉnh 450 mm. Ở giả định 3 kg và tang r=10 mm, lực cần tỉ số ≥18.8:1 còn tốc độ 650 mm/20 s cần ≤6.4:1 (7.35:1 mất 22.8 s) -> không có tỉ số đơn nào thỏa cả hai ở 3 kg; nếu trượt T4 (treo 30 s + leo ≤20 s) thì hoãn leo như Mẫu C (242đ -> 220đ, tháo B17–B19).

Trả lời tiếng Việt kỹ thuật ngắn gọn, chính xác, có số liệu mm / kgf / giây cụ thể.

--- TÀI LIỆU THAM CHIẾU ---
${REFERENCE_CONTEXT}`;

      const contextBlock = [
        "--- CẤU HÌNH MẪU B HIỆN TẠI ---",
        assemblySummary ? `Thông số chính: ${JSON.stringify(assemblySummary)}` : "",
        selectedModule
          ? `Mảnh đang chọn: ${JSON.stringify(selectedModule)}`
          : "Đang xem toàn bộ 13 cụm (24 mảnh B01–B24) Bot 2 Mẫu B.",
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
