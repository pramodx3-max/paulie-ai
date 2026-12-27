export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.AI) {
    return new Response(
      JSON.stringify({ error: "Workers AI binding (AI) is not configured yet in Cloudflare Pages." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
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
  const imageBase64 = body?.image || null;

  if (!prompt) {
    return new Response(JSON.stringify({ error: "Prompt is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    // Mode 1: Image-to-Image via FLUX.2 [klein] 4B (requires multipart FormData)
    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      const binaryString = atob(cleanBase64);
      const imageBytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        imageBytes[i] = binaryString.charCodeAt(i);
      }

      const form = new FormData();
      form.append("prompt", prompt);
      form.append("width", "512");
      form.append("height", "512");
      form.append("input_image_0", new Blob([imageBytes], { type: "image/jpeg" }), "input.jpg");

      const formResponse = new Response(form);
      const result = await env.AI.run("@cf/black-forest-labs/flux-2-klein-4b", {
        multipart: {
          body: formResponse.body,
          contentType: formResponse.headers.get("content-type")
        }
      });

      if (result && result.image) {
        const outStr = atob(result.image);
        const outBytes = new Uint8Array(outStr.length);
        for (let i = 0; i < outStr.length; i++) {
          outBytes[i] = outStr.charCodeAt(i);
        }
        return new Response(outBytes, {
          status: 200,
          headers: { "Content-Type": "image/jpeg", "Cache-Control": "no-store" }
        });
      }

      return new Response(result, {
        status: 200,
        headers: { "Content-Type": "image/jpeg", "Cache-Control": "no-store" }
      });
    }

    // Mode 2: Text-to-Image (default)
    const result = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", {
      prompt
    });

    if (result && result.image) {
      const binaryString = atob(result.image);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      return new Response(bytes, {
        status: 200,
        headers: { "Content-Type": "image/jpeg", "Cache-Control": "no-store" }
      });
    }

    return new Response(result, {
      status: 200,
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "no-store" }
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err?.message || "Image generation failed" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
