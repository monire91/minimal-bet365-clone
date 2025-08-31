import "server-only";

const dictionaries: Record<"en" | "fa", () => Promise<any>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  fa: () => import("./dictionaries/fa.json").then((m) => m.default),
};

export const getDictionary = async (locale: "en" | "fa") => {
  return dictionaries[locale]();
};
