import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pressCards = [
  {
    id: 'mag',
    label: 'Magazine Feature',
    date: 'Spring 2025',
    title: 'The Art of the Refined Table',
    description: 'An in-depth profile exploring İzem\'s approach to food styling and her philosophy of restraint in culinary composition.',
    image: '/images/mediterranean_table.png',
  },
  {
    id: 'interview',
    label: 'Culinary Interview',
    date: 'Autumn 2024',
    title: 'Between the Kitchen and the Camera',
    description: 'A conversation about the intersection of chef craft and visual storytelling — and why the two are inseparable.',
    image: '/images/food_styling_behind.png',
  },
  {
    id: 'brand',
    label: 'Brand Collaboration',
    date: 'Summer 2024',
    title: 'A Season of Ingredients',
    description: 'Creative direction and styling for a premium culinary brand\'s seasonal campaign, celebrating local producers.',
    image: '/images/ingredients_closeup.png',
  },
  {
    id: 'restaurant',
    label: 'Restaurant Concept',
    date: 'Winter 2024',
    title: 'Designing the Dining Narrative',
    description: 'A feature on the full-service restaurant consulting engagement — from concept to opening.',
    image: '/images/boutique_restaurant.png',
  },
  {
    id: 'editorial',
    label: 'Editorial Styling Project',
    date: 'Spring 2024',
    title: 'Golden Hour at the Table',
    description: 'A six-image editorial series commissioned for a luxury lifestyle publication, exploring light and shadow in food photography.',
    image: '/images/golden_hour_kitchen.png',
  },
]

export default function Press() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="press"
      ref={ref}
      className="py-28 lg:py-40"
      style={{ background: 'var(--off-white)' }}
    >
      <div className="max-w-6xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="section-label mb-4"
          >
            Stories & Work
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
            Featured Stories<br />
            <em>& Collaborations</em>
          </motion.h2>
        </div>

        {/* Featured first card — large */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="card-glow img-zoom relative overflow-hidden cursor-pointer group"
            style={{
              borderRadius: '2px',
              border: '1px solid rgba(184,150,110,0.15)',
              aspectRatio: '4/3',
            }}
          >
            <img
              src={pressCards[0].image}
              alt={pressCards[0].title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 flex flex-col justify-end p-8"
              style={{ background: 'linear-gradient(to top, rgba(30,22,18,0.85) 0%, rgba(30,22,18,0.1) 60%, transparent 100%)' }}
            >
              <span
                className="section-label mb-2"
                style={{ color: 'rgba(184,150,110,0.9)' }}
              >
                {pressCards[0].label} · {pressCards[0].date}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--serif)',
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  color: 'var(--ivory)',
                  marginBottom: '0.5rem',
                }}
              >
                {pressCards[0].title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--sans)',
                  fontSize: '0.82rem',
                  color: 'rgba(240,230,211,0.7)',
                  fontWeight: 300,
                  lineHeight: 1.7,
                }}
              >
                {pressCards[0].description}
              </p>
            </div>
          </motion.div>

          {/* Right col of first row */}
          <div className="flex flex-col gap-6">
            {pressCards.slice(1, 3).map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.12 }}
                className="card-glow flex gap-5 p-6 cursor-pointer group"
                style={{
                  background: 'var(--ivory)',
                  border: '1px solid rgba(184,150,110,0.15)',
                  borderRadius: '2px',
                  flex: 1,
                }}
              >
                <div
                  className="img-zoom flex-shrink-0"
                  style={{ width: 90, height: 90, borderRadius: '2px', overflow: 'hidden' }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span
                    className="section-label mb-1"
                    style={{ fontSize: '0.6rem' }}
                  >
                    {card.label} · {card.date}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--serif)',
                      fontSize: '1.05rem',
                      fontWeight: 400,
                      color: 'var(--espresso)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--sans)',
                      fontSize: '0.78rem',
                      color: 'var(--charcoal-light)',
                      fontWeight: 300,
                      lineHeight: 1.7,
                    }}
                  >
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid sm:grid-cols-2 gap-6">
          {pressCards.slice(3).map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.5 + i * 0.12 }}
              className="card-glow img-zoom relative overflow-hidden cursor-pointer"
              style={{
                borderRadius: '2px',
                border: '1px solid rgba(184,150,110,0.15)',
                aspectRatio: '3/2',
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-6"
                style={{ background: 'linear-gradient(to top, rgba(30,22,18,0.8) 0%, transparent 60%)' }}
              >
                <span
                  className="section-label mb-1.5"
                  style={{ color: 'rgba(184,150,110,0.9)', fontSize: '0.6rem' }}
                >
                  {card.label} · {card.date}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--serif)',
                    fontSize: '1.1rem',
                    fontWeight: 400,
                    color: 'var(--ivory)',
                  }}
                >
                  {card.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
