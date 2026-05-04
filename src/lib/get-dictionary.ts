import "server-only";

const dictionaries = {
  es: () => import("@/dictionaries/es.json").then((module) => module.default),
  en: () => import("@/dictionaries/en.json").then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  if (!["es", "en"].includes(locale)) {
    locale = "es"; // Por defecto, si el locale no es válido, se asigna "es"
  }
  return dictionaries[locale as "es" | "en"]();
};