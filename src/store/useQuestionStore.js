import { create } from "zustand";
import { lifestyles } from "../data/lifestyles";

export const useQuestionsStore = create((set, get) => ({
  lifestyleId: null,
  currentIndex: 0,
  answers: {},

  selectLifestyle: (id) => set({ lifestyleId: id, currentIndex: 0, answers: {} }),

  getCurrentQuestion: () => {
    const { lifestyleId, currentIndex } = get();
    const lifestyle = lifestyles.find((l) => l.id === lifestyleId);
    if (!lifestyle) return null;
    return lifestyle.questions[currentIndex] || null;
  },

  answerCurrentQuestion: (text) => {
    const { currentIndex, answers } = get();
    set({
      answers: { ...answers, [currentIndex]: text },
      currentIndex: currentIndex + 1,
    });
  },
}));
