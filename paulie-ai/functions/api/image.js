export async function onRequestPost(context) {
  try {
    const body = await context.request.json().catch(() => ({}));
    const prompt = String(body.prompt || "").trim();

    if (!prompt) {
      return new Response(JSON.stringify({ error: "Missing prompt" }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }

    // Use a random seed so changing style or regenerating always yields a fresh image
    const seed = Math.floor(Math.random() * 1000000);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true&seed=${seed}`;

    const imgRes = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });

    if (!imgRes.ok) {
      return new Response(JSON.stringify({ error: `Image generation failed (${imgRes.status})` }), {
        status: 502,
        headers: { "content-type": "application/json" }
      });
    }

    const ct = imgRes.headers.get("content-type") || "image/jpeg";
    const buf = await imgRes.arrayBuffer();

    return new Response(buf, {
      status: 200,
      headers: {
        "content-type": ct,
        "cache-control": "no-store"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || "Image generation failed" }), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }
}
