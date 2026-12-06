import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { data, openCustomize } = usePortfolio();
  const { profile } = data;

  const [fullName, setFullName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>('idle');
  const [feedbackText, setFeedbackText] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim() || subject.trim().length < 3) {
      next.subject = 'Please enter a subject.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const targetEmail = profile.email.trim();
    const mailSubject = encodeURIComponent(`[Portfolio] ${subject.trim()}`);
    const mailBody = encodeURIComponent(
      `From: ${fullName.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
    );
    return `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleCopyDraft = async () => {
    const formatted = `To: ${profile.email || 'Bhavesh Ravindra Raut'}\nFrom: ${fullName} (${senderEmail})\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setFeedbackText('');

    const endpoint = profile.contactFormEndpoint.trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fullName.trim(),
            email: senderEmail.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Endpoint returned ${res.status}`);
        }
        setStatus('success');
        setFeedbackText('Your message was delivered via the configured contact endpoint.');
        setFullName('');
        setSenderEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedbackText(
          'Could not reach the configured form endpoint. Please try again or use direct email.'
        );
      }
      return;
    }

    // No backend configured: do NOT pretend a server delivery occurred.
    if (profile.email.trim()) {
      window.location.href = buildMailtoHref();
      setStatus('fallback');
      setFeedbackText(
        `No backend endpoint is connected, so your default email client was triggered to send directly to ${profile.email.trim()}.`
      );
    } else {
      setStatus('fallback');
      setFeedbackText(
        'No backend endpoint or public email address is configured yet. Configure an email or Formspree endpoint in Customize Profile, or copy your drafted message below.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-zinc-200/80 dark:border-cyan-400/15 bg-slate-50 dark:bg-[#03060A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-medium text-cyan-600 dark:text-[#00F0FF]">Contact</p>
          <h2 className="mt-1 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Connect for internships, projects, and collaboration
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Messages submit to a configured form endpoint when connected, or fall back transparently to your email client.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] p-6 space-y-5">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                Direct Links
              </h3>

              <div className="space-y-3">
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#050B11] p-3.5 text-sm text-zinc-800 dark:text-zinc-200 hover:border-cyan-400 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF] shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCustomize('profile')}
                    className="flex w-full items-center justify-between rounded-xl border border-dashed border-zinc-300 dark:border-white/15 p-3.5 text-left text-xs text-zinc-500 dark:text-zinc-400 hover:border-cyan-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4" />
                      Public email not configured
                    </span>
                    <span className="font-semibold text-cyan-600 dark:text-[#00F0FF]">
                      Configure
                    </span>
                  </button>
                )}

                {profile.phone ? (
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#050B11] p-3.5 text-sm font-mono tabular-nums text-zinc-800 dark:text-zinc-200 hover:border-cyan-400 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF] shrink-0" />
                    <span className="truncate">{profile.phone}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCustomize('profile')}
                    className="flex w-full items-center justify-between rounded-xl border border-dashed border-zinc-300 dark:border-white/15 p-3.5 text-left text-xs text-zinc-500 dark:text-zinc-400 hover:border-cyan-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4" />
                      Mobile number not configured
                    </span>
                    <span className="font-semibold text-cyan-600 dark:text-[#00F0FF]">
                      Configure
                    </span>
                  </button>
                )}

                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#050B11] p-3.5 text-sm text-zinc-800 dark:text-zinc-200 hover:border-cyan-400 transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF] shrink-0" />
                    <span className="truncate">LinkedIn Profile</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCustomize('profile')}
                    className="flex w-full items-center justify-between rounded-xl border border-dashed border-zinc-300 dark:border-white/15 p-3.5 text-left text-xs text-zinc-500 dark:text-zinc-400 hover:border-cyan-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4" />
                      LinkedIn URL not configured
                    </span>
                    <span className="font-semibold text-cyan-600 dark:text-[#00F0FF]">
                      Configure
                    </span>
                  </button>
                )}

                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-cyan-400/20 bg-slate-50 dark:bg-[#050B11] p-3.5 text-sm text-zinc-800 dark:text-zinc-200 hover:border-cyan-400 transition-colors"
                  >
                    <Github className="h-4 w-4 text-cyan-600 dark:text-[#00F0FF] shrink-0" />
                    <span className="truncate">GitHub Profile</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCustomize('profile')}
                    className="flex w-full items-center justify-between rounded-xl border border-dashed border-zinc-300 dark:border-white/15 p-3.5 text-left text-xs text-zinc-500 dark:text-zinc-400 hover:border-cyan-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4" />
                      GitHub URL not configured
                    </span>
                    <span className="font-semibold text-cyan-600 dark:text-[#00F0FF]">
                      Configure
                    </span>
                  </button>
                )}
              </div>

              <div className="border-t border-zinc-200/80 dark:border-white/[0.08] pt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Backend integration status:{' '}
                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                  {profile.contactFormEndpoint
                    ? 'Connected to custom endpoint'
                    : 'Using transparent mailto fallback'}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-200 dark:border-cyan-400/20 bg-white dark:bg-[#0A141E] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-slate-50 dark:bg-[#050B11] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-slate-50 dark:bg-[#050B11] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Internship inquiry, collaboration, or feedback"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-slate-50 dark:bg-[#050B11] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-slate-50 dark:bg-[#050B11] px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-cyan-400 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              {status !== 'idle' && feedbackText && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : status === 'error'
                      ? 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300'
                      : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-800 dark:text-cyan-200'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="space-y-2">
                    <p>{feedbackText}</p>
                    {status === 'fallback' && !profile.email && (
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 font-semibold underline"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? 'Copied to clipboard' : 'Copy drafted message'}
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-cyan-500 hover:bg-[#00F0FF] disabled:opacity-60 px-6 text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                {message.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-cyan-400/25 px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-cyan-400"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? 'Copied' : 'Copy Draft'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
