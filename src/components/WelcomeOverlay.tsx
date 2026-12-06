import { ChefHat, Flower2, LogOut, Square, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Language } from '../data/content';
import { UI_COPY } from '../data/content';
import type { SpeechStatus } from '../hooks/useSpeechReader';

const LOGO_SRC = '/assets/aistudio/Gemini_Generated_Image_wxzwziwxzwziwxzw_ecff56a8.jpg';

interface WelcomeOverlayProps {
  open: boolean;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  speechSupported: boolean;
  speechStatus: SpeechStatus;
  onSpeakWelcome: () => void;
  onStopSpeech: () => void;
  onEnter: () => void;
  onActivateRecipeMode: () => void;
  onQuickExit: () => void;
}

export function WelcomeOverlay({
  open,
  lang,
  onChangeLang,
  speechSupported,
  speechStatus,
  onSpeakWelcome,
  onStopSpeech,
  onEnter,
  onActivateRecipeMode,
  onQuickExit,
}: WelcomeOverlayProps) {
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const [logoError, setLogoError] = useState(false);
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    enterBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const isReadingWelcome = speechStatus === 'speaking';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      aria-describedby="welcome-modal-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md"
      style={{
        backgroundColor: 'var(--backdrop-welcome)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        className="nirmala-card w-full max-w-lg rounded-3xl p-6 sm:p-9 text-center"
        style={{
          boxShadow: 'var(--shadow-hover)',
        }}
      >
        {/* Top bar inside modal: Brand label & Language Switcher */}
        <div
          className="flex items-center justify-between gap-4 pb-5 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold"
            style={{ color: 'var(--text-accent)' }}
          >
            <Flower2 className="animate-gentle-float h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.brand}</span>
          </span>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Select Language'}
            className="flex items-center rounded-xl border p-0.5"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-soft)',
            }}
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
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
              className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                lang === 'en' ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Official Nirmala Logo at top of Welcome Modal */}
        <div className="mt-6 flex justify-center">
          {!logoError ? (
            <img
              src={LOGO_SRC}
              alt={lang === 'id' ? 'Logo Nirmala' : 'Nirmala Logo'}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-16 w-16 rounded-2xl object-cover border shadow-sm"
              style={{ borderColor: 'var(--border-hairline)' }}
            />
          ) : (
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-accent)',
              }}
            >
              <Flower2 className="h-8 w-8" aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Welcome Heading & Calming Message */}
        <div className="mt-4">
          <h1
            id="welcome-modal-title"
            className="font-display text-3xl sm:text-4xl font-semibold italic leading-tight"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {t.welcome.title}
          </h1>

          <p
            id="welcome-modal-desc"
            className="mx-auto mt-4 max-w-md text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.welcome.message}
          </p>
        </div>

        {/* Small TTS Speaker Button */}
        {speechSupported && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={isReadingWelcome ? onStopSpeech : onSpeakWelcome}
              aria-label={isReadingWelcome ? t.welcome.stopListenBtn : t.welcome.listenBtn}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                isReadingWelcome ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              {isReadingWelcome ? (
                <Square className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isReadingWelcome ? t.welcome.stopListenBtn : t.welcome.listenBtn}
              </span>
            </button>
          </div>
        )}

        {/* Primary Enter Button: Pale lavender + purple border -> Full purple + white on hover/click */}
        <div className="mt-6">
          <button
            ref={enterBtnRef}
            type="button"
            onClick={onEnter}
            aria-label={t.welcome.enterBtn}
            className="welcome-enter-btn min-h-[52px] w-full rounded-2xl px-6 py-3.5 text-base font-semibold whitespace-nowrap cursor-pointer"
          >
            {t.welcome.enterBtn}
          </button>
        </div>

        {/* Safety Quick Links Below */}
        <div
          className="mt-5 flex flex-wrap items-center justify-center gap-4 pt-4 border-t text-xs sm:text-sm"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <button
            type="button"
            onClick={onActivateRecipeMode}
            aria-label={t.welcome.recipeLink}
            className="nirmala-btn-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 font-medium underline underline-offset-4 whitespace-nowrap cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.welcome.recipeLink}</span>
          </button>

          <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>
            ·
          </span>

          <button
            type="button"
            onClick={onQuickExit}
            aria-label={t.welcome.quickExitLink}
            className="nirmala-btn-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 font-semibold underline underline-offset-4 whitespace-nowrap cursor-pointer"
            style={{ color: 'var(--danger-bg)' }}
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.welcome.quickExitLink}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
