import LanguageSwitcher from "./components/LanguageSwitcher";
import GenerateImage from "./pages/GenerateImage";

import { useEffect, useState } from 'react';
import Header from './components/Header';
import Nav from './components/Nav';
import FocusRadio from './components/FocusRadio';
import Home from './views/Home';
import Library from './views/Library';
import Saved from './views/Saved';
import History from './views/History';
import Settings from './views/Settings';
import About from './views/About';
import { useStore } from './lib/store';
import type { RouteName } from './types';

function useRoute(): { name: RouteName; arg: string } {
  const [hash, setHash] = useState(() => window.location.hash || '#/home');

  useEffect(() => {
    const onChange = () => setHash(window.location.hash || '#/home');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const clean = hash.replace(/^#\/?/, '');
  const [rawName, rawArg] = clean.split('/');
  const name = (rawName || 'home') as RouteName;
  return { name, arg: rawArg ?? '' };
}

export default function App() {
  const { name, arg } = useRoute();
  const { toastMessage } = useStore();

  /* '/' or Ctrl/Cmd+K from any screen: go home and focus the search field */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        if (window.location.hash !== '#/home') {
          window.location.hash = '#/home';
          window.setTimeout(() => window.dispatchEvent(new Event('paulie:focus-search')), 60);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const view = (() => {
    switch ((name || "").split("?")[0]) {
      case 'generate-image':
        return <GenerateImage />;
      case 'library':
        return <Library />;
      case 'saved':
        return <Saved />;
      case 'history':
        return <History />;
      case 'settings':
        return <Settings />;
      case 'about':
        return <About />;
      case 'topic':
        return <Home initialTopicId={arg} />;
      default:
        return <Home />;
    }
  })();

  return (
    <div className="app">
      <LanguageSwitcher />
      <Header route={name} />
      <main className="container" id="main">
        {view}
      </main>

      <footer className="app-footer">
        <strong>© 2026 David Pramod Kumar • PAULIE AI™</strong>
        <br />
        Know 3 More. Even Offline.
      </footer>

      <Nav route={name} />
      <FocusRadio />
      <div className={`toast ${toastMessage ? 'show' : ''}`} role="status" aria-live="polite">
        {toastMessage}
      </div>
    </div>
  );
}
