// src/app/[lang]/page.tsx
import { getDictionary } from "./dictionaries";
import HomeClient from "./HomeClient";

export default async function Page({ params }: { params: Promise<{ lang: "en" | "fa" }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return <HomeClient dict={dict} />;
}
