// src/app/[lang]/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { ThemeProvider } from "next-themes";
import StoreProvider from "@/redux/StoreProvider";

export const metadata: Metadata = {
  title: "Bet 365 clone",
  description: "Network Sys Task",
};

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fa" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: "en" | "fa" }>; // ← Promise
}) {
  const { lang } = await params; // ← await

  return (
    <html lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem>
          <StoreProvider>{children}</StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
