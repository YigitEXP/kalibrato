import { useState } from 'react';
import { AudioWaveform, Globe, LogOut, Menu, User, X } from 'lucide-react';
import { getActiveUser, signOutUser, type LocalUser } from './audio/authStore';
import { loadProgress, type StoredProgress } from './audio/progressStore';
import { BRAND } from './config/brand';
import { HeroAcousticGraphic } from './components/AcousticVisuals';
import { AuthModal } from './components/AuthModal';
import { DeveloperNote } from './components/DeveloperNote';
import { DictionStation } from './components/DictionStation';
import { EnglishStation } from './components/EnglishStation';
import { InfoSections } from './components/InfoSections';
import { ProgressPanel } from './components/ProgressPanel';
import { StudioStation } from './components/StudioStation';
import { useI18n } from './i18n';

export function App() {
  const { locale, setLocale, t } = useI18n();
  const [user, setUser] = useState<LocalUser | null>(() => getActiveUser());
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress(getActiveUser()?.id));
  const [activeTrack, setActiveTrack] = useState<'singing' | 'diction' | 'english'>('singing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAuthenticated = (nextUser: LocalUser) => {
    setUser(nextUser);
    setProgress(loadProgress(nextUser.id));
  };

  const handleSignOut = () => {
    signOutUser();
    setUser(null);
    setProgress(loadProgress(null));
  };

  return (
    <div className="min-h-screen bg-[#121315] text-[#ECEAE4]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#272B31] bg-[#121315]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 text-[#ECEAE4] hover:opacity-90">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4943A]/50 bg-[#D4943A]/12 text-[#D4943A]">
              <AudioWaveform className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight">{BRAND.name}</span>
            <span className="hidden rounded border border-[#272B31] bg-[#181A1D] px-1.5 py-0.5 font-mono-num text-[10px] text-[#8E8B83] sm:inline">
              DSP
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-[#B4B0A8] md:flex">
            <a href="#studio" className="hover:text-[#ECEAE4] transition-colors">
              {t.nav.studio}
            </a>
            <a
              href="#studio-modules"
              onClick={() => setActiveTrack('english')}
              className="hover:text-[#ECEAE4] transition-colors"
            >
              {t.studio.moduleEnglish}
            </a>
            <a href="#cases" className="hover:text-[#ECEAE4] transition-colors">
              {t.nav.cases}
            </a>
            <a href="#method" className="hover:text-[#ECEAE4] transition-colors">
              {t.nav.method}
            </a>
            <a href="#roadmap" className="hover:text-[#ECEAE4] transition-colors">
              {t.nav.roadmap}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Local Account Auth Actions (Desktop / Tablet >= sm) */}
            {user ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#373C45] bg-[#181A1D] px-2.5 py-1.5 text-xs font-medium text-[#ECEAE4]">
                  <User className="h-3.5 w-3.5 text-[#D4943A]" />
                  <span className="max-w-[96px] truncate">{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-[#272B31] px-2.5 text-xs text-[#B4B0A8] hover:text-[#ECEAE4] cursor-pointer"
                  aria-label={t.auth.logoutBtn}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>{t.auth.logoutBtn}</span>
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-[#373C45] bg-[#181A1D] px-3 text-xs font-medium text-[#ECEAE4] hover:border-[#B4B0A8] cursor-pointer"
                >
                  {t.auth.loginBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('register');
                    setAuthModalOpen(true);
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-[#D4943A] bg-[#D4943A]/15 px-3 text-xs font-semibold text-[#D4943A] hover:bg-[#D4943A] hover:text-[#121315] transition-colors cursor-pointer"
                >
                  {t.auth.registerBtn}
                </button>
              </div>
            )}

            {/* Explicit TR / EN Toggle (44px touch height on mobile) */}
            <div
              className="inline-flex min-h-[44px] sm:min-h-[40px] items-center rounded-md border border-[#373C45] bg-[#181A1D] p-0.5"
              role="group"
              aria-label="Language"
            >
              <Globe className="mx-1.5 h-3.5 w-3.5 text-[#8E8B83]" />
              {(['tr', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className={`min-h-[38px] sm:min-h-[34px] min-w-[38px] rounded px-2.5 text-xs font-semibold uppercase transition-colors cursor-pointer ${
                    locale === lang
                      ? 'bg-[#D4943A] text-[#121315]'
                      : 'text-[#B4B0A8] hover:text-[#ECEAE4]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger Menu Button (< md) */}
            <button
              type="button"
              data-mobile-menu="trigger"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#373C45] bg-[#181A1D] text-[#ECEAE4] hover:border-[#D4943A] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation & Account Drawer (< md) */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-panel"
            className="border-t border-[#272B31] bg-[#141619] px-4 py-3 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              <a
                href="#studio"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#ECEAE4] hover:bg-[#1E2125]"
              >
                {t.nav.studio}
              </a>
              <a
                href="#studio-modules"
                onClick={() => {
                  setActiveTrack('english');
                  setMobileMenuOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#ECEAE4] hover:bg-[#1E2125]"
              >
                {t.studio.moduleEnglish}
              </a>
              {(
                [
                  { href: '#cases', label: t.nav.cases },
                  { href: '#method', label: t.nav.method },
                  { href: '#roadmap', label: t.nav.roadmap },
                ] as const
              ).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#ECEAE4] hover:bg-[#1E2125]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-3 border-t border-[#272B31] pt-3 sm:hidden">
              {user ? (
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#ECEAE4]">
                    <User className="h-4 w-4 text-[#D4943A]" />
                    <span className="truncate">{user.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#373C45] bg-[#181A1D] px-3.5 text-xs font-medium text-[#ECEAE4] cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>{t.auth.logoutBtn}</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalMode('login');
                      setAuthModalOpen(true);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#373C45] bg-[#181A1D] px-3 text-xs font-medium text-[#ECEAE4] cursor-pointer"
                  >
                    {t.auth.loginBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalMode('register');
                      setAuthModalOpen(true);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D4943A] bg-[#D4943A] px-3 text-xs font-semibold text-[#121315] cursor-pointer"
                  >
                    {t.auth.registerBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Focused Editorial Hero (3-second clarity, zero fluff) */}
        <section className="border-b border-[#272B31] bg-[#141619]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded border border-[#373C45] bg-[#181A1D] px-2.5 py-1 text-[11px] font-medium text-[#D4943A]">
                  {t.hero.eyebrow}
                </div>
                <h1 className="text-3xl font-semibold tracking-tight text-[#ECEAE4] sm:text-5xl sm:leading-[1.1]">
                  {t.hero.title}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B4B0A8] sm:text-base">
                  {t.hero.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#studio"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D4943A] bg-[#D4943A] px-5 text-sm font-semibold text-[#121315] hover:bg-[#E0A14A] transition-colors"
                  >
                    {t.hero.ctaPrimary}
                  </a>
                  <a
                    href="#cases"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#373C45] bg-[#181A1D] px-5 text-sm font-medium text-[#ECEAE4] hover:border-[#B4B0A8] transition-colors"
                  >
                    {t.hero.ctaSecondary}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroAcousticGraphic locale={locale} />
              </div>
            </div>

            {/* Technical spec strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-[#272B31] pt-6 sm:grid-cols-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
                  {t.hero.specLatency}
                </div>
                <div className="mt-1 font-mono-num text-sm font-medium text-[#ECEAE4]">
                  {locale === 'tr' ? 'Tarayıcı (Client)' : 'In-Browser (Client)'}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
                  {t.hero.specPrivacy}
                </div>
                <div className="mt-1 font-mono-num text-sm font-medium text-[#42A871]">
                  {locale === 'tr' ? '0 Byte Yükleme' : '0 Bytes Uploaded'}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
                  {t.hero.specCost}
                </div>
                <div className="mt-1 font-mono-num text-sm font-medium text-[#ECEAE4]">
                  {locale === 'tr' ? 'Ücretsiz' : 'Free'}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
                  {t.hero.specFormula}
                </div>
                <div className="mt-1 font-mono-num text-sm font-medium text-[#D4943A]">
                  YIN + FFT + HNR
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Human psychology cue: bone conduction & noticing */}
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <div className="rounded-xl border border-[#272B31] bg-[#16181B] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[#ECEAE4]">{t.psychology.title}</h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#B4B0A8]">
              {t.psychology.body}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {t.psychology.cards.map((card) => (
                <div key={card.title} className="acoustic-well rounded-lg p-3.5">
                  <div className="text-xs font-semibold text-[#ECEAE4]">{card.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Module Switcher: Singing Lessons | Diction Training | English Studio */}
        <section id="studio-modules" className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <div className="inline-flex flex-wrap gap-1 rounded-lg border border-[#272B31] bg-[#141619] p-1">
            <button
              type="button"
              onClick={() => setActiveTrack('singing')}
              className={`min-h-[44px] rounded-md px-4 text-sm font-semibold transition-colors cursor-pointer ${
                activeTrack === 'singing'
                  ? 'bg-[#D4943A] text-[#121315]'
                  : 'text-[#B4B0A8] hover:text-[#ECEAE4]'
              }`}
            >
              {t.studio.moduleSinging}
            </button>
            <button
              type="button"
              onClick={() => setActiveTrack('diction')}
              className={`min-h-[44px] rounded-md px-4 text-sm font-semibold transition-colors cursor-pointer ${
                activeTrack === 'diction'
                  ? 'bg-[#D4943A] text-[#121315]'
                  : 'text-[#B4B0A8] hover:text-[#ECEAE4]'
              }`}
            >
              {t.studio.moduleDiction}
            </button>
            <button
              type="button"
              onClick={() => setActiveTrack('english')}
              className={`min-h-[44px] rounded-md px-4 text-sm font-semibold transition-colors cursor-pointer ${
                activeTrack === 'english'
                  ? 'bg-[#D4943A] text-[#121315]'
                  : 'text-[#B4B0A8] hover:text-[#ECEAE4]'
              }`}
            >
              {t.studio.moduleEnglish}
            </button>
          </div>
        </section>

        {/* Active Station: Singing, Diction, or English */}
        {activeTrack === 'singing' ? (
          <>
            <StudioStation onProgressChange={setProgress} userId={user?.id} />
            <ProgressPanel progress={progress} onProgressChange={setProgress} userId={user?.id} />
          </>
        ) : activeTrack === 'diction' ? (
          <section id="studio" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <DictionStation />
          </section>
        ) : (
          <section id="studio" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <EnglishStation />
          </section>
        )}

        {/* Respectful, non-intrusive developer note */}
        <DeveloperNote />

        {/* Real-Life Examples, Mathematics, Roadmap */}
        <InfoSections />
      </main>

      <footer className="border-t border-[#272B31] bg-[#141619]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-xs text-[#8E8B83] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <span className="font-semibold text-[#ECEAE4]">{BRAND.name}</span> — {t.footer.tagline}
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <span>{t.footer.privacy}</span>
            <span className="text-[#8E8B83]/80">{t.footer.workingNameNote}</span>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );
}
export default App;
