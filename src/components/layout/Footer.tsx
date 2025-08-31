// src/components/layout/Footer.tsx
"use client";

import type { Dict } from "@/types/dict";

type FooterProps = {
  dict: Dict;
};

export function Footer({ dict }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 text-center text-sm text-muted-foreground">
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-foreground transition-colors">
            {dict.footer.about}
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            {dict.footer.contact}
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            {dict.footer.terms}
          </a>
        </div>
      </div>
    </footer>
  );
}
