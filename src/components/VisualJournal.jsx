import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tiles = [
  { id: 1, caption: 'Textures of a summer table', image: '/images/mediterranean_table.png' },
  { id: 2, caption: 'Behind the styling scene', image: '/images/food_styling_behind.png' },
  { id: 3, caption: 'A plate before the story begins', image: '/images/fine_dining_dish.png' },
  { id: 4, caption: 'Golden hour in the kitchen', image: '/images/golden_hour_kitchen.png' },
  { id: 5, caption: 'Ingredient study', image: '/images/ingredients_closeup.png' },
  { id: 6, caption: 'Hospitality moodboard', image: '/images/luxury_brunch.png' },
]

export default function VisualJournal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="journal"
      ref={ref}
      className="py-28 lg:py-40"
      style={{ background: 'var(--ivory)' }}
    >
      <div className="max-w-6xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="section-label mb-4"
          >
            Curated Visual Stories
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
            }}
          >
            Visual Journal
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.1 }}
              className="relative overflow-hidden group cursor-pointer"
              style={{
                borderRadius: '2px',
                aspectRatio: '1/1',
              }}
            >
              <img
                src={tile.image}
                alt={tile.caption}
                className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.06]"
                loading="lazy"
                decoding="async"
              />

              {/* Caption overlay */}
              <div
                className="absolute inset-0 flex flex-col justify-end transition-opacity duration-700 opacity-0 group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(to top, rgba(30,22,18,0.78) 0%, transparent 60%)',
                }}
              >
                {/* Gold bottom line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ background: 'linear-gradient(to right, var(--gold), rgba(184,150,110,0.3))' }}
                />
                <p
                  className="px-5 pb-5 pr-4"
                  style={{
                    fontFamily: 'var(--serif)',
                    fontSize: '0.95rem',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: 'var(--ivory)',
                    lineHeight: 1.4,
                  }}
                >
                  {tile.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p
            style={{
              fontFamily: 'var(--sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--charcoal-light)',
              fontWeight: 300,
            }}
          >
            Follow the journey ·{' '}
            <a
              href="#"
              style={{ color: 'var(--gold)', textDecoration: 'none', borderBottom: '1px solid rgba(184,150,110,0.4)' }}
            >
              @blondiechef
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
