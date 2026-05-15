import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

function InstagramIcon({ size = 13, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      style={{
        background: 'var(--espresso)',
        borderTop: '1px solid rgba(184,150,110,0.12)',
      }}
    >
      {/* Top strip */}
      <div
        className="h-px"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(184,150,110,0.35), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Logo */}
        <motion.div
          whileHover={{ opacity: 0.7 }}
          transition={{ duration: 0.3 }}
          className="cursor-pointer text-center lg:text-left"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <p
            style={{
              fontFamily: 'var(--serif)',
              fontSize: '1.1rem',
              fontWeight: 400,
              color: 'var(--ivory)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            Blondiechef
          </p>
          <p
            style={{
              fontFamily: 'var(--script)',
              fontSize: '0.85rem',
              color: 'rgba(184,150,110,0.7)',
              marginTop: '2px',
            }}
          >
            by İzem Armağan
          </p>
        </motion.div>

        {/* Nav Links */}
        <div className="flex flex-wrap justify-center gap-6">
          {['About', 'Portfolio', 'Consulting', 'Contact'].map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="cursor-pointer border-none bg-transparent transition-opacity duration-300 hover:opacity-50"
              style={{
                fontFamily: 'var(--sans)',
                fontSize: '0.68rem',
                fontWeight: 400,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(240,230,211,0.55)',
              }}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com/blondiechef"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-8 h-8 flex items-center justify-center transition-opacity duration-300 hover:opacity-50"
            style={{
              border: '1px solid rgba(184,150,110,0.25)',
              borderRadius: '50%',
            }}
          >
            <InstagramIcon size={13} style={{ color: 'rgba(184,150,110,0.8)' }} />
          </a>
          <a
            href="mailto:izem@blondiechef.com"
            aria-label="Email"
            className="w-8 h-8 flex items-center justify-center transition-opacity duration-300 hover:opacity-50"
            style={{
              border: '1px solid rgba(184,150,110,0.25)',
              borderRadius: '50%',
            }}
          >
            <Mail size={13} style={{ color: 'rgba(184,150,110,0.8)' }} />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div
        className="border-t text-center py-5"
        style={{ borderColor: 'rgba(184,150,110,0.08)' }}
      >
        <p
          style={{
            fontFamily: 'var(--sans)',
            fontSize: '0.65rem',
            fontWeight: 300,
            letterSpacing: '0.18em',
            color: 'rgba(240,230,211,0.25)',
          }}
        >
          © 2026 Blondiechef by İzem Armağan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
