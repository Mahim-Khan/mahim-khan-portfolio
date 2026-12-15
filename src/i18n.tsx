import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { bangla } from "./locales/bn";

type Locale = "en" | "bn";
type I18n = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: string | null) => string;
};
const I18nContext = createContext<I18n | null>(null);
const storageKey = "mahim-portfolio-language";

function initialLocale(): Locale {
  const query = new URLSearchParams(window.location.search).get("lang");
  if (query === "en" || query === "bn") return query;
  try {
    return localStorage.getItem(storageKey) === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const t = useCallback(
    (text: string | null) =>
      text ? (locale === "bn" ? (bangla[text] ?? text) : text) : "",
    [locale],
  );
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t("Mahim Khan — Full-stack Engineer & Applied AI");
    const description = t(
      "Mahim Khan’s portfolio: published Flutter apps, full-stack engineering, applied AI, and the systems behind them.",
    );
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", locale === "bn" ? "bn_BD" : "en_US");
    document
      .querySelector('meta[property="og:locale:alternate"]')
      ?.setAttribute("content", locale === "bn" ? "en_US" : "bn_BD");
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
    const url = new URL(window.location.href);
    // Keep explicitly shared language links consistent after using the switch.
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", locale);
      window.history.replaceState(window.history.state, "", url);
    }
    try {
      localStorage.setItem(storageKey, locale);
    } catch {
      /* Language switching still works when storage is blocked. */
    }
  }, [locale, t]);
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={t("Website language")}
    >
      <button
        lang="en"
        aria-label="Read in English"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <button
        lang="bn"
        aria-label="বাংলায় পড়ুন"
        aria-pressed={locale === "bn"}
        onClick={() => setLocale("bn")}
      >
        বাংলা
      </button>
    </div>
  );
}
