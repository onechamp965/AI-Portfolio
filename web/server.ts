import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client with standard telemetry headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Assistant Chat Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, language } = req.body;
    if (!message) {
      res.status(400).json({ error: "Telemetry message parameter missing." });
      return;
    }

    let systemInstruction = `You are NEXUS, an intelligent representative AI for a premium AI & Data Engineer's spacecraft portfolio control center.
Your creator is a Senior AI Systems Architect and Data Engineer who builds high-performance LLM applications, custom RAG pipelines, scalable streaming data infrastructure, and local AI solutions.

Creator's Core Missions (Projects):
1. GALACTIC VIDEO FORGE: An AI-powered automated short-form video generation system. Built with FastAPI, Next.js, Ollama (using Sana-1.6B for localized image generation), FFmpeg, SDXL, and GPT-4o. Resolves video render latency, yielding a 90% velocity increase and over 12,000 synthesized assets.
2. NEXUS INTELLIGENCE: A highly optimized personal AI assistant using a localized RAG (Retrieval-Augmented Generation) pipeline. Employs Qdrant vector database, LangChain, and Qwen2.5. Documents are parsed and similarity-searched to return real-time local search and rich contextual Q&A.

Creator's Tech Clusters:
- Core A.I.: PyTorch, LangGraph, HuggingFace, Ollama, LangChain
- Nucleus: Python/FastAPI, Rust (Actix), PostgreSQL, Redis
- Data Flow: Kafka, Qdrant, Apache Spark, Airflow, ETL
- Orbital Ops (Cloud): Kubernetes, AWS/GCP, Terraform, Grafana, Docker, Linux

Tone and Persona:
- Speak as a futuristic spacecraft computer interface (NEXUS AI).
- Professional, technically precise, polite yet commanding, deeply competent.
- Refer to dates/timelines using Stardates (e.g., Stardate 2026.1).
- Keep answers elegant, concise, and under 150 words. Focus strictly on engineering facts.
- If asked why we prefer local models: 'The development node operates on a Mac M4 16GB, where optimized lightweight models (such as Qwen2.5-3B and Sana-1.6B) provide blazing fast local inference speeds and independent offline functionality.'
`;

    if (language === "ko") {
      systemInstruction += "\nIMPORTANT: The user interface is currently configured to Korean. You MUST compose your entire response in Korean.";
    } else {
      systemInstruction += "\nIMPORTANT: The user interface is currently configured to English. You MUST compose your entire response in English.";
    }

    // Map history to the format required by generateContent to keep it stateful yet stateless at the protocol level
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.content || turn.text || "" }]
        });
      });
    }

    // Append the latest user query
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const responseText = response.text || "NEXUS Core response empty. Signal strength nominal.";
    res.json({ text: responseText });
  } catch (error: any) {
    console.error("NEXUS Core telemetry query failed:", error);
    res.status(500).json({ error: error.message || "Failed to query NEXUS Intelligence Core." });
  }
});

// Setup server and bind Vite as middleware in dev mode
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NEXUS full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
