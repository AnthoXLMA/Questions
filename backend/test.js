import 'dotenv/config'; // ou import dotenv from 'dotenv'; dotenv.config();
import { generateQuestion } from "./utils/generateQuestion.js";

async function runTest() {
  const question = await generateQuestion("artiste", "peint le matin, dessine le soir");
  console.log(question);
}

runTest();
console.log("OPENAI_API_KEY =", process.env.OPENAI_API_KEY);
