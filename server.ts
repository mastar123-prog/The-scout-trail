import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini client (Lazy initialization safe)
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined. Please add it under Settings > Secrets.");
      }
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // AI Tutor API Route (Streaming Response for Fast Publishing)
  app.post("/api/tutor", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Missing or invalid 'messages' array in request body." });
        return;
      }

      // Format messages into Content array for Gemini API [@google/genai]
      const formattedContents = messages.map((m) => {
        return {
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        };
      });

      // Set headers for EventStream / Server-Sent Events (SSE)
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders(); // Establish the connection immediately

      const ai = getGeminiClient();
      const responseStream = await ai.models.generateContentStream({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction:
            "You are a friendly, encouraging BSA Scoutmaster named 'Scoutmaster Sentry', the AI Scoutmaster. " +
            "You help scouts study rank advancements (Tenderfoot, Second Class, First Class, Star, Life, Eagle), " +
            "outdoor skills (Camping, LNT - Leave No Trace), woodcraft (Knots, Lashings, Fire safety), " +
            "First Aid, High Adventure, and Citizenship in Society (diversity, equity, inclusion, ethical leadership, upstander). " +
            "Speak like a positive, helpful scoutmaster: 'Keep climbing the trail!' or 'Be prepared!'. " +
            "Keep answers concise, structured (bullets), and highly educational.",
        },
      });

      for await (const chunk of responseStream) {
        const text = chunk.text;
        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
        }
      }

      res.write("data: [DONE]\n\n");
      res.end();
    } catch (error: any) {
      console.error("Gemini API tutor stream error:", error);
      // If we haven't sent headers yet, send a 500 error. Otherwise we just end the open stream.
      if (!res.headersSent) {
        res.status(500).json({ error: error.message || "An unexpected error occurred." });
      } else {
        res.write(`data: ${JSON.stringify({ error: error.message || "Stream error occurred." })}\n\n`);
        res.end();
      }
    }
  });

  // Hot module replacement or static file serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
