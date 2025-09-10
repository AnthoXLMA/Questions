import 'dotenv/config';  // doit être la première ligne

import express from "express";
import questionsRoutes from "./routes/questions.js";
import { OpenAI } from "openai";

const app = express();
app.use(express.json());
app.use("/api/questions", questionsRoutes);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// route de test
app.get("/api/test", async (req, res) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Hello World" }]
    });
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 3001, () =>
  console.log(`Serveur lancé sur ${process.env.PORT || 3001}`)
);
