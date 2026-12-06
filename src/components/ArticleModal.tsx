import { Volume2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import type { EducationArticle, Language } from '../data/content';
import { UI_COPY } from '../data/content';

interface ArticleModalProps {
  article: EducationArticle | null;
  lang: Language;
  onClose: () => void;
  onSpeakText: (text: string, label: string) => void;
}

export function ArticleModal({
  article,
  lang,
  onClose,
  onSpeakText,
}: ArticleModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const t = UI_COPY[lang];

  useEffect(() => {
    if (article) {
      closeButtonRef.current?.focus();
    }
  }, [article]);

  if (!article) return null;

  const fullText = `${article.title[lang]}. ${article.paragraphs[lang].join(' ')} ${t.education.keyTakeawayLabel}: ${article.takeaway[lang]}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm"
      style={{ backgroundColor: 'var(--backdrop-welcome)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="nirmala-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        style={{ boxShadow: 'var(--shadow-hover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-start justify-between gap-4 pb-4 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--text-accent)' }}>
              {article.category[lang]} · {article.readTime[lang]}
            </p>
            <h2
              id="article-modal-title"
              className="font-display mt-1.5 text-2xl sm:text-3xl font-semibold leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {article.title[lang]}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.education.closeModalBtn}
            className="btn-3d-soft inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => onSpeakText(fullText, article.title[lang])}
            aria-label={`${t.education.readArticleBtn}: ${article.title[lang]}`}
            className="btn-3d-soft inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer"
          >
            <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.education.readArticleBtn}</span>
          </button>
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
          {article.paragraphs[lang].map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div
          className="mt-6 rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-accent)' }}>
            {t.education.keyTakeawayLabel}
          </p>
          <p className="mt-1 text-sm sm:text-base font-medium" style={{ color: 'var(--text-primary)' }}>
            {article.takeaway[lang]}
          </p>
        </div>

        <div className="mt-6 flex justify-end pb-1">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.education.closeModalBtn}
            className="btn-3d-primary min-h-[48px] rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
          >
            {t.education.closeModalBtn}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
