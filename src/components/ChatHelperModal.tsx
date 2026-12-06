import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Language, Organization } from '../data/content';
import { UI_COPY } from '../data/content';

interface ChatHelperModalProps {
  organization: Organization | null;
  lang: Language;
  onClose: () => void;
}

export function ChatHelperModal({
  organization,
  lang,
  onClose,
}: ChatHelperModalProps) {
  const t = UI_COPY[lang];
  const [message, setMessage] = useState<string>(t.chatModal.defaultTemplate);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMessage(UI_COPY[lang].chatModal.defaultTemplate);
    setCopied(false);
  }, [lang, organization]);

  useEffect(() => {
    if (organization) {
      closeRef.current?.focus();
    }
  }, [organization]);

  if (!organization) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const whatsappUrl = `https://wa.me/${organization.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm"
      style={{ backgroundColor: 'var(--backdrop-welcome)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="nirmala-card relative w-full max-w-lg rounded-3xl p-6 sm:p-7"
        style={{ boxShadow: 'var(--shadow-hover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-start justify-between gap-4 pb-4 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
              {organization.name[lang]} · {organization.city}
            </p>
            <h2
              id="chat-modal-title"
              className="font-display mt-1 text-xl sm:text-2xl font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.chatModal.title}
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.chatModal.closeBtn}
            className="btn-3d-soft inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t.chatModal.subtitle}
        </p>

        <div className="mt-4">
          <label
            htmlFor="safe-chat-message"
            className="block text-xs font-semibold mb-1.5"
            style={{ color: 'var(--text-accent)' }}
          >
            {t.chatModal.messageLabel}
          </label>
          <textarea
            id="safe-chat-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-2xl border p-3.5 text-sm leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-strong)',
            }}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 pb-1">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={t.chatModal.copyBtn}
            className="btn-3d-soft inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
          >
            {copied ? (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? t.chatModal.copiedBtn : t.chatModal.copyBtn}</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.chatModal.openWhatsappBtn} (${organization.name[lang]})`}
            className="btn-3d-primary inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
          >
            <span>{t.chatModal.openWhatsappBtn}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
