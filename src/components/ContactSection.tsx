import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { INQUIRY_TYPES, PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

interface FormState {
  name: string;
  email: string;
  inquiryType: (typeof INQUIRY_TYPES)[number];
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  inquiryType: INQUIRY_TYPES[0],
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ copiedEmail, onCopyEmail }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setSubmittedRecord({ ...form });
      setIsSubmitting(false);
    }, 350);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRecord(null);
  };

  return (
    <section id="lien-he" className="bg-[#FAFAFA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact & Quick Email Copy */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-[#52525B]">Contact</p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
                Open to conversations, learning, and collaboration
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#52525B]">
                {PROFILE.availability}
              </p>
            </div>

            {/* One-Click Copy Email Block */}
            <div className="p-6 bg-white border border-[#E4E4E7] rounded-2xl space-y-4">
              <div className="space-y-1">
                <p className="text-xs text-[#71717A]">Direct Email</p>
                <p className="font-mono text-sm sm:text-base font-medium text-[#09090B] break-all">
                  {PROFILE.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E40AF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    'Connecting with Đỗ Ngọc Duy Anh'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[#09090B] bg-white border border-[#E4E4E7] rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#A1A1AA] hover:bg-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Mail className="w-4 h-4 text-[#52525B]" />
                  <span>Open mail app</span>
                </a>
              </div>

              <p aria-live="polite" className="text-xs text-[#71717A]">
                {copiedEmail
                  ? 'Email address copied to your clipboard — ready to paste.'
                  : 'I typically respond within 24 hours to internship and collaboration inquiries.'}
              </p>
            </div>

            {/* Quiet Unboxed Contact Metadata */}
            <div className="pt-4 border-t border-[#E4E4E7] grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs text-[#71717A]">Availability</p>
                <p className="mt-1 font-medium text-[#09090B]">
                  Open to internships & projects
                </p>
              </div>
              <div>
                <p className="text-xs text-[#71717A]">Languages</p>
                <p className="mt-1 font-medium text-[#09090B]">
                  Vietnamese · English
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8">
            {submittedRecord ? (
              <div className="py-8 space-y-6">
                <div className="w-11 h-11 rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-editorial text-2xl font-semibold text-[#09090B]">
                    Thank you, {submittedRecord.name}, for reaching out
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52525B]">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#09090B]">
                      {submittedRecord.inquiryType}
                    </span>{' '}
                    has been recorded. I will get back to you soon at{' '}
                    <span className="font-mono text-xs text-[#09090B]">
                      {submittedRecord.email}
                    </span>
                    .
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] text-sm text-[#52525B] leading-relaxed">
                  <p className="text-xs text-[#71717A] mb-1">Your message</p>
                  <p className="text-[#27272A]">{submittedRecord.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#09090B] bg-white border border-[#E4E4E7] rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#A1A1AA] hover:bg-[#FAFAFA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <RotateCcw className="w-4 h-4 text-[#52525B]" />
                    <span>Send another message</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#09090B]">
                    Send a message
                  </h3>
                  <p className="mt-1 text-sm text-[#52525B]">
                    Fill in your details below and I will get back to you shortly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Nguyen"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-2 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border rounded-lg transition-colors duration-150 placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8] ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#DC2626]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border rounded-lg transition-colors duration-150 placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8] ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#DC2626]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Inquiry Type Segmented Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#27272A]">
                    Purpose of inquiry
                  </span>
                  <div
                    role="group"
                    aria-label="Select purpose of inquiry"
                    className="mt-2 flex flex-wrap gap-2"
                  >
                    {INQUIRY_TYPES.map((type) => {
                      const isSelected = form.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, inquiryType: type }))
                          }
                          aria-pressed={isSelected}
                          className={`px-3.5 py-2 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                              : 'bg-white text-[#52525B] border-[#E4E4E7] hover:border-[#A1A1AA] hover:text-[#09090B]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#27272A]"
                    >
                      Message
                    </label>
                    <span className="font-mono tabular-nums text-[11px] text-[#71717A]">
                      {form.message.trim().length} chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share a quick note about an internship, project, or topic you'd like to discuss..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-2 w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border rounded-lg transition-colors duration-150 placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8] resize-y ${
                      errors.message ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#DC2626]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#71717A]">
                    Your details are only used to reply to your message.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
