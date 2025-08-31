// src/components/layout/Sidebar.tsx
"use client";

import { useState } from "react";
import type { Dict } from "@/types/dict";

type SidebarProps = {
  dict: Dict;
};

export function Sidebar({ dict }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { icon: "⭐", label: dict.sidebar.favorites }, // Added Favorites
    { icon: "⚽", label: dict.sidebar.football },
    { icon: "🎾", label: dict.sidebar.tennis },
    { icon: "🏀", label: dict.sidebar.basketball },
  ];

  return (
    <>
      <aside className="hidden md:block w-64 border-r border-border bg-muted/50 p-6">
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.label}>
              <button className="w-full text-left flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-hover hover:text-foreground transition-colors">
                {link.icon} {link.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {isOpen ? (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setIsOpen(false)}>
          <aside
            className="absolute top-0 left-0 h-full w-64 bg-card border-r border-border pt-20 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="mb-6 ml-6 text-xl font-bold text-foreground"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.label}>
                  <button
                    className="w-full text-left flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-hover hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.icon} {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      ) : (
        <button
          className="md:hidden fixed top-20 left-4 z-50 p-2 rounded-md bg-primary text-primary-foreground shadow-lg"
          onClick={() => setIsOpen(true)}
        >
          ☰
        </button>
      )}
    </>
  );
}
