import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import { dictionaries, type Dictionary } from "@/lib/i18n";
import { LANG_COOKIE, THEME_COOKIE, type Lang, type Prefs, type Theme } from "@/lib/prefs";

interface I18nValue {
  lang: Lang;
  theme: Theme;
  t: Dictionary;
  setLang: (lang: Lang) => void;
  setTheme: (theme: Theme) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

function saveCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`;
}

export function I18nProvider({ prefs, children }: { prefs: Prefs; children: ReactNode }) {
  const router = useRouter();
  const setLang = useCallback(
    (lang: Lang) => {
      saveCookie(LANG_COOKIE, lang);
      void router.invalidate();
    },
    [router],
  );
  const setTheme = useCallback(
    (theme: Theme) => {
      saveCookie(THEME_COOKIE, theme);
      void router.invalidate();
    },
    [router],
  );
  // Marks the page as interactive (used by browser checks).
  useEffect(() => {
    document.documentElement.dataset["appReady"] = "true";
  }, []);
  const value = useMemo<I18nValue>(
    () => ({ lang: prefs.lang, theme: prefs.theme, t: dictionaries[prefs.lang], setLang, setTheme }),
    [prefs.lang, prefs.theme, setLang, setTheme],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
