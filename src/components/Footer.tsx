import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const FOOTER_LINKS = [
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

export function Footer() {
  const { data } = usePortfolio();
  const { profile } = data;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#050B11] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-zinc-200 dark:border-cyan-400/15 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md space-y-2">
            <p className="font-display text-lg font-bold text-zinc-900 dark:text-white">
              {profile.fullName}
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>

            {(profile.githubUrl || profile.linkedinUrl || profile.email || profile.phone) && (
              <div className="flex items-center gap-3 pt-2">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] text-zinc-600 dark:text-zinc-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] text-zinc-600 dark:text-zinc-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] text-zinc-600 dark:text-zinc-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                )}
                {profile.phone && (
                  <a
                    href={`tel:${profile.phone}`}
                    aria-label="Call mobile number"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] text-zinc-600 dark:text-zinc-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p className="tabular-nums">
            &copy; {year} {profile.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
