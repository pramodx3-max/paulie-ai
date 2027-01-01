import { useState } from 'react';
import { useStore } from '../lib/store';
import type { RouteName } from '../types';

const TABS: { name: RouteName; label: string; href: string }[] = [
  { name: 'home', label: 'Home', href: '#/home' },
  { name: 'library', label: 'Offline Library', href: '#/library' },
  { name: 'saved', label: 'Saved', href: '#/saved' },
  { name: 'generate-image', label: 'Images', href: '#/generate-image' },
  { name: 'history', label: 'History', href: '#/history' },
  { name: 'settings', label: 'Settings', href: '#/settings' }
];

export default function Header({ route }: { route: RouteName }) {
  const { theme, toggleTheme, online } = useStore();
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="header">
      <a className="brand" href="#/home" aria-label="PAULIE AI home">
        {logoFailed ? (
          <span className="brand-fallback" aria-hidden="true">
            P
          </span>
        ) : (
          <img
            className="brand-logo"
            src="/logo.png"
            style={{ width: 64, height: 64, minWidth: 64, minHeight: 64, objectFit: "cover", clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)", background: "#ffffff", padding: 2, flexShrink: 0 }}
            alt="PAULIE AI"
            onError={() => setLogoFailed(true)}
          />
        )}
        <span className="brand-text">
          <strong>PAULIE AI</strong>
          <small style={{ whiteSpace: "nowrap", display: "inline-block", overflow: "visible", paddingRight: 8 }}>Know 3 More. Even Offline.</small>
        </span>
      </a>

      <nav className="tabs" aria-label="Primary">
        {TABS.map((tab) => (
          <a
            key={tab.name}
            href={tab.href}
            className={route === tab.name ? 'active' : ''}
            aria-current={route === tab.name ? 'page' : undefined}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="icon-btn radio-trigger"
          onClick={() => window.dispatchEvent(new Event('paulie:radio-toggle'))}
          aria-label="Focus Radio"
          title="Focus Radio"
        >
          🎧
        </button>
        <span className={`status ${online ? '' : 'off'}`} title={online ? 'Internet connected' : 'Using downloaded knowledge'}>
          <i aria-hidden="true" />
          <span>{online ? 'Online' : 'Offline'}</span>
        </span>
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </header>
  );
}






