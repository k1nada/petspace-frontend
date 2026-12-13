import { create } from "zustand";
import { Generation } from "@/types";

interface GenerationsStore {
  generations: Generation[];
  hasLoaded: boolean;
  setGenerations: (generations: Generation[]) => void;
  removeGeneration: (id: string) => void;
  reset: () => void;
}

export const useGenerationsStore = create<GenerationsStore>((set) => ({
  generations: [],
  hasLoaded: false,

  setGenerations: (generations) => set({ generations, hasLoaded: true }),
  removeGeneration: (id) =>
    set((state) => ({
      generations: state.generations.filter(
        (generation) => generation.id !== id,
      ),
    })),
  reset: () => set({ generations: [], hasLoaded: false }),
}));
