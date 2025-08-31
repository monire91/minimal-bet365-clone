// src/redux/slices/matchesSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Match = {
  id: string;
  category: "Football" | "Tennis" | "Basketball";
  teamA: string;
  teamB: string;
  startTime: string;
  odds: { teamA: number; teamB: number; draw?: number };
};

interface MatchesState {
  matches: Match[];
}

const initialState: MatchesState = {
  matches: [
    {
      id: "1",
      category: "Football",
      teamA: "Arsenal",
      teamB: "Chelsea",
      startTime: "2025-08-31T15:00:00Z",
      odds: { teamA: 1.8, teamB: 2.1, draw: 3.0 },
    },
    {
      id: "2",
      category: "Tennis",
      teamA: "Nadal",
      teamB: "Djokovic",
      startTime: "2025-08-31T18:00:00Z",
      odds: { teamA: 1.9, teamB: 1.9 },
    },
  ],
};

const matchesSlice = createSlice({
  name: "matches",
  initialState,
  reducers: {
    setMatches: (state, action: PayloadAction<Match[]>) => {
      state.matches = action.payload;
    },
  },
});

export const { setMatches } = matchesSlice.actions;
export default matchesSlice.reducer;
