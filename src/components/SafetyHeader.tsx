import { Accessibility, ChefHat, LogOut, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { Language } from '../data/content';
import { UI_COPY } from '../data/content';

const LOGO_SRC = '/assets/aistudio/Gemini_Generated_Image_wxzwziwxzwziwxzw_ecff56a8.jpg';

interface SafetyHeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  accessibilityOpen: boolean;
  onToggleAccessibility: () => void;
  onActivateRecipeMode: () => void;
  onQuickExit: () => void;
}

export function SafetyHeader({
  lang,
  onChangeLang,
  accessibilityOpen,
  onToggleAccessibility,
  onActivateRecipeMode,
  onQuickExit,
}: SafetyHeaderProps) {
  const t = UI_COPY[lang];
  const [logoError, setLogoError] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 92%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Official Nirmala logo + single-line wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          style={{ color: 'var(--text-accent)' }}
          aria-label={`${t.brand} — ${t.tagline}`}
        >
          {!logoError ? (
            <img
              src={LOGO_SRC}
              alt={lang === 'id' ? 'Logo Nirmala' : 'Nirmala Logo'}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 rounded-xl object-cover border shrink-0"
              style={{ borderColor: 'var(--border-hairline)' }}
            />
          ) : (
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border shrink-0"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-accent)',
              }}
            >
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
          )}
          <span className="font-display text-2xl font-semibold italic tracking-tight">
            {t.brand}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'id' ? 'Navigasi Utama' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          <a
            href="#directory"
            className="whitespace-nowrap shrink-0 py-2 transition-colors hover:underline underline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.directory}
          </a>
          <a
            href="#guide"
            className="whitespace-nowrap shrink-0 py-2 transition-colors hover:underline underline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.guide}
          </a>
          <a
            href="#help-center"
            className="whitespace-nowrap shrink-0 py-2 transition-colors hover:underline underline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.helpCenter}
          </a>
          <a
            href="#report-form"
            className="whitespace-nowrap shrink-0 py-2 transition-colors hover:underline underline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.report}
          </a>
          <a
            href="#education"
            className="whitespace-nowrap shrink-0 py-2 transition-colors hover:underline underline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.nav.education}
          </a>
        </nav>

        {/* Zone 3: Language Switcher, Accessibility Toggle, and Sticky Safety Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* ID | EN Switcher */}
          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Select Language'}
            className="flex items-center gap-1 rounded-xl border p-1"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-soft)',
            }}
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'id' ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              aria-label="English"
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en' ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              EN
            </button>
          </div>

          {/* Accessibility Panel Toggle */}
          <button
            type="button"
            onClick={onToggleAccessibility}
            aria-expanded={accessibilityOpen}
            aria-controls="accessibility-panel"
            aria-label={t.accessibilityToggle}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              accessibilityOpen ? 'btn-3d-primary' : 'btn-3d-soft'
            }`}
          >
            <Accessibility className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{t.accessibilityToggle}</span>
          </button>

          {/* Sticky Safety 1: Recipe Mode */}
          <button
            type="button"
            onClick={onActivateRecipeMode}
            aria-label={t.recipeModeAria}
            className="btn-3d-soft inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.recipeModeShort}</span>
            <span className="hidden sm:inline">{t.recipeModeBtn}</span>
          </button>

          {/* Sticky Safety 2: Quick Exit */}
          <button
            type="button"
            onClick={onQuickExit}
            aria-label={t.quickExitAria}
            className="btn-3d-danger inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.quickExitShort}</span>
            <span className="hidden sm:inline">{t.quickExitBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
