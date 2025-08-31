import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import StoreProvider from "@/redux/StoreProvider";

export const metadata: Metadata = {
  title: "Bet 365 clone",
  description: "Network Sys Task",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem
        >
             <StoreProvider>{children}</StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

