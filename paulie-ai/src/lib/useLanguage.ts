import { useEffect, useState } from 'react';
import { TRANSLATIONS, type LangCode } from './i18n';

const STORAGE_KEY = 'paulie_lang';
const LANG_EVENT = 'paulie:langchange';

export function setAppLanguage(lang: LangCode, persist = true) {
  if (persist) {
    localStorage.setItem(STORAGE_KEY, lang);
  }
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: lang }));
}

export function useLanguage() {
  const [lang, setLangState] = useState<LangCode>(() => {
    return (localStorage.getItem(STORAGE_KEY) as LangCode) || 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    const onLangChange = (e: Event) => {
      const next = (e as CustomEvent<LangCode>).detail;
      if (next) setLangState(next);
    };
    window.addEventListener(LANG_EVENT, onLangChange);
    return () => window.removeEventListener(LANG_EVENT, onLangChange);
  }, [lang]);

  const setLang = (next: LangCode, persist = true) => setAppLanguage(next, persist);
  const t = (key: keyof (typeof TRANSLATIONS)['en']) =>
    TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;

  return { lang, setLang, setLanguage: setLang, t };
}
