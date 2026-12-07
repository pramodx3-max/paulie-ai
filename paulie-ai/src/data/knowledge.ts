import type { Topic } from '../types';
import { STARTER_TOPICS } from './starterTopics';
// Optional extended pack (100 extra curated topics) kept in the repo.
import { TOPICS as EXT_A } from '../../knowledge-a.js';
import { TOPICS as EXT_B } from '../../knowledge-b.js';

/** Seeded into IndexedDB on first load. */
export const SEED_TOPICS: Topic[] = STARTER_TOPICS;

/** Available on demand from Settings → Offline knowledge. */
export const EXTENDED_TOPICS: Topic[] = [
  ...(EXT_A as unknown as Topic[]),
  ...(EXT_B as unknown as Topic[])
];

export const CATEGORIES: string[] = [...new Set(SEED_TOPICS.map((t) => t.c))];

export const POPULAR: string[] = [
  'REST APIs',
  'STAR Method',
  'Artificial Intelligence',
  'Cloud Computing',
  'Dog Nutrition Basics'
];

/** Starter pills under the search bar. */
export const STARTERS: { label: string; queries: string[] }[] = [
  {
    label: 'Interview Prep',
    queries: ['REST APIs', 'STAR Method', 'Microservices', 'Tell Me About Yourself']
  },
  {
    label: 'Tech',
    queries: ['Cloud Computing', 'Java Spring Boot', 'Docker', 'Git & Version Control']
  }
];
