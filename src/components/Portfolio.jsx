import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const projects = [
  { id: 1, title: 'Mediterranean Table Story',       category: 'Food Styling',        image: '/images/mediterranean_table.png',  description: 'A sun-drenched editorial series celebrating the textures and colors of a Mediterranean summer table. Linen, terracotta and seasonal abundance — styled for a luxury lifestyle publication.' },
  { id: 2, title: 'Editorial Dessert Styling',       category: 'Food Styling',        image: '/images/dessert_editorial.png',    description: 'An intimate dessert editorial exploring the poetry of pastry. Gold leaf, edible blooms and layered textures styled for a premium brand campaign.' },
  { id: 3, title: 'Boutique Restaurant Direction',   category: 'Restaurant Concepts', image: '/images/boutique_restaurant.png',  description: 'Full culinary direction for a boutique restaurant concept — from seasonal menu language to plate composition and hospitality narrative.' },
  { id: 4, title: 'Seasonal Ingredient Campaign',    category: 'Brand Projects',      image: '/images/ingredients_closeup.png', description: 'A visual campaign celebrating the beauty of seasonal ingredients — composed as still-life studies for a premium culinary brand.' },
  { id: 5, title: 'Luxury Brunch Concept',           category: 'Restaurant Concepts', image: '/images/luxury_brunch.png',        description: 'A complete brunch experience concept for a luxury hotel — from menu curation to table styling, florals and brand language.' },
  { id: 6, title: 'Golden Hour Kitchen Series',      category: 'Food Styling',        image: '/images/golden_hour_kitchen.png', description: 'An atmospheric editorial series capturing the warmth and rhythm of a professional kitchen during golden hour.' },
  { id: 7, title: 'Fine Dining Visual Identity',     category: 'Brand Projects',      image: '/images/fine_dining_dish.png',    description: 'Art direction and visual identity development for a fine dining restaurant — establishing the visual language of plating, colour and atmosphere.' },
  { id: 8, title: 'Behind the Styling Table',        category: 'Recipes',             image: '/images/food_styling_behind.png', description: 'A behind-the-scenes portrait of the craft — the tools, the precision, and the quiet intensity of professional food styling.' },
  { id: 9, title: 'Hero Table Story',                category: 'Food Styling',        image: '/images/hero_chef_portrait.png',  description: 'A cinematic portrayal of the chef in her element — where kitchen meets creative vision and culinary direction.' },
]

const categories = ['All', 'Food Styling', 'Recipes', 'Restaurant Concepts', 'Brand Projects']

function PortfolioCard({ project, index, onSelect }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
      onClick={() => onSelect(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative cursor-pointer"
      style={{ borderRadius: '2px', overflow: 'hidden', aspectRatio: '4/5' }}
    >
      <img
        src={project.image} alt={project.title}
        className="w-full h-full object-cover"
        loading="lazy" decoding="async"
        style={{ transform: hovered ? 'scale(1.07)' : 'scale(1)', transition: 'transform 1.3s cubic-bezier(0.25,0.46,0.45,0.94)' }}
      />
      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex flex-col justify-end p-6"
        style={{ background: 'linear-gradient(to top, rgba(30,22,18,0.88) 0%, rgba(30,22,18,0.1) 60%, transparent 100%)', opacity: hovered ? 1 : 0, transition: 'opacity 0.5s ease' }}
      >
        <p style={{ fontFamily: 'var(--sans)', fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 400, marginBottom: 6 }}>
          {project.category}
        </p>
        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', fontWeight: 400, color: 'var(--ivory)', lineHeight: 1.3 }}>
          {project.title}
        </h3>
      </div>
      {/* Mobile always-visible */}
      <div className="sm:hidden absolute inset-0 flex flex-col justify-end p-5"
        style={{ background: 'linear-gradient(to top, rgba(30,22,18,0.75) 0%, transparent 55%)' }}>
        <h3 style={{ fontFamily: 'var(--serif)', fontSize: '0.95rem', fontWeight: 400, color: 'var(--ivory)' }}>{project.title}</h3>
      </div>
    </motion.div>
  )
}

function PortfolioModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8 modal-overlay"
          style={{ background: 'rgba(30,22,18,0.88)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-auto"
            style={{ background: 'var(--off-white)', borderRadius: '2px' }}
          >
            <button onClick={onClose} className="absolute top-5 right-5 z-10 p-2 cursor-pointer border-none bg-transparent" aria-label="Close">
              <X size={20} style={{ color: 'var(--charcoal-light)' }} />
            </button>
            <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 lg:p-12">
              <p className="section-label mb-3">{project.category}</p>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 400, color: 'var(--espresso)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
                {project.title}
              </h3>
              <div className="divider-left mb-6" />
              <p style={{ fontFamily: 'var(--sans)', fontSize: '0.97rem', fontWeight: 400, color: 'var(--charcoal-light)', lineHeight: 1.9, maxWidth: 560 }}>
                {project.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <>
      <section id="portfolio" ref={ref} className="py-32 lg:py-48" style={{ background: 'var(--champagne)' }}>
        <div className="max-w-6xl mx-auto px-8 lg:px-16">

          {/* Header */}
          <div className="mb-14">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="section-label mb-4">
              Selected Work
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', fontWeight: 400, color: 'var(--espresso)', lineHeight: 1.1 }}>
              The Gallery
            </motion.h2>
          </div>

          {/* Filters */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-14" style={{ scrollbarWidth: 'none' }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveFilter(cat)}
                className="flex-shrink-0 px-5 py-2.5 text-xs tracking-[0.18em] uppercase cursor-pointer"
                style={{
                  fontFamily: 'var(--sans)', fontWeight: 400,
                  border: activeFilter === cat ? '1px solid var(--gold)' : '1px solid rgba(184,150,110,0.3)',
                  color: activeFilter === cat ? 'var(--gold)' : 'var(--charcoal-light)',
                  background: activeFilter === cat ? 'rgba(184,150,110,0.08)' : 'transparent',
                  borderRadius: '1px', transition: 'all 0.4s ease',
                }}>
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Uniform 3-column grid — all cards same aspect ratio 4:5 */}
          <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <PortfolioCard key={project.id} project={project} index={i} onSelect={setSelectedProject} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <PortfolioModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}
