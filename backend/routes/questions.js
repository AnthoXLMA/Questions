import express from "express";
import { generateQuestion } from "../utils/generateQuestion.js";

const router = express.Router();

// Endpoint pour récupérer la question du jour selon le lifestyle
router.get("/today/:lifestyle", async (req, res) => {
  const { lifestyle } = req.params;

  if (!lifestyle) {
    return res.status(400).json({ error: "Lifestyle manquant" });
  }

  try {
    const question = await generateQuestion(lifestyle);
    res.json({ question });
  } catch (error) {
    console.error("Erreur lors de la récupération de la question :", error);
    res.status(500).json({ question: "Quelle est ton intention pour aujourd'hui ?" });
  }
});

export default router;
