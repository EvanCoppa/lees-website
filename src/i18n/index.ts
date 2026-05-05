import { en } from "./en";
import { ko } from "./ko";
import type { Dictionary, Locale } from "./types";
export type { Dictionary, Locale } from "./types";
export { LOCALES, LOCALE_LABELS } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, ko };

export const useT = (locale: Locale): Dictionary => dictionaries[locale];

export const otherLocale = (locale: Locale): Locale =>
  locale === "en" ? "ko" : "en";

/**
 * Map an English path to its Korean equivalent and vice-versa.
 * `/` ⇄ `/ko`, `/veneers` ⇄ `/ko/veneers`, `/ko/implants` ⇄ `/implants`.
 * Hash and search portions are preserved.
 */
export const localizedPath = (
  pathname: string,
  target: Locale,
): string => {
  const [bare, hash = ""] = pathname.split("#");
  const [path, search = ""] = bare.split("?");
  const stripped = path.replace(/^\/ko(?=\/|$)/, "") || "/";
  const next =
    target === "ko"
      ? stripped === "/"
        ? "/ko"
        : `/ko${stripped}`
      : stripped;
  return next + (search ? `?${search}` : "") + (hash ? `#${hash}` : "");
};
