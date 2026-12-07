import { CATEGORIES, SEED_TOPICS } from '../data/knowledge';

export default function About() {
  return (
    <>
      <h2 className="page-title">About PAULIE AI</h2>
      <p className="page-sub">Know 3 More. Even Offline.</p>

      <div className="card">
        <p>
          <strong>Less searching. Less reading. More knowing.</strong>
        </p>
        <p>
          PAULIE AI gives you a three-line answer to anything you ask, then three extra discoveries you did
          not think to search for. The knowledge library is stored on your device, so it keeps working when
          the internet does not.
        </p>

        <p>
          <strong>How it works</strong>
        </p>
        <ol className="lines" style={{ marginBottom: 14 }}>
          <li>You search a word, a topic or a full question.</li>
          <li>PAULIE checks IndexedDB first, then returns three concise lines and “Know 3 More”.</li>
          <li>If the topic is missing and you are online, Gemini answers and the result is saved offline.</li>
        </ol>

        <p>
          <strong>Honesty rules</strong>
        </p>
        <p>
          PAULIE never invents an answer. Offline, if a topic is not in your library, it says so and offers
          external AI services instead. External services open in a new tab — PAULIE does not claim their
          answers as its own.
        </p>

        <p>
          <strong>Health &amp; veterinary notice</strong>
        </p>
        <p>
          Health, nutrition and veterinary content is educational only. It does not replace a qualified
          doctor or veterinarian, does not diagnose, and does not prescribe medicines or dosages.
        </p>

        <p className="foot-note">
          {SEED_TOPICS.length} starter topics · {CATEGORIES.length} categories · installable PWA · no account
          required.
        </p>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <p>
          <strong>Keyboard shortcuts</strong>
        </p>
        <div className="setting">
          <div>
            <strong>Focus search</strong>
            <small>Press / or Ctrl/Cmd + K from anywhere.</small>
          </div>
          <span className="tag">/</span>
        </div>
        <div className="setting">
          <div>
            <strong>Clear search</strong>
            <small>Press Esc to clear the current search.</small>
          </div>
          <span className="tag">Esc</span>
        </div>
      </div>
    </>
  );
}
