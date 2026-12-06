import {
  Accessibility,
  ArrowRight,
  Baby,
  HeartHandshake,
  Home,
  MessageCircleHeart,
  Scale,
  Stethoscope,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { CategoryId, Language } from '../data/content';
import { HELP_CATEGORIES, UI_COPY } from '../data/content';

interface HelpCenterGridProps {
  lang: Language;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (category: CategoryId) => void;
}

function getCategoryIcon(id: CategoryId) {
  const cls = 'h-5 w-5 shrink-0';
  switch (id) {
    case 'consultation':
      return <MessageCircleHeart className={cls} aria-hidden="true" />;
    case 'legal':
      return <Scale className={cls} aria-hidden="true" />;
    case 'counseling':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case 'shelter':
      return <Home className={cls} aria-hidden="true" />;
    case 'health':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'children':
      return <Baby className={cls} aria-hidden="true" />;
    case 'disability':
      return <Accessibility className={cls} aria-hidden="true" />;
  }
}

export function HelpCenterGrid({
  lang,
  selectedCategory,
  onSelectCategory,
}: HelpCenterGridProps) {
  const t = UI_COPY[lang];

  return (
    <section
      id="help-center"
      aria-labelledby="help-center-heading"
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
            id="help-center-heading"
            className="font-display text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--text-accent)', textWrap: 'balance' }}
          >
            {t.helpCenter.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t.helpCenter.subheading}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pb-1">
          {HELP_CATEGORIES.map((category, idx) => {
            const isSelected = selectedCategory === category.id;
            const spanClass = idx === 0 ? 'lg:col-span-2' : '';

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-pressed={isSelected}
                aria-label={`${category.title[lang]} — ${t.helpCenter.selectHint}`}
                className={`flex min-h-[144px] flex-col justify-between rounded-2xl p-5 text-left cursor-pointer ${
                  isSelected ? 'card-3d-active' : 'card-3d-soft'
                } ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                      style={
                        isSelected
                          ? {
                              backgroundColor: 'rgba(255,255,255,0.2)',
                              color: '#ffffff',
                            }
                          : {
                              backgroundColor: 'var(--bg-soft)',
                              color: 'var(--text-accent)',
                            }
                      }
                    >
                      {getCategoryIcon(category.id)}
                    </span>
                    <ArrowRight className="h-4 w-4 opacity-80" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-3.5 text-lg font-semibold">
                    {category.title[lang]}
                  </h3>

                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={
                      isSelected
                        ? { opacity: 0.94 }
                        : { color: 'var(--text-muted)' }
                    }
                  >
                    {category.description[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
