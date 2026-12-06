import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileText,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CertificateCategory, CertificateEntry } from '../types/portfolio';

const CERT_CATEGORIES: Array<'All' | CertificateCategory> = [
  'All',
  'AWS',
  'Google Cloud',
  'Generative AI',
  'Programming',
  'Web Development',
  'Other',
];

const EMPTY_CERT: CertificateEntry = {
  id: '',
  name: '',
  organization: '',
  issueDate: '',
  category: 'AWS',
  assetUrl: '',
  previewImageUrl: '',
  assetType: 'none',
  verificationUrl: '',
  verified: true,
};

export function CertificationsSection() {
  const { data, isEditMode, upsertCertificate, deleteCertificate } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | CertificateCategory>('All');
  const [editingCert, setEditingCert] = useState<CertificateEntry | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificateEntry | null>(null);

  const filteredCerts = useMemo(() => {
    if (selectedCategory === 'All') return data.certifications;
    return data.certifications.filter((c) => c.category === selectedCategory);
  }, [data.certifications, selectedCategory]);

  const openEditor = (cert?: CertificateEntry) => {
    setEditingCert(cert ? { ...cert } : { ...EMPTY_CERT, id: `cert-${Date.now()}` });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingCert) return;
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingCert({
          ...editingCert,
          assetUrl: reader.result,
          previewImageUrl: isPdf ? editingCert.previewImageUrl : reader.result,
          assetType: isPdf ? 'pdf' : 'image',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert || !editingCert.name.trim() || !editingCert.organization.trim()) return;
    upsertCertificate({
      ...editingCert,
      name: editingCert.name.trim(),
      organization: editingCert.organization.trim(),
      issueDate: editingCert.issueDate.trim(),
      verificationUrl: editingCert.verificationUrl.trim(),
    });
    setEditingCert(null);
  };

  return (
    <section
      id="certifications"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-slate-50 dark:bg-[#03060A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">
              Certifications
            </p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Verified credentials &amp; learning certificates
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Only verified certificates with real credential details or uploaded documents are displayed here.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openEditor()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-4 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Certificate
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mb-10 inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] p-1"
        >
          {CERT_CATEGORIES.map((category) => {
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

        {filteredCerts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-cyan-400/25 bg-white/70 dark:bg-[#0A141E]/70 p-12 text-center">
            <Award className="mx-auto h-10 w-10 text-cyan-500/80" />
            <h3 className="mt-3 font-display text-base font-semibold text-zinc-900 dark:text-white">
              {data.certifications.length === 0
                ? 'No verified certificates added yet'
                : `No certificates in ${selectedCategory}`}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              Use the Add Certificate button to upload an earned certificate image or PDF along with its issuing organization and verification link.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) => {
              const cardPhotoUrl =
                cert.previewImageUrl || (cert.assetType === 'image' ? cert.assetUrl : '');

              return (
                <article
                  key={cert.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] transition-colors hover:border-cyan-400/60"
                >
                  {cardPhotoUrl ? (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      aria-label={`Preview ${cert.name}`}
                      className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.08] bg-white p-2 text-left"
                    >
                      <img
                        src={cardPhotoUrl}
                        alt={`${cert.name} certificate`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  ) : cert.assetUrl && cert.assetType === 'pdf' ? (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-zinc-100 dark:bg-[#050B11] p-6 text-zinc-600 dark:text-zinc-300 hover:text-[#00F0FF] transition-colors"
                    >
                      <FileText className="h-10 w-10 text-cyan-500" />
                      <span className="text-xs font-medium">Preview Certificate PDF</span>
                    </button>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-medium text-cyan-600 dark:text-[#00F0FF]">
                        {cert.category}
                      </span>
                      {cert.issueDate && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{cert.issueDate}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-zinc-900 dark:text-white">
                      {cert.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                      {cert.organization}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-zinc-200/80 dark:border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-semibold text-zinc-800 dark:text-white hover:border-cyan-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Verify Credential
                          </a>
                        )}
                        {(cardPhotoUrl || cert.assetUrl) && (
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="inline-flex h-9 items-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-cyan-400"
                          >
                            View Certificate
                          </button>
                        )}
                      </div>

                      {isEditMode && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditor(cert)}
                            aria-label={`Edit ${cert.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 dark:border-cyan-400/25 text-zinc-600 dark:text-zinc-300 hover:border-cyan-400"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCertificate(cert.id)}
                            aria-label={`Delete ${cert.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:border-red-500 hover:text-red-500"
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

      {/* Add / Edit Certificate Modal */}
      {editingCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setEditingCert(null)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                {data.certifications.some((c) => c.id === editingCert.id)
                  ? 'Edit Certificate'
                  : 'Add Verified Certificate'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingCert(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Certificate Name
              </label>
              <input
                type="text"
                required
                value={editingCert.name}
                onChange={(e) => setEditingCert({ ...editingCert, name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Issuing Organization
                </label>
                <input
                  type="text"
                  required
                  value={editingCert.organization}
                  onChange={(e) =>
                    setEditingCert({ ...editingCert, organization: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Category
                </label>
                <select
                  value={editingCert.category}
                  onChange={(e) =>
                    setEditingCert({
                      ...editingCert,
                      category: e.target.value as CertificateCategory,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="AWS">AWS</option>
                  <option value="Google Cloud">Google Cloud</option>
                  <option value="Generative AI">Generative AI</option>
                  <option value="Programming">Programming</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Issue Date
                </label>
                <input
                  type="text"
                  value={editingCert.issueDate}
                  onChange={(e) =>
                    setEditingCert({ ...editingCert, issueDate: e.target.value })
                  }
                  placeholder="Month Year"
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Credential Verification URL
                </label>
                <input
                  type="url"
                  value={editingCert.verificationUrl}
                  onChange={(e) =>
                    setEditingCert({ ...editingCert, verificationUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className="mt-1 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-zinc-50 dark:bg-[#050B11] px-3 py-2 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Upload Certificate Image or PDF
              </label>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileUpload}
                className="mt-1.5 block w-full text-xs text-zinc-600 dark:text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-500 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950 hover:file:bg-[#00F0FF]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingCert(null)}
                className="h-10 rounded-lg border border-zinc-300 dark:border-white/15 px-4 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs font-bold text-slate-950"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Certificate
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Certificate Document Preview Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-5 shadow-2xl"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                  {previewCert.name}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {previewCert.organization}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {previewCert.assetType === 'pdf' && previewCert.assetUrl && (
                  <a
                    href={previewCert.assetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-3 text-xs font-bold text-slate-950 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {previewCert.previewImageUrl || previewCert.assetType === 'image' ? (
              <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-white/15 bg-white p-2">
                <img
                  src={previewCert.previewImageUrl || previewCert.assetUrl}
                  alt={previewCert.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full rounded-lg object-contain"
                />
              </div>
            ) : (
              <iframe
                title={previewCert.name}
                src={previewCert.assetUrl}
                className="h-[70vh] w-full rounded-xl border border-zinc-200 dark:border-white/15 bg-white"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
