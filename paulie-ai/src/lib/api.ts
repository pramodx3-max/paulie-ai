import type { Topic } from '../types';

export type GeminiStatus = 'ok' | 'not_configured' | 'offline' | 'error';

export interface GeminiResult {
  status: GeminiStatus;
  topic?: Topic;
  message?: string;
}

/** Ask the Pages Function for a 3-line answer. Never called while offline. */
export async function fetchGeminiTopic(query: string, documentText = ""): Promise<GeminiResult> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { status: 'offline' };
  }
  try {
    const res = documentText
      ? await fetch('/api/search', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ query, documentText })
        })
      : await fetch('/api/search?q=' + encodeURIComponent(query));

    if (res.status === 501) {
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      return { status: 'not_configured', message: data.message };
    }
    if (!res.ok) {
      const errData = await res.json().catch(() => ({})); return { status: 'error', message: errData.message || `Request failed (${res.status})` };
    }

    const data = (await res.json()) as { topic?: Topic };
    if (!data?.topic || !Array.isArray(data.topic.a) || data.topic.a.length !== 3) {
      return { status: 'error', message: 'Malformed response from the answer service' };
    }
    return { status: 'ok', topic: data.topic };
  } catch (err) {
    return { status: 'error', message: (err as Error).message };
  }
}

export interface GeminiHealth {
  configured: boolean;
  model?: string;
}

/** Used by Settings to show whether GEMINI_API_KEY is set on the Pages project. */
export async function checkGemini(): Promise<GeminiHealth> {
  try {
    const res = await fetch('/api/search', { method: 'GET' });
    if (!res.ok) return { configured: false };
    const data = (await res.json()) as GeminiHealth;
    return { configured: Boolean(data.configured), model: data.model };
  } catch {
    return { configured: false };
  }
}
