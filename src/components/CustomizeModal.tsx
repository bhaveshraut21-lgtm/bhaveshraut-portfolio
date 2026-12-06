import React, { useState } from 'react';
import { CheckCircle2, Download, RotateCcw, Upload, X } from 'lucide-react';
import { CustomizeTab, usePortfolio } from '../context/PortfolioContext';
import { SkillCategory } from '../types/portfolio';

export function CustomizeModal() {
  const {
    data,
    customizeOpen,
    customizeTab,
    openCustomize,
    closeCustomize,
    updateProfile,
    updateStatsOverrides,
    updateEducation,
    updateSkillCategories,
    updateResume,
    resetToDefaults,
  } = usePortfolio();

  const [savedBanner, setSavedBanner] = useState(false);

  if (!customizeOpen) return null;

  const { profile, statsOverrides, education, skillCategories, resume } = data;
  const primaryEdu = education[0];

  const flashSaved = () => {
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ profileImageUrl: reader.result });
        flashSaved();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const today = new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
        updateResume({
          pdfUrl: reader.result,
          fileName: file.name,
          lastUpdated: today,
        });
        flashSaved();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSkillProficiencyChange = (
    catId: string,
    skillName: string,
    value: string
  ) => {
    const updated: SkillCategory[] = skillCategories.map((cat) => {
      if (cat.id !== catId) return cat;
      return {
        ...cat,
        skills: cat.skills.map((s) =>
          s.name === skillName
            ? { ...s, proficiency: value.trim() ? value.trim() : null }
            : s
        ),
      };
    });
    updateSkillCategories(updated);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: Array<{ id: CustomizeTab; label: string }> = [
    { id: 'profile', label: 'Profile & Stats' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'resume', label: 'Resume' },
    { id: 'export', label: 'Export / Reset' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={closeCustomize}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-6 py-4">
          <div>
            <h2
              id="customize-modal-title"
              className="font-display text-lg font-bold text-zinc-900 dark:text-white"
            >
              Customize Portfolio Configuration
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Changes save automatically in your browser. Export JSON anytime to update source config.
            </p>
          </div>
          <button
            type="button"
            onClick={closeCustomize}
            aria-label="Close customize modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#050B11] px-6 py-2.5">
          {tabs.map((tab) => {
            const active = customizeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => openCustomize(tab.id)}
                className={`h-8 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-[#00F0FF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {savedBanner && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Updated successfully.
            </div>
          )}

          {customizeTab === 'profile' && (
            <div className="space-y-5">
              {/* Availability Badge Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-zinc-50 dark:bg-[#050B11] p-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                    Hero Availability Badge
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Disabled by default. Enable when actively applying for internships or roles.
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-200">
                  <input
                    type="checkbox"
                    checked={profile.availabilityBadgeEnabled}
                    onChange={(e) =>
                      updateProfile({ availabilityBadgeEnabled: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-zinc-300 text-cyan-500 focus:ring-cyan-400"
                  />
                  Show Badge
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Availability Badge Text
                  </label>
                  <input
                    type="text"
                    value={profile.availabilityBadgeText}
                    onChange={(e) => updateProfile({ availabilityBadgeText: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={profile.tagline}
                    onChange={(e) => updateProfile({ tagline: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Photo Replacement */}
              <div className="rounded-xl border border-zinc-200 dark:border-white/15 p-4 space-y-3">
                <label className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  Profile Photo (Upload New or Edit Path)
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={profile.profileImageUrl}
                    onChange={(e) => updateProfile({ profileImageUrl: e.target.value })}
                    className="flex-1 rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-xs text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-3.5 py-2 text-xs font-bold text-slate-950 whitespace-nowrap shrink-0">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Social & Contact Links */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={profile.githubUrl}
                    onChange={(e) => updateProfile({ githubUrl: e.target.value })}
                    placeholder="https://github.com/username"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={profile.linkedinUrl}
                    onChange={(e) => updateProfile({ linkedinUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Public Contact Email
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateProfile({ email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => updateProfile({ phone: e.target.value })}
                    placeholder="9356980722"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm font-mono tabular-nums text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Contact Form Backend URL (Formspree / API)
                  </label>
                  <input
                    type="url"
                    value={profile.contactFormEndpoint}
                    onChange={(e) => updateProfile({ contactFormEndpoint: e.target.value })}
                    placeholder="https://formspree.io/f/..."
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Verified Stats Overrides */}
              <div className="rounded-xl border border-zinc-200 dark:border-white/15 p-4 space-y-3">
                <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  Verified Statistics Overrides (Leave blank to auto-count confirmed entries)
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {(
                    [
                      ['projectsCompleted', 'Projects'],
                      ['certificationsEarned', 'Certifications'],
                      ['hackathonsParticipated', 'Hackathons'],
                      ['eventsAttended', 'Events'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                        {label}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={statsOverrides[key] ?? ''}
                        placeholder="Auto"
                        onChange={(e) =>
                          updateStatsOverrides({
                            [key]:
                              e.target.value === ''
                                ? null
                                : Math.max(0, Number(e.target.value)),
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-2.5 py-1.5 text-sm font-mono tabular-nums text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {customizeTab === 'education' && primaryEdu && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Start Year
                  </label>
                  <input
                    type="text"
                    value={primaryEdu.startYear}
                    onChange={(e) =>
                      updateEducation(primaryEdu.id, { startYear: e.target.value })
                    }
                    placeholder="e.g. 2024"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Expected Graduation Year
                  </label>
                  <input
                    type="text"
                    value={primaryEdu.expectedGraduationYear}
                    onChange={(e) =>
                      updateEducation(primaryEdu.id, {
                        expectedGraduationYear: e.target.value,
                      })
                    }
                    placeholder="e.g. 2028"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Relevant Coursework (comma-separated)
                </label>
                <input
                  type="text"
                  value={primaryEdu.relevantCoursework.join(', ')}
                  onChange={(e) =>
                    updateEducation(primaryEdu.id, {
                      relevantCoursework: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Data Structures, Operating Systems, Computer Networks"
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Academic Achievements (one per line)
                </label>
                <textarea
                  rows={3}
                  value={primaryEdu.academicAchievements.join('\n')}
                  onChange={(e) =>
                    updateEducation(primaryEdu.id, {
                      academicAchievements: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          {customizeTab === 'skills' && (
            <div className="space-y-5">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Leave proficiency blank to hide indicators. Enter an explicit label (for example: &ldquo;Learning&rdquo;, &ldquo;Intermediate&rdquo;) only where you want it displayed.
              </p>
              {skillCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl border border-zinc-200 dark:border-white/15 p-4 space-y-3"
                >
                  <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center gap-2">
                        <span className="w-28 truncate text-xs font-medium text-zinc-700 dark:text-zinc-300">
                          {skill.name}
                        </span>
                        <input
                          type="text"
                          value={skill.proficiency ?? ''}
                          onChange={(e) =>
                            handleSkillProficiencyChange(cat.id, skill.name, e.target.value)
                          }
                          placeholder="Hidden (optional)"
                          className="flex-1 rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-2.5 py-1.5 text-xs text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {customizeTab === 'resume' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Upload PDF Resume
                </label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleResumeUpload}
                  className="mt-1.5 block w-full text-xs text-zinc-600 dark:text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-500 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950 hover:file:bg-[#00F0FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  PDF URL
                </label>
                <input
                  type="text"
                  value={resume.pdfUrl}
                  onChange={(e) => updateResume({ pdfUrl: e.target.value })}
                  placeholder="/assets/Bhavesh_Resume.pdf"
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Download Filename
                  </label>
                  <input
                    type="text"
                    value={resume.fileName}
                    onChange={(e) => updateResume({ fileName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Last Updated Date
                  </label>
                  <input
                    type="text"
                    value={resume.lastUpdated}
                    onChange={(e) => updateResume({ lastUpdated: e.target.value })}
                    placeholder="e.g. December 2026"
                    className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {customizeTab === 'export' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-zinc-200 dark:border-white/15 p-5 space-y-3">
                <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                  Export Portfolio JSON
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Download a complete JSON snapshot of your customized profile, projects, certifications, and resume settings.
                </p>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-4 text-xs font-bold text-slate-950"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export JSON Backup
                </button>
              </div>

              <div className="rounded-xl border border-red-500/25 bg-red-500/5 p-5 space-y-3">
                <h3 className="font-display text-sm font-semibold text-red-600 dark:text-red-400">
                  Reset to Default Configuration
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Clears browser edits and restores the initial verified defaults from portfolioData.ts.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    resetToDefaults();
                    flashSaved();
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/40 px-4 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Portfolio Data
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-zinc-200 dark:border-white/10 px-6 py-3.5">
          <button
            type="button"
            onClick={closeCustomize}
            className="h-9 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs font-bold text-slate-950"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
