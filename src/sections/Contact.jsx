import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const contactDetails = [
  {
    id: 'email',
    label: 'Email',
    value: 'snehadhaygude17@gmail.com',
    href: 'mailto:snehadhaygude17@gmail.com',
    icon: Mail,
    tone: 'lavender',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/SnehaDhaygude2008',
    href: 'https://github.com/SnehaDhaygude2008',
    icon: FaGithub,
    tone: 'pink',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sneha-dhaygude-91b01b381',
    href: 'https://www.linkedin.com/in/sneha-dhaygude-91b01b381',
    icon: FaLinkedinIn,
    tone: 'lavender',
    external: true,
  },
]

const EMAILJS_PLACEHOLDERS = new Set([
  'your_service_id',
  'your_template_id',
  'your_public_key',
])

const getEmailJsConfig = () => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

  const isConfigured =
    Boolean(serviceId && templateId && publicKey) &&
    !EMAILJS_PLACEHOLDERS.has(serviceId) &&
    !EMAILJS_PLACEHOLDERS.has(templateId) &&
    !EMAILJS_PLACEHOLDERS.has(publicKey)

  return { serviceId, templateId, publicKey, isConfigured }
}

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

const validateForm = (values) => {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject for your message.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message before sending.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long.'
  }

  return errors
}

const FormField = ({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  value,
  error,
  onChange,
  onBlur,
  autoComplete,
  multiline = false,
  rows = 5,
}) => {
  const baseClassName = `w-full rounded-2xl border bg-[#FFFAFC] px-4 py-3 text-sm sm:text-[15px] text-[#302536] placeholder:text-[#A398AA] transition-all duration-200 focus:outline-none focus:bg-white focus:ring-4 ${
    error
      ? 'border-[#C9718F] focus:border-[#C9718F] focus:ring-[#F8E5ED]'
      : 'border-[#E9DDF5] hover:border-[#D4C1EA] focus:border-[#A78BCA] focus:ring-[#E9DDF5]/60'
  }`

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-[#302536] flex items-center gap-1"
      >
        {label}
        <span className="text-[#C9718F]" aria-hidden="true">
          *
        </span>
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${baseClassName} resize-y min-h-[130px] leading-relaxed`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          required
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseClassName}
        />
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A14D6A] mt-0.5"
        >
          <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

const ContactCard = ({ item }) => {
  const Icon = item.icon
  const isPink = item.tone === 'pink'

  return (
    <a
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      className={`group flex items-center gap-4 rounded-2xl bg-white border p-4 sm:p-5 shadow-[0_10px_28px_-18px_rgba(48,37,54,0.16)] hover:-translate-y-0.5 transition-all duration-300 ${
        isPink
          ? 'border-[#F0DCE5] hover:border-[#D99AAF]/70 hover:shadow-[0_16px_34px_-18px_rgba(217,154,175,0.35)]'
          : 'border-[#E9DDF5] hover:border-[#A78BCA]/65 hover:shadow-[0_16px_34px_-18px_rgba(167,139,202,0.35)]'
      }`}
    >
      <span
        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          isPink
            ? 'bg-[#F8E5ED] text-[#9E5974]'
            : 'bg-[#E9DDF5] text-[#6B4E93]'
        }`}
      >
        <Icon size={19} aria-hidden="true" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#817687]">
          {item.label}
        </p>
        <p className="mt-0.5 text-sm sm:text-[15px] font-medium text-[#302536] truncate">
          {item.value}
        </p>
      </div>

      <ArrowUpRight
        size={17}
        aria-hidden="true"
        className="text-[#A78BCA] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}

const Contact = () => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const formRef = useRef(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    setFeedback(null)

    if (touched[name]) {
      const nextErrors = validateForm(nextValues)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validateForm(values)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validateForm(values)
    setTouched({ name: true, email: true, subject: true, message: true })
    setErrors(validationErrors)

    const errorKeys = ['name', 'email', 'subject', 'message'].filter(
      (key) => validationErrors[key],
    )

    if (errorKeys.length > 0) {
      setFeedback({
        type: 'error',
        title: 'Please check the highlighted fields',
        message: 'Complete all required details with a valid email address before submitting.',
      })
      formRef.current?.querySelector(`[name="${errorKeys[0]}"]`)?.focus()
      return
    }

    const { serviceId, templateId, publicKey, isConfigured } = getEmailJsConfig()

    if (!isConfigured) {
      setFeedback({
        type: 'error',
        title: 'Email service not configured',
        message:
          'Please replace the placeholder EmailJS values in your .env file and restart the dev server, or reach out directly using the contact links.',
      })
      return
    }

    setIsSubmitting(true)
    setFeedback(null)

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { publicKey },
      )

      setValues(initialValues)
      setErrors({})
      setTouched({})
      setFeedback({
        type: 'success',
        title: 'Message sent successfully',
        message: 'Thank you for reaching out! I will get back to you soon.',
      })
    } catch {
      setFeedback({
        type: 'error',
        title: 'Unable to send your message',
        message:
          'Something went wrong while sending your message. Please try again later or reach out directly using the contact links.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-[#FFFAFC] px-5 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24 lg:py-28 scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle Top Section Divider */}
      <div
        aria-hidden="true"
        className="max-w-6xl mx-auto mb-16 sm:mb-20 h-px bg-gradient-to-r from-transparent via-[#E9DDF5] to-transparent"
      />

      {/* Ambient Pastel Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 -right-24 w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#F8E5ED]/65 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-24 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#E9DDF5]/60 blur-[95px]"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
        {/* Left Column: Introduction & Contact Info */}
        <motion.div
          {...reveal(0)}
          className="lg:col-span-5 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F8E5ED]/80 border border-[#D99AAF]/30 text-[#7A546B] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] mb-4">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#D99AAF] shrink-0"
            />
            Get in touch
          </div>

          <h2
            id="contact-heading"
            className="font-serif text-[clamp(2.1rem,5vw,3.3rem)] font-medium text-[#302536] leading-[1.1] tracking-[-0.02em]"
          >
            Let&apos;s{' '}
            <span className="italic font-normal text-[#A78BCA]">Connect!</span>
          </h2>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-base text-[#817687] leading-[1.8] max-w-md">
            I&apos;m always open to discussing new opportunities, creative
            ideas, and exciting projects. Feel free to reach out!
          </p>

          {/* Contact Information Cards */}
          <div className="mt-8 w-full flex flex-col gap-3.5">
            {contactDetails.map((item) => (
              <ContactCard key={item.id} item={item} />
            ))}
          </div>
        </motion.div>

        {/* Right Column: Contact Form Card */}
        <motion.div
          {...reveal(0.1)}
          className="lg:col-span-7 w-full rounded-3xl bg-gradient-to-b from-white via-white to-[#FCF6FA] border border-[#E9DDF5] p-6 sm:p-8 lg:p-9 shadow-[0_20px_50px_-24px_rgba(167,139,202,0.34)]"
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <FormField
                id="contact-name"
                name="name"
                label="Full Name"
                placeholder="Your full name"
                autoComplete="name"
                value={values.name}
                error={errors.name}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <FormField
                id="contact-email"
                name="email"
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                autoComplete="email"
                value={values.email}
                error={errors.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            <FormField
              id="contact-subject"
              name="subject"
              label="Subject"
              placeholder="What would you like to discuss?"
              value={values.subject}
              error={errors.subject}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <FormField
              id="contact-message"
              name="message"
              label="Message"
              placeholder="Write your message here..."
              value={values.message}
              error={errors.message}
              onChange={handleChange}
              onBlur={handleBlur}
              multiline
              rows={5}
            />

            {/* Feedback Banner */}
            {feedback && (
              <div
                role={feedback.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm ${
                  feedback.type === 'success'
                    ? 'bg-[#F2ECF8] border-[#A78BCA]/45 text-[#302536]'
                    : 'bg-[#FDF1F5] border-[#C9718F]/45 text-[#7A384E]'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2
                    size={18}
                    aria-hidden="true"
                    className="text-[#7F62A8] shrink-0 mt-0.5"
                  />
                ) : (
                  <AlertCircle
                    size={18}
                    aria-hidden="true"
                    className="text-[#A14D6A] shrink-0 mt-0.5"
                  />
                )}
                <div>
                  <p className="font-semibold leading-snug">{feedback.title}</p>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#5D5263] leading-relaxed">
                    {feedback.message}
                  </p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-1 flex items-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#A78BCA] hover:bg-[#8F70B5] disabled:opacity-65 disabled:cursor-not-allowed text-white text-sm sm:text-[15px] font-medium shadow-[0_10px_24px_-10px_rgba(167,139,202,0.65)] hover:shadow-[0_14px_28px_-10px_rgba(143,112,181,0.7)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
              >
                {isSubmitting ? (
                  <Loader2
                    size={16}
                    aria-hidden="true"
                    className="animate-spin"
                  />
                ) : (
                  <Send
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                )}
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
