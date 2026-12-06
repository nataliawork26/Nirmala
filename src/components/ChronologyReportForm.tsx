import {
  Check,
  CheckSquare,
  ChefHat,
  Copy,
  Download,
  Lock,
  Mic,
  MicOff,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Language } from '../data/content';
import {
  INCIDENT_CATEGORIES,
  NEEDED_ASSISTANCE_OPTIONS,
  REPORT_WHATSAPP_NUMBER,
  SAFE_CONTACT_OPTIONS,
  UI_COPY,
} from '../data/content';

export type ReportActionType = 'whatsapp' | 'copy' | 'download';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface WindowWithSpeechRecognition extends Window {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
}

export interface ChronologyFormState {
  nameOrInitials: string;
  categoryId: string;
  timeAndLocation: string;
  chronology: string;
  neededAssistance: string[];
  safeContactMethod: 'whatsapp' | 'email' | 'save_only';
  safeContactValue: string;
}

export const INITIAL_CHRONOLOGY_FORM: ChronologyFormState = {
  nameOrInitials: '',
  categoryId: INCIDENT_CATEGORIES[0].id,
  timeAndLocation: '',
  chronology: '',
  neededAssistance: [],
  safeContactMethod: 'whatsapp',
  safeContactValue: '',
};

interface ChronologyReportFormProps {
  lang: Language;
  formState: ChronologyFormState;
  onChangeForm: (updater: (prev: ChronologyFormState) => ChronologyFormState) => void;
  onActivateRecipeMode: () => void;
  onSpeakText: (text: string, label: string) => void;
  onReportCompleted: (action: ReportActionType) => void;
}

export function ChronologyReportForm({
  lang,
  formState,
  onChangeForm,
  onActivateRecipeMode,
  onSpeakText,
  onReportCompleted,
}: ChronologyReportFormProps) {
  const t = UI_COPY[lang];
  const rf = t.reportForm;

  const [isRecording, setIsRecording] = useState(false);
  const [voiceStatusMsg, setVoiceStatusMsg] = useState<string>('');
  const [copiedInline, setCopiedInline] = useState(false);
  const [validationNotice, setValidationNotice] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const speechRecSupported =
    typeof window !== 'undefined' &&
    Boolean(
      (window as WindowWithSpeechRecognition).SpeechRecognition ||
        (window as WindowWithSpeechRecognition).webkitSpeechRecognition
    );

  // Stop voice recording cleanly on language change or unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors on unmount
        }
        recognitionRef.current = null;
      }
    };
  }, [lang]);

  useEffect(() => {
    setIsRecording(false);
    setVoiceStatusMsg('');
  }, [lang]);

  const toggleVoiceRecording = () => {
    if (!speechRecSupported) {
      setVoiceStatusMsg(rf.voiceUnsupported);
      return;
    }

    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      setIsRecording(false);
      setVoiceStatusMsg(rf.voiceStopped);
      return;
    }

    const win = window as WindowWithSpeechRecognition;
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceStatusMsg(rf.voiceUnsupported);
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = lang === 'id' ? 'id-ID' : 'en-US';
      recognition.continuous = true;
      recognition.interimResults = false;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          if (result.isFinal && result[0]?.transcript) {
            finalTranscript += `${result[0].transcript.trim()} `;
          }
        }
        if (finalTranscript.trim()) {
          setValidationNotice(false);
          onChangeForm((prev) => {
            const separator =
              prev.chronology.trim().length > 0 && !prev.chronology.endsWith(' ')
                ? ' '
                : '';
            return {
              ...prev,
              chronology: `${prev.chronology}${separator}${finalTranscript.trim()}`,
            };
          });
        }
      };

      recognition.onerror = () => {
        setIsRecording(false);
        setVoiceStatusMsg(rf.voiceError);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
      setVoiceStatusMsg(rf.voiceListening);
    } catch {
      setIsRecording(false);
      setVoiceStatusMsg(rf.voiceError);
    }
  };

  const toggleAssistance = (id: string) => {
    setValidationNotice(false);
    onChangeForm((prev) => {
      const exists = prev.neededAssistance.includes(id);
      return {
        ...prev,
        neededAssistance: exists
          ? prev.neededAssistance.filter((item) => item !== id)
          : [...prev.neededAssistance, id],
      };
    });
  };

  const buildFormattedReport = (): string => {
    const categoryObj = INCIDENT_CATEGORIES.find((c) => c.id === formState.categoryId);
    const categoryLabel = categoryObj ? categoryObj.label[lang] : formState.categoryId;

    const assistanceLabels =
      formState.neededAssistance.length > 0
        ? formState.neededAssistance
            .map(
              (id) =>
                NEEDED_ASSISTANCE_OPTIONS.find((opt) => opt.id === id)?.label[lang] ?? id
            )
            .join(', ')
        : rf.notFilledValue;

    const contactObj = SAFE_CONTACT_OPTIONS.find(
      (c) => c.id === formState.safeContactMethod
    );
    const contactLabel = contactObj ? contactObj.label[lang] : formState.safeContactMethod;
    const contactInfo =
      formState.safeContactMethod !== 'save_only' && formState.safeContactValue.trim()
        ? `${contactLabel} (${formState.safeContactValue.trim()})`
        : contactLabel;

    const lines = [
      rf.reportDocTitle,
      '========================================',
      `${rf.nameLabel}: ${formState.nameOrInitials.trim() || rf.anonymousValue}`,
      `${rf.categoryLabel}: ${categoryLabel}`,
      `${rf.timeLocationLabel}: ${formState.timeAndLocation.trim() || rf.notFilledValue}`,
      `${rf.assistanceLabel}: ${assistanceLabels}`,
      `${rf.safeContactLabel}: ${contactInfo}`,
      '',
      `${rf.chronologyLabel}:`,
      formState.chronology.trim() || rf.notFilledValue,
      '========================================',
    ];
    return lines.join('\n');
  };

  const hasMeaningfulInput =
    formState.chronology.trim().length > 0 ||
    formState.timeAndLocation.trim().length > 0 ||
    formState.neededAssistance.length > 0;

  const formattedReportText = buildFormattedReport();
  const whatsappUrl = `https://wa.me/${REPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedReportText
  )}`;

  const handleSendWhatsapp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasMeaningfulInput) {
      e.preventDefault();
      setValidationNotice(true);
      return;
    }
    setValidationNotice(false);
    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      setIsRecording(false);
    }
    onReportCompleted('whatsapp');
  };

  const handleCopyChronology = async () => {
    if (!hasMeaningfulInput) {
      setValidationNotice(true);
      return;
    }
    setValidationNotice(false);
    try {
      await navigator.clipboard.writeText(formattedReportText);
      setCopiedInline(true);
      setTimeout(() => setCopiedInline(false), 2500);
    } catch {
      // Gracefully continue to confirmation modal
    }
    onReportCompleted('copy');
  };

  const handleDownloadTxt = () => {
    if (!hasMeaningfulInput) {
      setValidationNotice(true);
      return;
    }
    setValidationNotice(false);
    const blob = new Blob([formattedReportText], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${rf.filePrefix}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    onReportCompleted('download');
  };

  const handleDisguiseClick = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      setIsRecording(false);
    }
    onActivateRecipeMode();
  };

  const formNarration = `${rf.heading}. ${rf.privacyNote}. ${rf.nameLabel}. ${rf.categoryLabel}. ${rf.timeLocationLabel}. ${rf.chronologyLabel}. ${rf.chronologyHint}. ${rf.assistanceLabel}. ${rf.safeContactLabel}.`;

  return (
    <section
      id="report-form"
      aria-labelledby="report-form-heading"
      className="py-12 sm:py-16 border-t"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl px-4 sm:px-6"
      >
        {/* Calming Anonymity & Zero-Storage Notice above form */}
        <div
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm font-medium"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-accent)',
          }}
        >
          <span className="inline-flex items-center gap-2.5">
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{rf.privacyNote}</span>
          </span>

          <button
            type="button"
            onClick={() => onSpeakText(formNarration, rf.heading)}
            aria-label={rf.readGuideBtn}
            className="btn-3d-soft inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{rf.readGuideBtn}</span>
          </button>
        </div>

        <div className="nirmala-card rounded-3xl p-6 sm:p-8">
          {/* Form Heading + Quick Recipe Mode Disguise Button right next to title */}
          <div
            className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <h2
              id="report-form-heading"
              className="font-display max-w-2xl text-2xl sm:text-3xl font-semibold leading-snug"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {rf.heading}
            </h2>

            <button
              type="button"
              onClick={handleDisguiseClick}
              aria-label={rf.quickDisguiseAria}
              className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{rf.quickDisguiseBtn}</span>
            </button>
          </div>

          <div className="mt-6 space-y-6">
            {/* 1. Name / Initials (Optional) + Incident Category */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="report-name"
                  className="block text-sm font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {rf.nameLabel}
                </label>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {rf.nameHint}
                </p>
                <input
                  id="report-name"
                  type="text"
                  value={formState.nameOrInitials}
                  onChange={(e) =>
                    onChangeForm((prev) => ({ ...prev, nameOrInitials: e.target.value }))
                  }
                  placeholder={rf.namePlaceholder}
                  className="mt-2 min-h-[48px] w-full rounded-xl border px-3.5 py-2.5 text-sm sm:text-base"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-strong)',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="report-category"
                  className="block text-sm font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {rf.categoryLabel}
                </label>
                <p className="mt-0.5 text-xs opacity-0 select-none" aria-hidden="true">
                  {rf.nameHint}
                </p>
                <select
                  id="report-category"
                  value={formState.categoryId}
                  onChange={(e) =>
                    onChangeForm((prev) => ({ ...prev, categoryId: e.target.value }))
                  }
                  aria-label={rf.categoryLabel}
                  className="mt-2 min-h-[48px] w-full rounded-xl border px-3.5 py-2.5 text-sm sm:text-base font-medium"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {INCIDENT_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 2. Approximate Time & Location */}
            <div>
              <label
                htmlFor="report-time-location"
                className="block text-sm font-semibold"
                style={{ color: 'var(--text-accent)' }}
              >
                {rf.timeLocationLabel}
              </label>
              <input
                id="report-time-location"
                type="text"
                value={formState.timeAndLocation}
                onChange={(e) => {
                  setValidationNotice(false);
                  onChangeForm((prev) => ({
                    ...prev,
                    timeAndLocation: e.target.value,
                  }));
                }}
                placeholder={rf.timeLocationPlaceholder}
                className="mt-2 min-h-[48px] w-full rounded-xl border px-3.5 py-2.5 text-sm sm:text-base"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            </div>

            {/* 3. Spacious Chronology Textarea + Voice-to-Text Microphone Button */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="report-chronology"
                  className="block text-sm font-semibold"
                  style={{ color: 'var(--text-accent)' }}
                >
                  {rf.chronologyLabel}
                </label>

                <button
                  type="button"
                  onClick={toggleVoiceRecording}
                  aria-pressed={isRecording}
                  aria-label={isRecording ? rf.voiceStopBtn : rf.voiceStartBtn}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                    isRecording ? 'btn-3d-danger' : 'btn-3d-soft'
                  }`}
                >
                  {isRecording ? (
                    <MicOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{isRecording ? rf.voiceStopBtn : rf.voiceStartBtn}</span>
                </button>
              </div>

              <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {rf.chronologyHint}
              </p>

              {voiceStatusMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-accent)',
                  }}
                >
                  {voiceStatusMsg}
                </div>
              )}

              <textarea
                id="report-chronology"
                rows={6}
                value={formState.chronology}
                onChange={(e) => {
                  setValidationNotice(false);
                  onChangeForm((prev) => ({ ...prev, chronology: e.target.value }));
                }}
                placeholder={rf.chronologyPlaceholder}
                className="mt-2.5 w-full rounded-2xl border p-4 text-sm sm:text-base leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-strong)',
                }}
              />
            </div>

            {/* 4. Multi-select Checkboxes: Needed Assistance */}
            <fieldset>
              <legend
                className="text-sm font-semibold"
                style={{ color: 'var(--text-accent)' }}
              >
                {rf.assistanceLabel}
              </legend>

              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 pb-1">
                {NEEDED_ASSISTANCE_OPTIONS.map((opt) => {
                  const checked = formState.neededAssistance.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleAssistance(opt.id)}
                      className={`flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-semibold cursor-pointer ${
                        checked ? 'card-3d-active' : 'card-3d-soft'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5 shrink-0 opacity-70" aria-hidden="true" />
                      )}
                      <span>{opt.label[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 5. Safe Way to Contact Back */}
            <fieldset>
              <legend
                className="text-sm font-semibold"
                style={{ color: 'var(--text-accent)' }}
              >
                {rf.safeContactLabel}
              </legend>

              <div className="mt-3 grid gap-3 sm:grid-cols-3 pb-1">
                {SAFE_CONTACT_OPTIONS.map((opt) => {
                  const selected = formState.safeContactMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() =>
                        onChangeForm((prev) => ({
                          ...prev,
                          safeContactMethod: opt.id,
                        }))
                      }
                      className={`flex min-h-[54px] items-center gap-2.5 rounded-xl px-4 py-3 text-left text-xs sm:text-sm font-semibold cursor-pointer ${
                        selected ? 'card-3d-active' : 'card-3d-soft'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2"
                        style={{
                          borderColor: selected ? '#ffffff' : 'var(--accent-primary)',
                        }}
                      >
                        {selected && (
                          <span className="h-2 w-2 rounded-full bg-current" />
                        )}
                      </span>
                      <span>{opt.label[lang]}</span>
                    </button>
                  );
                })}
              </div>

              {formState.safeContactMethod !== 'save_only' && (
                <div className="mt-4">
                  <label
                    htmlFor="report-contact-detail"
                    className="block text-xs font-semibold"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {formState.safeContactMethod === 'whatsapp'
                      ? rf.safeContactDetailWhatsapp
                      : rf.safeContactDetailEmail}
                  </label>
                  <input
                    id="report-contact-detail"
                    type={formState.safeContactMethod === 'email' ? 'email' : 'tel'}
                    value={formState.safeContactValue}
                    onChange={(e) =>
                      onChangeForm((prev) => ({
                        ...prev,
                        safeContactValue: e.target.value,
                      }))
                    }
                    placeholder={
                      formState.safeContactMethod === 'whatsapp'
                        ? rf.safeContactPlaceholderWhatsapp
                        : rf.safeContactPlaceholderEmail
                    }
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-strong)',
                    }}
                  />
                </div>
              )}
            </fieldset>

            {/* Gentle validation feedback (non-blocking, accessible live region) */}
            {validationNotice && (
              <div
                role="alert"
                className="rounded-2xl border px-4 py-3 text-sm font-medium"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--danger-bg)',
                  color: 'var(--text-primary)',
                }}
              >
                {rf.emptyWarning}
              </div>
            )}

            {/* 6. Zero-Backend Report Actions */}
            <div
              className="flex flex-wrap items-center gap-3.5 pt-5 pb-1 border-t"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendWhatsapp}
                aria-label={rf.sendWhatsappBtn}
                className="btn-3d-primary btn-3d-hero inline-flex min-h-[50px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-semibold whitespace-nowrap"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{rf.sendWhatsappBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyChronology}
                aria-label={rf.copyBtn}
                className="btn-3d-soft inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {copiedInline ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copiedInline ? rf.copiedInline : rf.copyBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadTxt}
                aria-label={rf.downloadBtn}
                className="btn-3d-soft inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{rf.downloadBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
