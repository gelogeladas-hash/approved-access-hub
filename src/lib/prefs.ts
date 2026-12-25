export type Lang = "pt" | "en";
export type Theme = "dark" | "light";
export interface Prefs {
  lang: Lang;
  theme: Theme;
}

export const LANG_COOKIE = "ep_lang";
export const THEME_COOKIE = "ep_theme";

function readCookie(cookies: string, name: string): string | undefined {
  for (const part of cookies.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return undefined;
}

/** Saved choice first; otherwise Portuguese unless the browser prefers another language. */
export function parsePrefs(cookies: string | null | undefined, browserLanguages: string | null | undefined): Prefs {
  const source = cookies ?? "";
  const savedLang = readCookie(source, LANG_COOKIE);
  const savedTheme = readCookie(source, THEME_COOKIE);
  const first = (browserLanguages ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
  const detected: Lang = first === "" || first.startsWith("pt") ? "pt" : "en";
  return {
    lang: savedLang === "pt" || savedLang === "en" ? savedLang : detected,
    theme: savedTheme === "light" ? "light" : "dark",
  };
}

/** Language tag list for the hosted sign-in pages. */
export function authLocale(lang: Lang): string[] {
  return lang === "pt" ? ["pt-PT", "pt", "en"] : ["en"];
}
