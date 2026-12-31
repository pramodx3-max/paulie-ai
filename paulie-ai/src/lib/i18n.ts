export type LangCode = "en" | "de" | "fr" | "it" | "pt" | "es" | "da" | "ja" | "ko" | "th";

export const LANGUAGES: { code: LangCode; label: string; wiki: string; hl: string; gl: string }[] = [
  { code: "en", label: "English", wiki: "en", hl: "en", gl: "us" },
  { code: "de", label: "Deutsch", wiki: "de", hl: "de", gl: "de" },
  { code: "fr", label: "Français", wiki: "fr", hl: "fr", gl: "fr" },
  { code: "it", label: "Italiano", wiki: "it", hl: "it", gl: "it" },
  { code: "pt", label: "Português", wiki: "pt", hl: "pt", gl: "br" },
  { code: "es", label: "Español", wiki: "es", hl: "es", gl: "es" },
  { code: "da", label: "Dansk", wiki: "da", hl: "da", gl: "dk" },
  { code: "ja", label: "日本語", wiki: "ja", hl: "ja", gl: "jp" },
  { code: "ko", label: "한국어", wiki: "ko", hl: "ko", gl: "kr" },
  { code: "th", label: "ไทย", wiki: "th", hl: "th", gl: "th" }
];

export const TRANSLATIONS: Record<LangCode, Record<string, string>> = {
  en: {
    searchPlaceholder: "Ask anything...",
    searchButton: "Search",
    searching: "Searching...",
    know3More: "Know 3 More",
    recentSearches: "Recent Searches",
    offlineReady: "Offline Ready",
    generateImage: "Generate Images",
    settings: "Settings"
  },
  de: {
    searchPlaceholder: "Frag irgendetwas...",
    searchButton: "Suchen",
    searching: "Suche läuft...",
    know3More: "3 weitere Fakten",
    recentSearches: "Letzte Suchen",
    offlineReady: "Offline bereit",
    generateImage: "Bilder erstellen",
    settings: "Einstellungen"
  },
  fr: {
    searchPlaceholder: "Posez une question...",
    searchButton: "Rechercher",
    searching: "Recherche...",
    know3More: "3 infos en plus",
    recentSearches: "Recherches récentes",
    offlineReady: "Prêt hors ligne",
    generateImage: "Générer des images",
    settings: "Paramètres"
  },
  it: {
    searchPlaceholder: "Chiedi qualsiasi cosa...",
    searchButton: "Cerca",
    searching: "Ricerca in corso...",
    know3More: "Scopri altri 3",
    recentSearches: "Ricerche recenti",
    offlineReady: "Pronto offline",
    generateImage: "Genera immagini",
    settings: "Impostazioni"
  },
  pt: {
    searchPlaceholder: "Pergunte qualquer coisa...",
    searchButton: "Pesquisar",
    searching: "Pesquisando...",
    know3More: "Saiba mais 3",
    recentSearches: "Pesquisas recentes",
    offlineReady: "Pronto offline",
    generateImage: "Gerar imagens",
    settings: "Configurações"
  },
  es: {
    searchPlaceholder: "Pregunta lo que quieras...",
    searchButton: "Buscar",
    searching: "Buscando...",
    know3More: "Saber 3 más",
    recentSearches: "Búsquedas recientes",
    offlineReady: "Listo sin conexión",
    generateImage: "Generar imágenes",
    settings: "Configuración"
  },
  da: {
    searchPlaceholder: "Spørg om hvad som helst...",
    searchButton: "Søg",
    searching: "Søger...",
    know3More: "Lær 3 mere",
    recentSearches: "Seneste søgninger",
    offlineReady: "Klar offline",
    generateImage: "Generer billeder",
    settings: "Indstillinger"
  },
  ja: {
    searchPlaceholder: "何でも聞いてください...",
    searchButton: "検索",
    searching: "検索中...",
    know3More: "さらに3つ知る",
    recentSearches: "最近の検索",
    offlineReady: "オフライン対応",
    generateImage: "画像を生成",
    settings: "設定"
  },
  ko: {
    searchPlaceholder: "무엇이든 물어보세요...",
    searchButton: "검색",
    searching: "검색 중...",
    know3More: "3가지 더 알아보기",
    recentSearches: "최근 검색",
    offlineReady: "오프라인 준비 완료",
    generateImage: "이미지 생성",
    settings: "설정"
  },
  th: {
    searchPlaceholder: "ถามอะไรก็ได้...",
    searchButton: "ค้นหา",
    searching: "กำลังค้นหา...",
    know3More: "รู้อีก 3 อย่าง",
    recentSearches: "การค้นหาล่าสุด",
    offlineReady: "พร้อมใช้งานออฟไลน์",
    generateImage: "สร้างรูปภาพ",
    settings: "การตั้งค่า"
  }
};
