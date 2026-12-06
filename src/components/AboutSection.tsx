import { motion } from 'motion/react';
import { Pencil, Target } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function AboutSection() {
  const { data, computedStats, isEditMode, openCustomize } = usePortfolio();
  const { profile } = data;

  const statItems = [
    {
      label: 'Projects Completed',
      value: computedStats.projectsCompleted,
      caption: 'Confirmed builds',
    },
    {
      label: 'Certifications Earned',
      value: computedStats.certificationsEarned,
      caption: 'Verified credentials',
    },
    {
      label: 'Hackathons Participated',
      value: computedStats.hackathonsParticipated,
      caption: 'Confirmed entries',
    },
    {
      label: 'Events Attended',
      value: computedStats.eventsAttended,
      caption: 'Workshops & meetups',
    },
  ];

  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-white dark:bg-[#060C12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-cyan-600 dark:text-[#00F0FF]">About Me</p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Engineering foundations in cloud, code, and generative AI
            </h2>
          </div>

          {isEditMode && (
            <button
              type="button"
              onClick={() => openCustomize('profile')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#0A141E] px-3 text-xs font-medium text-zinc-700 dark:text-white hover:border-cyan-400 transition-colors"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit About &amp; Stats
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Career Goal Callout (Hairline border, no thick left bar) */}
            <div className="mt-6 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-5">
              <div className="flex items-start gap-3">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-[#00F0FF]" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                    Career Ambition
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {profile.careerGoal}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Focus Areas */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-6">
              <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-white">
                Primary Focus &amp; Career Interests
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Areas of active coursework, independent study, and practical project exploration.
              </p>

              <ul className="mt-5 divide-y divide-zinc-200/80 dark:divide-white/[0.08]">
                {profile.careerInterests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-center justify-between py-2.5 text-sm text-zinc-800 dark:text-white"
                  >
                    <span className="font-medium">{interest}</span>
                    <span className="font-mono text-xs tabular-nums text-cyan-600 dark:text-[#00F0FF]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Verified Statistics Row */}
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Verified Milestones Tracker</span>
            <span>Counts reflect only confirmed entries or explicitly configured values</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statItems.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-5 transition-colors hover:border-cyan-400/60"
              >
                <p className="font-mono text-3xl font-semibold tabular-nums text-cyan-600 dark:text-[#00F0FF]">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-900 dark:text-white">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{stat.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
