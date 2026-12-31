import { useState, useRef, useEffect } from "react";
import { LANGUAGES, LangCode } from "../lib/i18n";
import { useLanguage } from "../lib/useLanguage";

export default function LanguageSwitcher({ inline = false }: { inline?: boolean }) {
  const { lang, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [savedLang, setSavedLang] = useState<LangCode>(() => {
    const saved = localStorage.getItem("paulie_lang") as LangCode | null;
    return saved && LANGUAGES.some((l) => l.code === saved) ? saved : "en";
  });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setLanguage(savedLang, false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [savedLang, setLanguage]);

  const activeObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <div
      ref={ref}
      style={{
        ...(inline
          ? { position: "relative", display: "inline-block" }
          : { position: "fixed", top: "12px", right: "12px", zIndex: 9999 }),
      }}
      onMouseLeave={() => {
        if (open) {
          setLanguage(savedLang, false);
        }
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          padding: "6px 12px",
          borderRadius: "999px",
          border: "1px solid rgba(128,128,128,0.3)",
          background: "rgba(255,255,255,0.94)",
          color: "#111",
          fontSize: "13px",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          backdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span>{activeObj.code.toUpperCase()}</span>
        <span style={{ fontSize: "10px", opacity: 0.7 }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            marginTop: "6px",
            minWidth: "150px",
            borderRadius: "12px",
            border: "1px solid rgba(128,128,128,0.25)",
            background: "rgba(255,255,255,0.98)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
            overflow: "hidden",
            zIndex: 10000,
          }}
        >
          {LANGUAGES.map((l) => {
            const isSelected = l.code === savedLang;
            return (
              <button
                key={l.code}
                type="button"
                onMouseEnter={() => setLanguage(l.code, false)}
                onClick={() => {
                  setSavedLang(l.code);
                  setLanguage(l.code, true);
                  setOpen(false);
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "9px 14px",
                  border: "none",
                  background: isSelected ? "rgba(0,0,0,0.06)" : "transparent",
                  color: "#111",
                  fontSize: "13px",
                  fontWeight: isSelected ? 700 : 500,
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{l.label}</span>
                <span style={{ fontSize: "11px", opacity: 0.6 }}>{l.code.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
