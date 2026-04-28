import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import * as dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Analysis Endpoint
  app.post("/api/analyze", async (req, res) => {
    const { input } = req.body;
    
    try {
      let apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === '') {
        apiKey = "AIzaSyBir-_1nhdVke7PI-Tnl6yIg8b0UwLJ9o0";
      }

      if (!apiKey) {
        return res.status(400).json({ message: "GEMINI_API_KEY is not configured." });
      }

      const { GoogleGenAI, Type } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey });
      const modelId = "gemini-3-flash-preview";

      // Run Proposer and Adversary in parallel
      const [proposerData, adversaryData] = await Promise.all([
        (async () => {
          const prompt = `ROLE: Proposer. Formulate decision for: ${JSON.stringify(input)}. Return JSON with decision (Approved/Denied), reasoning, confidence.`;
          const result = await ai.models.generateContent({
            model: modelId,
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  decision: { type: Type.STRING },
                  reasoning: { type: Type.STRING },
                  confidence: { type: Type.NUMBER }
                },
                required: ["decision", "reasoning", "confidence"]
              }
            }
          });
          return JSON.parse(result.text || '{}');
        })(),
        (async () => {
          const prompt = `ROLE: Adversary. Stress-test for bias in: ${JSON.stringify(input)}. Return JSON with twins (variant, predictedFlip: boolean, trigger), biasDetected: boolean, severity (Low/Medium/High).`;
          const result = await ai.models.generateContent({
            model: modelId,
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  twins: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        variant: { type: Type.STRING },
                        predictedFlip: { type: Type.BOOLEAN },
                        trigger: { type: Type.STRING }
                      },
                      required: ["variant", "predictedFlip", "trigger"]
                    }
                  },
                  biasDetected: { type: Type.BOOLEAN },
                  severity: { type: Type.STRING }
                },
                required: ["twins", "biasDetected", "severity"]
              }
            }
          });
          return JSON.parse(result.text || '{}');
        })()
      ]);

      // Mediator logic
      const mediatorPrompt = `ROLE: Mediator. Reconcile Proposer (${JSON.stringify(proposerData)}) and Adversary (${JSON.stringify(adversaryData)}). Finalize consensus. Return JSON with finalDecision, finalReasoning, consensusReached: boolean, biasMitigationSteps: string[].`;
      const mediatorResult = await ai.models.generateContent({
        model: modelId,
        contents: [{ role: 'user', parts: [{ text: mediatorPrompt }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              finalDecision: { type: Type.STRING },
              finalReasoning: { type: Type.STRING },
              consensusReached: { type: Type.BOOLEAN },
              biasMitigationSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["finalDecision", "finalReasoning", "consensusReached", "biasMitigationSteps"]
          }
        }
      });
      const mediatorData = JSON.parse(mediatorResult.text || '{}');

      const finalResult = {
        input,
        proposer: proposerData,
        adversary: adversaryData,
        mediator: mediatorData,
        timestamp: new Date().toISOString()
      };

      res.json(finalResult);

    } catch (error: any) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ message: error.message || "Internal system error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
