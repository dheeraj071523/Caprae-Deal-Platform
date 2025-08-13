// src/store/match-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type MatchState = {
  matchedIds: string[];
  addMatch: (id: string) => void;
};

// We use `persist` middleware to save matches to localStorage.
// This means the user's matches won't disappear if they refresh the page!
export const useMatchStore = create<MatchState>()(
  persist(
    (set) => ({
      matchedIds: [],
      addMatch: (id) =>
        set((state) => ({
          matchedIds: state.matchedIds.includes(id)
            ? state.matchedIds
            : [...state.matchedIds, id],
        })),
    }),
    {
      name: 'match-storage', // name of the item in localStorage
      version: 2,
      migrate: (persisted: any) => ({ matchedIds: Array.isArray(persisted?.matchedIds) ? persisted.matchedIds : [] }),
      partialize: (state) => ({ matchedIds: state.matchedIds }),
      serialize: (state) => JSON.stringify(state),
    }
  )
);