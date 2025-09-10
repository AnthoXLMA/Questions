import { useState } from "react";
import { useLifestyleStore } from "../store/useLifestyleStore";

export default function LifestyleQuestions() {
  const {
    lifestyles,
    selectedLifestyle,
    currentQuestion,
    selectLifestyle,
    getNextQuestion,
    addAnswer,
    answers
  } = useLifestyleStore();

  const [response, setResponse] = useState("");

  const handleSubmit = () => {
    if (!response) return;
    addAnswer(currentQuestion, response);
    setResponse("");
    getNextQuestion();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">LifeStyles 🌱</h1>

      {/* Sélection du lifestyle */}
      <div className="flex flex-wrap gap-2 mb-4">
        {lifestyles.map((l) => (
          <button
            key={l.id}
            onClick={() => selectLifestyle(l.id)}
            className={`px-3 py-2 rounded-lg border ${
              selectedLifestyle?.id === l.id
                ? "bg-blue-500 text-white border-blue-600"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>

      {selectedLifestyle && <p className="mb-4 text-gray-600">{selectedLifestyle.description}</p>}

      {/* Question et réponse */}
      {currentQuestion && (
        <div className="mb-4 p-4 bg-blue-100 rounded">{currentQuestion}</div>
      )}
      {currentQuestion && (
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Réfléchis et écris ici..."
            className="flex-grow border p-2 rounded"
          />
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Valider
          </button>
        </div>
      )}

      {/* Bouton pour poser une question */}
      {selectedLifestyle && !currentQuestion && (
        <button
          onClick={getNextQuestion}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Poser une question
        </button>
      )}

      {/* Historique */}
      {answers.length > 0 && (
        <div className="mt-6">
          <h2 className="font-bold mb-2">Historique de tes réponses</h2>
          <ul className="space-y-2">
            {answers.map((a, i) => (
              <li key={i} className="p-2 bg-gray-100 rounded">
                <b>Q:</b> {a.question} <br />
                <b>R:</b> {a.answer} <br />
                <small className="text-gray-500">
                  {a.date.toLocaleString()}
                </small>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
