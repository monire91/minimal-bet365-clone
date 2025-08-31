"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Ensures this only renders on client
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button className="px-4 py-2 rounded bg-primary text-white" disabled>
        …
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="px-4 py-2 rounded bg-primary text-white"
    >
      Toggle {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
