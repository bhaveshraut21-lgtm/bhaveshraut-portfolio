import { GraduationCap, Pencil } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function EducationSection() {
  const { data, isEditMode, openCustomize } = usePortfolio();

  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-slate-50 dark:bg-[#03060A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-cyan-600 dark:text-[#00F0FF]">Education</p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Academic Timeline
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openCustomize('education')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] px-3 text-xs font-medium text-zinc-700 dark:text-white hover:border-cyan-400 transition-colors"
          >
            <Pencil className="h-3.5 w-3.5" />
            {isEditMode ? 'Edit Education Details' : 'Update Dates & Coursework'}
          </button>
        </div>

        <div className="space-y-6">
          {data.education.map((edu) => {
            const timelineRange =
              edu.startYear || edu.expectedGraduationYear
                ? `${edu.startYear || 'Start year TBD'} — ${edu.expectedGraduationYear || 'Expected graduation TBD'}`
                : 'Dates editable in profile config';

            return (
              <article
                key={edu.id}
                className="relative rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <GraduationCap className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF]" />
                      <span>{edu.yearLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{timelineRange}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                      {edu.degree}
                    </h3>

                    <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-200">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {edu.university}
                      {edu.location ? ` · ${edu.location}` : ''}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#050B11] px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
                    <div>
                      <span className="text-zinc-400 dark:text-zinc-500">Start Year: </span>
                      <span className="font-mono tabular-nums font-medium text-zinc-900 dark:text-white">
                        {edu.startYear || 'Not configured'}
                      </span>
                    </div>
                    <div className="mt-1">
                      <span className="text-zinc-400 dark:text-zinc-500">Expected Graduation: </span>
                      <span className="font-mono tabular-nums font-medium text-zinc-900 dark:text-white">
                        {edu.expectedGraduationYear || 'Not configured'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Coursework & Academic Achievements */}
                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-200/80 dark:border-white/[0.08] pt-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Relevant Coursework
                    </h4>
                    {edu.relevantCoursework.length > 0 ? (
                      <ul className="mt-3 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                        {edu.relevantCoursework.map((course, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-cyan-500 dark:text-[#00F0FF]" aria-hidden="true">
                              –
                            </span>
                            <span>{course}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2.5 text-sm text-zinc-500 dark:text-zinc-400">
                        No coursework listed yet. Add subjects like Data Structures, DBMS, or Operating Systems when ready.
                      </p>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                      Academic Achievements
                    </h4>
                    {edu.academicAchievements.length > 0 ? (
                      <ul className="mt-3 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                        {edu.academicAchievements.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-cyan-500 dark:text-[#00F0FF]" aria-hidden="true">
                              –
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2.5 text-sm text-zinc-500 dark:text-zinc-400">
                        No academic honors or grades added yet. Verified achievements can be added anytime.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
