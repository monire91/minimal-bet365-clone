// src/redux/selectors.ts
import { createSelector } from "reselect";
import { RootState } from "./store";

const selectMatchesState = (state: RootState) => state.matches;

// Input selector for matches
export const selectMatches = createSelector([selectMatchesState], (state) => state.matches);

// Memoized selector for all matches
export const selectAllMatches = createSelector([selectMatches], (matches) => matches);

// Memoized selector for favorited matches
export const selectFavoriteMatches = createSelector([selectMatches], (matches) =>
  matches.filter((match) => match.favorite)
);

// Memoized selector for matches by category
export const selectMatchesByCategory = (category: string) =>
  createSelector([selectMatches], (matches) =>
    matches.filter((match) => match.category.toLowerCase() === category.toLowerCase())
  );

// Selector for active tab
export const selectActiveTab = createSelector([selectMatchesState], (state) => state.activeTab);
