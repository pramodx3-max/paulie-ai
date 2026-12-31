import { useEffect, useState } from 'react';
import { translations, type LangCode } from './i18n';

const STORAGE_KEY = 'paulie_lang';
const LANG_EVENT = 'paulie:langchange';

export function setAppLanguage(lang: LangCode) {
  localStorage.setItem(STORAGE_KEY, lang);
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

  const setLang = (next: LangCode) => setAppLanguage(next);
  const t = (key: keyof (typeof translations)['en']) =>
    translations[lang]?.[key] ?? translations.en[key] ?? key;

  return { lang, setLang, t };
}
