import React, { useState } from 'react';
import { CheckCircle2, Pencil, Plus, Trash2, Users, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CommunityEntry } from '../types/portfolio';

const EMPTY_COMMUNITY: CommunityEntry = {
  id: '',
  organization: '',
  role: '',
  event: '',
  date: '',
  contribution: '',
  confirmed: true,
};

export function CommunitySection() {
  const { data, isEditMode, upsertCommunity, deleteCommunity } = usePortfolio();
  const [editingEntry, setEditingEntry] = useState<CommunityEntry | null>(null);

  const openEditor = (entry?: CommunityEntry) => {
    setEditingEntry(entry ? { ...entry } : { ...EMPTY_COMMUNITY, id: `comm-${Date.now()}` });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEntry || !editingEntry.organization.trim() || !editingEntry.role.trim()) return;
    upsertCommunity({
      ...editingEntry,
      organization: editingEntry.organization.trim(),
      role: editingEntry.role.trim(),
      event: editingEntry.event.trim(),
      date: editingEntry.date.trim(),
      contribution: editingEntry.contribution.trim(),
    });
    setEditingEntry(null);
  };

  return (
    <section
      id="community"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-slate-50 dark:bg-[#03060A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">
              Community &amp; Volunteering
            </p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Developer community &amp; student initiatives
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Documenting verified volunteering, workshop participation, and community contributions without claiming unconfirmed titles.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-4 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Community Role
          </button>
        </div>

        {/* Overview Pillars */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            'Developer Community Involvement',
            'Technical Event Volunteering',
            'Student Leadership',
            'Workshop Participation',
            'Community-Building Initiatives',
          ].map((pillar) => (
            <div
              key={pillar}
              className="rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] px-4 py-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              {pillar}
            </div>
          ))}
        </div>

        {data.community.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-cyan-400/25 bg-white/70 dark:bg-[#0A141E]/70 p-12 text-center">
            <Users className="mx-auto h-10 w-10 text-cyan-500/80" />
            <h3 className="mt-3 font-display text-base font-semibold text-zinc-900 dark:text-white">
              No confirmed community or leadership records added yet
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              Add verified volunteering roles, workshop participations, or student community contributions as you complete them.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.community.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-cyan-600 dark:text-[#00F0FF]">
                        {entry.confirmed ? 'Confirmed Contribution' : 'Draft Entry'}
                      </span>
                      {entry.date && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{entry.date}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-zinc-900 dark:text-white">
                      {entry.role} — {entry.organization}
                    </h3>
                    {entry.event && (
                      <p className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        Event: {entry.event}
                      </p>
                    )}
                  </div>

                  {isEditMode && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditor(entry)}
                        aria-label={`Edit ${entry.organization}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 text-zinc-600 dark:text-zinc-300 hover:border-cyan-400"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCommunity(entry.id)}
                        aria-label={`Delete ${entry.organization}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-red-500 hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {entry.contribution && (
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {entry.contribution}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Community Modal */}
      {editingEntry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setEditingEntry(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                {data.community.some((c) => c.id === editingEntry.id)
                  ? 'Edit Community Entry'
                  : 'Add Community Contribution'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Organization Name
                </label>
                <input
                  type="text"
                  required
                  value={editingEntry.organization}
                  onChange={(e) =>
                    setEditingEntry({ ...editingEntry, organization: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Role
                </label>
                <input
                  type="text"
                  required
                  value={editingEntry.role}
                  onChange={(e) => setEditingEntry({ ...editingEntry, role: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Event
                </label>
                <input
                  type="text"
                  value={editingEntry.event}
                  onChange={(e) => setEditingEntry({ ...editingEntry, event: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Date
                </label>
                <input
                  type="text"
                  value={editingEntry.date}
                  onChange={(e) => setEditingEntry({ ...editingEntry, date: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Contribution Summary
              </label>
              <textarea
                rows={3}
                value={editingEntry.contribution}
                onChange={(e) =>
                  setEditingEntry({ ...editingEntry, contribution: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={editingEntry.confirmed}
                onChange={(e) =>
                  setEditingEntry({ ...editingEntry, confirmed: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300 text-cyan-500 focus:ring-cyan-400"
              />
              Confirm official participation / role
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="h-10 rounded-lg border border-zinc-300 dark:border-white/15 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs font-bold text-slate-950"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Contribution
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
