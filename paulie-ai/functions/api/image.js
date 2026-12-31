export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawPrompt = (body.prompt || "").trim();
    const query = rawPrompt.split(",")[0].trim() || rawPrompt;

    if (!query) {
      return new Response(JSON.stringify({ error: "Missing prompt" }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }

    if (!env.SERPER_API_KEY) {
      return new Response(JSON.stringify({ error: "SERPER_API_KEY not configured" }), {
        status: 500,
        headers: { "content-type": "application/json" }
      });
    }

    const serperRes = await fetch("https://google.serper.dev/images", {
      method: "POST",
      headers: {
        "X-API-KEY": env.SERPER_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ q: query, num: 5 })
    });

    if (!serperRes.ok) {
      return new Response(JSON.stringify({ error: "Image search failed (" + serperRes.status + ")" }), {
        status: serperRes.status,
        headers: { "content-type": "application/json" }
      });
    }

    const data = await serperRes.json();
    const blocked = ["reuters", "gettyimages", "shutterstock", "alamy", "apnews", "istockphoto", "123rf", "depositphotos", "dreamstime"];
    const candidates = (data.images || [])
      .filter((img) => {
        const check = ((img.imageUrl || "") + " " + (img.source || "") + " " + (img.title || "")).toLowerCase();
        return !blocked.some((b) => check.includes(b));
      })
      .flatMap((img) => [img.imageUrl, img.thumbnailUrl])
      .filter(Boolean);

    for (const url of candidates) {
      try {
        const imgRes = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
        const ct = imgRes.headers.get("content-type") || "";
        if (imgRes.ok && ct.startsWith("image/")) {
          const buf = await imgRes.arrayBuffer();
          return new Response(buf, {
            status: 200,
            headers: {
              "content-type": ct,
              "cache-control": "public, max-age=3600"
            }
          });
        }
      } catch (_) {}
    }

    return new Response(JSON.stringify({ error: "No reachable image found" }), {
      status: 404,
      headers: { "content-type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message || "Image lookup failed" }), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }
}
