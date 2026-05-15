import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChefHat, Camera, LayoutGrid, Handshake } from 'lucide-react'

const cards = [
  { id: 'chef', icon: ChefHat, title: 'Chef & Culinary Creation', desc: 'Original recipes, refined menus and sensory food experiences that tell a story through taste and composition.', num: '01' },
  { id: 'styling', icon: Camera, title: 'Food Styling', desc: 'Editorial compositions for brands, campaigns, restaurants and visual storytelling — where every element is deliberate.', num: '02' },
  { id: 'consulting', icon: LayoutGrid, title: 'Restaurant Consulting', desc: 'Concept development, menu strategy, presentation language and guest experience shaped with precision and care.', num: '03' },
  { id: 'brand', icon: Handshake, title: 'Brand Collaborations', desc: 'Creative culinary content and premium brand partnerships that speak the language of luxury and authenticity.', num: '04' },
]

export default function Expertise() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="expertise" ref={ref} className="py-32 lg:py-48" style={{ background: 'var(--ivory)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20 gap-8">
          <div>
            <motion.p
              className="section-label mb-5"
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
            >
              Areas of Excellence
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 400, color: 'var(--espresso)', lineHeight: 1.12 }}
            >
              The Full Spectrum<br /><em>of Culinary Craft</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.4 }}
            style={{ fontFamily: 'var(--sans)', fontSize: '0.95rem', fontWeight: 400, color: 'var(--charcoal-light)', maxWidth: 300, lineHeight: 1.85 }}
          >
            Every discipline serves a single purpose: crafting experiences that linger long after the meal is over.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.12 }}
                className="card-glow relative flex flex-col p-9 cursor-default"
                style={{ background: 'var(--off-white)', border: '1px solid rgba(184,150,110,0.18)', borderRadius: '2px' }}
              >
                {/* Gold top line */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, var(--gold), transparent)' }} />
                {/* Number */}
                <span style={{ position: 'absolute', top: 22, right: 22, fontFamily: 'var(--sans)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(184,150,110,0.35)', fontWeight: 400 }}>{card.num}</span>
                {/* Icon */}
                <div className="mb-8 w-11 h-11 flex items-center justify-center" style={{ border: '1px solid rgba(184,150,110,0.22)', borderRadius: '50%' }}>
                  <Icon size={18} style={{ color: 'var(--gold)' }} strokeWidth={1.5} />
                </div>
                {/* Title */}
                <h3 className="mb-4" style={{ fontFamily: 'var(--serif)', fontSize: '1.2rem', fontWeight: 400, color: 'var(--espresso)', lineHeight: 1.3 }}>
                  {card.title}
                </h3>
                {/* Gold accent */}
                <div className="mb-5" style={{ width: 32, height: 1, background: 'var(--gold)', opacity: 0.55 }} />
                {/* Description */}
                <p style={{ fontFamily: 'var(--sans)', fontSize: '0.88rem', fontWeight: 400, color: 'var(--charcoal-light)', lineHeight: 1.85, flex: 1 }}>
                  {card.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
