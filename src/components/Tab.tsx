// src/components/Tab.tsx
"use client";

import { memo } from "react";
import { Match } from "@/redux/slices/matchesSlice";
import { MatchCard } from "@/components/MatchCard";

type TabProps = {
  matches: Match[];
};

export const Tab = memo(function Tab({ matches }: TabProps) {
  return (
    <div className="mt-4" role="tabpanel">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {matches.length > 0 ? (
          matches.map((m) => <MatchCard key={m.id} match={m} />)
        ) : (
          <p className="text-muted-foreground">No matches available.</p>
        )}
      </div>
    </div>
  );
});
