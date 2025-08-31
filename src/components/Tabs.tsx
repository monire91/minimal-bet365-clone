"use client";

import { useAppDispatch } from "@/redux/hooks";
import { setActiveTab } from "@/redux/slices/matchesSlice";

export type TabItem = {
  id: "favorites" | "football" | "tennis" | "basketball";
  icon: string;
  label: string;
};

type TabsProps = {
  items: TabItem[];
  activeId: TabItem["id"];
};

export function Tabs({ items, activeId }: TabsProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="flex justify-around border-b border-border bg-card p-2">
      {items.map((tab) => (
        <button
          key={tab.id}
          onClick={() => dispatch(setActiveTab(tab.id))} // Dispatch directly
          className={`flex flex-col items-center px-3 py-2 text-sm transition-colors
            ${
              activeId === tab.id
                ? "text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
        >
          <span className="text-xl">{tab.icon}</span>
          <span className="mt-1">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
