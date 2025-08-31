// src/app/[lang]/HomeClient.tsx
"use client";

import { useState } from "react";
import { MatchCard } from "@/components/MatchCard";
import { Tabs, TabItem } from "@/components/Tabs";
import { Tab } from "@/components/Tab";
import { useAppSelector } from "@/redux/hooks";
import { selectAllMatches, selectFavoriteMatches, selectMatchesByCategory } from "@/redux/selectors";
import type { Dict } from "@/types/dict";
import { Match } from "@/redux/slices/matchesSlice";

type HomeClientProps = {
  dict: Dict;
};

export default function HomeClient({ dict }: HomeClientProps) {
  const matches = useAppSelector(selectAllMatches);
  const favoriteMatches = useAppSelector(selectFavoriteMatches);
  const footballMatches = useAppSelector(selectMatchesByCategory("football"));
  const tennisMatches = useAppSelector(selectMatchesByCategory("tennis"));
  const basketballMatches = useAppSelector(selectMatchesByCategory("basketball"));

  const sportsTabs: TabItem[] = [
    { id: "favorites", icon: "⭐", label: dict.sidebar.favorites },
    { id: "football", icon: "⚽", label: dict.sidebar.football },
    { id: "tennis", icon: "🎾", label: dict.sidebar.tennis },
    { id: "basketball", icon: "🏀", label: dict.sidebar.basketball },
  ];

  const [activeTab, setActiveTab] = useState<TabItem["id"]>("football");

  const tabMatches: Record<string, Match[]> = {
    favorites: favoriteMatches,
    football: footballMatches,
    tennis: tennisMatches,
    basketball: basketballMatches,
  };

  return (
    <div>
      {/* <div className="grid gap-4">
        {matches.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div> */}
      <div className="h-4" />
      <Tabs
        items={sportsTabs}
        activeId={activeTab}
        onTabChange={(id) => setActiveTab(id)}
      />
      <Tab matches={tabMatches[activeTab] || []} />
    </div>
  );
}