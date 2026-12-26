import { useState } from "react";

const STYLES = ["Photorealistic", "Digital Art", "Anime", "3D Render", "Watercolor"];

export default function GenerateImage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Photorealistic");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setImageUrl(null);
    const fullPrompt = `${prompt.trim()}, ${style}`;
    // Free instant image endpoint (no API key needed)
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?width=768&height=512&nologo=true&seed=${Date.now()}`;
    setImageUrl(url);
    setIsLoading(false);
  };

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
          placeholder='Describe what you want to generate (e.g., "A loyal golden retriever reading a book")...'
          style={{
            flex: 1,
            minWidth: "240px",
            padding: "12px 14px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            fontSize: "14px",
          }}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          style={{
            padding: "12px 18px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            background: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {isLoading ? "Generating..." : "✨ Generate Image"}
        </button>
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
        {STYLES.map((s) => (
          <button
            key={s}
            onClick={() => setStyle(s)}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: style === s ? "1px solid #111" : "1px solid #e0e0e0",
              background: style === s ? "#f5f5f5" : "#fff",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {imageUrl && !isLoading && (
        <div style={{ border: "1px solid #eee", borderRadius: "12px", overflow: "hidden", background: "#fff" }}>
          <div style={{ padding: "16px", borderBottom: "1px solid #f0f0f0" }}>
            <p style={{ fontStyle: "italic", color: "#333", fontSize: "14px", margin: 0 }}>"{prompt}"</p>
          </div>
          <div style={{ padding: "16px", textAlign: "center" }}>
            <img
              src={imageUrl}
              alt={prompt}
              style={{ maxWidth: "100%", borderRadius: "10px", display: "block", margin: "0 auto" }}
            />
          </div>
          <div style={{ display: "flex", gap: "10px", padding: "12px 16px", borderTop: "1px solid #f0f0f0", flexWrap: "wrap" }}>
            <a
              href={imageUrl}
              download="paulie-ai-image.png"
              style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: "8px", textDecoration: "none", color: "#111", fontSize: "13px" }}
            >
              Download
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(prompt)}
              style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: "8px", background: "#fff", fontSize: "13px", cursor: "pointer" }}
            >
              Copy Prompt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
