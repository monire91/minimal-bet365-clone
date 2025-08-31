// src/components/MatchCard.tsx
"use client";

import { Match } from "@/redux/slices/matchesSlice";
import { useAppDispatch } from "@/redux/hooks";
import { toggleFavorite } from "@/redux/slices/matchesSlice";

export function MatchCard({ match }: { match: Match }) {
  const dispatch = useAppDispatch();

  return (
    <article className="bg-card text-card-foreground border border-border rounded-lg p-6 shadow-sm hover:shadow-md hover:scale-105 transition-all">
      <header className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          {match.teamA} <span className="text-accent">VS</span> {match.teamB}
        </h3>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
            {new Date(match.startTime).toLocaleString("en-GB", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>

          <button
            onClick={() => dispatch(toggleFavorite(match.id))}
            className="text-xl hover:scale-110 transition-transform"
            aria-label={match.favorite ? "Remove from favorites" : "Add to favorites"}
          >
            {match.favorite ? "★" : "☆"}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-3">
        <button className="bg-muted/50 hover:bg-muted text-sm px-4 py-2 rounded-md border border-border hover:border-accent transition-colors">
          🅰 <span className="font-semibold text-accent">{match.odds.teamA}</span>
        </button>
        {match.odds.draw && (
          <button className="bg-muted/50 hover:bg-muted text-sm px-4 py-2 rounded-md border border-border hover:border-accent transition-colors">
            🤝 <span className="font-semibold text-accent">{match.odds.draw}</span>
          </button>
        )}
        <button className="bg-muted/50 hover:bg-muted text-sm px-4 py-2 rounded-md border border-border hover:border-accent transition-colors">
          🅱 <span className="font-semibold text-accent">{match.odds.teamB}</span>
        </button>
      </div>

      <div className="mt-3 text-xs text-muted-foreground">
        <span className="inline-flex rounded-full bg-primary/10 text-primary px-2 py-1">
          {match.category}
        </span>
      </div>
    </article>
  );
}
