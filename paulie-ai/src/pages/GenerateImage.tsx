import { useState, useEffect } from "react";

const STYLES = ["Realistic photo", "Digital illustration", "Watercolor painting", "Minimalist vector", "Pencil sketch"];

export default function GenerateImage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState(STYLES[0]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateWith = (p: string, s: string) => {
    const trimmed = p.trim();
    if (!trimmed) return;
    setIsLoading(true);
    setImageUrl(null);
    const clean=p.replace(/^(an?\s+)?(image|picture|photo|drawing|illustration)\s+(of\s+)?(an?\s+)?/i,"").trim();const fullPrompt=`${clean}, ${s}`;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?model=flux&width=768&height=512&nologo=true&enhance=true&seed=${Date.now()}`;
    setImageUrl(url);
    setIsLoading(false);
  };

  useEffect(() => {
    const hash = window.location.hash || "";
    const queryPart = hash.split("?")[1];
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const urlPrompt = params.get("prompt");
      if (urlPrompt) {
        setPrompt(urlPrompt);
        generateWith(urlPrompt, style);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerate = () => generateWith(prompt, style);

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "24px 16px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "4px" }}>Generate Images</h1>
      <p style={{ color: "#666", fontSize: "14px", marginBottom: "16px" }}>
        Create visual art, illustrations, and concept graphics with Paulie AI
      </p>

      <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          placeholder="Describe the image you want (e.g. a sleek fountain pen)"
          style={{
            flex: 1,
            minWidth: "220px",
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "15px"
          }}
        />
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px" }}
        >
          {STYLES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </div>

      {imageUrl && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <img
            src={imageUrl}
            alt={prompt}
            style={{ maxWidth: "100%", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }}
          />
        </div>
      )}
    </div>
  );
}
