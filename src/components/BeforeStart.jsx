import { useState, useEffect } from "react";

export default function BeforeStart({ onNext }) {
  const tips = [
    "Avant de commencer, penses tu faire des dons pour la Nature ? 🍽️",
    "Avant de commencer, as-tu fait ton lit ce matin ? 🛏️",
    "Avant de commencer, prends une grande inspiration 🌿",
    "Avant de commencer, souris à quelqu'un aujourd'hui 😊",
    "Avant de commencer, bois un verre d'eau 💧",
    "Avant de commencer, écris une chose pour laquelle tu es reconnaissant(e) ✍️",
    "Avant de commencer, ferme les yeux et détends tes épaules 🧘",
    "Avant de commencer, envoie un message gentil à un proche 💌",
    "Avant de commencer, range ton espace de travail 🗂️",
    "Avant de commencer, pense à un moment qui t'a fait rire récemment 😂",
    "Avant de commencer, fais un petit étirement 🏃‍♂️",
    "Avant de commencer, nourris une plante ou arrose-la 🌱",
    "Avant de commencer, regarde par la fenêtre et respire l'air frais 🌞",
    "Avant de commencer, note une intention pour ta journée 📝",
    "Avant de commencer, remercie mentalement quelqu'un pour quelque chose 🙏",
    "Avant de commencer, mets de la musique qui te met de bonne humeur 🎵",
    "Avant de commencer, souris à ton reflet dans le miroir 😁",
    "Avant de commencer, prends une pause de 2 minutes pour ne rien faire ⏳",
    "Avant de commencer, félicite-toi pour une petite victoire récente 🏆",
    "Avant de commencer, inspire-toi d'une belle citation ou phrase motivante 💭",
    "Avant de commencer, as tu déjà pensé à faire des dons? 💭",
    "Avant de commencer, n'oublie pas de manger aux bonnes heures? 💭",
    "Avant de commencer, n'oublie pas de lire 30 minutes par jour à haute voix ? 💭"
  ];

  const [tip, setTip] = useState("");

  useEffect(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setTip(randomTip);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-100 via-sky-200 to-sky-300">
      <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl p-6 sm:p-12 bg-white rounded-3xl shadow-2xl border border-sky-200 flex flex-col items-center text-center">

        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-sky-900 animate-fadeIn">
          Tips!
        </h2>

        <p className="text-lg sm:text-xl md:text-2xl text-sky-700 mb-8 animate-fadeIn">
          {tip}
        </p>

        <button
          onClick={onNext}
          className="bg-gradient-to-r from-orange-400 via-pink-400 to-yellow-300 text-white px-8 py-3 sm:px-10 sm:py-4 rounded-lg text-lg sm:text-xl font-semibold shadow-xl transition transform hover:-translate-y-0.5 hover:scale-105 hover:shadow-2xl flex items-center gap-2"
        >
          Allons-y ! 🚀
        </button>
      </div>
    </div>
  );
}
