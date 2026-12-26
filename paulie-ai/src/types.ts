export type Theme = 'dark' | 'light';

/** A single knowledge topic. Exactly 3 answer lines and 3 insights. */
export interface Topic {
  id: string;
  /** title */
  t: string;
  /** category */
  c: string;
  /** keywords, space separated */
  k: string;
  /** exactly three answer lines: definition / how it works / practical example */
  a: [string, string, string];
  /** exactly three insights: [title, description] */
  m: [[string, string], [string, string], [string, string]];
  /** expanded "Read More" explanation */
  x: string;
  /** optional real sources: [label, url] */
  s?: [string, string][];
  /** where the topic came from */
  origin?: 'curated' | 'gemini';
  /** epoch ms when it was fetched (Gemini results only) */
  ts?: number;
}

export interface SavedAnswer {
  id: string;
  title: string;
  cat: string;
  ts: number;
}

export interface HistoryEntry {
  id?: number;
  q: string;
  topicId: string | null;
  ts: number;
}

export interface Pin {
  id: string;
  ts: number;
}

export type RouteName =
  | 'home'
  | 'library'
  | 'saved'
  | 'history'
  | 'settings' | 'generate-image'
  | 'about'
  | 'topic';
