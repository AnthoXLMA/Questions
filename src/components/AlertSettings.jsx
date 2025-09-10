import { useLifestyleStore } from "../store/useLifestyleStore";
import { useState } from "react";

export default function AlertSettings({ onNext }) {
  const { alertSettings, setAlertSettings, startAlerts } = useLifestyleStore();

  const [recurrence, setRecurrence] = useState(alertSettings.intervalHours || 24);
  const [hour, setHour] = useState("08:00"); // heure par défaut 8h du matin

  const handleStart = () => {
    setAlertSettings({ intervalHours: recurrence, alertHour: hour });
    Notification.requestPermission().then(() => startAlerts());
    if (onNext) onNext("beforeStart");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-100 via-sky-200 to-sky-300">
      <div className="w-full max-w-md sm:max-w-xl md:max-w-2xl p-6 sm:p-12 bg-white rounded-3xl shadow-2xl border border-sky-200 flex flex-col items-center">

        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-sky-900 tracking-tight">
          Programme tes alertes
        </h2>

        {/* Choix de la récurrence */}
        <div className="flex flex-col items-center w-full mb-6">
          <label className="mb-2 font-medium text-sky-700 text-lg sm:text-xl">
            Récurrence :
          </label>
          <select
            value={recurrence}
            onChange={(e) => setRecurrence(Number(e.target.value))}
            className="w-full p-3 rounded-lg border border-sky-300 bg-sky-50 text-sky-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-pink-400 transition text-lg"
          >
            <option value={1}>Toutes les 1 heure</option>
            <option value={2}>Toutes les 2 heures</option>
            <option value={4}>Toutes les 4 heures</option>
            <option value={8}>Toutes les 8 heures</option>
            <option value={12}>Toutes les 12 heures</option>
            <option value={24}>Une fois par jour</option>
          </select>
        </div>

        {/* Choix de l'heure */}
        {recurrence === 24 && (
          <div className="flex flex-col items-center w-full mb-6">
            <label className="mb-2 font-medium text-sky-700 text-lg sm:text-xl">
              Heure de réception :
            </label>
            <input
              type="time"
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="w-full p-3 rounded-lg border border-sky-300 bg-sky-50 text-sky-900 shadow-inner focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-pink-400 transition text-lg"
            />
          </div>
        )}
        {/* Bouton Démarrer les alertes avec gradient coucher de soleil */}
        <button
          onClick={handleStart}
          className="w-full bg-gradient-to-r from-orange-400 via-pink-400 to-yellow-300 text-white px-6 py-3 sm:py-4 rounded-lg text-lg sm:text-xl font-semibold shadow-xl transition transform hover:-translate-y-0.5 hover:scale-105 hover:shadow-2xl"
        >
          Démarrer les alertes
        </button>

      </div>
    </div>
  );
}

