import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not set. Mock fallback will be used.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "AP MeeSeva Inclusive Portal" });
  });

  // AI Intent & Query understanding for Multilingual AP Government Services
  app.post("/api/ai/intent", async (req, res) => {
    try {
      const { query, language = "te", userProfile } = req.body;
      if (!query) {
        return res.status(400).json({ error: "Query is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        // Fallback intelligent response if no API key
        return res.json({
          intent: "general_help",
          language,
          suggestedServices: ["rythu_bharosa", "income_certificate", "pension_kanuka", "arogyasri"],
          replyText: language === "te" 
            ? `మీరు "${query}" గురించి అడిగారు. దీనికి సంబంధించిన ప్రభుత్వ పథకాలు మరియు మీ సేవ సేవలను కింద చూడవచ్చు.`
            : language === "hi"
            ? `आपने "${query}" के बारे में पूछा। इसके लिए उपलब्ध सरकारी योजनाएं और सेवाएं नीचे दी गई हैं।`
            : `You asked about "${query}". Here are the matching Andhra Pradesh Government schemes and services.`,
          spokenResponse: language === "te"
            ? `మీరు ${query} గురించి అడిగారు. దీనికి సంబంధించిన ఆంధ్రప్రదేశ్ ప్రభుత్వ పథకాలు మరియు మీ సేవ సేవలు ఇవిగోండి.`
            : language === "hi"
            ? `आपने ${query} के बारे में पूछा। इससे संबंधित सरकारी योजनाएं और सेवाएं ये रही।`
            : `You asked about ${query}. Here are the matching Andhra Pradesh Government schemes and services for you.`
        });
      }

      const ai = getAiClient();
      const prompt = `
You are the official Andhra Pradesh MeeSeva Digital Government Voice Assistant (ఆంధ్రప్రదేశ్ మీ సేవ వాయిస్ సహాయకుడు).
The citizen spoke/asked: "${query}".
The citizen's selected language is: "${language}" (te = Telugu, en = English, hi = Hindi).
User Profile Context (if available): ${JSON.stringify(userProfile || {})}.

Analyze the user's intent. Map it to one or more of these AP government services/schemes:
- rythu_bharosa (YSR Rythu Bharosa / Farmer support)
- income_certificate (AP Revenue Income Certificate)
- caste_residence_certificate (Integrated Caste & Residence Certificate)
- pension_kanuka (YSR Pension Kanuka - Old age / Widow / Disability)
- amma_vodi (Jagananna Amma Vodi / Education support)
- arogyasri (YSR Arogyasri Health Card)
- cheyutha (YSR Cheyutha for women)
- sunna_vaddi (YSR Sunna Vaddi - Zero interest loan for SHG women)
- encumbrance_certificate (EC / Land Registration)
- adangal_pahani (1B / Adangal Land records)
- rice_card (AP Ration Card / Rice Card)
- vahana_mitra (Auto / Taxi driver financial relief)
- matsyakara_bharosa (Fishermen relief)
- nethanna_nestham (Weavers support)
- birth_death_certificate (Birth / Death Certificate)
- electricity_service (Electricity connection / billing)
- spandana_grievance (Spandana public grievance / complaint)

Respond ONLY in valid JSON format:
{
  "intent": "farmer_help" | "certificate_request" | "financial_support" | "health" | "housing" | "pension" | "general_help",
  "explanation": "Clear, very simple 2-sentence explanation in the requested language (${language}) explaining what the citizen should do",
  "spokenResponse": "Short, friendly spoken response in ${language} echoing what they asked and the answer (e.g. 'మీరు [query] గురించి అడిగారు. [1 short clear answer sentence]')",
  "matchedSchemeIds": ["id1", "id2"],
  "eligibilityHint": "Brief friendly note on eligibility in ${language}"
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      return res.json(parsed);
    } catch (err: any) {
      console.error("Error in AI intent handler:", err);
      return res.status(500).json({
        error: "Failed to process intent",
        fallback: true,
      });
    }
  });

  // AI Simplifier: Turn complicated government jargon into plain simple language
  app.post("/api/ai/simplify", async (req, res) => {
    try {
      const { text, language = "te" } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          simpleText: text,
          audioSpokenText: text,
        });
      }

      const ai = getAiClient();
      const prompt = `
Simplify the following government scheme/service rule into extremely simple, friendly, easy-to-understand language suitable for a rural elder or first-time internet user.
Language: ${language} (te = Telugu, hi = Hindi, en = English).

Original Text: "${text}"

Provide the response in JSON:
{
  "simpleText": "Simple, 1-2 sentence explanation in ${language}",
  "audioSpokenText": "Warm spoken Telugu/Hindi/English summary in 1 sentence",
  "keyBenefit": "Exact benefit in ${language} (e.g. ₹13,500/year or 3 Days delivery)",
  "simpleSteps": ["Step 1 in ${language}", "Step 2 in ${language}", "Step 3 in ${language}"]
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (err: any) {
      console.error("Error simplifying text:", err);
      return res.status(500).json({ error: "Failed to simplify text" });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AP MeeSeva server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
