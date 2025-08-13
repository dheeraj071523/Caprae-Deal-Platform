// src/components/shared/MobileNav.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { navItems } from './Sidebar';

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    if (next === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    try { localStorage.setItem('caprae-theme', next); } catch {}
  };

  return (
    <div className="md:hidden sticky top-0 z-40 backdrop-blur" style={{ backgroundColor: 'color-mix(in oklab, var(--surface), transparent 12%)', borderBottom: '1px solid var(--border)' }}>
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/discover" className="font-bold text-slate-900 dark:text-white">Caprae</Link>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="rounded-md border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-300">
            <Sun className="h-4 w-4 hidden dark:inline" />
            <Moon className="h-4 w-4 dark:hidden" />
          </button>
          <button onClick={() => setOpen((v) => !v)} className="rounded-md border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-300">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="px-2 pb-3">
          <ul className="grid gap-1">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    onClick={() => setOpen(false)}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-md px-3 py-3 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 ${isActive ? 'bg-slate-200 dark:bg-slate-800 font-semibold text-slate-900 dark:text-white' : ''}`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}

