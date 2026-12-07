import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react';
import { dbAll, dbClear, dbDel, dbPut, seedTopicsIfEmpty } from './db';
import { SEED_TOPICS } from '../data/knowledge';
import type { HistoryEntry, Pin, SavedAnswer, Theme, Topic } from '../types';

interface StoreValue {
  ready: boolean;
  theme: Theme;
  toggleTheme: () => void;
  online: boolean;
  saved: SavedAnswer[];
  history: HistoryEntry[];
  pins: Pin[];
  isSaved: (id: string) => boolean;
  isPinned: (id: string) => boolean;
  toggleSave: (t: Topic) => Promise<void>;
  togglePin: (t: Topic) => Promise<void>;
  addHistory: (q: string, topicId: string | null) => Promise<void>;
  removeHistory: (id: number) => Promise<void>;
  clearHistory: () => Promise<void>;
  clearSaved: () => Promise<void>;
  toast: (msg: string) => void;
  toastMessage: string;
}

const StoreContext = createContext<StoreValue | null>(null);

interface SettingRow {
  key: string;
  value: string;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );
  const [saved, setSaved] = useState<SavedAnswer[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [pins, setPins] = useState<Pin[]>([]);
  const [toastMessage, setToastMessage] = useState('');

  /* ---- boot: read local state ---- */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Seed the offline knowledge base once (25 starter topics).
        await seedTopicsIfEmpty(SEED_TOPICS);
        const [settings, s, h, p] = await Promise.all([
          dbAll<SettingRow>('settings'),
          dbAll<SavedAnswer>('saved'),
          dbAll<HistoryEntry>('history'),
          dbAll<Pin>('pins')
        ]);
        if (cancelled) return;
        const stored = settings.find((row) => row.key === 'theme')?.value as Theme | undefined;
        const prefersLight =
          typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-color-scheme: light)').matches;
        setTheme(stored ?? (prefersLight ? 'light' : 'dark'));
        setSaved(s);
        setHistory(h);
        setPins(p);
      } catch {
        /* IndexedDB unavailable (private mode) — app still works, nothing persists */
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /* ---- theme -> document ---- */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1220' : '#ffffff');
  }, [theme]);

  /* ---- connectivity ---- */
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage((current) => (current === msg ? '' : current)), 2400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      dbPut('settings', { key: 'theme', value: next }).catch(() => {});
      return next;
    });
  }, []);

  const isSaved = useCallback((id: string) => saved.some((s) => s.id === id), [saved]);
  const isPinned = useCallback((id: string) => pins.some((p) => p.id === id), [pins]);

  const toggleSave = useCallback(
    async (t: Topic) => {
      if (saved.some((s) => s.id === t.id)) {
        await dbDel('saved', t.id);
        setSaved(await dbAll<SavedAnswer>('saved'));
        toast('Removed from saved answers');
      } else {
        await dbPut<SavedAnswer>('saved', { id: t.id, title: t.t, cat: t.c, ts: Date.now() });
        setSaved(await dbAll<SavedAnswer>('saved'));
        toast('Saved on this device');
      }
    },
    [saved, toast]
  );

  const togglePin = useCallback(
    async (t: Topic) => {
      if (pins.some((p) => p.id === t.id)) {
        await dbDel('pins', t.id);
        setPins(await dbAll<Pin>('pins'));
        toast('Removed from device');
      } else {
        await dbPut<Pin>('pins', { id: t.id, ts: Date.now() });
        setPins(await dbAll<Pin>('pins'));
        toast('Downloaded for offline use');
      }
    },
    [pins, toast]
  );

  const addHistory = useCallback(async (q: string, topicId: string | null) => {
    await dbPut<HistoryEntry>('history', { q, topicId, ts: Date.now() });
    setHistory(await dbAll<HistoryEntry>('history'));
  }, []);

  const removeHistory = useCallback(async (id: number) => {
    await dbDel('history', id);
    setHistory(await dbAll<HistoryEntry>('history'));
  }, []);

  const clearHistory = useCallback(async () => {
    await dbClear('history');
    setHistory([]);
    toast('Search history cleared');
  }, [toast]);

  const clearSaved = useCallback(async () => {
    await dbClear('saved');
    setSaved([]);
    toast('Saved answers cleared');
  }, [toast]);

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      theme,
      toggleTheme,
      online,
      saved,
      history,
      pins,
      isSaved,
      isPinned,
      toggleSave,
      togglePin,
      addHistory,
      removeHistory,
      clearHistory,
      clearSaved,
      toast,
      toastMessage
    }),
    [
      ready,
      theme,
      toggleTheme,
      online,
      saved,
      history,
      pins,
      isSaved,
      isPinned,
      toggleSave,
      togglePin,
      addHistory,
      removeHistory,
      clearHistory,
      clearSaved,
      toast,
      toastMessage
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
