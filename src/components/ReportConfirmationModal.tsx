import { ChefHat, Eraser, HeartHandshake, History, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Language } from '../data/content';
import { UI_COPY } from '../data/content';
import type { ReportActionType } from './ChronologyReportForm';

interface ReportConfirmationModalProps {
  actionType: ReportActionType | null;
  lang: Language;
  onClose: () => void;
  onClearForm: () => void;
  onActivateRecipeMode: () => void;
}

export function ReportConfirmationModal({
  actionType,
  lang,
  onClose,
  onClearForm,
  onActivateRecipeMode,
}: ReportConfirmationModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [showSteps, setShowSteps] = useState(false);
  const [formCleared, setFormCleared] = useState(false);
  const t = UI_COPY[lang];
  const rc = t.reportConfirmation;

  useEffect(() => {
    if (actionType) {
      setShowSteps(false);
      setFormCleared(false);
      closeRef.current?.focus();
    }
  }, [actionType]);

  if (!actionType) return null;

  const messageBody =
    actionType === 'whatsapp'
      ? rc.bodyWhatsapp
      : actionType === 'copy'
        ? rc.bodyCopy
        : rc.bodyDownload;

  const handleClear = () => {
    onClearForm();
    setFormCleared(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm"
      style={{ backgroundColor: 'var(--backdrop-welcome)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="nirmala-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8"
        style={{ boxShadow: 'var(--shadow-hover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-start justify-between gap-4 pb-4 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-start gap-3">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: 'var(--bg-soft)',
                color: 'var(--text-accent)',
              }}
            >
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2
              id="report-confirm-title"
              className="font-display text-xl sm:text-2xl font-semibold leading-snug"
              style={{ color: 'var(--text-accent)' }}
            >
              {rc.title}
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={rc.closeBtn}
            className="btn-3d-soft inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p
          className="mt-4 text-sm sm:text-base leading-relaxed"
          style={{ color: 'var(--text-primary)' }}
        >
          {messageBody}
        </p>

        {/* Browser History Reminder Box for Shared Devices */}
        <div
          className="mt-5 rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="flex items-start gap-2.5">
            <History
              className="mt-0.5 h-5 w-5 shrink-0"
              style={{ color: 'var(--text-accent)' }}
              aria-hidden="true"
            />
            <div>
              <h3
                className="text-sm font-bold"
                style={{ color: 'var(--text-accent)' }}
              >
                {rc.historyReminderTitle}
              </h3>
              <p
                className="mt-1 text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {rc.historyReminderDesc}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 pb-1">
            <button
              type="button"
              onClick={() => setShowSteps((prev) => !prev)}
              aria-expanded={showSteps}
              className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <History className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{showSteps ? rc.hideStepsBtn : rc.showStepsBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Eraser className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{rc.clearFormBtn}</span>
            </button>
          </div>

          {formCleared && (
            <p
              role="status"
              aria-live="polite"
              className="mt-2.5 text-xs font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              {rc.clearedNotice}
            </p>
          )}

          {showSteps && (
            <ol
              className="mt-3 space-y-2 border-t pt-3 text-xs sm:text-sm leading-relaxed"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              {rc.browserSteps.map((step, i) => (
                <li key={step} className="flex gap-2">
                  <span className="font-bold tabular-nums" style={{ color: 'var(--text-accent)' }}>
                    {i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pb-1">
          <button
            type="button"
            onClick={onActivateRecipeMode}
            className="btn-3d-soft inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
          >
            <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{rc.recipeModeBtn}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn-3d-primary min-h-[48px] rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
          >
            {rc.closeBtn}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
