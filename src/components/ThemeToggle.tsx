// src/components/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type ThemeToggleProps = {
  labelToggle: string;
  labelDark: string;
  labelLight: string;
};

export function ThemeToggle({ labelToggle, labelDark, labelLight }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        className="px-4 py-2 rounded-full bg-primary text-primary-foreground cursor-not-allowed border border-border"
        disabled
      >
        …
      </button>
    );
  }

  const isLight = resolvedTheme === "light";

  return (
    <button
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className="px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 border border-border hover:border-ring focus-visible:ring-2 focus-visible:ring-ring transition-colors"
      aria-label={`${labelToggle} ${isLight ? labelDark : labelLight}`}
    >
      {isLight ? labelDark : labelLight}
    </button>
  );
}
