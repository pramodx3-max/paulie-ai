import type { RouteName } from '../types';

const ITEMS: { name: RouteName; label: string; icon: string; href: string }[] = [
  { name: 'home', label: 'Home', icon: '⌂', href: '#/home' },
  { name: 'library', label: 'Offline', icon: '⤓', href: '#/library' },
  { name: 'saved', label: 'Saved', icon: '★', href: '#/saved' },
  { name: 'generate-image', label: 'Images', icon: '✨', href: '#/generate-image' },
  { name: 'history', label: 'History', icon: '⟲', href: '#/history' },
  { name: 'settings', label: 'Settings', icon: '⚙', href: '#/settings' }
];

/** Phone-only bottom navigation. Hidden from 768px up (header tabs take over). */
export default function Nav({ route }: { route: RouteName }) {
  return (
    <nav className="tabbar" aria-label="Primary">
      {ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className={route === item.name ? 'active' : ''}
          aria-current={route === item.name ? 'page' : undefined}
        >
          <span aria-hidden="true">{item.icon}</span>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
