// 1️⃣ Imports
import express from "express";
import axios from "axios";
import cors from "cors";
import * as cheerio from "cheerio";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

// 2️⃣ Create Express app
const app = express();
app.use(cors());
app.use(express.json());

// 3️⃣ OpenAI Client
const openai = new OpenAI({
  apiKey: "process.env.OPENAI_API_KEY"
});

// 4️⃣ Test route
app.get("/", (req, res) => {
  res.send("AI Website Summariser Backend Running (OpenAI)");
});

// 5️⃣ Summarize endpoint
app.post("/summarize", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    // Fetch website
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"
      },
      timeout: 10000
    });

    // Extract text
    const $ = cheerio.load(data);
    let text = "";

    $("p").each((_, el) => {
      if (text.length < 1200) {
        text += $(el).text() + " ";
      }
    });

    text = text.replace(/\s+/g, " ").trim();

    if (!text || text.length < 100) {
      return res.status(400).json({ error: "Not enough readable content" });
    }

    // OpenAI summarization (STRICT LIMITS)
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: [
        {
          role: "user",
          content: `Summarize the following content in 3 short sentences:\n${text}`
        }
      ],
      max_output_tokens: 100
    });

    res.json({ summary: response.output_text });

  } catch (err) {
    console.error("ERROR:", err.message);
    res.status(500).json({
      error: "Failed to summarize website",
      details: err.message
    });
  }
});

// 6️⃣ Start server
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});