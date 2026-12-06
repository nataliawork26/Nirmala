import { MessageSquare, Phone, RotateCcw, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import type { CategoryId, CityName, Language, Organization } from '../data/content';
import { HELP_CATEGORIES, UI_COPY } from '../data/content';

interface DirectorySectionProps {
  lang: Language;
  organizations: Organization[];
  selectedCategory: CategoryId | 'all';
  selectedCity: CityName | 'all';
  onResetFilters: () => void;
  onSpeakText: (text: string, label: string) => void;
  onOpenChatHelper: (org: Organization) => void;
}

export function DirectorySection({
  lang,
  organizations,
  selectedCategory,
  selectedCity,
  onResetFilters,
  onSpeakText,
  onOpenChatHelper,
}: DirectorySectionProps) {
  const t = UI_COPY[lang];

  const getCategoryTitle = (catId: CategoryId) => {
    const found = HELP_CATEGORIES.find((c) => c.id === catId);
    return found ? found.title[lang] : catId;
  };

  return (
    <section
      id="directory"
      aria-labelledby="directory-heading"
      className="py-12 sm:py-16 border-t"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="directory-heading"
              className="font-display text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
            >
              {t.directory.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.directory.subheading}
            </p>
          </div>

          <div
            className="text-sm font-semibold tabular-nums"
            style={{ color: 'var(--text-accent)' }}
            aria-live="polite"
          >
            {organizations.length} {t.directory.resultsCount}
            {(selectedCategory !== 'all' || selectedCity !== 'all') && (
              <span className="ml-2 font-normal" style={{ color: 'var(--text-muted)' }}>
                · {selectedCategory !== 'all' ? getCategoryTitle(selectedCategory) : t.hero.allCategories}
                {' / '}
                {selectedCity !== 'all' ? selectedCity : t.hero.allCities}
              </span>
            )}
          </div>
        </div>

        {organizations.length === 0 ? (
          <div className="nirmala-card mt-8 rounded-3xl p-8 text-center">
            <h3
              className="font-display text-xl font-semibold"
              style={{ color: 'var(--text-accent)' }}
            >
              {t.directory.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
              {t.directory.emptyDesc}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              aria-label={t.directory.showAllBtn}
              className="btn-3d-primary mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.directory.showAllBtn}</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {organizations.map((org) => {
              const categoryName = getCategoryTitle(org.category);
              const cardNarration = `${org.name[lang]}. ${categoryName}, ${org.city}. ${org.hours[lang]}. ${org.description[lang]}. ${org.textFriendlyNote[lang]}`;

              return (
                <article
                  key={org.id}
                  className="nirmala-card nirmala-card-interactive flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p
                          className="text-xs font-semibold"
                          style={{ color: 'var(--text-accent)' }}
                        >
                          <span>{categoryName}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{org.city}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{org.hours[lang]}</span>
                        </p>

                        <h3
                          className="font-display mt-1.5 text-xl font-semibold leading-snug"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {org.name[lang]}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSpeakText(cardNarration, org.name[lang])}
                        aria-label={`${t.ttsControls.readCardAria}: ${org.name[lang]}`}
                        className="btn-3d-soft inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p
                      className="mt-3 text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {org.description[lang]}
                    </p>

                    <p
                      className="mt-3 flex items-start gap-2 text-xs sm:text-sm"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <MessageSquare
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-primary)' }}
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold" style={{ color: 'var(--text-accent)' }}>
                          {t.directory.textBadge}:
                        </strong>{' '}
                        {org.textFriendlyNote[lang]}
                      </span>
                    </p>
                  </div>

                  <div
                    className="mt-5 flex flex-wrap items-center gap-3 pt-4 pb-1 border-t"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenChatHelper(org)}
                      aria-label={`${t.directory.whatsappBtn} - ${org.name[lang]}`}
                      className="btn-3d-primary inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.directory.whatsappBtn}</span>
                    </button>

                    <a
                      href={`tel:${org.phone}`}
                      aria-label={`${t.directory.callBtn} ${org.name[lang]} (${org.phone})`}
                      className="btn-3d-soft inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.directory.callBtn}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </motion.div>
    </section>
  );
}
