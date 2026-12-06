import React, { useEffect, useState } from 'react';
import { Calendar, Download, ExternalLink, FileText, Upload, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function isPdfSource(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('data:application/pdf') ||
    trimmed.startsWith('blob:') ||
    /\.pdf(\?|#|$)/i.test(trimmed)
  );
}

export function ResumeSection() {
  const { data, updateResume, openCustomize } = usePortfolio();
  const { resume } = data;
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [urlInput, setUrlInput] = useState(resume.pdfUrl);

  useEffect(() => {
    setUrlInput(resume.pdfUrl);
  }, [resume.pdfUrl]);

  const trimmedUrl = resume.pdfUrl.trim();
  const hasResume = trimmedUrl.length > 0;
  const isPdf = hasResume && isPdfSource(trimmedUrl);

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setUrlInput(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    updateResume({
      pdfUrl: urlInput.trim(),
      lastUpdated: resume.lastUpdated || today,
    });
  };

  return (
    <section
      id="resume"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-white dark:bg-[#060C12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">Resume</p>
            <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Curriculum Vitae &amp; Resume Access
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              View the linked resume profile, attach a hosted PDF link, or upload a PDF file directly for inline preview and download.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasResume ? (
              <a
                href={trimmedUrl}
                download={isPdf ? resume.fileName || 'Bhavesh_Ravindra_Raut_Resume.pdf' : undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-4 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors"
              >
                {isPdf ? <Download className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                {isPdf ? 'Download Resume' : 'Open Resume Link'}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openCustomize('resume')}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#0A141E] px-4 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-white hover:border-cyan-400 whitespace-nowrap shrink-0 transition-colors"
              >
                <Upload className="h-4 w-4 text-cyan-500" />
                Upload Resume PDF
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info & Quick Upload Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E] p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-white">
                    Document Status
                  </h3>
                  <p className="mt-1 truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {isPdf
                      ? `Ready: ${resume.fileName}`
                      : hasResume
                      ? 'External resume / profile link configured'
                      : 'No resume PDF uploaded yet'}
                  </p>
                </div>
                <FileText className="h-5 w-5 shrink-0 text-cyan-600 dark:text-[#00F0FF]" />
              </div>

              <div className="flex items-center gap-2 border-t border-zinc-200/80 dark:border-white/[0.08] pt-4 text-xs text-zinc-600 dark:text-zinc-400">
                <Calendar className="h-4 w-4 text-cyan-500" />
                <span>Last updated:</span>
                <span className="font-mono tabular-nums font-medium text-zinc-900 dark:text-zinc-200">
                  {resume.lastUpdated || 'Not set yet'}
                </span>
              </div>

              <div className="space-y-3 border-t border-zinc-200/80 dark:border-white/[0.08] pt-4">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Upload PDF File
                </label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfUpload}
                  className="block w-full text-xs text-zinc-600 dark:text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-500 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950 hover:file:bg-[#00F0FF]"
                />

                <form onSubmit={handleSaveUrl} className="pt-2 space-y-2">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Or Paste Resume / Profile URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="/assets/resume.pdf or https://..."
                      className="flex-1 min-w-0 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#050B11] px-3 py-2 text-xs text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-9 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3 text-xs font-semibold text-zinc-800 dark:text-white hover:border-cyan-400 whitespace-nowrap shrink-0"
                    >
                      Save URL
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right Preview Area */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#0A141E]">
              {isPdf ? (
                <div>
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-5 py-3 text-xs text-zinc-600 dark:text-zinc-300">
                    <span className="font-medium truncate">{resume.fileName}</span>
                    <button
                      type="button"
                      onClick={() => setShowFullPreview(true)}
                      className="font-semibold text-cyan-600 dark:text-[#00F0FF] hover:underline whitespace-nowrap shrink-0"
                    >
                      Expand Preview
                    </button>
                  </div>
                  <iframe
                    title="Resume PDF Preview"
                    src={trimmedUrl}
                    className="h-[420px] w-full bg-white"
                  />
                </div>
              ) : hasResume ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center p-10 text-center">
                  <ExternalLink className="h-12 w-12 text-cyan-500/80" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-zinc-900 dark:text-white">
                    External Resume Link Active
                  </h3>
                  <p className="mt-2 max-w-md break-all text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {trimmedUrl}
                  </p>
                  <p className="mt-2 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                    External web pages cannot be embedded inline. Open the link directly or upload a PDF file on the left for an inline document preview.
                  </p>
                  <a
                    href={trimmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] px-5 text-xs sm:text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Resume Link
                  </a>
                </div>
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center p-10 text-center">
                  <FileText className="h-12 w-12 text-cyan-500/60" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-zinc-900 dark:text-white">
                    Resume PDF Placeholder
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {resume.notes}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showFullPreview && isPdf && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowFullPreview(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl border border-zinc-200 dark:border-cyan-400/25 bg-white dark:bg-[#0A141E] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                {resume.fileName}
              </span>
              <button
                type="button"
                onClick={() => setShowFullPreview(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-500 hover:border-cyan-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe
              title="Expanded Resume Preview"
              src={trimmedUrl}
              className="h-[78vh] w-full rounded-xl border border-zinc-200 dark:border-white/15 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
