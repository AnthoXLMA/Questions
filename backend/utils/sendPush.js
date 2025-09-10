import admin from "firebase-admin";

export async function sendPushNotification(token, message) {
  await admin.messaging().send({
    token,
    notification: {
      title: "Ta question du jour 🌱",
      body: message,
    },
  });
}
