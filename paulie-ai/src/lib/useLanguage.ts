import { useState, useEffect } from "react";
import { LANGUAGES, TRANSLATIONS, LangCode } from "./i18n";

const LANG_EVENT = "paulie-lang-change";

function getSavedLang(): LangCode {
  const saved = localStorage.getItem("paulie_lang") as LangCode | null;
  return saved && LANGUAGES.some((l) => l.code === saved) ? saved : "en";
}

let currentLang: LangCode = typeof window !== "undefined" ? getSavedLang() : "en";

export function setAppLanguage(lang: LangCode, persist = true) {
  currentLang = lang;
  if (persist) {
    localStorage.setItem("paulie_lang", lang);
  }
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: lang }));
}

export function useLanguage() {
  const [lang, setLang] = useState<LangCode>(currentLang);

  useEffect(() => {
    const handler = (e: Event) => {
      setLang((e as CustomEvent<LangCode>).detail);
    };
    window.addEventListener(LANG_EVENT, handler);
    return () => window.removeEventListener(LANG_EVENT, handler);
  }, []);

  const t = (key: string) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;

  return { lang, t, setLanguage: setAppLanguage };
}
