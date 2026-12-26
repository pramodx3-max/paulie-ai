export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.HF_TOKEN) {
    return new Response(JSON.stringify({ error: "Missing HF_TOKEN secret" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  const prompt = (body?.prompt || "").trim();
  if (!prompt) {
    return new Response(JSON.stringify({ error: "Prompt is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  const hfRes = await fetch(
    "https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ inputs: prompt })
    }
  );

  if (!hfRes.ok) {
    const errText = await hfRes.text();
    return new Response(JSON.stringify({ error: errText }), {
      status: hfRes.status,
      headers: { "Content-Type": "application/json" }
    });
  }

  const imageBuffer = await hfRes.arrayBuffer();
  return new Response(imageBuffer, {
    status: 200,
    headers: {
      "Content-Type": hfRes.headers.get("content-type") || "image/jpeg",
      "Cache-Control": "no-store"
    }
  });
}
