import { CheckSquare, Clock, Square, Utensils, Users } from 'lucide-react';
import { useState } from 'react';
import type { Language } from '../data/content';
import { UI_COPY } from '../data/content';

interface RecipeDecoyPageProps {
  lang: Language;
  onExitRecipeMode: () => void;
}

const RECIPE_IMG = '/src/assets/images/decoy_ayam_kecap_1796178218599.jpg';

export function RecipeDecoyPage({ lang, onExitRecipeMode }: RecipeDecoyPageProps) {
  const t = UI_COPY[lang].recipe;
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [imgError, setImgError] = useState(false);

  const toggleIngredient = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2B2623]">
      {/* Realistic casual cooking blog header */}
      <header className="border-b border-[#E7E0D8] bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-6 px-4 sm:px-6">
          <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E0D8] bg-[#F5EFE8] text-[#8A5A3B]">
              <Utensils className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[#3E2F26]">
              {t.blogName}
            </span>
          </span>
          <nav
            aria-label={t.blogName}
            className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#6B5F57]"
          >
            {t.blogNav.map((item, idx) => (
              <a
                key={item}
                href={idx === 1 ? '#ingredients' : idx === 2 ? '#steps' : '#recipe-top'}
                className="hover:text-[#3E2F26] whitespace-nowrap shrink-0"
              >
                {item}
              </a>
            ))}
          </nav>
          <span className="text-xs font-medium text-[#7C7067] whitespace-nowrap shrink-0">
            {t.stats[0].value} + {t.stats[1].value}
          </span>
        </div>
      </header>

      <main id="recipe-top" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <article>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8A5A3B]">
            {t.categoryLabel}
          </p>

          {/* Double-click recipe title also safely restores Nirmala */}
          <h1
            onDoubleClick={onExitRecipeMode}
            className="font-display mt-2 text-3xl sm:text-4xl font-bold leading-tight text-[#2B2623] select-none"
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h1>

          <p className="mt-2 text-sm text-[#6B5F57]">{t.authorLine}</p>

          {/* Quick recipe stats */}
          <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-[#E7E0D8] bg-white p-4">
            {t.stats.map((stat, idx) => (
              <div key={stat.label} className="flex items-center gap-3">
                {idx < 2 ? (
                  <Clock className="h-5 w-5 text-[#8A5A3B] shrink-0" aria-hidden="true" />
                ) : (
                  <Users className="h-5 w-5 text-[#8A5A3B] shrink-0" aria-hidden="true" />
                )}
                <div>
                  <p className="text-xs text-[#6B5F57]">{stat.label}</p>
                  <p className="text-sm font-bold text-[#2B2623] tabular-nums">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Realistic food photo with resilient fallback */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E7E0D8] bg-[#EFE9E1]">
            {!imgError ? (
              <img
                src={RECIPE_IMG}
                alt={t.imgAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-[#EFE9E1] p-6 text-center text-[#6B5F57]">
                <Utensils className="h-10 w-10 text-[#8A5A3B]" aria-hidden="true" />
                <p className="font-medium">{t.title}</p>
              </div>
            )}
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#3B3430]">{t.intro}</p>

          {/* Ingredients checklist */}
          <section
            id="ingredients"
            className="mt-8 rounded-2xl border border-[#E7E0D8] bg-white p-6"
          >
            <h2 className="font-display text-2xl font-bold text-[#2B2623]">
              {t.ingredientsTitle}
            </h2>
            <p className="mt-1 text-sm text-[#6B5F57]">{t.ingredientsNote}</p>

            <ul className="mt-4 space-y-2.5">
              {t.ingredients.map((item, idx) => {
                const checked = !!checkedItems[idx];
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleIngredient(idx)}
                      aria-pressed={checked}
                      className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm sm:text-base transition-colors hover:bg-[#FAF6F0] cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare
                          className="h-5 w-5 text-[#8A5A3B] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square className="h-5 w-5 text-[#9C9086] shrink-0" aria-hidden="true" />
                      )}
                      <span className={checked ? 'line-through text-[#8D8178]' : 'text-[#2B2623]'}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Cooking steps */}
          <section id="steps" className="mt-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#2B2623]">{t.stepsTitle}</h2>
            <ol className="space-y-4">
              {t.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-[#E7E0D8] bg-white p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2E9DF] text-sm font-bold text-[#8A5A3B] tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-[#3B3430]">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Kitchen note */}
          <aside className="mt-8 rounded-2xl border border-[#E7E0D8] bg-[#F5EFE8] p-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#8A5A3B]">
              {t.tipTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3B3430]">{t.tipText}</p>
          </aside>
        </article>
      </main>

      {/* Unobtrusive footer with discreet return link */}
      <footer className="mt-12 border-t border-[#E7E0D8] bg-white py-8">
        <div className="mx-auto flex max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-[#7C7067]">
          <p>{t.blogName} · {t.returnHint}</p>
          <button
            type="button"
            onClick={onExitRecipeMode}
            aria-label={t.returnBtn}
            className="min-h-[44px] rounded-lg px-3 py-2 text-xs text-[#7C7067] underline underline-offset-4 hover:text-[#2B2623] cursor-pointer"
          >
            {t.returnBtn}
          </button>
        </div>
      </footer>
    </div>
  );
}
