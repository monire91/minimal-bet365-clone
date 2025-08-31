// src/app/[lang]/dictionaries.ts
import { Dict } from "@/types/dict";
import "server-only";

const dictionaries: Record<"en" | "fa", () => Promise<Dict>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  fa: () => import("./dictionaries/fa.json").then((m) => m.default),
};

export const getDictionary = async (locale: "en" | "fa"): Promise<Dict> => {
  return dictionaries[locale]();
};
