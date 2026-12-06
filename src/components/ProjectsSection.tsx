import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCategory, ProjectEntry, ProjectStatus } from '../types/portfolio';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Web Development',
  'Cloud Computing',
  'Other',
];

const EMPTY_PROJECT: ProjectEntry = {
  id: '',
  title: '',
  category: 'AI & ML',
  description: '',
  fullDetails: '',
  techStack: [],
  status: 'Draft Concept',
  imageUrl: '',
  githubUrl: '',
  liveDemoUrl: '',
};

export function ProjectsSection() {
  const { data, isEditMode, upsertProject, deleteProject } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [detailProject, setDetailProject] = useState<ProjectEntry | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectEntry | null>(null);
  const [techInput, setTechInput] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return data.projects;
    return data.projects.filter((p) => p.category === selectedCategory);
  }, [data.projects, selectedCategory]);

  const openEditor = (project?: ProjectEntry) => {
    const base = project
      ? { ...project }
      : { ...EMPTY_PROJECT, id: `proj-${Date.now()}` };
    setEditingProject(base);
    setTechInput(base.techStack.join(', '));
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.trim()) return;
    const cleanedTech = techInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const saved: ProjectEntry = {
      ...editingProject,
      title: editingProject.title.trim(),
      description: editingProject.description.trim(),
      fullDetails: editingProject.fullDetails.trim() || editingProject.description.trim(),
      techStack: cleanedTech,
      githubUrl: editingProject.githubUrl.trim(),
      liveDemoUrl: editingProject.liveDemoUrl.trim(),
    };
    upsertProject(saved);
    if (detailProject?.id === saved.id) {
      setDetailProject(saved);
    }
    setEditingProject(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProject({ ...editingProject, imageUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-slate-50 dark:bg-[#03060A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">Projects</p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Draft concepts &amp; engineering builds
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Unfinished concepts are clearly marked as Draft Concept until implementation and deployment are verified.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-4 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] p-1"
        >
          {PROJECT_CATEGORIES.map((category) => {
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

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-cyan-400/25 bg-white/70 dark:bg-[#0A141E]/70 p-12 text-center">
            <Layers className="mx-auto h-10 w-10 text-zinc-400 dark:text-cyan-400/70" />
            <h3 className="mt-3 font-display text-base font-semibold text-zinc-900 dark:text-white">
              No projects in {selectedCategory} yet
            </h3>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Add a new project or switch categories to view other concepts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const showFallback = !project.imageUrl || failedImages[project.id];
              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] transition-colors hover:border-cyan-400/55"
                >
                  {/* Visual Preview */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-[#050B11]">
                    {!showFallback ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-cyan-950/60 via-[#07111A] to-slate-950 p-6 text-center">
                        <FolderGit2 className="h-8 w-8 text-[#00F0FF]" />
                        <span className="font-display text-sm font-medium text-zinc-200">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Clean unboxed metadata kicker */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-cyan-600 dark:text-[#00F0FF]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          project.status === 'Completed'
                            ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                            : 'text-zinc-600 dark:text-zinc-300'
                        }
                      >
                        Status: {project.status}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.description}
                    </p>

                    {project.techStack.length > 0 && (
                      <p className="mt-4 border-t border-zinc-200/80 dark:border-white/[0.08] pt-3.5 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">
                          Stack:{' '}
                        </span>
                        {project.techStack.join(' · ')}
                      </p>
                    )}

                    {/* Action Row (Hides missing GitHub / Live Demo links automatically) */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailProject(project)}
                          className="inline-flex h-9 items-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#050B11] px-3.5 text-xs font-semibold text-zinc-900 dark:text-white hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-[#00F0FF] whitespace-nowrap shrink-0 transition-colors"
                        >
                          View Details
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-cyan-400 whitespace-nowrap shrink-0 transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-cyan-400 whitespace-nowrap shrink-0 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live Demo
                          </a>
                        )}
                      </div>

                      {isEditMode && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditor(project)}
                            aria-label={`Edit ${project.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 text-zinc-600 dark:text-zinc-300 hover:border-cyan-400 hover:text-[#00F0FF] transition-colors"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProject(project.id)}
                            aria-label={`Delete ${project.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-red-500 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Details Lightbox Modal */}
      {detailProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setDetailProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-cyan-400"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-medium text-cyan-600 dark:text-[#00F0FF]">
                {detailProject.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>Status: {detailProject.status}</span>
            </div>

            <h3
              id="project-detail-title"
              className="mt-2 pr-8 font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white"
            >
              {detailProject.title}
            </h3>

            {detailProject.imageUrl && !failedImages[detailProject.id] && (
              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200 dark:border-white/15">
                <img
                  src={detailProject.imageUrl}
                  alt={detailProject.title}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              {detailProject.fullDetails}
            </p>

            {detailProject.techStack.length > 0 && (
              <div className="mt-5 border-t border-zinc-200 dark:border-white/10 pt-4 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                  Technologies:{' '}
                </span>
                {detailProject.techStack.join(' · ')}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {detailProject.githubUrl && (
                  <a
                    href={detailProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-4 text-xs font-bold text-slate-950"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                )}
                {detailProject.liveDemoUrl && (
                  <a
                    href={detailProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-4 text-xs font-semibold text-zinc-800 dark:text-white hover:border-cyan-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditor(detailProject)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-cyan-400"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Entry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteProject(detailProject.id);
                    setDetailProject(null);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/30 px-3 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Project Modal */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-editor-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setEditingProject(null)}
        >
          <form
            onSubmit={handleSaveProject}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3
                id="project-editor-title"
                className="font-display text-lg font-bold text-zinc-900 dark:text-white"
              >
                {data.projects.some((p) => p.id === editingProject.id)
                  ? 'Edit Project'
                  : 'Add Project'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close editor"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Project Title
              </label>
              <input
                type="text"
                required
                value={editingProject.title}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, title: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Category
                </label>
                <select
                  value={editingProject.category}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      category: e.target.value as Exclude<ProjectCategory, 'All'>,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="AI & ML">AI &amp; ML</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Cloud Computing">Cloud Computing</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Project Status
                </label>
                <select
                  value={editingProject.status}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      status: e.target.value as ProjectStatus,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Draft Concept">Draft Concept</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Short Description
              </label>
              <textarea
                rows={2}
                required
                value={editingProject.description}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Detailed Overview
              </label>
              <textarea
                rows={3}
                value={editingProject.fullDetails}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, fullDetails: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Technology Stack (comma-separated)
              </label>
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="Python, AWS, React"
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  GitHub URL (optional)
                </label>
                <input
                  type="url"
                  value={editingProject.githubUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, githubUrl: e.target.value })
                  }
                  placeholder="https://github.com/..."
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Live Demo URL (optional)
                </label>
                <input
                  type="url"
                  value={editingProject.liveDemoUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, liveDemoUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Project Image URL or Upload
              </label>
              <div className="mt-1 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={editingProject.imageUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, imageUrl: e.target.value })
                  }
                  placeholder="/src/assets/images/..."
                  className="flex-1 rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
                <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-cyan-400">
                  Upload Image
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="h-10 rounded-lg border border-zinc-300 dark:border-white/15 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs font-bold text-slate-950"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
