/**
 * Idioma activo: español.
 *
 * Para añadir valenciano:
 * 1. Crear src/i18n/va.ts que exporte un objeto con la misma forma que `dictionary`.
 * 2. Registrarlo en `dictionaries`.
 * 3. Añadir "va" a `i18n.locales` en astro.config.mjs.
 * El contenido largo vive en src/i18n/es/ y se replica por idioma.
 */
import { hotel } from "./es/hotel";
import { rooms } from "./es/rooms";
import { reviews } from "./es/reviews";
import { faq } from "./es/faq";

export const locale = "es" as const;

export const locales = ["es"] as const;

export const dictionary = {
  locale,
  hotel,
  rooms,
  reviews,
  faq,
} as const;

export type Dictionary = typeof dictionary;

export const dictionaries: Record<(typeof locales)[number], Dictionary> = {
  es: dictionary,
};

export function getDictionary(next: (typeof locales)[number] = "es"): Dictionary {
  return dictionaries[next];
}
