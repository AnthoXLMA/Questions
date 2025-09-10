import { create } from "zustand";
import categoriesData from "../data/categories.json"; // ✅ chemin corrigé

export const useGoalsStore = create((set) => ({
  goals: [],
  currentGoal: null,
  categories: categoriesData.categories, // ✅ injecte ton JSON dans Zustand
  selectedCategory: null,

  addGoal: (goal) =>
    set((state) => ({ goals: [...state.goals, goal] })),

  setCurrentGoal: (goalId) =>
    set((state) => ({
      currentGoal: state.goals.find((g) => g.id === goalId) || null,
    })),

  setSelectedCategory: (id) =>
    set((state) => ({
      selectedCategory:
        state.categories.find((c) => c.id === id) || null,
    })),
}));
