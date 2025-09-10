import { useState } from "react";

export default function GoalTiming({ onSelect }) {
  const [selected, setSelected] = useState("");

  const handleClick = (value) => {
    setSelected(value);
    if (onSelect) {
      onSelect(value);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-100 via-sky-200 to-sky-300">
      <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl p-6 sm:p-12 bg-white rounded-3xl shadow-2xl border border-sky-200 flex flex-col items-center">

        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 text-center text-sky-900 tracking-tight">
          Définis ton timing 🌱
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl mb-8 text-center text-sky-700">
          Quel timing te donnes-tu pour atteindre ton objectif ?
        </p>

        <div className="flex flex-col gap-4 w-full">
          {["Court Terme", "Moyen Terme", "Long Terme"].map((t) => (
            <button
              key={t}
              onClick={() => handleClick(t)}
              className={`w-full px-6 py-3 rounded-lg text-lg sm:text-xl font-semibold transition duration-300 shadow-lg text-white ${
                selected === t
                  ? "bg-gradient-to-r from-orange-400 via-pink-400 to-yellow-300"
                  : "bg-gradient-to-r from-orange-300 via-pink-300 to-yellow-200 hover:scale-105"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
