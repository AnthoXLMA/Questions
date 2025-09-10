import { create } from "zustand";
import categoriesData from "../data/categories.json";

export const useCategoriesStore = create((set) => ({
  categories: categoriesData.categories,
  selectedCategory: null,

  setSelectedCategory: (id) =>
    set((state) => ({
      selectedCategory:
        state.categories.find((cat) => cat.id === id) || null,
    })),
}));
