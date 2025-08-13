// src/components/shared/Sidebar.tsx
'use client'; // This is a client component because it uses hooks like usePathname

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart, Handshake, Home, Settings, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Moon, Sun } from 'lucide-react';

// A simple, clean logo component
function Logo() {
  return (
    <div className="mb-8 p-4 text-center">
      <Link href="/discover">
        <h1 className="text-2xl font-bold text-slate-900">Caprae</h1>
      </Link>
    </div>
  );
}

export const navItems = [
  { href: '/discover', icon: Home, label: 'Discover' },
  { href: '/matches', icon: Handshake, label: 'My Matches' },
  { href: '/analytics', icon: BarChart, label: 'Analytics' },
  { href: '/profile', icon: User, label: 'My Profile' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const toggleTheme = () => {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    if (next === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    try { localStorage.setItem('caprae-theme', next); } catch {}
  };

  return (
    <Card className="h-screen w-64 flex-col justify-between rounded-none border-r p-4 hidden md:flex backdrop-blur" style={{ backgroundColor: 'color-mix(in oklab, var(--surface), transparent 10%)', borderColor: 'var(--border)' }}>
      <div>
        <Logo />
        <nav>
          <ul>
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 transition-all`}
                    style={{
                      color: isActive ? 'var(--text)' : 'var(--muted)',
                      backgroundColor: isActive ? 'color-mix(in oklab, var(--accent), transparent 85%)' : 'transparent',
                    }}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="flex items-center justify-between px-2">
        <span className="text-xs text-slate-500 dark:text-slate-400">Theme</span>
        <button onClick={toggleTheme} className="inline-flex items-center gap-2 rounded-md border px-2 py-1 text-xs text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">
          <Sun className="h-3 w-3 hidden dark:inline" />
          <Moon className="h-3 w-3 dark:hidden" />
          Toggle
        </button>
      </div>
    </Card>
  );
}