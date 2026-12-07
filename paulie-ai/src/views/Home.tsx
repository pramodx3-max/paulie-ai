import { useCallback, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import AnswerCard from '../components/AnswerCard';
import { POPULAR, STARTERS } from '../data/knowledge';
import { getTopic, putTopic, searchTopics } from '../lib/db';
import { fetchGeminiTopic } from '../lib/api';
import { aiLinks } from '../lib/search';
import { useStore } from '../lib/store';
import type { Topic } from '../types';

type Notice =
  | { kind: 'offline' }
  | { kind: 'nomatch'; query: string }
  | { kind: 'noconfig'; query: string }
  | { kind: 'error'; query: string; message?: string }
  | null;

export default function Home({ initialTopicId }: { initialTopicId?: string }) {
  const { history, online, ready, addHistory, toast } = useStore();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);
  const [source, setSource] = useState<'library' | 'gemini'>('library');
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  /* direct link: #/topic/<id> */
  useEffect(() => {
    let cancelled = false;
    if (!initialTopicId) return;
    void getTopic(initialTopicId).then((t) => {
      if (!cancelled && t) {
        setTopic(t);
        setSource(t.origin === 'gemini' ? 'gemini' : 'library');
        setNotice(null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialTopicId]);

  const runSearch = useCallback(
    async (raw: string) => {
      const q = raw.trim();
      if (!q) {
        toast('Type something to search');
        return;
      }

      setQuery(q);
      setBusy(true);
      setNotice(null);
      setTopic(null);
      setSource('library');

      let matchedId: string | null = null;

      try {
        /* 1. Local IndexedDB library — always first, works offline */
        const hits = await searchTopics(q);
        if (hits.length > 0) {
          matchedId = hits[0].topic.id;
          setTopic(hits[0].topic);
          setSource(hits[0].topic.origin === 'gemini' ? 'gemini' : 'library');
          return;
        }

        /* 2. Offline and not stored: never invent an answer */
        if (!navigator.onLine) {
          setNotice({ kind: 'offline' });
          return;
        }

        /* 3. Online: ask the Pages Function (Gemini), then auto-save locally */
        const result = await fetchGeminiTopic(q);
        if (result.status === 'ok' && result.topic) {
          await putTopic(result.topic);
          matchedId = result.topic.id;
          setTopic(result.topic);
          setSource('gemini');
        } else if (result.status === 'not_configured') {
          setNotice({ kind: 'noconfig', query: q });
        } else if (result.status === 'offline') {
          setNotice({ kind: 'offline' });
        } else {
          setNotice({ kind: 'error', query: q, message: result.message });
        }
      } finally {
        await addHistory(q, matchedId);
        setBusy(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [addHistory, toast]
  );

  const clear = useCallback(() => {
    setQuery('');
    setTopic(null);
    setNotice(null);
  }, []);

  const recent = [...history].sort((a, b) => b.ts - a.ts).slice(0, 5);

  return (
    <>
      <section className="hero">
        <h1>
          Know <em>3 More.</em>
          <br />
          Even Offline.
        </h1>
        <p>One search. Three lines. Three more discoveries.</p>
      </section>

      <SearchBar value={query} onChange={setQuery} onSubmit={(q) => void runSearch(q)} onClear={clear} />
      <p className="hint">
        {ready ? 'Offline library ready · answers are never invented' : 'Preparing your offline library…'}
      </p>

      {busy && <div className="notice info">Searching…</div>}

      {topic && (
        <AnswerCard
          topic={topic}
          query={query}
          source={source}
          onExplore={(q) => void runSearch(q)}
        />
      )}

      {notice && (
        <>
          <div className={`notice ${notice.kind === 'offline' ? 'warn' : 'info'}`} style={{ marginTop: 16 }}>
            {notice.kind === 'offline' && (
              <>
                <strong>Offline</strong>
                <br />
                This information is not available in your offline library yet. Connect to the internet to
                explore this topic or download it for offline access.
              </>
            )}

            {notice.kind === 'nomatch' && (
              <>
                <strong>No matching topic in your library.</strong>
                <br />
                PAULIE will not invent an answer. Try different wording, or explore “{notice.query}” with an
                external AI service below.
              </>
            )}

            {notice.kind === 'noconfig' && (
              <>
                <strong>Gemini is not configured yet.</strong>
                <br />
                “{notice.query}” is not in your offline library, and the live answer service has no API key.
                Add <code>GEMINI_API_KEY</code> to this Pages project (Settings → Environment variables),
                redeploy, and online answers will start working. See{' '}
                <a href="#/settings" style={{ color: 'var(--accent)' }}>
                  Settings
                </a>{' '}
                for the exact steps.
              </>
            )}

            {notice.kind === 'error' && (
              <>
                <strong>Could not reach the answer service.</strong>
                <br />
                {notice.message ?? 'Please try again in a moment.'} Your offline library is unaffected.
              </>
            )}
          </div>

          {notice.kind !== 'offline' && (
            <section className="section">
              <div className="section-head">
                <h3>Explore with AI</h3>
                <span className="tag">optional · needs internet</span>
              </div>
              <div className="ai-grid">
                {aiLinks(notice.query).map((link) => (
                  <a
                    key={link.name}
                    className="ai-link"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ai-dot" aria-hidden="true" />
                    <span>
                      <strong>{link.name}</strong>
                      <br />
                      <small style={{ color: 'var(--muted)' }}>{link.note}</small>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {!topic && !notice && !busy && (
        <>
          <section className="section">
            <div className="section-head">
              <h3>Start here</h3>
            </div>
            {STARTERS.map((group) => (
              <div key={group.label} style={{ marginBottom: 12 }}>
                <p className="foot-note" style={{ margin: '0 0 6px' }}>
                  {group.label}
                </p>
                <div className="pill-row">
                  {group.queries.map((q) => (
                    <button key={q} className="pill strong" onClick={() => void runSearch(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="section">
            <div className="section-head">
              <h3>Popular searches</h3>
              <a href="#/library">Offline library</a>
            </div>
            <div className="pill-row">
              {POPULAR.map((q) => (
                <button key={q} className="pill" onClick={() => void runSearch(q)}>
                  {q}
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {recent.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h3>Recent searches</h3>
            <a href="#/history">See all</a>
          </div>
          <div className="list">
            {recent.map((h) => (
              <div key={h.id} className="row clickable" onClick={() => void runSearch(h.q)}>
                <span className="grow">
                  <strong>{h.q}</strong>
                  <small>{new Date(h.ts).toLocaleString()}</small>
                </span>
                <span className="x" aria-hidden="true">
                  ›
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <p className="foot-note">
        Answers come from your on-device knowledge library. Health and veterinary topics are educational
        only and never replace a qualified professional.
      </p>
    </>
  );
}
