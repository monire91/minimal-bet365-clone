"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="px-4 py-2 rounded bg-primary text-white"
    >
      Toggle {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
