import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { voiceAgent } from "./services/voice-agent";
import multer from "multer";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Voice message processing endpoint
  app.post("/api/voice/process", upload.single('audio'), async (req: MulterRequest, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No audio file provided" });
      }

      const response = await voiceAgent.processVoiceMessage(req.file.buffer);
      res.json(response);
    } catch (error) {
      console.error("Voice processing error:", error);
      res.status(500).json({ error: "Failed to process voice message" });
    }
  });

  // Text message processing endpoint
  app.post("/api/chat/message", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: "No message provided" });
      }

      const response = await voiceAgent.processTextMessage(message);
      res.json(response);
    } catch (error) {
      console.error("Chat processing error:", error);
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Get conversation history
  app.get("/api/conversation/history", (req, res) => {
    try {
      const history = voiceAgent.getConversationHistory();
      res.json({ history });
    } catch (error) {
      console.error("History retrieval error:", error);
      res.status(500).json({ error: "Failed to retrieve conversation history" });
    }
  });

  // Clear conversation history
  app.delete("/api/conversation/history", (req, res) => {
    try {
      voiceAgent.clearHistory();
      res.json({ success: true });
    } catch (error) {
      console.error("History clearing error:", error);
      res.status(500).json({ error: "Failed to clear conversation history" });
    }
  });

  // Get realtime session token
  app.post("/api/realtime/token", async (req, res) => {
    try {
      if (!process.env.OPENAI_API_KEY) {
        throw new Error("OpenAI API key not configured");
      }

      const response = await fetch("https://api.openai.com/v1/realtime/sessions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-realtime-preview-2024-10-01",
          voice: "alloy",
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("OpenAI session creation failed:", response.status, errorText);
        throw new Error(`Failed to create session: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      res.json({ token: data.client_secret.value });
    } catch (error) {
      console.error("Token generation error:", error);
      res.status(500).json({ error: "Failed to generate session token" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
