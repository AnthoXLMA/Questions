import cron from "node-cron";
import { generateQuestion } from "./utils/generateQuestion.js";
import { sendPushNotification } from "./utils/sendPush.js";
import { getUsers } from "./utils/db.js"; // fonction pour récupérer tous les utilisateurs

cron.schedule("0 8 * * *", async () => { // tous les jours à 8h
  const users = await getUsers();
  for (const user of users) {
    const question = await generateQuestion(user.lifestyle);
    await sendPushNotification(user.fcmToken, question);
  }
});
