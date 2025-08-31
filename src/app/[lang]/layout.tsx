// src/app/[lang]/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { ThemeProvider } from "next-themes";
import StoreProvider from "@/redux/StoreProvider";
import { getDictionary } from "./dictionaries";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Bet365 Clone",
    template: "%s | Bet365 Clone"
  },
  description: "Simplified sports betting clone with Next.js and Redux",
  keywords: ["bet365", "sports", "next.js", "redux"],
};


export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fa" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: "en" | "fa" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem>
          <StoreProvider>
            <div className="flex flex-col min-h-screen bg-background text-foreground">
              <Header dict={dict} lang={lang} />
              <div className="flex flex-1 max-w-7xl mx-auto w-full" dir="ltr">
                <Sidebar dict={dict} />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
              </div>
              <Footer dict={dict} />
            </div>
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
