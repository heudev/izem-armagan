import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'

function InstagramIcon({ size = 14, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

const projectTypes = [
  'Restaurant Consulting',
  'Food Styling',
  'Brand Collaboration',
  'Menu Development',
  'Editorial Direction',
  'Other',
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, connect to real form handler
    setSubmitted(true)
  }

  const inputStyle = {
    fontFamily: 'var(--sans)',
    fontSize: '0.95rem',
    fontWeight: 400,
    color: 'var(--espresso)',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(184,150,110,0.3)',
    padding: '14px 0',
    width: '100%',
    outline: 'none',
    letterSpacing: '0.02em',
    transition: 'border-color 0.4s ease',
  }

  const labelStyle = {
    fontFamily: 'var(--sans)',
    fontSize: '0.67rem',
    fontWeight: 500,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: 'var(--gold)',
    display: 'block',
    marginBottom: '8px',
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 lg:py-48"
      style={{ background: 'var(--champagne)' }}
    >
      {/* Decorative accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(184,150,110,0.4), transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="section-label mb-5"
            >
              Get in Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
                fontWeight: 400,
                color: 'var(--espresso)',
                lineHeight: 1.1,
                marginBottom: '1.5rem',
              }}
            >
              Let's Create<br />
              <em>Something Tasteful</em>
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: 60 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-px mb-8"
              style={{ background: 'var(--gold)' }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                fontFamily: 'var(--sans)',
                fontSize: '0.95rem',
                color: 'var(--charcoal-light)',
                lineHeight: 1.9,
                fontWeight: 300,
                maxWidth: 360,
                marginBottom: '3rem',
              }}
            >
              For restaurant consulting, food styling, brand collaborations and culinary projects — reach out and let's begin a conversation.
            </motion.p>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col gap-5"
            >
              <a
                href="mailto:izem@blondiechef.com"
                className="flex items-center gap-4 group"
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                  style={{ border: '1px solid rgba(184,150,110,0.3)', borderRadius: '50%' }}
                >
                  <Mail size={14} style={{ color: 'var(--gold)' }} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: '0.85rem',
                    color: 'var(--charcoal-light)',
                    fontWeight: 300,
                    letterSpacing: '0.04em',
                    transition: 'color 0.3s',
                  }}
                  className="group-hover:text-[var(--gold)]"
                >
                  izem@blondiechef.com
                </span>
              </a>

              <a
                href="https://instagram.com/blondiechef"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                  style={{ border: '1px solid rgba(184,150,110,0.3)', borderRadius: '50%' }}
                >
                  <InstagramIcon size={14} style={{ color: 'var(--gold)' }} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: '0.85rem',
                    color: 'var(--charcoal-light)',
                    fontWeight: 300,
                    letterSpacing: '0.04em',
                  }}
                >
                  @blondiechef
                </span>
              </a>

              <div className="flex items-center gap-4">
                <div
                  className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                  style={{ border: '1px solid rgba(184,150,110,0.3)', borderRadius: '50%' }}
                >
                  <MapPin size={14} style={{ color: 'var(--gold)' }} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: '0.85rem',
                    color: 'var(--charcoal-light)',
                    fontWeight: 300,
                    letterSpacing: '0.04em',
                  }}
                >
                  Istanbul · International Projects
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-start justify-center h-full py-16"
              >
                <div className="divider-left mb-8" />
                <h3
                  style={{
                    fontFamily: 'var(--serif)',
                    fontSize: '2rem',
                    fontWeight: 400,
                    color: 'var(--espresso)',
                    marginBottom: '1rem',
                  }}
                >
                  Thank you.
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--sans)',
                    fontSize: '0.9rem',
                    color: 'var(--charcoal-light)',
                    fontWeight: 300,
                    lineHeight: 1.8,
                  }}
                >
                  Your inquiry has been received.<br />İzem will be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-8"
                id="contact-form"
              >
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" style={labelStyle}>Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(184,150,110,0.3)')}
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" style={labelStyle}>Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(184,150,110,0.3)')}
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label htmlFor="contact-project" style={labelStyle}>Project Type</label>
                  <select
                    id="contact-project"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(184,150,110,0.3)')}
                  >
                    <option value="" disabled>Select a project type</option>
                    {projectTypes.map((pt) => (
                      <option key={pt} value={pt}>{pt}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" style={labelStyle}>Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: 'none' }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(184,150,110,0.3)')}
                  />
                </div>

                {/* Submit */}
                <div>
                  <button
                    type="submit"
                    className="btn-gold flex items-center gap-3"
                    id="contact-submit"
                  >
                    <span>Send Inquiry</span>
                    <Send size={13} />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
