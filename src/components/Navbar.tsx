import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { Language } from '../types/airaware';

interface NavbarProps {
  t: TranslationDictionary;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  schoolModeActive: boolean;
  onJumpToAlerts: () => void;
}

export function Navbar({
  t,
  language,
  onLanguageChange,
  isDark,
  onToggleTheme,
  schoolModeActive,
  onJumpToAlerts,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#dashboard', label: t.nav.dashboard },
    { href: '#forecast', label: t.nav.forecast },
    { href: '#history', label: t.nav.history },
    { href: '#sources', label: t.nav.sources },
    { href: '#school-mode', label: t.nav.schoolMode, active: schoolModeActive },
    { href: '#carbon', label: t.nav.carbon },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded"
        >
          {t.brand}
        </a>

        {/* Zone 2: Single-line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-8 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded ${
                item.active ? 'text-sky-700 font-semibold dark:text-sky-400' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Theme Toggle & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900"
          >
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिं' },
                { code: 'mr', label: 'म' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLanguageChange(opt.code)}
                aria-pressed={language === opt.code}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[28px] ${
                  language === opt.code
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-sky-600 shrink-0"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onJumpToAlerts}
            className="hidden sm:inline-flex items-center rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0 min-h-[36px]"
          >
            {t.nav.alerts}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 shrink-0"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToAlerts();
              }}
              className="col-span-2 mt-1 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white dark:bg-sky-600"
            >
              {t.hero.savedAlerts}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
