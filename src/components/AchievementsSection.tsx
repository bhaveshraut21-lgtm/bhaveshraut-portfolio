import React, { useMemo, useState } from 'react';
import { CheckCircle2, Pencil, Plus, Trash2, Trophy, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  AchievementCategory,
  AchievementEntry,
  AchievementStatus,
} from '../types/portfolio';

const ACH_CATEGORIES: Array<'All' | AchievementCategory> = [
  'All',
  'Hackathons',
  'Technical Events',
  'Workshops',
  'Developer Conferences',
  'Learning Badges',
  'Volunteering',
];

const EMPTY_ACHIEVEMENT: AchievementEntry = {
  id: '',
  title: '',
  category: 'Hackathons',
  date: '',
  organizer: '',
  description: '',
  status: 'Draft / Planned',
  outcome: '',
  imageUrl: '',
};

export function AchievementsSection() {
  const { data, isEditMode, upsertAchievement, deleteAchievement } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | AchievementCategory>('All');
  const [editingAch, setEditingAch] = useState<AchievementEntry | null>(null);

  const filteredAchievements = useMemo(() => {
    if (selectedCategory === 'All') return data.achievements;
    return data.achievements.filter((a) => a.category === selectedCategory);
  }, [data.achievements, selectedCategory]);

  const openEditor = (ach?: AchievementEntry) => {
    setEditingAch(ach ? { ...ach } : { ...EMPTY_ACHIEVEMENT, id: `ach-${Date.now()}` });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingAch) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingAch({ ...editingAch, imageUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAch || !editingAch.title.trim()) return;
    upsertAchievement({
      ...editingAch,
      title: editingAch.title.trim(),
      organizer: editingAch.organizer.trim(),
      date: editingAch.date.trim(),
      description: editingAch.description.trim(),
      outcome: editingAch.outcome.trim(),
    });
    setEditingAch(null);
  };

  return (
    <section
      id="achievements"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-white dark:bg-[#060C12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">
              Achievements &amp; Events
            </p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Hackathons, developer conferences, and technical workshops
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Entries remain marked as Draft / Planned until participation or official outcomes are confirmed.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#0A141E] px-4 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-white hover:border-cyan-400 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Event / Achievement
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter achievements by category"
          className="mb-10 inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-1"
        >
          {ACH_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`h-9 rounded-lg px-3.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-[#00F0FF]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredAchievements.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-cyan-400/25 bg-slate-50/70 dark:bg-[#0A141E]/70 p-12 text-center">
            <Trophy className="mx-auto h-9 w-9 text-zinc-400 dark:text-cyan-400/70" />
            <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              No entries in {selectedCategory} yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredAchievements.map((ach) => (
              <article
                key={ach.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E]"
              >
                {ach.imageUrl && (
                  <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-[#050B11]">
                    <img
                      src={ach.imageUrl}
                      alt={ach.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-cyan-600 dark:text-[#00F0FF]">
                      {ach.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        ach.status === 'Confirmed Completed'
                          ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                          : 'text-zinc-600 dark:text-zinc-300'
                      }
                    >
                      {ach.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-zinc-900 dark:text-white">
                    {ach.title}
                  </h3>

                  {(ach.organizer || ach.date) && (
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {ach.organizer}
                      {ach.organizer && ach.date ? ' · ' : ''}
                      {ach.date}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {ach.description}
                  </p>

                  {ach.outcome && (
                    <p className="mt-3 border-t border-zinc-200/80 dark:border-white/[0.08] pt-3 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      Outcome: {ach.outcome}
                    </p>
                  )}

                  {isEditMode && (
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-200/80 dark:border-white/[0.08] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          upsertAchievement({
                            ...ach,
                            status:
                              ach.status === 'Confirmed Completed'
                                ? 'Draft / Planned'
                                : 'Confirmed Completed',
                          })
                        }
                        className="inline-flex h-8 items-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-cyan-400"
                      >
                        {ach.status === 'Confirmed Completed' ? 'Mark Draft' : 'Confirm Completed'}
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditor(ach)}
                          aria-label={`Edit ${ach.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 text-zinc-600 dark:text-zinc-300 hover:border-cyan-400"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAchievement(ach.id)}
                          aria-label={`Delete ${ach.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-red-500 hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Achievement Modal */}
      {editingAch && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setEditingAch(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                {data.achievements.some((a) => a.id === editingAch.id)
                  ? 'Edit Event / Achievement'
                  : 'Add Event / Achievement'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingAch(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Title
              </label>
              <input
                type="text"
                required
                value={editingAch.title}
                onChange={(e) => setEditingAch({ ...editingAch, title: e.target.value })}
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Category
                </label>
                <select
                  value={editingAch.category}
                  onChange={(e) =>
                    setEditingAch({
                      ...editingAch,
                      category: e.target.value as AchievementCategory,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Hackathons">Hackathons</option>
                  <option value="Technical Events">Technical Events</option>
                  <option value="Workshops">Workshops</option>
                  <option value="Developer Conferences">Developer Conferences</option>
                  <option value="Learning Badges">Learning Badges</option>
                  <option value="Volunteering">Volunteering</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Status
                </label>
                <select
                  value={editingAch.status}
                  onChange={(e) =>
                    setEditingAch({
                      ...editingAch,
                      status: e.target.value as AchievementStatus,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Draft / Planned">Draft / Planned</option>
                  <option value="Confirmed Completed">Confirmed Completed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Organizer
                </label>
                <input
                  type="text"
                  value={editingAch.organizer}
                  onChange={(e) => setEditingAch({ ...editingAch, organizer: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Date
                </label>
                <input
                  type="text"
                  value={editingAch.date}
                  onChange={(e) => setEditingAch({ ...editingAch, date: e.target.value })}
                  placeholder="Month Year"
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Description
              </label>
              <textarea
                rows={3}
                value={editingAch.description}
                onChange={(e) =>
                  setEditingAch({ ...editingAch, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Verified Outcome / Result (optional)
              </label>
              <input
                type="text"
                value={editingAch.outcome}
                onChange={(e) => setEditingAch({ ...editingAch, outcome: e.target.value })}
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Upload Event Photo (optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-1.5 block w-full text-xs text-zinc-600 dark:text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-500 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950 hover:file:bg-[#00F0FF]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingAch(null)}
                className="h-10 rounded-lg border border-zinc-300 dark:border-white/15 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs font-bold text-slate-950"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Entry
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
