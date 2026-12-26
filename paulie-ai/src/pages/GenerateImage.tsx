import { useState, useEffect, useRef } from "react";

const STYLES = ["Realistic photo", "Digital illustration", "Watercolor painting", "Minimalist vector", "Pencil sketch"];

export default function GenerateImage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState(STYLES[0]);
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      const size = 512;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, size, size);
        setSourceImage(canvas.toDataURL("image/jpeg", 0.85));
      }
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const clearSourceImage = () => {
    setSourceImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const generateWith = async (p: string, s: string, imgData?: string | null) => {
    const clean = p.replace(/^(an?\s+)?(image|picture|photo|drawing|illustration)\s+(of\s+)?(an?\s+)?/i, "").trim();
    if (!clean) return;
    setIsLoading(true);
    setError(null);
    setImageUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });

    try {
      const fullPrompt = `${clean}, ${s}`;
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: fullPrompt,
          image: imgData || undefined
        })
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      const blob = await res.blob();
      setImageUrl(URL.createObjectURL(blob));
    } catch (err: any) {
      setError(err?.message || "Failed to generate image");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const hash = window.location.hash || "";
    const queryPart = hash.split("?")[1];
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const urlPrompt = params.get("prompt");
      if (urlPrompt) {
        setPrompt(urlPrompt);
        generateWith(urlPrompt, style, null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerate = () => generateWith(prompt, style, sourceImage);

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "24px 16px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "4px" }}>Generate Images</h1>
      <p style={{ color: "#666", fontSize: "14px", marginBottom: "16px" }}>
        Create visual art from text or upload a photo to restyle it with Paulie AI
      </p>

      <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          placeholder={sourceImage ? "Describe how to restyle your photo..." : "Describe the image you want..."}
          style={{ flex: 1, minWidth: "220px", padding: "10px 14px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "15px" }}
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
          style={{ padding: "10px 18px", borderRadius: "8px", border: "none", background: "#2563eb", color: "#fff", fontWeight: 600, cursor: "pointer" }}
        >
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px", flexWrap: "wrap" }}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          id="source-image-upload"
          style={{ display: "none" }}
        />
        <label
          htmlFor="source-image-upload"
          style={{
            padding: "8px 14px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            background: "#f9fafb",
            color: "#374151",
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer"
          }}
        >
          {sourceImage ? "Change Photo" : "Upload Photo (Optional)"}
        </label>

        {sourceImage && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img
              src={sourceImage}
              alt="Uploaded reference"
              style={{ width: "44px", height: "44px", objectFit: "cover", borderRadius: "6px", border: "1px solid #d1d5db" }}
            />
            <button
              type="button"
              onClick={clearSourceImage}
              style={{ background: "none", border: "none", color: "#dc2626", fontSize: "13px", cursor: "pointer" }}
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {error && (
        <div style={{ marginTop: "12px", padding: "12px", borderRadius: "8px", background: "#fee2e2", color: "#991b1b", fontSize: "14px" }}>
          {error}
        </div>
      )}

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
