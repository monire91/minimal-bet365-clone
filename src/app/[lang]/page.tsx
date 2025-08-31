import { ThemeToggle } from "@/components/ThemeToggle";
import { getDictionary } from "./dictionaries";
import Link from "next/link";

export default async function Home({ params }: { params: Promise<{ lang: "en" | "fa" }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="flex flex-col gap-6 items-center justify-center min-h-screen p-8">
      <ThemeToggle
        labelToggle={dict.ui.toggle}
        labelDark={dict.ui.toggle_to_dark}
        labelLight={dict.ui.toggle_to_light}
      />

      <h1 className="text-2xl font-bold">{dict.home.welcome}</h1>
      <p className="text-lg">{dict.home.matches}</p>

      <Link
        href={lang === "en" ? "/fa" : "/en"}
        className="px-4 py-2 rounded bg-primary text-white"
      >
        {lang === "en" ? "🇮🇷 فارسی" : "🇺🇸 English"}
      </Link>
    </main>
  );
}
