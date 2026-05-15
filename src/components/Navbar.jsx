import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = ['About', 'Expertise', 'Portfolio', 'Consulting', 'Press', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    setTimeout(() => {
      const el = document.getElementById(id.toLowerCase())
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'py-4 border-b'
            : 'py-7'
        }`}
        style={{
          background: scrolled ? 'rgba(250,247,242,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderColor: scrolled ? 'rgba(184,150,110,0.2)' : 'transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ opacity: 0.7 }}
            transition={{ duration: 0.3 }}
            className="text-left cursor-pointer border-none bg-transparent p-0"
          >
            <span
              className="text-lg tracking-[0.18em] uppercase"
              style={{
                fontFamily: 'var(--serif)',
                fontWeight: 400,
                color: scrolled ? 'var(--espresso)' : 'var(--ivory)',
              }}
            >
              Blondiechef
            </span>
          </motion.button>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="relative text-xs tracking-[0.22em] uppercase font-light cursor-pointer border-none bg-transparent transition-opacity duration-300 hover:opacity-60 group"
                  style={{
                    fontFamily: 'var(--sans)',
                    color: scrolled ? 'var(--charcoal)' : 'var(--ivory)',
                  }}
                >
                  {link}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-500 group-hover:w-full"
                    style={{ background: scrolled ? 'var(--gold)' : 'var(--ivory)' }}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 cursor-pointer border-none bg-transparent"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu
              size={22}
              style={{ color: scrolled ? 'var(--espresso)' : 'var(--ivory)' }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col"
            style={{ background: 'var(--espresso)' }}
          >
            <div className="flex items-center justify-between px-6 py-7">
              <span
                className="text-lg tracking-[0.18em] uppercase"
                style={{ fontFamily: 'var(--serif)', color: 'var(--ivory)', fontWeight: 400 }}
              >
                Blondiechef
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 cursor-pointer border-none bg-transparent"
                aria-label="Close menu"
              >
                <X size={22} style={{ color: 'var(--champagne)' }} />
              </button>
            </div>

            <div
              className="h-px mx-6"
              style={{ background: 'rgba(184,150,110,0.25)' }}
            />

            <nav className="flex flex-col justify-center flex-1 px-8 gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => scrollTo(link)}
                  className="text-left py-4 cursor-pointer border-none bg-transparent group relative"
                >
                  <span
                    className="text-4xl font-light transition-opacity duration-300 group-hover:opacity-50"
                    style={{ fontFamily: 'var(--serif)', color: 'var(--ivory)' }}
                  >
                    {link}
                  </span>
                  <span
                    className="absolute bottom-3 left-0 w-0 h-px transition-all duration-500 group-hover:w-12"
                    style={{ background: 'var(--gold)' }}
                  />
                </motion.button>
              ))}
            </nav>

            <div className="px-8 pb-12">
              <p
                className="text-xs tracking-[0.25em] uppercase"
                style={{ color: 'var(--champagne-dark)', fontFamily: 'var(--sans)', fontWeight: 300 }}
              >
                Istanbul / International
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
