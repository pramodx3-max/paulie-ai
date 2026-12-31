import { useState, useEffect } from "react";
import { LANGUAGES, LangCode } from "../lib/i18n";

export default function LanguageSwitcher({ inline = false }: { inline?: boolean }) {
  const [lang, setLang] = useState<LangCode>(() => {
    const saved = localStorage.getItem("paulie_lang") as LangCode | null;
    return saved && LANGUAGES.some((l) => l.code === saved) ? saved : "en";
  });

  useEffect(() => {
    localStorage.setItem("paulie_lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <select
      aria-label="Language"
      value={lang}
      onChange={(e) => setLang(e.target.value as LangCode)}
      style={{
        ...(inline ? {} : { position: "fixed", top: "12px", right: "12px", zIndex: 9999 }),
        padding: "6px 10px",
        borderRadius: "999px",
        border: "1px solid rgba(128,128,128,0.3)",
        background: "rgba(255,255,255,0.92)",
        color: "#111",
        fontSize: "13px",
        fontWeight: 600,
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
        backdropFilter: "blur(6px)"
      }}
    >
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.code.toUpperCase()} — {l.label}
        </option>
      ))}
    </select>
  );
}
