import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const services = [
  { id: 'menu', num: '01', title: 'Menu & Concept Development', desc: "Seasonal menus, tasting experiences, and culinary narratives that reflect a restaurant's identity and vision." },
  { id: 'identity', num: '02', title: 'Visual Food Identity', desc: 'The language of plating, presentation style, and visual atmosphere — crafted with consistency and intention.' },
  { id: 'guest', num: '03', title: 'Guest Experience & Presentation Strategy', desc: 'From the first impression to the last bite, shaping the complete sensory journey of the dining experience.' },
]

export default function Consulting() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="consulting" ref={ref} className="relative py-32 lg:py-48 overflow-hidden film-grain" style={{ background: 'var(--espresso)' }}>

      {/* Radial warm glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(184,150,110,0.06) 0%, transparent 70%)' }} />
      {/* Champagne lines */}
      {['top', 'bottom'].map(pos => (
        <div key={pos} style={{ position: 'absolute', [pos]: 0, left: 48, right: 48, height: 1, background: 'linear-gradient(to right, transparent, rgba(184,150,110,0.28), transparent)', pointerEvents: 'none' }} />
      ))}

      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative">
        <div className="grid lg:grid-cols-2 gap-24 lg:gap-32 items-start">

          {/* Left */}
          <div>
            <motion.p
              className="section-label mb-6" style={{ color: 'rgba(184,150,110,0.7)' }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
            >
              Consulting & Direction
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 3.8vw, 3rem)', fontWeight: 300, color: 'var(--ivory)', lineHeight: 1.18, marginBottom: '2.5rem' }}
            >
              Culinary Direction for<br />Restaurants, Brands<br /><em>& Hospitality Concepts</em>
            </motion.h2>

            <motion.div
              initial={{ width: 0 }} animate={inView ? { width: 60 } : {}} transition={{ duration: 1, delay: 0.5 }}
              className="h-px mb-10" style={{ background: 'var(--gold)' }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.4 }}
              style={{ fontFamily: 'var(--sans)', fontSize: '1rem', fontWeight: 400, color: 'rgba(240,230,211,0.75)', lineHeight: 1.95, maxWidth: 420, marginBottom: '3.5rem' }}
            >
              From menu language to visual identity, every detail is shaped to create a memorable culinary experience that guests carry with them long after they leave.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold flex items-center gap-3" id="consulting-cta"
            >
              <span>Start a Culinary Project</span>
              <ArrowRight size={14} />
            </motion.button>
          </div>

          {/* Right — Services */}
          <div className="flex flex-col">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.15 }}
                className="py-10 cursor-default"
                style={{ borderBottom: i < services.length - 1 ? '1px solid rgba(184,150,110,0.12)' : 'none' }}
              >
                <div className="flex items-start gap-7">
                  <span style={{ fontFamily: 'var(--sans)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(184,150,110,0.4)', fontWeight: 400, marginTop: 3, flexShrink: 0 }}>{s.num}</span>
                  <div>
                    <h3 className="mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', fontWeight: 400, color: 'var(--ivory)', lineHeight: 1.3 }}>
                      {s.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--sans)', fontSize: '0.92rem', fontWeight: 400, color: 'rgba(240,230,211,0.62)', lineHeight: 1.9 }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
