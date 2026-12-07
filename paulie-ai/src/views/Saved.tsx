import { useStore } from '../lib/store';

export default function Saved() {
  const { saved, clearSaved } = useStore();
  const ordered = [...saved].sort((a, b) => b.ts - a.ts);

  return (
    <>
      <h2 className="page-title">Saved Answers</h2>
      <p className="page-sub">Stored on this device only. Nothing is uploaded.</p>

      {ordered.length === 0 ? (
        <div className="empty">No saved answers yet. Search something and tap “Save answer”.</div>
      ) : (
        <>
          <div className="list">
            {ordered.map((s) => (
              <div key={s.id} className="row">
                <a className="grow" href={`#/topic/${s.id}`}>
                  <strong>{s.title}</strong>
                  <small>
                    {s.cat} · saved {new Date(s.ts).toLocaleDateString()}
                  </small>
                </a>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <button className="btn danger" onClick={() => void clearSaved()}>
              Clear all saved answers
            </button>
          </div>
        </>
      )}
    </>
  );
}
