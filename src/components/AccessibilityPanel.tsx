import {
  BookOpen,
  Contrast,
  Gauge,
  Pause,
  Play,
  Sparkles,
  Square,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import type { Language } from '../data/content';
import { UI_COPY } from '../data/content';
import type { SpeechSpeed, SpeechStatus } from '../hooks/useSpeechReader';

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  dyslexiaMode: boolean;
  reduceMotion: boolean;
}

interface AccessibilityPanelProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  settings: AccessibilitySettings;
  onToggleSetting: (key: keyof AccessibilitySettings) => void;
  speechSupported: boolean;
  speechStatus: SpeechStatus;
  speechSpeed: SpeechSpeed;
  activeSpeechLabel: string;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
  onReadPage: () => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onStopSpeech: () => void;
}

export function AccessibilityPanel({
  open,
  onClose,
  lang,
  settings,
  onToggleSetting,
  speechSupported,
  speechStatus,
  speechSpeed,
  activeSpeechLabel,
  onChangeSpeechSpeed,
  onReadPage,
  onPauseSpeech,
  onResumeSpeech,
  onStopSpeech,
}: AccessibilityPanelProps) {
  if (!open) return null;

  const t = UI_COPY[lang];

  return (
    <section
      id="accessibility-panel"
      aria-label={t.accessibilityTitle}
      className="border-b py-6"
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2
              className="font-display text-xl sm:text-2xl font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              {t.accessibilityTitle}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
              {t.accessibilitySubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.education.closeModalBtn}
            className="btn-3d-soft inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{t.chatModal.closeBtn}</span>
          </button>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          {/* TTS Controls for Blind / Low Vision + Visual Status for Deaf / Hard of Hearing */}
          <div
            className="nirmala-card rounded-2xl p-5 lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <Volume2 className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {t.ttsControls.heading}
              </h3>
            </div>

            {speechSupported ? (
              <>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {speechStatus === 'idle' && (
                    <button
                      type="button"
                      onClick={onReadPage}
                      aria-label={t.ttsControls.playPage}
                      className="btn-3d-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>{t.ttsControls.playPage}</span>
                    </button>
                  )}

                  {speechStatus === 'speaking' && (
                    <button
                      type="button"
                      onClick={onPauseSpeech}
                      aria-label={t.ttsControls.pause}
                      className="btn-3d-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>{t.ttsControls.pause}</span>
                    </button>
                  )}

                  {speechStatus === 'paused' && (
                    <button
                      type="button"
                      onClick={onResumeSpeech}
                      aria-label={t.ttsControls.resume}
                      className="btn-3d-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>{t.ttsControls.resume}</span>
                    </button>
                  )}

                  {speechStatus !== 'idle' && (
                    <button
                      type="button"
                      onClick={onStopSpeech}
                      aria-label={t.ttsControls.stop}
                      className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <Square className="h-4 w-4" aria-hidden="true" />
                      <span>{t.ttsControls.stop}</span>
                    </button>
                  )}

                  {/* Speed selector */}
                  <div
                    role="group"
                    aria-label={t.ttsControls.speedLabel}
                    className="ml-auto flex items-center gap-1.5 rounded-xl border p-1"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-soft)',
                    }}
                  >
                    <Gauge className="mx-1.5 h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => onChangeSpeechSpeed(0.8)}
                      aria-pressed={speechSpeed === 0.8}
                      aria-label={`${t.ttsControls.speedLabel}: ${t.ttsControls.speedSlow}`}
                      className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        speechSpeed === 0.8 ? 'btn-3d-primary' : 'btn-3d-soft'
                      }`}
                    >
                      {t.ttsControls.speedSlow}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSpeechSpeed(1.0)}
                      aria-pressed={speechSpeed === 1.0}
                      aria-label={`${t.ttsControls.speedLabel}: ${t.ttsControls.speedNormal}`}
                      className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        speechSpeed === 1.0 ? 'btn-3d-primary' : 'btn-3d-soft'
                      }`}
                    >
                      {t.ttsControls.speedNormal}
                    </button>
                  </div>
                </div>

                {/* Clear visual status indicator for Deaf / Hard of Hearing & Screen Readers */}
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {speechStatus === 'idle' && t.ttsControls.statusIdle}
                  {speechStatus === 'speaking' &&
                    `${t.ttsControls.statusSpeaking} ${activeSpeechLabel}`}
                  {speechStatus === 'paused' &&
                    `${t.ttsControls.statusPaused} ${activeSpeechLabel}`}
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                {t.ttsControls.unsupported}
              </p>
            )}
          </div>

          {/* Visual, Motor & Cognitive Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:col-span-6">
            <button
              type="button"
              onClick={() => onToggleSetting('largeText')}
              aria-pressed={settings.largeText}
              aria-label={t.visualCognitiveControls.largerText}
              className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-semibold cursor-pointer ${
                settings.largeText ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm">
                <Type className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.visualCognitiveControls.largerText}</span>
              </span>
              <span className="text-xs font-bold uppercase">
                {settings.largeText ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSetting('highContrast')}
              aria-pressed={settings.highContrast}
              aria-label={t.visualCognitiveControls.highContrast}
              className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-semibold cursor-pointer ${
                settings.highContrast ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm">
                <Contrast className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.visualCognitiveControls.highContrast}</span>
              </span>
              <span className="text-xs font-bold uppercase">
                {settings.highContrast ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSetting('dyslexiaMode')}
              aria-pressed={settings.dyslexiaMode}
              aria-label={t.visualCognitiveControls.dyslexiaMode}
              className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-semibold cursor-pointer ${
                settings.dyslexiaMode ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm">
                <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.visualCognitiveControls.dyslexiaMode}</span>
              </span>
              <span className="text-xs font-bold uppercase">
                {settings.dyslexiaMode ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSetting('reduceMotion')}
              aria-pressed={settings.reduceMotion}
              aria-label={t.visualCognitiveControls.reduceMotion}
              className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left font-semibold cursor-pointer ${
                settings.reduceMotion ? 'btn-3d-primary' : 'btn-3d-soft'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm">
                <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.visualCognitiveControls.reduceMotion}</span>
              </span>
              <span className="text-xs font-bold uppercase">
                {settings.reduceMotion ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
