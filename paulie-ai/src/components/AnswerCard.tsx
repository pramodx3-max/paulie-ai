import { useState } from 'react';
import { answerText } from '../lib/search';
import { shareAnswerCard } from '../lib/shareCard';
import { useStore } from '../lib/store';
import type { Topic } from '../types';

interface Props {
  topic: Topic;
  query: string;
  source: 'library' | 'gemini';
  onExplore: (q: string) => void;
}

/**
 * Two primary blocks only:
 *   1. PAULIE AI ANSWER CARD — exactly 3 numbered lines + Copy / Save / Read More
 *   2. KNOW 3 MORE — exactly 3 clickable insights
 * "Read More" and "Explore with AI" stay collapsed behind a single tap.
 */
export default function AnswerCard({ topic, source, onExplore }: Props) {
  const { online, isSaved, toggleSave, toast } = useStore();
  const [expanded, setExpanded] = useState(true);

  const __rawX = String(topic.x || "");
  const __hasSvg = /<svg[\s\S]*?<\/svg>/i.test(__rawX);
  const __isDoc = !__hasSvg && (__rawX.length > 350 || /^#+\s/m.test(__rawX) || /\|.+\|.+\|/.test(__rawX));
  const __isRichContent = __hasSvg || __isDoc;
  const __downloadWord = () => {
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${topic.t || "Paulie AI Document"}</title></head><body style="font-family:sans-serif;line-height:1.5;white-space:pre-wrap;">${__rawX.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</body></html>`;
    const blob = new Blob([html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = String(topic.t || "paulie-ai-document").replace(/[^a-z0-9]/gi, "_").toLowerCase() + ".doc";
    a.click();
    URL.revokeObjectURL(url);
  };

  const [showAI, setShowAI] = useState(false);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [loadingIdx, setLoadingIdx] = useState<number | null>(null);
  const [detailMap, setDetailMap] = useState<Record<number, string>>({});

  const handleKnowMoreClick = async (i: number, title: string, description: string) => {
    if (expandedIdx === i) {
      setExpandedIdx(null);
      return;
    }
    setExpandedIdx(i);
    if (detailMap[i]) return;
    if (!online) {
      setDetailMap((prev) => ({ ...prev, [i]: description || "Connect to the internet for deeper details." }));
      return;
    }
    setLoadingIdx(i);
    try {
      const q = `${topic.t} — ${title}`;
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&lang=${encodeURIComponent(localStorage.getItem("paulie_lang") || "en")}`);
      const data = await res.json();
      const text =
        data?.summary ||
        data?.answer ||
        (Array.isArray(data?.lines) ? data.lines.join(" ") : "") ||
        (Array.isArray(data?.m) ? data.m.map((x: any) => Array.isArray(x) ? x.join(": ") : x).join(" • ") : "") ||
        description;
      setDetailMap((prev) => ({ ...prev, [i]: text }));
    } catch {
      onExplore(`${topic.t} — ${title}`);
    } finally {
      setLoadingIdx(null);
    }
  };
  const [sharing, setSharing] = useState(false);

  const saved = isSaved(topic.id);

  const shareCard = async () => {
    setSharing(true);
    try {
      const outcome = await shareAnswerCard(topic);
      if (outcome === 'shared') toast('Share card sent');
      else if (outcome === 'downloaded') toast('Share card saved as PNG');
      else toast('Could not create the share card');
    } finally {
      setSharing(false);
    }
  };

  const copy = async () => {
    const text = answerText(topic);
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied to clipboard');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        toast('Copied to clipboard');
      } catch {
        toast('Copy not supported here');
      }
      ta.remove();
    }
  };

  return (
    <>
      {/* ---------- Block 1: answer card ---------- */}
      <article className="card answer-card">
        <div className="answer-head">
          <span className="badge">Paulie Answer</span>
          <span className="tag">{topic.c}</span>
          <button type="button" className="tag" style={{ cursor: "pointer" }} onClick={() => { window.location.hash = "#/saved"; }}>
            {source === 'gemini' ? 'Gemini · saved offline' : online ? 'Offline library' : 'Offline library'}
          </button>
        </div>

        <h2>{topic.t}</h2>

        {topic.a.length > 3 && /^\d+\.\s/.test(topic.a[1] || "") ? (
          <>
            <p className="lines-header" style={{ opacity: 0.75, marginBottom: "0.5rem" }}>{topic.a[0]}</p>
            <ol className="lines">
              {topic.a.slice(1).map((line) => (
                <li key={line}>{line.replace(/^\d+\.\s*/, "")}</li>
              ))}
            </ol>
          </>
        ) : (
          <ol className="lines">
            {topic.a.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        )}

        <div className="actions">
          <button onClick={copy}>Copy</button>
          <button className={saved ? 'primary' : ''} onClick={() => void toggleSave(topic)}>
            {saved ? 'Saved ✓' : 'Save'}
          </button>
          <button onClick={() => void shareCard()} disabled={sharing}>
            {sharing ? 'Creating…' : 'Share Card'}
          </button>
          <button onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? 'Hide detail ▴' : 'Read More ▾'}
          </button>
        </div>

        {(expanded || __isRichContent) && (
          <div className="readmore">
            <h4>Detailed breakdown</h4>
            <p>{__hasSvg ? (
                <div
                  className="paulie-svg-wrap"
                  style={{ width: "100%", overflowX: "auto", marginBottom: 12 }}
                  dangerouslySetInnerHTML={{
                    __html: __rawX.replace(/<script[\s\S]*?<\/script>/gi, "")
                  }}
                />
              ) : (
                <div>
                  {__isDoc && (
                    <button
                      type="button"
                      className="pill"
                      onClick={__downloadWord}
                      style={{ marginBottom: 10 }}
                    >
                      Download Word (.doc)
                    </button>
                  )}
                  <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{topic.x}</div>
                </div>
              )}</p>
            {topic.s && topic.s.length > 0 && (
              <>
                <h4 style={{ marginTop: 14 }}>Sources</h4>
                <div className="pill-row">
                  {topic.s.map(([label, url]) => (
                    <a key={url} className="pill" href={url} target="_blank" rel="noopener noreferrer">
                      {label} ↗
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </article>

      {/* ---------- Block 2: Know 3 More ---------- */}
      <section className="know3" style={{ marginTop: 18 }}>
        <h3>Know 3 More</h3>
        <div className="k3-list">
          {topic.m.map(([title, description], i) => (
            <div key={title} className="k3-item">
              <button key={title} className="k3" onClick={() => handleKnowMoreClick(i, title, description)}>
              <span className="k3-num">{i + 1}</span>
              <span>
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
              <span className="k3-cta">{expandedIdx === i ? 'Hide ▴' : 'Elaborate ▾'}</span>
            </button>
              {expandedIdx === i && (
                <div className="k3-detail">
                  {loadingIdx === i ? (
                    <span>Loading more info…</span>
                  ) : (
                    <>
                      <p>{detailMap[i] || description}</p>
                      <button
                        type="button"
                        className="k3-full-search"
                        onClick={() => onExplore(`${topic.t} — ${title}`)}
                      >
                        Open full topic ↗
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- collapsed: Explore with AI ---------- */}
      <div style={{ marginTop: 18 }}>
        <button
          className="pill strong"
          onClick={() => setShowAI((v) => !v)}
          aria-expanded={showAI}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {showAI ? 'Hide AI options ▴' : 'Explore with AI ▾'}
        </button>

        {showAI && (
          <div style={{ marginTop: 10 }}>
            {online ? (
              <>
                <div className="ai-grid">
                  {[
                    { name: 'ChatGPT', url: `https://chatgpt.com/?q=${encodeURIComponent(topic.t)}` },
                    { name: 'Claude', url: `https://claude.ai/new?q=${encodeURIComponent(topic.t)}` },
                    { name: 'Perplexity', url: `https://www.perplexity.ai/search?q=${encodeURIComponent(topic.t)}` },
                    { name: 'Gemini', url: `https://gemini.google.com/app` }
                  ].map((ai) => (
                    <a
                      key={ai.name}
                      href={ai.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ai-btn"
                    >
                      {ai.name} ↗
                    </a>
                  ))}
                </div>
                <p className="foot-note">
                  These open the official external services in a new tab. PAULIE AI does not fetch or
                  claim answers from them.
                </p>
              </>
            ) : (
              <div className="notice warn">
                <strong>You are offline.</strong>
                <br />
                External AI services need an internet connection. Your downloaded knowledge still works —
                reconnect to explore elsewhere.
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
