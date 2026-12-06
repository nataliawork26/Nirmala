import { ArrowUpRight, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { EducationArticle, Language } from '../data/content';
import { EDUCATION_ARTICLES, UI_COPY } from '../data/content';

interface HowItWorksAndEducationProps {
  lang: Language;
  onOpenArticle: (article: EducationArticle) => void;
}

const ARTICLE_IMG = '/src/assets/images/article_support_circle_1796178217704.jpg';

export function HowItWorksAndEducation({
  lang,
  onOpenArticle,
}: HowItWorksAndEducationProps) {
  const t = UI_COPY[lang];
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* How It Works (3 Editorial Steps) */}
      <section
        aria-labelledby="how-it-works-heading"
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
              id="how-it-works-heading"
              className="font-display text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {t.howItWorks.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.howItWorks.subheading}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {t.howItWorks.steps.map((step) => (
              <div key={step.num} className="nirmala-card nirmala-card-interactive rounded-2xl p-6">
                <span
                  className="font-display text-2xl font-semibold tabular-nums"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {step.num}.
                </span>
                <h3
                  className="font-display mt-2 text-xl font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Brief Education (3 Article Cards opening in modal) */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="py-12 sm:py-16 border-t"
        style={{ borderColor: 'var(--border-hairline)' }}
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
              id="education-heading"
              className="font-display text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {t.education.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.education.subheading}
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {EDUCATION_ARTICLES.map((article, idx) => (
              <article
                key={article.id}
                className="nirmala-card nirmala-card-interactive flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  {idx === 0 && (
                    <div
                      className="aspect-[16/10] w-full overflow-hidden border-b"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-soft)',
                      }}
                    >
                      {!imgError ? (
                        <img
                          src={ARTICLE_IMG}
                          alt={t.education.articleImgAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full items-center justify-center"
                          style={{ color: 'var(--text-accent)' }}
                        >
                          <HeartHandshake className="h-10 w-10" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    <p
                      className="text-xs font-semibold"
                      style={{ color: 'var(--text-accent)' }}
                    >
                      <span>{article.category[lang]}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readTime[lang]}</span>
                    </p>

                    <h3
                      className="font-display mt-2 text-xl font-semibold leading-snug"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {article.title[lang]}
                    </h3>

                    <p
                      className="mt-3 text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {article.excerpt[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    aria-label={`${t.education.readMoreBtn}: ${article.title[lang]}`}
                    className="btn-3d-soft inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    <span>{t.education.readMoreBtn}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
