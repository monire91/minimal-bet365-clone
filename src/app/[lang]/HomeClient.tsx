"use client";

import { Tabs, TabItem } from "@/components/Tabs";
import { Tab } from "@/components/Tab";
import { useAppSelector } from "@/redux/hooks";
import { selectFavoriteMatches, selectMatchesByCategory, selectActiveTab } from "@/redux/selectors";
import type { Dict } from "@/types/dict";
import { Match } from "@/redux/slices/matchesSlice";

type HomeClientProps = {
  dict: Dict;
};

export default function HomeClient({ dict }: HomeClientProps) {
  const favoriteMatches = useAppSelector(selectFavoriteMatches);
  const footballMatches = useAppSelector(selectMatchesByCategory("football"));
  const tennisMatches = useAppSelector(selectMatchesByCategory("tennis"));
  const basketballMatches = useAppSelector(selectMatchesByCategory("basketball"));
  const activeTab = useAppSelector(selectActiveTab);

  const sportsTabs: TabItem[] = [
    { id: "favorites", icon: "⭐", label: dict.sidebar.favorites },
    { id: "football", icon: "⚽", label: dict.sidebar.football },
    { id: "tennis", icon: "🎾", label: dict.sidebar.tennis },
    { id: "basketball", icon: "🏀", label: dict.sidebar.basketball },
  ];

  const tabMatches: Record<string, Match[]> = {
    favorites: favoriteMatches,
    football: footballMatches,
    tennis: tennisMatches,
    basketball: basketballMatches,
  };

  return (
    <div>
      <Tabs items={sportsTabs} activeId={activeTab} />
      <Tab matches={tabMatches[activeTab] || []} />
    </div>
  );
}
