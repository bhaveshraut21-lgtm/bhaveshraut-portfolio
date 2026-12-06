import { useEffect, useState } from 'react';
import {
  FileText,
  Github,
  Grid,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const ALL_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'community', label: 'Community' },
  { id: 'contact', label: 'Contact' },
];

const RAIL_LINKS = [
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
];

export function Navbar() {
  const { data, theme, toggleTheme, isEditMode, setIsEditMode, openCustomize } = usePortfolio();
  const { profile } = data;
  const [activeSection, setActiveSection] = useState<string>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const sections = [...ALL_NAV_ITEMS, { id: 'resume', label: 'Resume' }]
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setDrawerOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop Left Vertical Sidebar Rail (Matches Screenshot Front Face) */}
      <aside
        aria-label="Primary vertical navigation rail"
        className="fixed inset-y-0 left-0 z-40 hidden lg:flex w-20 flex-col items-center justify-between border-r border-zinc-200/80 dark:border-cyan-400/15 bg-white/95 dark:bg-[#050B11]/95 py-6 backdrop-blur-xl transition-colors"
      >
        {/* Top Monogram + Full-Menu Drawer Trigger */}
        <div className="flex flex-col items-center gap-3">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label="Bhavesh Raut — Home"
            className="group relative flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span className="font-display text-2xl font-extrabold tracking-tight text-cyan-600 dark:text-[#00F0FF] drop-shadow-[0_0_12px_rgba(0,240,255,0.45)]">
              B
            </span>
            <span className="font-display -mt-3 ml-0.5 text-sm font-bold text-cyan-500 dark:text-cyan-300/80">
              R
            </span>
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label="Open all portfolio sections"
            title="All Sections"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-cyan-400/20 bg-zinc-50 dark:bg-[#09131D] text-zinc-600 dark:text-cyan-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {drawerOpen ? <X className="h-3.5 w-3.5" /> : <Grid className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Vertical Rotated Minimal Navigation Links */}
        <nav aria-label="Quick vertical navigation" className="flex flex-col items-center gap-5">
          {RAIL_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`writing-vertical-rl rotate-180 relative py-1 text-[11px] font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                  isActive
                    ? 'text-cyan-600 dark:text-[#00F0FF]'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-cyan-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2.5 top-1/2 h-3.5 w-0.5 -translate-y-1/2 rounded-full bg-cyan-500 dark:bg-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.8)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Bottom Hairline Divider + Social Stack + Theme Toggle */}
        <div className="flex flex-col items-center gap-4">
          <div aria-hidden="true" className="h-14 w-px bg-zinc-300 dark:bg-white/25" />

          <div className="flex flex-col items-center gap-3">
            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-zinc-600 dark:text-zinc-200 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-zinc-600 dark:text-zinc-200 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {profile.phone && (
              <a
                href={`tel:${profile.phone}`}
                aria-label={`Call ${profile.phone}`}
                className="text-zinc-600 dark:text-zinc-200 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-zinc-600 dark:text-zinc-200 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-cyan-400/20 bg-zinc-50 dark:bg-[#09131D] text-zinc-600 dark:text-cyan-300 hover:border-cyan-400 transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Top Bar (<lg) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-cyan-400/15 bg-white/90 dark:bg-[#050B11]/90 px-4 backdrop-blur-xl lg:hidden">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <span className="font-display text-lg font-extrabold text-cyan-600 dark:text-[#00F0FF]">
            BR
          </span>
          <span className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
            {profile.shortName}
          </span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 dark:border-cyan-400/25 bg-zinc-50 dark:bg-[#09131D] text-zinc-700 dark:text-cyan-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="inline-flex h-9 items-center justify-center rounded-md border border-cyan-600/50 dark:border-cyan-400/55 bg-cyan-50 dark:bg-[#071520] px-3 text-xs font-medium text-cyan-700 dark:text-[#00F0FF] whitespace-nowrap shrink-0"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 dark:border-cyan-400/25 bg-zinc-50 dark:bg-[#09131D] text-zinc-700 dark:text-white"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Desktop Top-Right Signature Floating Action Strip (Matches Screenshot's Top-Right Contact Box) */}
      <div className="pointer-events-none fixed right-6 top-5 z-30 hidden lg:flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsEditMode(!isEditMode)}
          className={`pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-xs font-medium backdrop-blur-md transition-colors whitespace-nowrap shrink-0 ${
            isEditMode
              ? 'border-cyan-400 bg-cyan-500/20 text-cyan-800 dark:text-[#00F0FF]'
              : 'border-zinc-300/80 dark:border-white/15 bg-white/80 dark:bg-[#050B11]/75 text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-[#00F0FF]'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {isEditMode ? 'Done Editing' : 'Edit'}
        </button>

        <button
          type="button"
          onClick={() => openCustomize('profile')}
          className="pointer-events-auto inline-flex h-9 items-center rounded-sm border border-zinc-300/80 dark:border-white/15 bg-white/80 dark:bg-[#050B11]/75 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 backdrop-blur-md hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-[#00F0FF] whitespace-nowrap shrink-0 transition-colors"
        >
          Customize
        </button>

        <button
          type="button"
          onClick={() => handleNavClick('resume')}
          className="pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-sm border border-zinc-300/80 dark:border-white/15 bg-white/80 dark:bg-[#050B11]/75 px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 backdrop-blur-md hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-[#00F0FF] whitespace-nowrap shrink-0 transition-colors"
        >
          <FileText className="h-3.5 w-3.5" />
          My Resume
        </button>

        <button
          type="button"
          onClick={() => handleNavClick('contact')}
          className="pointer-events-auto inline-flex h-9 items-center justify-center rounded-sm border border-cyan-600/60 dark:border-cyan-400/60 bg-white/85 dark:bg-[#050E16]/80 px-6 text-xs font-medium tracking-wide text-cyan-700 dark:text-cyan-300 backdrop-blur-md hover:bg-cyan-500/15 hover:border-cyan-400 hover:text-cyan-800 dark:hover:text-[#00F0FF] whitespace-nowrap shrink-0 shadow-[0_0_18px_rgba(0,240,255,0.12)] transition-all"
        >
          Contact
        </button>
      </div>

      {/* Full Sections Navigation Drawer (Covers All 10 Sections + Resume + Customize) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <nav
            aria-label="All portfolio sections"
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-y-0 left-0 lg:left-20 w-72 border-r border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#050B11] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-4">
                <div>
                  <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-cyan-600 dark:text-[#00F0FF]">Navigation Menu</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation drawer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-white/15 text-zinc-500 dark:text-zinc-300 hover:border-cyan-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-1">
                {ALL_NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full min-h-[42px] items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-cyan-500/15 text-cyan-700 dark:text-[#00F0FF] border border-cyan-500/40'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] tabular-nums opacity-60">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-zinc-200 dark:border-white/10 pt-4">
              <button
                type="button"
                onClick={() => handleNavClick('resume')}
                className="flex w-full h-10 items-center justify-center gap-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-xs font-bold text-slate-950 transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                My Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openCustomize('profile');
                }}
                className="flex w-full h-10 items-center justify-center rounded-lg border border-zinc-300 dark:border-cyan-400/30 text-xs font-semibold text-zinc-800 dark:text-cyan-300 hover:border-cyan-400 transition-colors"
              >
                Customize Portfolio
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
