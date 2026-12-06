import {
  AlertTriangle,
  Camera,
  Check,
  Copy,
  DoorOpen,
  HeartPulse,
  MapPin,
  MessageSquare,
  Phone,
  Scale,
  ShieldCheck,
  Users,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { GuidePoint, Language } from '../data/content';
import { THREE_PHASE_GUIDE, UI_COPY } from '../data/content';

interface ThreePhaseGuideProps {
  lang: Language;
  onSpeakText: (text: string, label: string) => void;
}

function renderPointIcon(icon: GuidePoint['icon']) {
  const cls = 'h-5 w-5 shrink-0';
  switch (icon) {
    case 'alert':
      return <AlertTriangle className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'door':
      return <DoorOpen className={cls} aria-hidden="true" />;
    case 'pin':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'message':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
  }
}

export function ThreePhaseGuide({ lang, onSpeakText }: ThreePhaseGuideProps) {
  const t = UI_COPY[lang];
  const [activePhaseId, setActivePhaseId] = useState<'before' | 'during' | 'after'>('before');
  const [copiedEmergency, setCopiedEmergency] = useState(false);

  const activePhase =
    THREE_PHASE_GUIDE.find((p) => p.id === activePhaseId) ?? THREE_PHASE_GUIDE[0];

  const handleCopyEmergency = async () => {
    try {
      await navigator.clipboard.writeText(t.guide.emergencyTemplate);
      setCopiedEmergency(true);
      setTimeout(() => setCopiedEmergency(false), 2500);
    } catch {
      // Fallback ignored gracefully in non-clipboard contexts
    }
  };

  const phaseNarration = `${activePhase.number}. ${activePhase.title[lang]}, ${activePhase.subtitle[lang]}. ${activePhase.summary[lang]}. ${activePhase.points
    .map((pt) => `${pt.title[lang]}: ${pt.detail[lang]}`)
    .join('. ')}`;

  return (
    <section
      id="guide"
      aria-labelledby="guide-heading"
      className="py-12 sm:py-16 border-t"
      style={{
        backgroundColor: 'var(--bg-soft)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="max-w-2xl">
          <h2
            id="guide-heading"
            className="font-display text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {t.guide.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t.guide.subheading}
          </p>
        </div>

        {/* 3 Sequential Phase Tabs with 3D tactile depth & clear unpressed vs pressed contrast */}
        <div
          role="tablist"
          aria-label={t.guide.heading}
          className="mt-8 grid gap-4 sm:grid-cols-3 pb-1"
        >
          {THREE_PHASE_GUIDE.map((phase) => {
            const isSelected = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                role="tab"
                type="button"
                id={`tab-${phase.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${phase.id}`}
                onClick={() => setActivePhaseId(phase.id)}
                className={`flex min-h-[80px] flex-col items-start justify-center rounded-2xl p-5 text-left cursor-pointer ${
                  isSelected ? 'card-3d-active' : 'card-3d-soft'
                }`}
              >
                <span className="text-xs font-semibold opacity-90 tabular-nums">
                  {phase.number}. {phase.subtitle[lang]}
                </span>
                <span className="font-display mt-1 text-lg sm:text-xl font-semibold">
                  {phase.title[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <div
          role="tabpanel"
          id={`panel-${activePhase.id}`}
          aria-labelledby={`tab-${activePhase.id}`}
          className="nirmala-card mt-5 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
                {activePhase.number}. {activePhase.subtitle[lang]}
              </p>
              <h3
                className="font-display mt-1 text-2xl sm:text-3xl font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                {activePhase.title[lang]}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {activePhase.summary[lang]}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSpeakText(phaseNarration, activePhase.title[lang])}
              aria-label={`${t.guide.readPhaseBtn}: ${activePhase.title[lang]}`}
              className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.guide.readPhaseBtn}</span>
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {activePhase.points.map((point) => (
              <div
                key={point.id}
                className="nirmala-card-interactive rounded-2xl border p-5"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    color: 'var(--text-accent)',
                  }}
                >
                  {renderPointIcon(point.icon)}
                </div>
                <h4
                  className="mt-4 text-base font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {point.title[lang]}
                </h4>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {point.detail[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Embedded Quick Emergency Access in Phase 2 (Saat Kejadian) with gentle floating motion */}
          {activePhase.id === 'during' && (
            <div
              className="mt-6 rounded-2xl border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h4 className="text-base font-bold" style={{ color: 'var(--text-accent)' }}>
                    {t.guide.emergencyBoxTitle}
                  </h4>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-primary)' }}>
                    {t.guide.emergencyBoxDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pb-1">
                  <a
                    href="tel:129"
                    aria-label={t.guide.sapaCall}
                    className="animate-gentle-float btn-3d-primary btn-3d-hero inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.guide.sapaCall}</span>
                  </a>

                  <a
                    href="tel:112"
                    aria-label={t.guide.nationalEmergency}
                    className="animate-gentle-float btn-3d-danger btn-3d-hero inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.guide.nationalEmergency}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmergency}
                    aria-label={t.guide.copyEmergencyMsg}
                    className="btn-3d-soft inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {copiedEmergency ? (
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {copiedEmergency ? t.guide.copiedEmergencyMsg : t.guide.copyEmergencyMsg}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
