import { create } from "zustand";
import { lifestyles } from "../data/lifestyles.js";

export const useLifestyleStore = create((set, get) => ({
  lifestyles: lifestyles,
  selectedLifestyle: null,
  askedQuestions: [],
  currentQuestion: null,
  answers: [],
  alertSettings: { active: false, intervalHours: 24 }, // par défaut 1 question/jour
  alertTimerId: null,

  selectLifestyle: (id) =>
    set((state) => {
      const lifestyle = state.lifestyles.find((l) => l.id === id);
      return { selectedLifestyle: lifestyle, askedQuestions: [], currentQuestion: null };
    }),

  getNextQuestion: () => {
    const state = get();
    if (!state.selectedLifestyle) return;

    const remaining = state.selectedLifestyle.questions.filter(
      (q) => !state.askedQuestions.includes(q)
    );

    if (remaining.length === 0) return;

    const next = remaining[Math.floor(Math.random() * remaining.length)];
    set({
      currentQuestion: next,
      askedQuestions: [...state.askedQuestions, next]
    });
  },

  addAnswer: (question, answer) =>
    set((state) => ({
      answers: [...state.answers, { question, answer, date: new Date() }]
    })),

  resetQuestions: () =>
    set({ askedQuestions: [], currentQuestion: null }),

  setAlertSettings: (settings) =>
    set({ alertSettings: { ...get().alertSettings, ...settings } }),

  startAlerts: () => {
    const state = get();
    if (state.alertTimerId) return; // déjà activé

    const interval = state.alertSettings.intervalHours * 60 * 60 * 1000; // ms
    const timerId = setInterval(() => {
      get().getNextQuestion();
    }, interval);

    set({ alertSettings: { ...state.alertSettings, active: true }, alertTimerId: timerId });
  },

  stopAlerts: () => {
    const state = get();
    if (state.alertTimerId) clearInterval(state.alertTimerId);
    set({ alertSettings: { ...state.alertSettings, active: false }, alertTimerId: null });
  }
}));
