// src/components/layout/Header.tsx
"use client";

import Link from "next/link";
import { ThemeToggle } from "../ThemeToggle";
import type { Dict } from "@/types/dict";
import { useState } from "react";

type HeaderProps = {
  dict: Dict;
  lang: "en" | "fa";
};

export function Header({ dict, lang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-primary text-primary-foreground shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tight">Bet365 Clone</div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#" className="hover:text-accent transition-colors">
            {dict.nav.sports}
          </Link>
          <Link href="#" className="hover:text-accent transition-colors">
            {dict.nav.live}
          </Link>
          <Link href="#" className="hover:text-accent transition-colors">
            {dict.nav.casino}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mx-2 md:hidden text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="absolute top-16 left-0 w-full bg-primary p-4 flex flex-col gap-4 md:hidden">
            <Link href="#" className="hover:text-accent transition-colors">
              {dict.nav.sports}
            </Link>
            <Link href="#" className="hover:text-accent transition-colors">
              {dict.nav.live}
            </Link>
            <Link href="#" className="hover:text-accent transition-colors">
              {dict.nav.casino}
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 overflow-hidden">
            <Link
              href="/en"
              className={`px-3 py-1.5 text-sm ${
                lang === "en" ? "bg-primary-foreground/15" : ""
              } hover:bg-primary-foreground/20 transition-colors`}
            >
              EN
            </Link>
            <Link
              href="/fa"
              className={`px-3 py-1.5 text-sm ${
                lang === "fa" ? "bg-primary-foreground/15" : ""
              } hover:bg-primary-foreground/20 transition-colors`}
            >
              FA
            </Link>
          </div>
          <ThemeToggle
            labelToggle={dict.ui.toggle}
            labelDark={dict.ui.toggle_to_dark}
            labelLight={dict.ui.toggle_to_light}
          />
        </div>
      </div>
    </header>
  );
}
