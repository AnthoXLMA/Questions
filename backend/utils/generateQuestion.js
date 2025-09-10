import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Génère une question quotidienne locale pour un utilisateur
 * @param {string} userGoal - objectif de l'utilisateur ("Artiste", "Investisseur", etc.)
 * @param {string|null} type - "ouverte" ou "fermée" (optionnel, aléatoire si null)
 */
export function generateQuestion(userGoal, type = null) {
  if (!type) type = Math.random() < 0.4 ? "ouverte" : "fermée";

  const questionsOuvertes = [
    `Quelle est ton intention aujourd'hui en tant que ${userGoal} ?`,
    `Qu'as-tu fait hier pour progresser comme ${userGoal} ?`,
    `Que pourrais-tu améliorer dans ta routine de ${userGoal} ?`,
    `Qu'aimerais tu avoir l'année prochaine en cette période?`,
    `Que penses tu offrir à tes parents pour leur anniversaire?`,
    `En quelle année est né ta grand mère maternelle?`,
  ];

  const questionsFermees = [
    `As-tu travaillé sur ton objectif '${userGoal}' ce matin ?`,
    `As-tu suivi ta routine de ${userGoal} aujourd'hui ?`,
    `As-tu pris une pause productive aujourd'hui ?`,
    `As-tu fais tes comptes aujourd'hui ?`,
    `As-tu embrassé tes enfants aujourd'hui ?`,
    `As tu pensé à tes parents, à tes grands parents aujourd'hui?`,
    `As tu déjà acheté tes cadeaux de Noël?`,
    `As tu déjà acheté des cadeaux pour l'anniversaire d'un de tes parents?`,
  ];

  // 50/50 entre ouvertes et fermées
  return type === "ouverte"
    ? questionsOuvertes[Math.floor(Math.random() * questionsOuvertes.length)]
    : questionsFermees[Math.floor(Math.random() * questionsFermees.length)];
}
