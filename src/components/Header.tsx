import React from 'react';
import { useI18n } from '../i18n';
import { useTheme } from '../lib/theme';
import type { Locale } from '../types/method';

export type NavTab = 'catalog' | 'tools' | 'contribute';

interface HeaderProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const LOCALES: Array<{ code: Locale; label: string }> = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onNavigate }) => {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="no-print w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="flex items-center gap-3 text-left cursor-pointer bg-transparent p-0"
        >
          <svg viewBox="0 0 64 64" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="var(--accent)" />
            <rect x="13" y="14" width="17" height="17" rx="4" fill="#F6F5F0" />
            <rect x="34" y="14" width="17" height="17" rx="4" fill="#2E5BFF" />
            <rect x="13" y="35" width="17" height="17" rx="4" fill="#17A673" />
            <circle cx="42.5" cy="43.5" r="8.5" fill="#F5B21B" />
          </svg>
          <span>
            <span className="block font-academic text-lg font-bold text-[#181A1F] leading-tight">
              {t.app.brand}
            </span>
            <span className="block text-xs text-[#767D8A] leading-tight mt-0.5">
              {t.app.tagline}
            </span>
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <nav className="flex items-center bg-[#EFEDE6] p-1 rounded-xl gap-1">
            {(
              [
                { id: 'catalog', label: t.app.navCatalog },
                { id: 'tools', label: t.app.navTools },
                { id: 'contribute', label: t.app.navContribute },
              ] as Array<{ id: NavTab; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#FFFFFF] text-[#181A1F]'
                    : 'bg-transparent text-[#4E5563] hover:text-[#181A1F]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div
            role="group"
            aria-label="Language"
            className="flex items-center bg-[#EFEDE6] p-1 rounded-xl gap-0.5"
          >
            {LOCALES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocale(item.code)}
                className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-mono-tabular font-semibold cursor-pointer transition-colors ${
                  locale === item.code
                    ? 'bg-[#1D3557] text-[#FFFFFF]'
                    : 'bg-transparent text-[#4E5563] hover:text-[#181A1F]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EFEDE6] text-[#181A1F] hover:bg-[#E5E2D9] text-xs font-semibold cursor-pointer transition-colors"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
            <span className="hidden sm:inline">
              {theme === 'dark' ? t.app.themeLight : t.app.themeDark}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
