/**
 * PAULIE AI — Cloudflare Pages Function
 * POST /api/search  { query: string }  ->  { topic, source: 'gemini' }
 * GET  /api/search                     ->  { configured: boolean, model: string }
 *
 * The Gemini key lives only in the Pages project environment
 * (Settings -> Environment variables -> GEMINI_API_KEY). It is never sent to the browser.
 */

const DEFAULT_MODEL = 'gemini-2.0-flash';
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

function buildPrompt(query) {
  return `You are PAULIE AI. Answer the user's query with exactly three concise lines.

Rules:
- Line 1: a clear core definition.
- Line 2: how it works, or why it matters.
- Line 3: a practical or interview example.
- Each line must be one sentence, under 30 words, plain language, no preamble.
- Then exactly three "Know 3 More" insights: a short title and a one-sentence description each.
  They must be genuinely related and help the reader discover something new.
- Then "read_more": 80-140 words of deeper explanation with concrete detail.
- Never invent statistics, studies, quotes or citations. If something is uncertain, say so.
- For health or veterinary topics, keep it educational: no diagnosis, no medicine names, no dosages.

User query: "${query}"`;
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
    contents: [{ role: 'user', parts: [{ text: buildPrompt(query) }] }],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1024,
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
    parsed = JSON.parse(text);
  } catch {
    return json({ error: 'unparsable_answer', message: 'Gemini did not return valid JSON.' }, 502);
  }

  const lines = Array.isArray(parsed.answer_lines) ? parsed.answer_lines.filter(Boolean) : [];
  const more = Array.isArray(parsed.know_more) ? parsed.know_more.filter((m) => m && m.title) : [];

  if (lines.length !== 3 || more.length !== 3 || !parsed.read_more) {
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

  return json({ topic, source: 'gemini', model });
}
