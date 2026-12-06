import { Flower2, RotateCcw, Search, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { CategoryId, CityName, Language } from '../data/content';
import { CITIES, HELP_CATEGORIES, UI_COPY } from '../data/content';

interface HeroSearchProps {
  lang: Language;
  selectedCategory: CategoryId | 'all';
  selectedCity: CityName | 'all';
  onChangeCategory: (category: CategoryId | 'all') => void;
  onChangeCity: (city: CityName | 'all') => void;
  onSearchSubmit: () => void;
  onResetFilters: () => void;
}

const HERO_IMG = '/src/assets/images/hero_nirmala_sanctuary_1796178217504.jpg';

export function HeroSearch({
  lang,
  selectedCategory,
  selectedCity,
  onChangeCategory,
  onChangeCity,
  onSearchSubmit,
  onResetFilters,
}: HeroSearchProps) {
  const t = UI_COPY[lang];
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="top" className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16">
      {/* Gentle decorative floating lavender orb (purely atmospheric, zero text) */}
      <div
        aria-hidden="true"
        className="animate-gentle-float pointer-events-none absolute -top-16 right-8 h-56 w-56 rounded-full opacity-45 blur-3xl"
        style={{ backgroundColor: 'var(--bg-subtle)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-6xl px-4 sm:px-6"
      >
        {/* Privacy Guarantee Notice with gentle floating shield/flower icons */}
        <div
          className="mb-8 inline-flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-xs sm:text-sm font-medium"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-accent)',
          }}
        >
          <ShieldCheck className="animate-gentle-float h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.privacyNotice}</span>
        </div>

        {/* Balanced 2-Column Editorial Hero */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <p
                className="inline-flex items-center gap-2 text-sm font-medium"
                style={{ color: 'var(--text-accent)' }}
              >
                <Flower2 className="animate-gentle-float h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {t.tagline} · {t.hero.kicker}
                </span>
              </p>
              <h1
                className="font-display mt-3 font-semibold tracking-tight leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  color: 'var(--text-accent)',
                  textWrap: 'balance',
                }}
              >
                {t.hero.headline}
              </h1>
              <p
                className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.hero.subheadline}
              </p>
            </div>

            {/* Interactive Directory Filter Form */}
            <form
              onSubmit={handleSubmit}
              aria-label={t.hero.searchBtn}
              className="nirmala-card rounded-3xl p-5 sm:p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="filter-category"
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {t.hero.categoryLabel}
                  </label>
                  <select
                    id="filter-category"
                    value={selectedCategory}
                    onChange={(e) => onChangeCategory(e.target.value as CategoryId | 'all')}
                    aria-label={t.hero.categoryLabel}
                    className="min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <option value="all">{t.hero.allCategories}</option>
                    {HELP_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.title[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-city"
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: 'var(--text-accent)' }}
                  >
                    {t.hero.cityLabel}
                  </label>
                  <select
                    id="filter-city"
                    value={selectedCity}
                    onChange={(e) => onChangeCity(e.target.value as CityName | 'all')}
                    aria-label={t.hero.cityLabel}
                    className="min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <option value="all">{t.hero.allCities}</option>
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 pb-1">
                <button
                  type="submit"
                  aria-label={t.hero.searchBtn}
                  className="btn-3d-primary btn-3d-hero inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.searchBtn}</span>
                </button>

                {(selectedCategory !== 'all' || selectedCity !== 'all') && (
                  <button
                    type="button"
                    onClick={onResetFilters}
                    aria-label={t.hero.resetBtn}
                    className="btn-3d-soft inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.hero.resetBtn}</span>
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Right Column Visual Anchor with subtle floating lavender botanical corner */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="animate-gentle-float pointer-events-none absolute -bottom-3 -left-3 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--accent-primary)',
              }}
            >
              <Flower2 className="h-5 w-5" />
            </div>

            <div
              className="h-full overflow-hidden rounded-3xl border"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-soft)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              {!imgError ? (
                <img
                  src={HERO_IMG}
                  alt={t.hero.heroImgAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-72 w-full object-cover lg:h-full"
                />
              ) : (
                <div
                  className="flex h-72 lg:h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
                  style={{ color: 'var(--text-accent)' }}
                >
                  <ShieldCheck className="animate-gentle-float h-12 w-12" aria-hidden="true" />
                  <p className="font-display text-2xl italic">{t.brand}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {t.tagline}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
