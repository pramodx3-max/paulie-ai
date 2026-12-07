import type { Topic } from '../types';

const STOP = new Set(
  `a an the is are was were be been being do does did how what why when where who which whom that this these
   those of to in on for with about and or but if then than as at by from into it its i me my we our you your
   he she they them their there here can could should would will shall may might must not no yes please explain
   tell know more simple words work works`
    .split(/\s+/)
    .filter(Boolean)
);

export const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function queryTokens(q: string): string[] {
  const all = normalize(q).split(' ').filter(Boolean);
  const meaningful = all.filter((w) => !STOP.has(w));
  return meaningful.length ? meaningful : all;
}

const hayCache = new WeakMap<Topic, string>();

function haystack(t: Topic): string {
  let hay = hayCache.get(t);
  if (!hay) {
    hay = normalize(
      [t.t, t.c, t.k, t.a.join(' '), t.m.map((m) => `${m[0]} ${m[1]}`).join(' '), t.x].join(' ')
    );
    hayCache.set(t, hay);
  }
  return hay;
}

export function scoreTopic(t: Topic, query: string): number {
  const toks = queryTokens(query);
  const title = normalize(t.t);
  const keys = normalize(t.k);
  const hay = haystack(t);
  let score = 0;
  for (const w of toks) {
    if (title.includes(w)) score += 6;
    if (keys.includes(w)) score += 4;
    if (hay.includes(w)) score += 2;
  }
  const nq = normalize(query);
  if (title === nq) score += 25;
  else if (nq.length > 3 && title.includes(nq)) score += 10;
  return score;
}

export interface SearchHit {
  topic: Topic;
  score: number;
}

export function searchKB(kb: Topic[], query: string, threshold = 6): SearchHit[] {
  if (!query.trim()) return [];
  return kb
    .map((topic) => ({ topic, score: scoreTopic(topic, query) }))
    .filter((hit) => hit.score >= threshold)
    .sort((a, b) => b.score - a.score);
}

export function answerText(t: Topic): string {
  const lines = t.a.map((line, i) => `${i + 1}. ${line}`).join('\n');
  const more = t.m.map((m, i) => `${i + 1}. ${m[0]} — ${m[1]}`).join('\n');
  return `${t.t}\n\n${lines}\n\nKnow 3 More:\n${more}\n\n— PAULIE AI · Know 3 More. Even Offline.`;
}

export function aiLinks(query: string) {
  const q = encodeURIComponent(query);
  return [
    { name: 'ChatGPT', url: `https://chatgpt.com/?q=${q}`, note: 'opens with your question' },
    { name: 'Google Gemini', url: 'https://gemini.google.com/app', note: 'paste your question' },
    { name: 'Perplexity', url: `https://www.perplexity.ai/search?q=${q}`, note: 'opens with your question' }
  ];
}
