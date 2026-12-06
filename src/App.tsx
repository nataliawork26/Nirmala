/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AccessibilitySettings } from './components/AccessibilityPanel';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { ArticleModal } from './components/ArticleModal';
import { ChatHelperModal } from './components/ChatHelperModal';
import type {
  ChronologyFormState,
  ReportActionType,
} from './components/ChronologyReportForm';
import {
  ChronologyReportForm,
  INITIAL_CHRONOLOGY_FORM,
} from './components/ChronologyReportForm';
import { DirectorySection } from './components/DirectorySection';
import { HelpCenterGrid } from './components/HelpCenterGrid';
import { HeroSearch } from './components/HeroSearch';
import { HowItWorksAndEducation } from './components/HowItWorksAndEducation';
import { RecipeDecoyPage } from './components/RecipeDecoyPage';
import { ReportConfirmationModal } from './components/ReportConfirmationModal';
import { SafetyHeader } from './components/SafetyHeader';
import { ThreePhaseGuide } from './components/ThreePhaseGuide';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import type {
  CategoryId,
  CityName,
  EducationArticle,
  Language,
  Organization,
} from './data/content';
import { ORGANIZATIONS, UI_COPY } from './data/content';
import { useSpeechReader } from './hooks/useSpeechReader';

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [showWelcome, setShowWelcome] = useState(true);
  const [decoyMode, setDecoyMode] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [a11y, setA11y] = useState<AccessibilitySettings>({
    largeText: false,
    highContrast: false,
    dyslexiaMode: false,
    reduceMotion: false,
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<CityName | 'all'>('all');
  const [activeArticle, setActiveArticle] = useState<EducationArticle | null>(null);
  const [activeChatOrg, setActiveChatOrg] = useState<Organization | null>(null);
  const [reportForm, setReportForm] = useState<ChronologyFormState>(
    INITIAL_CHRONOLOGY_FORM
  );
  const [reportConfirmAction, setReportConfirmAction] =
    useState<ReportActionType | null>(null);

  const lastEscTimeRef = useRef<number>(0);

  const speech = useSpeechReader(lang);
  const t = UI_COPY[lang];

  // Sync HTML accessibility classes & document language
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.toggle('large-text', a11y.largeText);
    root.classList.toggle('high-contrast', a11y.highContrast);
    root.classList.toggle('dyslexia-mode', a11y.dyslexiaMode);
    root.classList.toggle('reduce-motion', a11y.reduceMotion);
  }, [a11y, lang]);

  // Sync browser tab title & favicon with language & Decoy Recipe Mode
  useEffect(() => {
    const nirmalaFavicon = '/assets/aistudio/Gemini_Generated_Image_wxzwziwxzwziwxzw_ecff56a8.jpg';
    const recipeFaviconSvg =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23F5EFE8'/%3E%3Cpath d='M20 14v16c0 4 3 7 7 7v15h6V37c4 0 7-3 7-7V14h-4v14h-3V14h-4v14h-3V14h-4zm28 0c-4 2-7 8-7 16v7h4v15h5V14z' fill='%238A5A3B'/%3E%3C/svg%3E";

    let faviconEl =
      document.getElementById('app-favicon') as HTMLLinkElement | null ??
      document.querySelector<HTMLLinkElement>("link[rel*='icon']");

    if (!faviconEl) {
      faviconEl = document.createElement('link');
      faviconEl.id = 'app-favicon';
      faviconEl.rel = 'icon';
      document.head.appendChild(faviconEl);
    }

    if (decoyMode) {
      document.title = UI_COPY[lang].recipe.docTitle;
      faviconEl.type = 'image/svg+xml';
      faviconEl.href = recipeFaviconSvg;
    } else {
      document.title = `${UI_COPY[lang].brand} — ${UI_COPY[lang].tagline}`;
      faviconEl.type = 'image/jpeg';
      faviconEl.href = nirmalaFavicon;
    }
  }, [decoyMode, lang]);

  const activateRecipeMode = useCallback(() => {
    speech.stop();
    setShowWelcome(false);
    setActiveArticle(null);
    setActiveChatOrg(null);
    setReportConfirmAction(null);
    setAccessibilityOpen(false);
    setDecoyMode(true);
    window.scrollTo({ top: 0 });
  }, [speech]);

  const exitRecipeMode = useCallback(() => {
    setDecoyMode(false);
    window.scrollTo({ top: 0 });
  }, []);

  const handleQuickExit = useCallback(() => {
    speech.stop();
    window.location.replace('https://www.google.com');
  }, [speech]);

  const handleEnterFromWelcome = useCallback(() => {
    speech.stop();
    setShowWelcome(false);
  }, [speech]);

  const handleSpeakWelcome = useCallback(() => {
    const welcomeText = `${t.welcome.title}. ${t.welcome.message}`;
    speech.speak(welcomeText, t.welcome.title);
  }, [speech, t]);

  // Keyboard shortcuts: single Esc closes modals/drawer; double-Esc triggers Recipe Mode immediately
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;

      const now = Date.now();
      const isDoubleEsc = now - lastEscTimeRef.current < 500;
      lastEscTimeRef.current = now;

      if (isDoubleEsc) {
        if (decoyMode) {
          exitRecipeMode();
        } else {
          activateRecipeMode();
        }
        return;
      }

      if (activeArticle) {
        setActiveArticle(null);
      } else if (activeChatOrg) {
        setActiveChatOrg(null);
      } else if (reportConfirmAction) {
        setReportConfirmAction(null);
      } else if (accessibilityOpen) {
        setAccessibilityOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    accessibilityOpen,
    activateRecipeMode,
    activeArticle,
    activeChatOrg,
    decoyMode,
    exitRecipeMode,
    reportConfirmAction,
  ]);

  const filteredOrganizations = useMemo(() => {
    return ORGANIZATIONS.filter((org) => {
      const matchesCategory =
        selectedCategory === 'all' || org.category === selectedCategory;
      const matchesCity = selectedCity === 'all' || org.city === selectedCity;
      return matchesCategory && matchesCity;
    });
  }, [selectedCategory, selectedCity]);

  const scrollToDirectory = useCallback(() => {
    const el = document.getElementById('directory');
    if (el) {
      el.scrollIntoView({ behavior: a11y.reduceMotion ? 'auto' : 'smooth' });
    }
  }, [a11y.reduceMotion]);

  const handleSelectHelpCenterCategory = useCallback(
    (category: CategoryId) => {
      setSelectedCategory(category);
      scrollToDirectory();
    },
    [scrollToDirectory]
  );

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('all');
    setSelectedCity('all');
  }, []);

  const handleToggleA11y = useCallback((key: keyof AccessibilitySettings) => {
    setA11y((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleReadPage = useCallback(() => {
    const summaryText = `${t.brand}, ${t.tagline}. ${t.privacyNotice}. ${t.hero.headline}. ${t.hero.subheadline}. ${t.directory.heading}: ${filteredOrganizations.length} ${t.directory.resultsCount}. ${t.guide.heading}: ${t.guide.subheading}`;
    speech.speak(summaryText, t.brand);
  }, [filteredOrganizations.length, speech, t]);

  if (decoyMode) {
    return <RecipeDecoyPage lang={lang} onExitRecipeMode={exitRecipeMode} />;
  }

  return (
    <MotionConfig reducedMotion={a11y.reduceMotion ? 'always' : 'user'}>
      <div className="min-h-screen flex flex-col">
        {/* Keyboard skip link */}
        <a href="#main-content" className="skip-link">
          {t.skipToContent}
        </a>

      <SafetyHeader
        lang={lang}
        onChangeLang={setLang}
        accessibilityOpen={accessibilityOpen}
        onToggleAccessibility={() => setAccessibilityOpen((prev) => !prev)}
        onActivateRecipeMode={activateRecipeMode}
        onQuickExit={handleQuickExit}
      />

      <AccessibilityPanel
        open={accessibilityOpen}
        onClose={() => setAccessibilityOpen(false)}
        lang={lang}
        settings={a11y}
        onToggleSetting={handleToggleA11y}
        speechSupported={speech.supported}
        speechStatus={speech.status}
        speechSpeed={speech.speed}
        activeSpeechLabel={speech.activeLabel}
        onChangeSpeechSpeed={speech.setSpeed}
        onReadPage={handleReadPage}
        onPauseSpeech={speech.pause}
        onResumeSpeech={speech.resume}
        onStopSpeech={speech.stop}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <HeroSearch
          lang={lang}
          selectedCategory={selectedCategory}
          selectedCity={selectedCity}
          onChangeCategory={setSelectedCategory}
          onChangeCity={setSelectedCity}
          onSearchSubmit={scrollToDirectory}
          onResetFilters={handleResetFilters}
        />

        <DirectorySection
          lang={lang}
          organizations={filteredOrganizations}
          selectedCategory={selectedCategory}
          selectedCity={selectedCity}
          onResetFilters={handleResetFilters}
          onSpeakText={speech.speak}
          onOpenChatHelper={setActiveChatOrg}
        />

        <ThreePhaseGuide lang={lang} onSpeakText={speech.speak} />

        <HelpCenterGrid
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectHelpCenterCategory}
        />

        <ChronologyReportForm
          lang={lang}
          formState={reportForm}
          onChangeForm={setReportForm}
          onActivateRecipeMode={activateRecipeMode}
          onSpeakText={speech.speak}
          onReportCompleted={setReportConfirmAction}
        />

        <HowItWorksAndEducation
          lang={lang}
          onOpenArticle={setActiveArticle}
        />
      </main>

      <footer
        className="border-t py-10"
        style={{
          backgroundColor: 'var(--bg-soft)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p
              className="font-display text-lg font-semibold italic"
              style={{ color: 'var(--text-accent)' }}
            >
              {t.brand}
            </p>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              {t.footer.statement}
            </p>
          </div>
          <p className="text-xs font-medium" style={{ color: 'var(--text-accent)' }}>
            {t.footer.shortcutHint}
          </p>
        </div>
      </footer>

      <ArticleModal
        article={activeArticle}
        lang={lang}
        onClose={() => setActiveArticle(null)}
        onSpeakText={speech.speak}
      />

      <ChatHelperModal
        organization={activeChatOrg}
        lang={lang}
        onClose={() => setActiveChatOrg(null)}
      />

      <ReportConfirmationModal
        actionType={reportConfirmAction}
        lang={lang}
        onClose={() => setReportConfirmAction(null)}
        onClearForm={() => setReportForm(INITIAL_CHRONOLOGY_FORM)}
        onActivateRecipeMode={activateRecipeMode}
      />

      <WelcomeOverlay
        open={showWelcome}
        lang={lang}
        onChangeLang={setLang}
        speechSupported={speech.supported}
        speechStatus={speech.status}
        onSpeakWelcome={handleSpeakWelcome}
        onStopSpeech={speech.stop}
        onEnter={handleEnterFromWelcome}
        onActivateRecipeMode={activateRecipeMode}
        onQuickExit={handleQuickExit}
      />
      </div>
    </MotionConfig>
  );
}
