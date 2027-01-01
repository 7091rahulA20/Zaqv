import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react'
import { useState } from 'react'

// ============================================================================
// INTEGRATION POINT: Contact Form Submission Endpoint
// Replace `null` below with your real backend API endpoint or email service
// handler (e.g., '/api/contact' or Formspree/EmailJS URL) when available.
// ============================================================================
const CONTACT_API_ENDPOINT = null

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { type: 'success' | 'error' | 'info', text: string }
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.'
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.'
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject is required.'
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.'
    }
    return nextErrors
  }

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status) {
      setStatus(null)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted fields before submitting.',
      })
      return
    }

    if (!CONTACT_API_ENDPOINT) {
      // No backend API or email service is configured yet — do NOT fake a success message.
      setStatus({
        type: 'info',
        text: 'Your form inputs are valid, but no backend submission endpoint or email service is connected yet. Connect CONTACT_API_ENDPOINT in ContactPage.jsx to enable live delivery.',
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(CONTACT_API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setFormData({ fullName: '', email: '', subject: '', message: '' })
      setErrors({})
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been submitted.',
      })
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to send your message right now. Please try again later.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      aria-label="Contact Us"
      className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <p className="font-hand text-2xl font-bold text-[#D99B16]">
            Contact Us
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold leading-tight tracking-tight text-[#063D2D] sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#69675C] sm:text-base">
            Have a question, suggestion or need help using our tools? We&apos;d
            love to hear from you.
          </p>

          <div className="mt-7 rounded-[24px] bg-[#063D2D] p-6 text-[#FFFDF6] shadow-card">
            <p className="font-hand text-xl font-bold text-[#F5B629]">
              We&apos;re here to help
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#DCD2B9]">
              Fill out the form with your name, email address, subject, and
              message. Every field is validated before submission.
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[24px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-card sm:p-8"
          >
            {status && (
              <div
                role="alert"
                className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-[#063D2D]/30 bg-[#063D2D]/10 text-[#063D2D]'
                    : status.type === 'error'
                      ? 'border-red-300 bg-red-50 text-red-900'
                      : 'border-[#F5B629] bg-[#F8F1DF] text-[#17251F]'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#063D2D]" />
                ) : status.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#063D2D]" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#17251F]"
                >
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`w-full rounded-xl border bg-[#F8F1DF]/50 px-4 py-2.5 text-sm text-[#17251F] outline-none transition-colors placeholder:text-[#69675C]/70 focus:bg-[#FFFDF6] ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-[#DCD2B9] focus:border-[#063D2D]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#17251F]"
                >
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl border bg-[#F8F1DF]/50 px-4 py-2.5 text-sm text-[#17251F] outline-none transition-colors placeholder:text-[#69675C]/70 focus:bg-[#FFFDF6] ${
                    errors.email
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-[#DCD2B9] focus:border-[#063D2D]'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#17251F]"
              >
                Subject <span className="text-red-600">*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange('subject')}
                placeholder="How can we help?"
                aria-invalid={Boolean(errors.subject)}
                className={`w-full rounded-xl border bg-[#F8F1DF]/50 px-4 py-2.5 text-sm text-[#17251F] outline-none transition-colors placeholder:text-[#69675C]/70 focus:bg-[#FFFDF6] ${
                  errors.subject
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-[#DCD2B9] focus:border-[#063D2D]'
                }`}
              />
              {errors.subject && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#17251F]"
              >
                Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange('message')}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full resize-y rounded-xl border bg-[#F8F1DF]/50 px-4 py-2.5 text-sm text-[#17251F] outline-none transition-colors placeholder:text-[#69675C]/70 focus:bg-[#FFFDF6] ${
                  errors.message
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-[#DCD2B9] focus:border-[#063D2D]'
                }`}
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#063D2D] px-6 py-3 text-sm font-semibold text-[#FFFDF6] transition-colors duration-200 hover:bg-[#082F25] disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4 text-[#F5B629]" aria-hidden="true" />
                <span>{submitting ? 'Submitting...' : 'Submit Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
