// src/redux/selectors.ts
import { createSelector } from "reselect";
import { RootState } from "./store";

// Input selector for matches
const selectMatches = (state: RootState) => state.matches.matches;

// Memoized selector for all matches
export const selectAllMatches = createSelector(
  [selectMatches],
  (matches) => matches
);

// Memoized selector for favorited matches
export const selectFavoriteMatches = createSelector(
  [selectMatches],
  (matches) => matches.filter((match) => match.favorite)
);

// Memoized selector for matches by category
export const selectMatchesByCategory = (category: string) =>
  createSelector(
    [selectMatches],
    (matches) =>
      matches.filter(
        (match) => match.category.toLowerCase() === category.toLowerCase()
      )
  );