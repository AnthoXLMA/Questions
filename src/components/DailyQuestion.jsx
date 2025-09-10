import { useState, useEffect } from "react";

export default function DailyQuestion({ onFinish, userLifestyle }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
  const userLifestyle = localStorage.getItem("userGoal") || "bienetre";

  fetch(`/api/questions/today/${userLifestyle}`)
    .then(res => res.json())
    .then(data => setQuestion(data.question))
    .catch(err => {
      console.error(err);
      setQuestion("Quelle est ton intention pour aujourd'hui ?");
    });
}, []);


  useEffect(() => {
    if (!userLifestyle) return;

    fetch(`/api/questions/today/${userLifestyle}`)
      .then(res => res.json())
      .then(data => setQuestion(data.question))
      .catch(err => console.error(err));
  }, [userLifestyle]);

  const handleSubmit = () => {
    if (!answer) return;

    // Envoi de la réponse au backend
    fetch(`/api/questions/answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lifestyle: userLifestyle, answer }),
    });

    setAnswer("");
    setQuestion(""); // question terminée
    if (onFinish) onFinish();
  };

  if (!question) return <p className="text-center mt-8">Bravo ! Toutes les questions ont été répondues pour aujourd'hui 🎉</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <h2 className="text-2xl font-bold mb-4 text-center">{question}</h2>
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="w-full max-w-md p-4 mb-4 rounded-lg border border-gray-300"
        placeholder="Écris ta réponse ici..."
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        Valider
      </button>
    </div>
  );
}
