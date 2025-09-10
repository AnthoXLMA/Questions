import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const mockQuestions = [
  `Quelle action quotidienne peux-tu faire pour améliorer ton lifestyle "{lifestyle}" ?`,
  `Quel petit geste humaniste peux-tu faire aujourd'hui pour ton lifestyle "{lifestyle}" ?`,
  `Note une intention pour aujourd'hui liée à ton lifestyle "{lifestyle}"`,
];

export async function generateQuestion(lifestyle) {
  // Essayer OpenAI d'abord
  if (process.env.OPENAI_API_KEY) {
    try {
      const prompt = `Génère une question quotidienne courte et engageante pour un utilisateur "${lifestyle}".`;
      const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      });
      const question = response.choices?.[0]?.message?.content;
      if (question) return question;
    } catch (error) {
      console.error("Erreur OpenAI, fallback vers question locale :", error.message);
    }
  }

  // Fallback local
  return mockQuestions[Math.floor(Math.random() * mockQuestions.length)].replace("{lifestyle}", lifestyle);
}
