// src/components/Tabs.tsx
"use client";

export type TabItem = {
  id: "favorites" | "football" | "tennis" | "basketball";
  icon: string;
  label: string;
};

type TabsProps = {
  items: TabItem[];
  activeId: TabItem["id"];
  onTabChange: (id: TabItem["id"]) => void;
};

export function Tabs<T extends string = string>({
  items,
  activeId,
  onTabChange,
}: TabsProps) {
  return (
    <div className="flex justify-around border-b border-border bg-card p-2">
      {items.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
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