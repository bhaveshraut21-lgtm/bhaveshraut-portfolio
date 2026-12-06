import { Cloud, Code2, Cpu, Pencil, Wrench } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  'cloud-devops': Cloud,
  'ai-dev': Cpu,
  tools: Wrench,
};

export function SkillsSection() {
  const { data, isEditMode, openCustomize } = usePortfolio();

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-white dark:bg-[#060C12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-cyan-600 dark:text-[#00F0FF]">
              Technical Skills
            </p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Core languages, cloud platforms, and developer tooling
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Organized by domain. Proficiency levels appear only where explicitly configured.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openCustomize('skills')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#0A141E] px-3 text-xs font-medium text-zinc-700 dark:text-white hover:border-cyan-400 transition-colors"
          >
            <Pencil className="h-3.5 w-3.5" />
            {isEditMode ? 'Edit Skills & Proficiency' : 'Manage Skills'}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-6 transition-colors hover:border-cyan-400/55"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#050B11] text-cyan-600 dark:text-[#00F0FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {category.summary}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#050B11] px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-medium text-zinc-800 dark:text-white">
                        {skill.name}
                      </span>
                      {skill.proficiency && (
                        <span className="font-mono text-xs text-cyan-600 dark:text-[#00F0FF]">
                          {skill.proficiency}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
