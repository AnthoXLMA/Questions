import { useState } from "react";

export default function WelcomePage({ onStart }) {
  const [answer, setAnswer] = useState("");

  const suggestions = [
    "Investisseur",
    "Amoureux",
    "Gentil",
    "Social",
    "Créatif",
    "Sportif",
  ];

  const handleSuggestionClick = (suggestion) => {
    setAnswer(suggestion);
  };

const handleSubmit = () => {
  if (!answer) return;
  localStorage.setItem("userGoal", answer);
  onStart(answer); // <-- passe bien answer
};



  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-100 via-sky-200 to-sky-300">
      <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl p-6 sm:p-12 bg-white rounded-3xl shadow-2xl border border-sky-200 flex flex-col items-center">
        <p className="text-base sm:text-lg md:text-xl mb-2 text-center text-sky-700">
         Pose toi les bonnes questions
        </p>

        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 text-center text-sky-900 tracking-tight">
          Bienvenue sur LifeStyles
        </h1>


        <p className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-8 text-center text-sky-800">
          Que voudrais-tu être ?
        </p>

        {/* Suggestions cliquables avec effet “coucher de soleil” */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSuggestionClick(s)}
              className="bg-gradient-to-r from-orange-400 via-pink-400 to-yellow-300 text-white px-5 py-2 rounded-full shadow-lg hover:scale-105 transition transform duration-300 text-sm sm:text-base"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input pour réponse personnalisée */}
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Écris ta propre idée..."
          className="w-full p-4 mb-6 text-lg rounded-lg border border-sky-300 bg-sky-50 text-sky-900 placeholder-sky-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
        />

        {/* Bouton Commencer avec gradient coucher de soleil */}
        <button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-orange-400 via-pink-400 to-yellow-300 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-lg text-lg sm:text-xl font-semibold shadow-xl transition transform hover:-translate-y-0.5 hover:scale-105 hover:shadow-2xl"
        >
          Commencer
        </button>

      </div>
    </div>
  );
}
