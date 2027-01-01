
function extractYouTubeId(text) {
  const m = String(text || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
  return m ? m[1] : null;
}

async function fetchYouTubeTranscript(videoId) {
  try {
    const pageRes = await fetch("https://www.youtube.com/watch?v=" + videoId, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PaulieAI/1.0)" }
    });
    const html = await pageRes.text();
    const captionMatch = html.match(/"captionTracks":(\[.*?\])/);
    if (!captionMatch) return "";
    const tracks = JSON.parse(captionMatch[1]);
    const track = tracks.find(t => t.languageCode === "en") || tracks[0];
    if (!track || !track.baseUrl) return "";
    const xmlRes = await fetch(track.baseUrl);
    const xml = await xmlRes.text();
    return xml
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 60000);
  } catch {
    return "";
  }
}


/* Paulie AI Smart Output Mode */
function detectOutputMode(query = "") {
  const q = String(query || "").toLowerCase();
  if (/\b(word\s*doc|docx|document|report|essay|proposal|resume|cv|letter|full\s*format|complete\s*format)\b/.test(q)) {
    return "document";
  }
  if (/\b(graph|chart|plot|bar\s*chart|line\s*chart|pie\s*chart|histogram|diagram|flowchart|pictorial|graphical|visual)\b/.test(q)) {
    return "visual";
  }
  return "summary";
}

function buildSmartSystemInstruction(query) {
  const mode = detectOutputMode(query);
  if (mode === "document") {
    return "You are Paulie AI. The user requested a complete document. Do NOT limit your answer to 3 lines. Provide the FULL, complete, publication-ready document in clean Markdown with headings (#, ##), bold labels, bullet points, and tables where appropriate. Never truncate or use placeholders.";
  }
  if (mode === "visual") {
    return "You are Paulie AI. The user requested a graph, chart, diagram, or pictorial visual. Do NOT limit your answer to 3 lines. Return: 1) A clean, valid, responsive inline <svg viewBox=\"0 0 600 360\" xmlns=\"http://www.w3.org/2000/svg\">...</svg> graphic with labeled axes, legend, clear colors, and readable text. 2) A Markdown data table showing the underlying numbers or structure. 3) A short explanation below the chart.";
  }
  return "You are Paulie AI (\"Know 3 More. Even Offline.\"). Give a crisp 3-line answer followed by 3 key extra insights.";
}
/* End Paulie AI Smart Output Mode */

/**
 * PAULIE AI — Cloudflare Pages Function
 * POST /api/search  { query: string }  ->  { topic, source: 'gemini' }
 * GET  /api/search                     ->  { configured: boolean, model: string }
 *
 * The Gemini key lives only in the Pages project environment
 * (Settings -> Environment variables -> GEMINI_API_KEY). It is never sent to the browser.
 */

const DEFAULT_MODEL = 'gemini-2.5-flash-lite';
const MAX_QUERY = 300;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  });

const slug = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'topic';


async function getWeatherContext(query) {
  const lower = query.toLowerCase();
  if (!/(weather|temperature|temp|forecast|rain|climate|hot|cold|degrees|report)/.test(lower)) return "";
  const match = query.match(/\b(?:in|at|for|of)\s+([a-zA-Z\s]{2,40})/i);
  const place = (match ? match[1] : query)
    .replace(/\b(weather|temperature|temperatures|temp|forecast|forecasterd|report|reports|live|current|conditions|today|tomorrow|now|next|three|3|days|in|at|for|of|the)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!place) return "";
  try {
    const geo = await (await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&format=json&name=" + encodeURIComponent(place))).json();
    const loc = geo?.results?.[0];
    if (!loc) return "";
    const w = await (await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + loc.latitude + "&longitude=" + loc.longitude + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3")).json();
    const cur = w?.current ? ("Current: " + w.current.temperature_2m + "C, Humidity " + w.current.relative_humidity_2m + "%, Wind " + w.current.wind_speed_10m + " km/h\n") : "";
    const lines = (w?.daily?.time || []).map((d, i) => d + ": High " + w.daily.temperature_2m_max[i] + "C, Low " + w.daily.temperature_2m_min[i] + "C, Rain " + (w.daily.precipitation_probability_max?.[i] ?? 0) + "%");
    return "\nLIVE WEATHER DATA for " + loc.name + ", " + (loc.country || "") + " (use ONLY these exact numbers, do not invent temperatures):\n" + cur + lines.join("\n") + "\n";
  } catch { return ""; }
}

async function getLiveContext(query, env) {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  
  if (typeof mode !== "undefined" && mode === "elaborate" || (typeof body !== "undefined" && body && body.mode === "elaborate")) {
    const queryText = (typeof q !== "undefined" ? q : (typeof body !== "undefined" && body && body.q) || "");
    const geminiKey = env.GEMINI_API_KEY;
    const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const prompt = "Provide a clear, thorough, well-structured explanation about: \"" + queryText + "\". Do NOT restrict yourself to 3 lines. Write 2 to 4 short, readable paragraphs covering how it works, why it matters, concrete examples, and key nuances. Use plain text with blank lines between paragraphs (no markdown headings).";
    const gRes = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + geminiKey, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 700,
      thinkingConfig: { thinkingBudget: 0 } }
      })
    });
    const gData = await gRes.json();
    const elaboration = (gData?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
    return new Response(JSON.stringify({ elaboration, summary: elaboration, answer: elaboration }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  let serperBlock = "";
  if (env && env.SERPER_API_KEY) {
    try {
      const r = await fetch("https://google.serper.dev/search", {
        signal: AbortSignal.timeout(1200),
        method: "POST",
        headers: {
          "X-API-KEY": env.SERPER_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ q: query, num: 6 })
      });
      if (r.ok) {
        const d = await r.json();
        const parts = [];
        if (d.answerBox && (d.answerBox.answer || d.answerBox.snippet)) {
          parts.push("AnswerBox: " + (d.answerBox.answer || d.answerBox.snippet));
        }
        if (Array.isArray(d.organic)) {
          for (const item of d.organic.slice(0, 6)) {
            parts.push(`- ${item.title}: ${item.snippet || ""} (${item.date || "live"})`);
          }
        }
        if (parts.length) {
          serperBlock = `TODAY IS ${today}. Use ONLY these live Google Search results for current facts, fixtures, scores, news, and prices:\n` + parts.join("\n") + "\n\n";
        }
      }
    } catch (_) {}
  }
  const weather = await getWeatherContext(query);
  if (weather) return weather;

  const chunks = [];
  if (serperBlock) chunks.push(serperBlock);
  const encoded = encodeURIComponent(query.trim());

  // 1. DuckDuckGo Instant Answer API (free, no key)
  try {
    const ddgRes = serperBlock ? null : await fetch("https://api.duckduckgo.com/?format=json&no_html=1&skip_disambig=1&q=" + encoded, { signal: AbortSignal.timeout(900) });
    if (ddgRes && ddgRes.ok) {
      const ddg = await ddgRes.json();
      if (ddg.AbstractText) {
        chunks.push("DuckDuckGo Summary (" + (ddg.AbstractSource || "web") + "): " + ddg.AbstractText);
      } else if (ddg.Answer) {
        chunks.push("DuckDuckGo Answer: " + ddg.Answer);
      } else if (Array.isArray(ddg.RelatedTopics) && ddg.RelatedTopics[0]?.Text) {
        chunks.push("DuckDuckGo Info: " + ddg.RelatedTopics[0].Text);
      }
    }
  } catch {}

  // 2. Wikipedia REST Summary API (free, no key)
  try {
    const wikiTitle = encodeURIComponent(query.trim().replace(/\s+/g, "_"));
    const wRes = serperBlock ? null : await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + wikiTitle, {
      headers: {
      signal: AbortSignal.timeout(900), "User-Agent": "PaulieAI/1.0 (https://paulie-ai.pages.dev)" }
    });
    if (wRes && wRes.ok) {
      const w = await wRes.json();
      if (w.extract && w.type !== "disambiguation") {
        chunks.push("Wikipedia (" + w.title + "): " + w.extract);
      }
    }
  } catch {}

  if (!chunks.length) return "";
  return "\nLIVE SEARCH CONTEXT (use these facts directly to answer the query; do not invent details):\n" + chunks.join("\n") + "\n";
}

const LANG_NAMES = {
  en: "English",
  de: "German",
  fr: "French",
  it: "Italian",
  pt: "Portuguese",
  es: "Spanish",
  da: "Danish",
  ja: "Japanese",
  ko: "Korean",
  th: "Thai"
};

async function geocodePlace(place) {
  const q = String(place || "").trim();
  if (!q) return null;
  try {
    const res = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?count=1&format=json&name=" + encodeURIComponent(q),
      { signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data && data.results && data.results[0] ? data.results[0] : null;
  } catch {
    return null;
  }
}

async function fetchLiveGeoContext(query) {
  const q = String(query || "").trim();
  if (!q) return "";
  const parts = [];

  // 1. Live distance / route queries
  const distMatch = q.match(/(?:distance|how far|drive|route|travel)\s+(?:from|between)\s+(.+?)\s+(?:to|and)\s+([^?.!]+)/i);
  if (distMatch) {
    const [a, b] = await Promise.all([geocodePlace(distMatch[1]), geocodePlace(distMatch[2])]);
    if (a && b) {
      let gotRoute = false;
      try {
        const r = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${a.longitude},${a.latitude};${b.longitude},${b.latitude}?overview=false`,
          { headers: { "User-Agent": "PaulieAI/1.0" }, signal: AbortSignal.timeout(5000) }
        );
        if (r.ok) {
          const rd = await r.json();
          const route = rd && rd.routes && rd.routes[0];
          if (route) {
            gotRoute = true;
            const km = (route.distance / 1000).toFixed(1);
            const mi = (route.distance / 1609.344).toFixed(1);
            const hrs = Math.floor(route.duration / 3600);
            const mins = Math.round((route.duration % 3600) / 60);
            parts.push(`LIVE ROUTE DATA (exact OSRM): Driving distance from ${a.name} (${a.admin1 || a.country || ""}) to ${b.name} (${b.admin1 || b.country || ""}) is ${km} km (${mi} miles), est. driving time ${hrs}h ${mins}m.`);
          }
        } else {
          parts.push(`LIVE ROUTE NOTE: OSRM returned HTTP ${r.status}.`);
        }
      } catch (e) {
        parts.push(`LIVE ROUTE NOTE: OSRM unavailable (${e?.message || "timeout"}).`);
      }

      if (!gotRoute) {
        const toRad = (d) => (d * Math.PI) / 180;
        const R = 6371;
        const dLat = toRad(b.latitude - a.latitude);
        const dLon = toRad(b.longitude - a.longitude);
        const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
        const airKm = (R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))).toFixed(1);
        const airMi = (Number(airKm) * 0.621371).toFixed(1);
        parts.push(`LIVE ROUTE DATA (exact straight-line from Open-Meteo coords): ${a.name} to ${b.name} straight-line distance is ${airKm} km (${airMi} miles).`);
      }
    }
  }

  // 2. Universal live time for any city or suburb worldwide
  const timeMatch = q.match(/(?:current|local|exact|live|what)?\s*time\s+(?:in|at|for)\s+([^?.!]+)|^([a-zA-Z\s,.-]+?)\s+time$/i);
  if (timeMatch) {
    const place = (timeMatch[1] || timeMatch[2] || "").replace(/\b(now|today|please|right now)\b/gi, "").trim();
    if (place && place.length >= 2) {
      const geo = await geocodePlace(place);
      if (geo && geo.timezone) {
        const formatted = new Date().toLocaleString("en-US", {
          timeZone: geo.timezone,
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZoneName: "short",
        });
        parts.push(`EXACT LIVE LOCAL TIME (copy verbatim, do NOT recalculate): ${geo.name}, ${geo.admin1 ? geo.admin1 + ", " : ""}${geo.country || ""} (${geo.timezone}) is currently ${formatted}.`);
      }
    }
  }

  return parts.length ? "\n" + parts.join("\n") + "\n" : "";
}

function buildPrompt(query, extraContext = "", lang = "en") {
  const langName = LANG_NAMES[lang] || "English";
  const langInstruction = lang !== "en" ? `\nIMPORTANT: Respond completely in ${langName}.\n` : "";
  const __smartInstruction = buildSmartSystemInstruction(typeof query !== "undefined" ? query : "");

  const todayStr = new Date().toISOString().slice(0, 10);
  const nowUtc = new Date().toISOString();
  const chicagoTime = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
  return langInstruction + `TODAY IS ${todayStr}.
You are Paulie AI, a fast reasoning search engine covering news, current affairs, finance, sports, movies, tech, and general knowledge.

Before filling the JSON, THINK step by step silently:
1. Identify the DOMAIN (news, current affairs, finance/markets, sports, movies/entertainment, tech, history, etc.).
2. Identify the TEMPORAL INTENT of the query:
   - PAST ("who won", "last", "history", "released", "earnings last quarter"): return verified historical/completed facts with exact dates.
   - PRESENT ("current", "latest", "today", "now", "price", "rate", "in theatres", "standings"): return the latest confirmed status as of ${todayStr}.
   - FUTURE ("next", "upcoming", "schedule", "release date", "when is", "forecast"): return ONLY events strictly AFTER ${todayStr}.
3. Audit every snippet date against ${todayStr}:
   - Treat undated dates (e.g., "3 October") as ${todayStr.slice(0, 4)} unless a later year is explicitly stated.
   - For finance, news, and current affairs, ignore stale headlines when newer facts apply, and never present past figures or completed events as current or upcoming.
   - If no future event is confirmed yet, say so clearly and briefly summarize the most recent completed event instead.

` + (typeof detectOutputMode === "function" && detectOutputMode(query) === "document"
? `Output rules (FULL DOCUMENT MODE):
- Return valid JSON matching the schema: title, category, answer_lines (3 crisp executive summary lines), know_more (3 key section takeaways), read_more (the COMPLETE, full-length, publication-ready document in clean Markdown with # headings, ## subheadings, bullet lists, tables, and full paragraphs—do NOT truncate or compress to 1 paragraph).`
: typeof detectOutputMode === "function" && detectOutputMode(query) === "visual"
? `Output rules (VISUAL / GRAPH MODE):
- Return valid JSON matching the schema: title, category, answer_lines (3 crisp insights from the chart/diagram), know_more (3 key data points or takeaways), read_more (a clean, valid inline <svg viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg">...</svg> chart or diagram with labeled axes, legend, and readable text, followed by a Markdown data table and short explanation).`
: `Output rules:
- Give a direct, precise 3-line answer immediately. No textbook filler or generic definitions.
- LIVE CLOCK: Current UTC time is ${nowUtc}. Current Chicago time is ${chicagoTime}. When asked for the current time in Chicago or any other city/country, ALWAYS state the exact current time, date, and time zone computed from this UTC timestamp—do NOT give generic CST/CDT descriptions.
- If EXACT LIVE LOCAL TIME or LIVE ROUTE DATA is provided below, copy those exact numbers, times, dates, distances, and durations verbatim in the first answer_lines—do NOT approximate or recalculate.
- If LIVE WEATHER DATA is provided below, put Day 1, Day 2, and Day 3 forecasts directly in the 3 answer_lines using exact numbers.
- Return valid JSON matching the schema: title, category, answer_lines (exactly 3 crisp factual lines), know_more (3 short follow-up facts), read_more (1 short paragraph).`) + extraContext + `
` + (typeof documentText === "string" && documentText.trim()
  ? `\n\nUPLOADED DOCUMENT MODE (Skim / Improve / Proofread):
- The user attached a document below. Follow their exact instruction (skim, summarize, rewrite, improve, or correct mistakes).
- Put 3 key findings or changes in answer_lines.
- Put 3 quick tips or error categories in know_more.
- Put the COMPLETE corrected/improved document (or full detailed summary) in read_more without truncating.
\nUPLOADED DOCUMENT:\n"""\n${documentText.slice(0, 28000)}\n"""\n`
  : "") + `\n` + "\n  // FULL_ANSWER_OVERRIDE\n  const __fullModeNote = \"\\n\\nCRITICAL OUTPUT RULE: Never restrict the full response to 3 lines. Put a quick 3-bullet TL;DR in answer_lines ONLY as a header preview, and put the COMPLETE, detailed, untruncated answer (full summary, document, rewrite, or explanation) in read_more.\";\n" + `User query: "${query}"`;
}

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    category: { type: 'STRING' },
    answer_lines: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      minItems: 3,
      maxItems: 3
    },
    know_more: {
      type: 'ARRAY',
      minItems: 3,
      maxItems: 3,
      items: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING' },
          description: { type: 'STRING' }
        },
        required: ['title', 'description']
      }
    },
    read_more: { type: 'STRING' }
  },
  required: ['title', 'category', 'answer_lines', 'know_more', 'read_more']
};

export async function onRequestGet(context) {
  return json({
    configured: Boolean(context.env && context.env.GEMINI_API_KEY),
    model: (context.env && context.env.GEMINI_MODEL) || DEFAULT_MODEL
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_json', message: 'Request body must be JSON.' }, 400);
  }

  const query = String(body?.query ?? '').trim().slice(0, MAX_QUERY);
  if (!query) {
    return json({ error: 'missing_query', message: 'A non-empty "query" is required.' }, 400);
  }

  if (!env?.GEMINI_API_KEY) {
    return json(
      {
        error: 'not_configured',
        message:
          'GEMINI_API_KEY is not set on this Pages project. Add it in Settings → Environment variables, then redeploy.'
      },
      501
    );
  }

  const model = env.GEMINI_MODEL || DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: buildPrompt(query, ((await fetchLiveGeoContext(query)) + (await getLiveContext(query, env))), ((typeof body !== "undefined" && body?.lang) || new URL(context.request.url).searchParams.get("lang") || "en").toLowerCase()) }] }],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1200,
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA
    },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' }
    ]
  };

  let upstream;
  try {
    upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-goog-api-key': env.GEMINI_API_KEY
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    return json({ error: 'upstream_unreachable', message: String(err) }, 502);
  }

  if (!upstream.ok && (upstream.status === 503 || upstream.status === 429)) {
    await new Promise((r) => setTimeout(r, 250));
    try {
      upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY
        },
        body: JSON.stringify(payload)
      });
    } catch (_) {}
  }

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => '');
    const status = upstream.status === 429 ? 429 : 502;
    return json(
      {
        error: 'gemini_error',
        message:
          upstream.status === 429
            ? 'Gemini rate limit reached. Try again in a moment.'
            : `Gemini returned ${upstream.status}.`,
        detail: detail.slice(0, 400)
      },
      status
    );
  }

  let data;
  try {
    data = await upstream.json();
  } catch {
    return json({ error: 'bad_upstream_json', message: 'Gemini returned unreadable data.' }, 502);
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    const blocked = data?.promptFeedback?.blockReason;
    return json(
      {
        error: 'empty_response',
        message: blocked ? `Request blocked by safety settings (${blocked}).` : 'Gemini returned no content.'
      },
      502
    );
  }

  let parsed;
  try {
    const cleaned = text.replace(/^```(?:json)?s*/i, "").replace(/s*```$/, "").trim(); const start = cleaned.indexOf("{"); const end = cleaned.lastIndexOf("}"); parsed = JSON.parse(start !== -1 && end !== -1 ? cleaned.slice(start, end + 1) : cleaned);
  } catch {
    return json({ error: 'unparsable_answer', message: 'Gemini did not return valid JSON.', raw: text.slice(0, 500) }, 502);
  }

  const lines = Array.isArray(parsed.answer_lines) ? parsed.answer_lines.filter(Boolean) : [];
  const more = Array.isArray(parsed.know_more) ? parsed.know_more.filter((m) => m && m.title) : [];

  if (lines.length < 1 || more.length < 1 || !parsed.read_more) {
    return json(
      { error: 'invalid_shape', message: 'Gemini did not return exactly 3 lines and 3 insights.' },
      502
    );
  }

  const topic = {
    id: `gemini-${slug(query)}`,
    t: String(parsed.title || query).slice(0, 120),
    c: String(parsed.category || 'General').slice(0, 60),
    k: query.toLowerCase(),
    a: lines.slice(0, 3).map((line) => String(line).trim()),
    m: more.slice(0, 3).map((item) => [String(item.title).trim(), String(item.description || '').trim()]),
    x: String(parsed.read_more).trim(),
    origin: 'gemini',
    ts: Date.now()
  };

  const res = json({ topic, source: 'gemini', model });
  res.headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  return res;
}
