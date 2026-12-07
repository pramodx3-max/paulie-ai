/**
 * Local persistence — browser IndexedDB only.
 * Stores: topics (the offline knowledge base), saved, history, pins, settings.
 * No backend, no MongoDB, no auth. Nothing leaves the device.
 */
import type { Topic } from '../types';
import { searchKB } from './search';

const DB_NAME = 'paulie-ai';
const DB_VER = 2;

export type StoreName = 'topics' | 'history' | 'saved' | 'pins' | 'settings';

let dbPromise: Promise<IDBDatabase> | null = null;

export function openDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('topics')) {
        const store = db.createObjectStore('topics', { keyPath: 'id' });
        store.createIndex('category', 'c', { unique: false });
      }
      if (!db.objectStoreNames.contains('history')) {
        db.createObjectStore('history', { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains('saved')) {
        db.createObjectStore('saved', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('pins')) {
        db.createObjectStore('pins', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

function run<T>(
  store: StoreName,
  mode: IDBTransactionMode,
  fn: (s: IDBObjectStore) => IDBRequest
): Promise<T> {
  return openDB().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(store, mode);
        const req = fn(tx.objectStore(store));
        tx.oncomplete = () => resolve(req.result as T);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      })
  );
}

export const dbAll = <T,>(store: StoreName) => run<T[]>(store, 'readonly', (s) => s.getAll());
export const dbPut = <T,>(store: StoreName, value: T) =>
  run<IDBValidKey>(store, 'readwrite', (s) => s.put(value as unknown as object));
export const dbDel = (store: StoreName, key: IDBValidKey) =>
  run<undefined>(store, 'readwrite', (s) => s.delete(key));
export const dbClear = (store: StoreName) =>
  run<undefined>(store, 'readwrite', (s) => s.clear());

/* ------------------------------------------------------------------ */
/* Topics — the offline knowledge base                                 */
/* ------------------------------------------------------------------ */

let topicCache: Topic[] | null = null;

export async function allTopics(): Promise<Topic[]> {
  if (topicCache) return topicCache;
  try {
    topicCache = await dbAll<Topic>('topics');
  } catch {
    topicCache = [];
  }
  return topicCache;
}

export function invalidateTopicCache(): void {
  topicCache = null;
}

export async function putTopic(topic: Topic): Promise<void> {
  await dbPut<Topic>('topics', topic);
  invalidateTopicCache();
}

export async function putTopics(topics: Topic[]): Promise<void> {
  await Promise.all(topics.map((t) => dbPut<Topic>('topics', t)));
  invalidateTopicCache();
}

export async function getTopic(id: string): Promise<Topic | undefined> {
  const all = await allTopics();
  return all.find((t) => t.id === id);
}

/** Seed the library once. Returns how many topics now exist. */
export async function seedTopicsIfEmpty(seed: Topic[]): Promise<number> {
  const count = await run<number>('topics', 'readonly', (s) => s.count());
  if (count > 0) return count;
  await putTopics(seed);
  return seed.length;
}

export interface TopicHit {
  topic: Topic;
  score: number;
}

/** Fast keyword matching over the locally stored library. */
export async function searchTopics(query: string, limit = 8): Promise<TopicHit[]> {
  const all = await allTopics();
  return searchKB(all, query).slice(0, limit);
}

export async function storageEstimate(): Promise<number | null> {
  try {
    if (!navigator.storage?.estimate) return null;
    const { usage } = await navigator.storage.estimate();
    return usage ?? null;
  } catch {
    return null;
  }
}
