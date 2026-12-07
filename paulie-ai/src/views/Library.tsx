import { useEffect, useMemo, useState } from 'react';
import { EXTENDED_TOPICS } from '../data/knowledge';
import { allTopics, putTopics, storageEstimate } from '../lib/db';
import { normalize } from '../lib/search';
import { useStore } from '../lib/store';
import type { Topic } from '../types';

export default function Library() {
  const { pins, isPinned, togglePin, toast } = useStore();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [filter, setFilter] = useState('');
  const [usage, setUsage] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void allTopics().then((list) => {
      setTopics(list);
      setLoading(false);
    });
    void storageEstimate().then(setUsage);
  }, []);

  const pinnedTopics = useMemo(
    () => pins.map((p) => topics.find((t) => t.id === p.id)).filter((t): t is Topic => Boolean(t)),
    [pins, topics]
  );

  const filtered = useMemo(() => {
    const q = normalize(filter);
    if (!q) return topics;
    return topics.filter((t) => normalize(`${t.t} ${t.k} ${t.c}`).includes(q));
  }, [filter, topics]);

  const addExtended = async () => {
    await putTopics(EXTENDED_TOPICS);
    const list = await allTopics();
    setTopics(list);
    toast(`Added ${EXTENDED_TOPICS.length} extra topics`);
  };

  return (
    <>
      <h2 className="page-title">My Offline Knowledge</h2>
      <p className="page-sub">
        Topics are stored in IndexedDB on this device, so search keeps working with no signal.
      </p>

      <div className="notice info">
        <strong>{topics.length} topics available offline</strong> · {pinnedTopics.length} downloaded for
        quick access
        <div className="foot-note">
          {usage === null
            ? 'Storage usage is not reported by this browser.'
            : `About ${(usage / 1048576).toFixed(1)} MB stored on this device.`}
        </div>
      </div>

      <form className="searchbar" onSubmit={(e) => e.preventDefault()} style={{ marginTop: 16 }}>
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search your offline library…"
          aria-label="Search offline library"
        />
        <button type="button" className="sb-icon" onClick={() => setFilter('')} aria-label="Clear filter">
          ✕
        </button>
      </form>

      {pinnedTopics.length > 0 && (
        <section className="section" style={{ marginTop: 8 }}>
          <div className="section-head">
            <h3>Downloaded</h3>
          </div>
          <div className="list">
            {pinnedTopics.map((t) => (
              <div key={t.id} className="row">
                <a className="grow" href={`#/topic/${t.id}`}>
                  <strong>{t.t}</strong>
                  <small>{t.c}</small>
                </a>
                <button className="x" onClick={() => void togglePin(t)} aria-label={`Remove ${t.t}`}>
                  ✕
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <h3>Library ({filtered.length})</h3>
        </div>

        {loading ? (
          <div className="empty">Loading your library…</div>
        ) : (
          <div className="list">
            {filtered.slice(0, 80).map((t) => (
              <div key={t.id} className="row">
                <a className="grow" href={`#/topic/${t.id}`}>
                  <strong>{t.t}</strong>
                  <small>
                    {t.c}
                    {t.origin === 'gemini' ? ' · saved from Gemini' : ''}
                  </small>
                </a>
                <button
                  className="x"
                  onClick={() => void togglePin(t)}
                  aria-label={isPinned(t.id) ? `Remove ${t.t} from device` : `Download ${t.t}`}
                  title={isPinned(t.id) ? 'Remove from device' : 'Download for offline'}
                >
                  {isPinned(t.id) ? '✓' : '⤓'}
                </button>
              </div>
            ))}
            {filtered.length === 0 && <div className="empty">No topics match that filter.</div>}
          </div>
        )}

        {filtered.length > 80 && (
          <p className="foot-note">Showing 80 of {filtered.length}. Use the filter above to narrow it down.</p>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <h3>Extended pack</h3>
        </div>
        <div className="notice">
          Add {EXTENDED_TOPICS.length} more curated topics (technology, science, business, health, careers)
          to this device. They are stored locally and work offline.
          <div style={{ marginTop: 10 }}>
            <button className="btn" onClick={() => void addExtended()}>
              Add extended library
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
