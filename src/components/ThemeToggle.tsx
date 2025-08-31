"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

type ThemeToggleProps = {
  labelDark: string;
  labelLight: string;
  labelToggle: string;
};

export function ThemeToggle({ labelDark, labelLight, labelToggle }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button className="px-4 py-2 rounded bg-primary text-white" disabled>
        …
      </button>
    );
  }

  const isLight = resolvedTheme === "light";

  return (
    <button
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className="px-4 py-2 rounded bg-primary text-white"
      aria-label={isLight ? `${labelToggle} ${labelDark}` : `${labelToggle} ${labelLight}`}
    >
      {labelToggle} {isLight ? labelDark : labelLight}
    </button>
  );
}
