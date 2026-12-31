import LanguageSwitcher from "../components/LanguageSwitcher";
import { useEffect, useState } from 'react';
import { checkGemini, type GeminiHealth } from '../lib/api';
import { allTopics } from '../lib/db';
import { useStore } from '../lib/store';

export default function Settings() {
  const { theme, toggleTheme, online, history, saved, pins, clearHistory, clearSaved } = useStore();
  const [gemini, setGemini] = useState<GeminiHealth | null>(null);
  const [topicCount, setTopicCount] = useState<number | null>(null);

  useEffect(() => {
    void checkGemini().then(setGemini);
    void allTopics().then((t) => setTopicCount(t.length));
  }, []);

  const configured = gemini?.configured === true;

  return (
    <>
      <h2 className="page-title">Settings</h2>
      <p className="page-sub">Everything here is stored on this device.</p>

      <div className="card">
        <div className="setting">
          <div>
            <strong>Appearance</strong>
            <small>Dark mode is the default. Light mode uses warm silver-beige surfaces.</small>
          </div>
          <button className="btn" onClick={toggleTheme}>
            {theme === 'dark' ? 'Dark ✓' : 'Light ✓'}
          </button>
        </div>

        <div className="setting">
          <div>
            <strong>Connection</strong>
            <small>PAULIE switches to offline mode automatically when the network drops.</small>
          </div>
          <span className={`status ${online ? '' : 'off'}`}>
            <i aria-hidden="true" />
            <span>{online ? 'Online' : 'Offline'}</span>
          </span>
        </div>

        <div className="setting">
          <div>
            <strong>Offline knowledge</strong>
            <small>
              {topicCount ?? '—'} topics in IndexedDB · {pins.length} downloaded for quick access.
            </small>
          </div>
          <a className="btn" href="#/library">
            Manage
          </a>
        </div>

        <div className="setting">
          <div>
            <strong>Search history</strong>
            <small>{history.length} searches stored on this device.</small>
          </div>
          <button className="btn danger" onClick={() => void clearHistory()}>
            Clear
          </button>
        </div>

        <div className="setting">
          <div>
            <strong>Saved answers</strong>
            <small>{saved.length} answers stored on this device.</small>
          </div>
          <button className="btn danger" onClick={() => void clearSaved()}>
            Clear
          </button>
        </div>

        <div className="setting">
          <div>
            <strong>Language</strong>
            <small>Choose your preferred language for live AI answers.</small>
          </div>
          <span className="tag"><LanguageSwitcher inline /></span>
        </div>
      </div>

      {/* ---------------- Gemini ---------------- */}
      <div className="card" style={{ marginTop: 14 }}>
        <div className="setting">
          <div>
            <strong>Live AI answers (Gemini)</strong>
            <small>
              When a topic is not in your offline library and you are online, PAULIE asks a Cloudflare
              Pages Function that calls Google Gemini, then saves the answer to IndexedDB.
            </small>
          </div>
          <span className={`tag ${configured ? '' : 'warn'}`}>
            {gemini === null ? 'Checking…' : configured ? 'Configured ✓' : 'Not configured'}
          </span>
        </div>

        {!configured && (
          <div className="notice warn" style={{ marginTop: 12 }}>
            <strong>Setup required — 4 steps, no code changes.</strong>
            <ol style={{ margin: '8px 0 0', paddingLeft: 18, lineHeight: 1.7 }}>
              <li>
                Get a free API key from{' '}
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent)' }}
                >
                  Google AI Studio
                </a>
                .
              </li>
              <li>
                In the Cloudflare dashboard open <strong>Workers &amp; Pages → your Pages project →
                Settings → Variables and Secrets</strong>.
              </li>
              <li>
                Add a <strong>secret</strong> named <code>GEMINI_API_KEY</code> with your key as the value.
                Optionally add <code>GEMINI_MODEL</code> (default <code>gemini-2.0-flash</code>).
              </li>
              <li>Redeploy the project so the function picks up the new secret.</li>
            </ol>
            <p className="foot-note" style={{ marginBottom: 0 }}>
              The key is read only by <code>/api/search</code> on the server. It is never sent to the
              browser and never stored in this app.
            </p>
          </div>
        )}

        {configured && (
          <p className="foot-note">
            Model: <code>{gemini?.model ?? 'gemini-2.0-flash'}</code>. Fetched answers are cached in
            IndexedDB, so they keep working offline after the first search.
          </p>
        )}
      </div>

      {/* ---------------- About & Legal ---------------- */}
      <div className="card" style={{ marginTop: 14 }}>
        <div className="setting">
          <div>
            <strong>About &amp; Legal</strong>
            <small>Copyright, trademark, educational and privacy notices.</small>
          </div>
          <a className="btn" href="#/about">
            About
          </a>
        </div>
        <p className="foot-note" style={{ marginTop: 12, lineHeight: 1.7 }}>
          © 2026 David Pramod Kumar. All Rights Reserved. PAULIE AI™ (“Know 3 More. Even Offline.”) is an
          independent educational and quick-reference application. All brand assets, mascot artwork, UI
          design, source code, and offline knowledge libraries are protected under copyright and
          trademark laws.
        </p>
        <p className="foot-note" style={{ lineHeight: 1.7 }}>
          <strong>Educational &amp; Health Disclaimer:</strong> Content is for general informational
          purposes only and does not replace professional career, medical, or veterinary advice.
        </p>
        <p className="foot-note" style={{ lineHeight: 1.7 }}>
          <strong>Local-First Privacy:</strong> Your search history and saved answers remain stored
          locally on your device.
        </p>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <div className="setting">
          <div>
            <strong>Privacy</strong>
            <small>
              Searches, saved answers and downloads stay in your browser (IndexedDB). No account, no
              tracking, no upload. Only the text you search is sent to Gemini when the live service is
              configured.
            </small>
          </div>
          <span className="tag">Local first</span>
        </div>
        <div className="setting">
          <div>
            <strong>App version</strong>
            <small>PAULIE AI v1.1 · React + Vite PWA · Pages Functions</small>
          </div>
          <a className="btn" href="#/about">
            About
          </a>
        </div>
      </div>
    </>
  );
}
