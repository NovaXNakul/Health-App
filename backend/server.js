import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

dotenv.config();

const app = express();
app.use(cors({
  origin: "*", // Allow requests from all origins
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { message, context } = req.body;
    const { text } = await generateText({
      model: google("gemini-1.5-flash", { apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY }),
      system: `You are a helpful AI health assistant for a patient dashboard. ...`,
      prompt: message,
    });
    res.json({ message: text });
  } catch (error) {
    console.error("Chat API error:", error);
    res.status(500).json({ error: "Failed to generate response" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));