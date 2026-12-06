import React, { useState } from 'react';
import { Briefcase, CalendarClock, CheckCircle2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ExperienceEntry, ExperienceStatus } from '../types/portfolio';

const EMPTY_EXPERIENCE: ExperienceEntry = {
  id: '',
  organization: '',
  role: '',
  track: '',
  startDate: '',
  endDate: '',
  status: 'Upcoming',
  description: '',
  responsibilities: [],
  technologies: [],
  achievements: [],
};

export function ExperienceSection() {
  const { data, isEditMode, upsertExperience, deleteExperience } = usePortfolio();
  const [editingExp, setEditingExp] = useState<ExperienceEntry | null>(null);
  const [respText, setRespText] = useState('');
  const [techText, setTechText] = useState('');
  const [achText, setAchText] = useState('');

  const openEditor = (exp?: ExperienceEntry) => {
    const base = exp ? { ...exp } : { ...EMPTY_EXPERIENCE, id: `exp-${Date.now()}` };
    setEditingExp(base);
    setRespText(base.responsibilities.join('\n'));
    setTechText(base.technologies.join(', '));
    setAchText(base.achievements.join('\n'));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp || !editingExp.organization.trim() || !editingExp.role.trim()) return;
    upsertExperience({
      ...editingExp,
      organization: editingExp.organization.trim(),
      role: editingExp.role.trim(),
      track: editingExp.track.trim(),
      startDate: editingExp.startDate.trim(),
      endDate: editingExp.endDate.trim(),
      description: editingExp.description.trim(),
      responsibilities: respText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: techText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      achievements: achText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setEditingExp(null);
  };

  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-white dark:bg-[#060C12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">
              Experience &amp; Internship
            </p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Internship roadmap &amp; practical experience
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#0A141E] px-4 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-white hover:border-cyan-400 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Experience
          </button>
        </div>

        <div className="space-y-6">
          {data.experiences.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <Briefcase className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF]" />
                    <span className="font-medium text-cyan-600 dark:text-[#00F0FF]">
                      Status: {exp.status}
                    </span>
                    {exp.track && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Track: {exp.track}</span>
                      </>
                    )}
                    {exp.startDate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {exp.endDate ? `${exp.startDate} — ${exp.endDate}` : `Starts ${exp.startDate}`}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                    {exp.organization} — {exp.role}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {exp.status !== 'Completed' && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#050B11] px-3 py-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                      <CalendarClock className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00F0FF]" />
                      {exp.status === 'Upcoming' ? 'Planned / Upcoming' : 'In Progress'}
                    </span>
                  )}

                  {isEditMode && (
                    <>
                      <button
                        type="button"
                        onClick={() => openEditor(exp)}
                        aria-label={`Edit ${exp.organization}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-cyan-400"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteExperience(exp.id)}
                        aria-label={`Delete ${exp.organization}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-red-500 hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {exp.description && (
                <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {exp.description}
                </p>
              )}

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-zinc-200/80 dark:border-white/[0.08] pt-6 md:grid-cols-3">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                    Planned Responsibilities
                  </h4>
                  {exp.responsibilities.length > 0 ? (
                    <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-cyan-500 dark:text-[#00F0FF]" aria-hidden="true">
                            –
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                      Editable once internship begins.
                    </p>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                    Focus Technologies
                  </h4>
                  {exp.technologies.length > 0 ? (
                    <p className="mt-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                      {exp.technologies.join(' · ')}
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                      Not listed yet.
                    </p>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                    Verified Outcomes &amp; Achievements
                  </h4>
                  {exp.achievements.length > 0 ? (
                    <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                      {exp.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-cyan-500 dark:text-[#00F0FF]" aria-hidden="true">
                            –
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                      Pending completion and confirmation.
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Add / Edit Experience Modal */}
      {editingExp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-editor-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setEditingExp(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3
                id="exp-editor-title"
                className="font-display text-lg font-bold text-zinc-900 dark:text-white"
              >
                {data.experiences.some((e) => e.id === editingExp.id)
                  ? 'Edit Experience'
                  : 'Add Experience'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingExp(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Organization
                </label>
                <input
                  type="text"
                  required
                  value={editingExp.organization}
                  onChange={(e) =>
                    setEditingExp({ ...editingExp, organization: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Role / Title
                </label>
                <input
                  type="text"
                  required
                  value={editingExp.role}
                  onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Track
                </label>
                <input
                  type="text"
                  value={editingExp.track}
                  onChange={(e) => setEditingExp({ ...editingExp, track: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Start Date
                </label>
                <input
                  type="text"
                  value={editingExp.startDate}
                  onChange={(e) => setEditingExp({ ...editingExp, startDate: e.target.value })}
                  placeholder="10 December 2026"
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Status
                </label>
                <select
                  value={editingExp.status}
                  onChange={(e) =>
                    setEditingExp({
                      ...editingExp,
                      status: e.target.value as ExperienceStatus,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Description
              </label>
              <textarea
                rows={2}
                value={editingExp.description}
                onChange={(e) =>
                  setEditingExp({ ...editingExp, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Responsibilities (one per line)
              </label>
              <textarea
                rows={3}
                value={respText}
                onChange={(e) => setRespText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                value={techText}
                onChange={(e) => setTechText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Verified Achievements (one per line)
              </label>
              <textarea
                rows={2}
                value={achText}
                onChange={(e) => setAchText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingExp(null)}
                className="h-10 rounded-lg border border-zinc-300 dark:border-white/15 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs font-bold text-slate-950"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Experience
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
