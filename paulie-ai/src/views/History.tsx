import { useStore } from '../lib/store';

export default function History() {
  const { history, removeHistory, clearHistory } = useStore();
  const ordered = [...history].sort((a, b) => b.ts - a.ts);

  return (
    <>
      <h2 className="page-title">Search History</h2>
      <p className="page-sub">Kept locally on this device so you can pick up where you left off.</p>

      {ordered.length === 0 ? (
        <div className="empty">No searches yet.</div>
      ) : (
        <>
          <div className="list">
            {ordered.map((h) => (
              <div key={h.id} className="row">
                <a className="grow" href={h.topicId ? `#/topic/${h.topicId}` : '#/home'}>
                  <strong>{h.q}</strong>
                  <small>{new Date(h.ts).toLocaleString()}</small>
                </a>
                <button
                  className="x"
                  onClick={() => h.id !== undefined && void removeHistory(h.id)}
                  aria-label={`Delete ${h.q}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <button className="btn danger" onClick={() => void clearHistory()}>
              Clear search history
            </button>
          </div>
        </>
      )}
    </>
  );
}
