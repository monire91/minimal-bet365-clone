// src/redux/slices/matchesSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Match = {
  id: string;
  category: "Football" | "Tennis" | "Basketball";
  teamA: string;
  teamB: string;
  startTime: string;
  odds: { teamA: number; teamB: number; draw?: number };
  favorite: boolean;
};

interface MatchesState {
  matches: Match[];
  activeTab: "favorites" | "football" | "tennis" | "basketball"; // Added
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
      favorite: false,
    },
    {
      id: "2",
      category: "Tennis",
      teamA: "Nadal",
      teamB: "Djokovic",
      startTime: "2025-08-31T18:00:00Z",
      odds: { teamA: 1.9, teamB: 1.9 },
      favorite: false,
    },
    {
      id: "3",
      category: "Basketball",
      teamA: "Lakers",
      teamB: "Warriors",
      startTime: "2025-09-01T02:00:00Z",
      odds: { teamA: 2.0, teamB: 1.8 },
      favorite: false,
    },
    {
      id: "4",
      category: "Football",
      teamA: "Real Madrid",
      teamB: "Barcelona",
      startTime: "2025-09-01T20:00:00Z",
      odds: { teamA: 2.2, teamB: 1.7, draw: 3.2 },
      favorite: false,
    },
    {
      id: "5",
      category: "Tennis",
      teamA: "Federer",
      teamB: "Murray",
      startTime: "2025-09-02T14:00:00Z",
      odds: { teamA: 2.3, teamB: 1.6 },
      favorite: false,
    },
    {
      id: "6",
      category: "Basketball",
      teamA: "Celtics",
      teamB: "Nets",
      startTime: "2025-09-02T23:00:00Z",
      odds: { teamA: 1.95, teamB: 1.95 },
      favorite: false,
    },
    {
      id: "7",
      category: "Football",
      teamA: "Bayern Munich",
      teamB: "Dortmund",
      startTime: "2025-09-03T18:30:00Z",
      odds: { teamA: 1.75, teamB: 2.3, draw: 3.1 },
      favorite: false,
    },
  ],
  activeTab: "football", // Default
};

const matchesSlice = createSlice({
  name: "matches",
  initialState,
  reducers: {
    setMatches: (state, action: PayloadAction<Match[]>) => {
      state.matches = action.payload;
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const match = state.matches.find((m) => m.id === action.payload);
      if (match) {
        match.favorite = !match.favorite;
      }
    },
    clearFavorites: (state) => {
      state.matches.forEach((m) => {
        m.favorite = false;
      });
    },
    setActiveTab: (state, action: PayloadAction<MatchesState["activeTab"]>) => {
      state.activeTab = action.payload;
    },
  },
});

export const { setMatches, toggleFavorite, clearFavorites, setActiveTab } = matchesSlice.actions;
export default matchesSlice.reducer;
