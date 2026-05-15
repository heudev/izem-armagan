import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const textReveal = {
  hidden: { opacity: 0, y: 60, clipPath: 'inset(0 0 100% 0)' },
  visible: (delay = 0) => ({
    opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1], delay }
  })
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay }
  })
}

function FloatingAccent({ style, delay }) {
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.08, 1], y: [0, -12, 0] }}
      transition={{ duration: 6, ease: 'easeInOut', delay, repeat: Infinity }}
      className="absolute rounded-full pointer-events-none"
    />
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const scrollToPortfolio = () => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section ref={ref} id="hero" className="relative w-full overflow-hidden" style={{ height: '100svh', minHeight: '700px' }}>

      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[115%] -top-[7.5%]">
        <img src="/images/hero_chef_portrait.png" alt="İzem Armağan — Blondiechef culinary editorial"
          className="w-full h-full object-cover object-center" loading="eager" decoding="async" />
      </motion.div>

      {/* Editorial Overlay */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(165deg, rgba(30,22,18,0.72) 0%, rgba(30,22,18,0.45) 40%, rgba(60,40,28,0.62) 100%)' }} />

      {/* Floating Accents */}
      <FloatingAccent delay={2} style={{ width: 300, height: 300, top: '15%', right: '8%', background: 'radial-gradient(circle, rgba(184,150,110,0.18) 0%, transparent 70%)' }} />
      <FloatingAccent delay={3.5} style={{ width: 180, height: 180, bottom: '20%', left: '6%', background: 'radial-gradient(circle, rgba(212,188,150,0.14) 0%, transparent 70%)' }} />

      {/* Content — centered container */}
      <motion.div style={{ opacity }} className="relative z-10 flex flex-col justify-end h-full" >
        <div className="max-w-6xl mx-auto w-full px-8 lg:px-16" style={{ paddingBottom: 'clamp(60px, 10vh, 120px)' }}>

          <motion.p custom={0.6} variants={fadeUp} initial="hidden" animate="visible"
            className="section-label mb-6" style={{ color: 'rgba(212,188,150,0.8)' }}>
            Culinary Creative Direction
          </motion.p>

          <div className="overflow-hidden mb-4">
            <motion.h1 custom={0.8} variants={textReveal} initial="hidden" animate="visible"
              style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(4.5rem, 11vw, 10rem)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 0.95, color: 'var(--ivory)' }}>
              Blondiechef
            </motion.h1>
          </div>

          <motion.div initial={{ width: 0 }} animate={{ width: 80 }} transition={{ duration: 1.2, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-px mb-6" style={{ background: 'var(--gold)' }} />

          <motion.p custom={1.2} variants={fadeUp} initial="hidden" animate="visible"
            style={{ fontFamily: 'var(--sans)', fontSize: 'clamp(0.65rem, 1.2vw, 0.8rem)', fontWeight: 300, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(240,230,211,0.9)' }}
            className="mb-5">
            Chef &nbsp;·&nbsp; Food Stylist &nbsp;·&nbsp; Restaurant Consultant
          </motion.p>

          <motion.p custom={1.5} variants={fadeUp} initial="hidden" animate="visible"
            style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1rem, 1.8vw, 1.3rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(240,230,211,0.75)', maxWidth: 480, lineHeight: 1.6 }}
            className="mb-10">
            Crafting refined culinary experiences through<br />taste, styling, and hospitality strategy.
          </motion.p>

          <motion.div custom={1.8} variants={fadeUp} initial="hidden" animate="visible" className="flex flex-wrap gap-4">
            <button onClick={scrollToPortfolio} className="btn-gold" id="hero-cta-portfolio"><span>Explore Portfolio</span></button>
            <button onClick={scrollToContact} className="btn-ghost" id="hero-cta-contact"><span>Work With İzem</span></button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 right-8 lg:right-16 flex flex-col items-center gap-3">
        <span className="text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--sans)', color: 'rgba(240,230,211,0.5)', writingMode: 'vertical-rl' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-16" style={{ background: 'linear-gradient(to bottom, rgba(184,150,110,0.6), transparent)' }} />
      </motion.div>
    </section>
  )
}
