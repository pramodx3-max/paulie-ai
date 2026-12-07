import { useEffect, useRef } from 'react';
import { useStore } from '../lib/store';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (q: string) => void;
  onClear: () => void;
}

/** Minimal typing for the Web Speech API (not in lib.dom for all targets). */
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  onresult: ((e: { results: { 0: { 0: { transcript: string } } } }) => void) | null;
  onerror: (() => void) | null;
}

export default function SearchBar({ value, onChange, onSubmit, onClear }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useStore();

  /* Keyboard shortcuts: '/' or Ctrl/Cmd+K focus search, Esc clears */
  useEffect(() => {
    const focusSearch = () => {
      inputRef.current?.focus();
      inputRef.current?.select();
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        focusSearch();
      }
      if (e.key === 'Escape') {
        if (typing) (target as HTMLInputElement).blur();
        onClear();
      }
    };
    const onFocusRequest = () => focusSearch();

    window.addEventListener('keydown', onKey);
    window.addEventListener('paulie:focus-search', onFocusRequest);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('paulie:focus-search', onFocusRequest);
    };
  }, [onClear]);

  const startVoice = () => {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      toast('Voice search is not supported in this browser');
      return;
    }
    const rec = new Ctor();
    rec.lang = navigator.language || 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      onChange(text);
      onSubmit(text);
    };
    rec.onerror = () => toast('Voice search could not start');
    try {
      rec.start();
      toast('Listening…');
    } catch {
      toast('Voice search could not start');
    }
  };

  return (
    <form
      className="searchbar"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(value);
      }}
    >
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ask anything. Search a word, topic or question…"
        aria-label="Search PAULIE AI"
        enterKeyHint="search"
        autoComplete="off"
      />
      <button type="button" className="sb-icon" onClick={startVoice} aria-label="Voice search" title="Voice search">
        🎙
      </button>
      <button
        type="button"
        className="sb-icon"
        onClick={() => {
          onClear();
          inputRef.current?.focus();
        }}
        aria-label="Clear search"
        title="Clear search"
      >
        ✕
      </button>
      <button type="submit" className="sb-go">
        Search
      </button>
    </form>
  );
}
