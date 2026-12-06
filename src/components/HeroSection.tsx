import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowDownRight,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  Flame,
  GitBranch,
  Github,
  Linkedin,
  User,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function NeonCyanWaveCanvas({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (t: number) => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth ?? 1200;
      const height = parent?.clientHeight ?? 800;

      ctx.clearRect(0, 0, width, height);

      // Center of swirling parametric torus mesh weighted toward right-center like screenshot
      const cx = width * 0.64;
      const cy = height * 0.52;
      const baseRadius = Math.min(width, height) * 0.42;

      const rings = 48;
      const steps = 90;

      for (let r = 0; r < rings; r++) {
        const ratio = r / rings;
        const alphaBase = isDark
          ? 0.06 + Math.sin(ratio * Math.PI) * 0.2
          : 0.05 + Math.sin(ratio * Math.PI) * 0.14;

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * Math.PI * 2;
          const twist = ratio * Math.PI * 1.8 + t * 0.45;
          const wave =
            Math.sin(theta * 2 + twist) * (baseRadius * 0.24) +
            Math.cos(theta * 3 - ratio * 4 + t * 0.35) * (baseRadius * 0.1);

          const rx = baseRadius * (0.55 + ratio * 0.72) + wave;
          const ry = baseRadius * (0.42 + ratio * 0.64) - wave * 0.55;

          const x =
            cx +
            Math.cos(theta + ratio * 0.75 + Math.sin(t * 0.3) * 0.15) * rx -
            Math.sin(theta * 2) * (baseRadius * 0.08);
          const y =
            cy +
            Math.sin(theta + ratio * 0.55) * ry +
            Math.cos(theta * 2 + ratio * 3 + t * 0.4) * (baseRadius * 0.09);

          if (s === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = isDark
          ? `rgba(0, 240, 255, ${alphaBase.toFixed(3)})`
          : `rgba(8, 145, 178, ${alphaBase.toFixed(3)})`;
        ctx.lineWidth = r % 8 === 0 ? 1.15 : 0.65;
        ctx.stroke();
      }

      // Fine glowing cyan particle constellation points along the wave contours
      const particleCount = 110;
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2 + t * 0.18;
        const orbit = 0.48 + ((i * 19) % 100) / 115;
        const px =
          cx +
          Math.cos(angle * 1.5 + i * 0.11) * (baseRadius * orbit * 1.12) +
          Math.sin(t * 0.7 + i) * 10;
        const py =
          cy +
          Math.sin(angle + i * 0.17) * (baseRadius * orbit * 0.88) +
          Math.cos(t * 0.6 + i) * 10;
        const size = i % 7 === 0 ? 2.1 : 1.1;
        const pAlpha = isDark ? (i % 7 === 0 ? 0.85 : 0.4) : 0.45;

        ctx.fillStyle = isDark
          ? `rgba(0, 240, 255, ${pAlpha})`
          : `rgba(6, 182, 212, ${pAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0.6);
      return () => window.removeEventListener('resize', resize);
    }

    const render = () => {
      time += 0.012;
      drawFrame(time);
      animId = window.requestAnimationFrame(render);
    };
    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

const RIGHT_STACK_BADGES = [
  { label: 'Python', icon: Code2 },
  { label: 'AWS', icon: Cloud },
  { label: 'Gen AI', icon: Cpu },
  { label: 'MongoDB', icon: Database },
  { label: 'Firebase', icon: Flame },
  { label: 'Git', icon: GitBranch },
];

export function HeroSection() {
  const { data, theme, isEditMode, openCustomize } = usePortfolio();
  const { profile, resume } = data;
  const roles =
    profile.animatedRoles.length > 0 ? profile.animatedRoles : ['Aspiring Cloud Engineer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [profile.profileImageUrl]);

  useEffect(() => {
    if (roles.length <= 1) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [roles.length]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-3.5rem)] lg:min-h-screen items-center overflow-hidden border-b border-zinc-200/80 dark:border-cyan-400/15 bg-slate-50 dark:bg-[#03060A]"
    >
      {/* Subtle Ambient Deep Cyan Rim & Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:shadow-[inset_0_0_120px_rgba(0,240,255,0.08)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 dark:bg-[#00F0FF]/10 blur-[130px]"
      />

      {/* Interactive Neon Cyan Particle Wave Mesh (Matches Reference Front Face) */}
      <NeonCyanWaveCanvas isDark={theme === 'dark'} />

      {/* Main Asymmetric Hero Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left-Center Focal Typography Stack */}
          <div className="lg:col-span-7 space-y-6">
            {/* Editable Availability Badge (Disabled by default) */}
            {profile.availabilityBadgeEnabled && (
              <div className="inline-flex items-center gap-2 border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-1.5 rounded-md text-xs font-medium text-cyan-800 dark:text-[#00F0FF]">
                <Briefcase className="h-3.5 w-3.5" />
                <span>{profile.availabilityBadgeText}</span>
              </div>
            )}

            <div className="space-y-3">
              {/* Screenshot-Matched Intro Line */}
              <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.24em] text-zinc-700 dark:text-zinc-200">
                I&apos;M {profile.fullName.toUpperCase()}
              </p>

              {/* Screenshot-Matched 3-Line Stepped Neon Cyan Typography */}
              <h1 className="font-display text-balance leading-[0.98] tracking-tight">
                <span className="block text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-cyan-600 dark:text-[#00F0FF] dark:drop-shadow-[0_0_24px_rgba(0,240,255,0.35)]">
                  Cloud Engineer
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-cyan-700/75 dark:text-cyan-400/55">
                  Developer
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-cyan-900/55 dark:text-cyan-500/35">
                  AI Enthusiast
                </span>
              </h1>

              {/* Subtle Animated Role Subtitle */}
              <div className="flex min-h-[1.75rem] items-center pt-1">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roles[roleIndex]}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-xs sm:text-sm font-medium text-cyan-700 dark:text-cyan-300"
                  >
                    {roles[roleIndex]} · {profile.tagline}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {profile.heroSummary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-cyan-500 hover:bg-[#00F0FF] px-6 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(0,240,255,0.3)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              {resume.pdfUrl ? (
                <a
                  href={resume.pdfUrl}
                  download={
                    resume.pdfUrl.startsWith('data:application/pdf') ||
                    /\.pdf(\?|#|$)/i.test(resume.pdfUrl)
                      ? resume.fileName || 'Bhavesh_Ravindra_Raut_Resume.pdf'
                      : undefined
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-cyan-600/50 dark:border-cyan-400/50 bg-white/80 dark:bg-[#07111A]/80 hover:bg-cyan-500/15 hover:border-cyan-400 px-5 text-xs sm:text-sm font-semibold text-cyan-800 dark:text-cyan-200 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF]" />
                  <span>
                    {resume.pdfUrl.startsWith('data:application/pdf') ||
                    /\.pdf(\?|#|$)/i.test(resume.pdfUrl)
                      ? 'Download Resume'
                      : 'View Resume'}
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection('resume')}
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-cyan-600/50 dark:border-cyan-400/50 bg-white/80 dark:bg-[#07111A]/80 hover:bg-cyan-500/15 hover:border-cyan-400 px-5 text-xs sm:text-sm font-semibold text-cyan-800 dark:text-cyan-200 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF]" />
                  <span>Download Resume</span>
                </button>
              )}

              {/* Compact Inline Social Actions */}
              <div className="flex items-center gap-2">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-zinc-300 dark:border-white/15 bg-white/80 dark:bg-[#07111A]/80 text-zinc-700 dark:text-zinc-200 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-zinc-300 dark:border-white/15 bg-white/80 dark:bg-[#07111A]/80 text-zinc-700 dark:text-zinc-200 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Side: Clean Glassmorphic Cyan-Rimmed Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pr-10">
            <div className="relative w-full max-w-[330px]">
              {/* Soft Neon Cyan Aura Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-cyan-500/30 via-teal-400/15 to-transparent blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-cyan-400/30 bg-white/90 dark:bg-[#071018]/90 p-2 backdrop-blur-md shadow-[0_0_45px_rgba(0,240,255,0.16)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-[#0B1622]">
                  {profile.profileImageUrl && !imgError ? (
                    <img
                      src={profile.profileImageUrl}
                      alt={`${profile.fullName} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-zinc-500 dark:text-zinc-400">
                      <User className="h-12 w-12 text-cyan-400/80" />
                      <p className="text-sm font-medium">Profile Photo Placeholder</p>
                      <p className="text-xs">Upload or paste an image URL in Customize Profile.</p>
                    </div>
                  )}

                  {isEditMode && (
                    <button
                      type="button"
                      onClick={() => openCustomize('profile')}
                      className="absolute bottom-3 right-3 rounded-md bg-[#03060A]/85 border border-cyan-400/40 px-3 py-1.5 text-xs font-medium text-[#00F0FF] hover:bg-cyan-500 hover:text-slate-950 transition-colors"
                    >
                      Replace Photo
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[11px] text-zinc-600 dark:text-zinc-300">
                  <span className="font-medium text-zinc-900 dark:text-white">
                    B.Tech CSE · Second Year
                  </span>
                  <span className="font-mono text-cyan-700 dark:text-[#00F0FF] font-medium">
                    Nagpur, IN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Downward Vertical Scroll Indicator (Matches Screenshot Center-Bottom Line Arrow) */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-300 hover:text-cyan-500 dark:hover:text-[#00F0FF] transition-colors"
      >
        <span
          aria-hidden="true"
          className="h-16 w-px bg-gradient-to-b from-transparent via-zinc-400 dark:via-white/50 to-cyan-400 group-hover:to-[#00F0FF]"
        />
        <ArrowDown className="h-3.5 w-3.5 text-cyan-500 dark:text-[#00F0FF]" />
      </button>

      {/* Right-Edge Vertical Hairline + Stacked Tech Icons Cluster (Matches Screenshot Right Widget) */}
      <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 xl:flex flex-col items-center gap-5">
        <span aria-hidden="true" className="h-24 w-px bg-zinc-300 dark:bg-white/35" />

        <div
          aria-label="Core technologies stack"
          className="flex flex-col items-center -space-y-1.5"
        >
          {RIGHT_STACK_BADGES.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection('skills')}
                title={item.label}
                aria-label={`${item.label} skill`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 dark:border-cyan-400/35 bg-white dark:bg-[#07111A] text-zinc-700 dark:text-cyan-300 shadow-sm hover:z-10 hover:scale-110 hover:border-[#00F0FF] hover:text-[#00F0FF] transition-all"
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => scrollToSection('skills')}
            aria-label="View all skills"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 dark:border-cyan-400/35 bg-zinc-100 dark:bg-[#0A1824] font-mono text-[10px] font-bold text-cyan-700 dark:text-[#00F0FF] hover:z-10 hover:scale-110 transition-all"
          >
            +10
          </button>
        </div>
      </div>
    </section>
  );
}
