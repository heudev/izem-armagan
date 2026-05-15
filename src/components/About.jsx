import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }
  }
})

function SignatureAnimation() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.8, duration: 1 }}
      className="mt-10"
    >
      <motion.svg
        viewBox="0 0 340 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-64 h-auto"
        style={{ overflow: 'visible' }}
      >
        <motion.text
          x="10" y="65"
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontFamily: 'var(--script)', fontSize: 52, fill: 'var(--gold)', opacity: 0.9 }}
        >
          İzem Armağan
        </motion.text>
      </motion.svg>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="relative py-32 lg:py-48" style={{ background: 'var(--off-white)' }}>

      {/* Subtle right accent */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(240,230,211,0.3) 0%, transparent 100%)' }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">

          {/* Left — Portrait */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="relative"
          >
            <div className="img-zoom relative" style={{ borderRadius: '2px', overflow: 'hidden', aspectRatio: '3/4' }}>
              <img
                src="/images/hero_chef_portrait.png"
                alt="İzem Armağan — Culinary Creative Director"
                className="w-full h-full object-cover"
                loading="lazy" decoding="async"
              />
              <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(184,150,110,0.25)' }} />
            </div>
            {/* Offset frame */}
            <div className="absolute -bottom-5 -left-5 w-24 h-24 pointer-events-none" style={{ border: '1px solid rgba(184,150,110,0.25)', borderRadius: '2px' }} />
            <motion.p
              variants={fadeUp(0.4)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="mt-7"
              style={{ fontFamily: 'var(--sans)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--charcoal-light)' }}
            >
              Chef & Culinary Creative Director
            </motion.p>
          </motion.div>

          {/* Right — Biography */}
          <div className="flex flex-col">
            <motion.p variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="section-label mb-6">
              Editorial Biography
            </motion.p>

            <motion.h2
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(2rem, 3.8vw, 3rem)',
                fontWeight: 400,
                color: 'var(--espresso)',
                lineHeight: 1.18,
                marginBottom: '2.5rem',
              }}
            >
              A Culinary Eye for Taste,<br />
              <em>Texture & Experience</em>
            </motion.h2>

            <motion.div variants={fadeUp(0.3)} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="divider-left mb-10" />

            <motion.div variants={fadeUp(0.4)} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex flex-col gap-6">
              {[
                "İzem Armağan is a culinary creative with a rare fluency across the kitchen, the styling table, and the consulting room. Known professionally as Blondiechef, she brings a distinctive visual intelligence to everything she touches — whether composing a plate, directing a food campaign or shaping a restaurant's identity from concept to table.",
                "Trained in the classical European culinary tradition and refined through years of hands-on work with premium restaurants, luxury brands and editorial productions, İzem has developed a creative language rooted in restraint, sensory precision and genuine hospitality. Her work is defined by an eye for detail that elevates the ordinary into something quietly extraordinary.",
                "Based in Istanbul and working internationally, she collaborates with brands and venues that understand the power of culinary storytelling — and the difference between a good meal and a defining experience.",
              ].map((text, i) => (
                <p key={i} style={{ fontFamily: 'var(--sans)', fontSize: '0.97rem', fontWeight: 400, color: 'var(--charcoal-light)', lineHeight: 1.95 }}>
                  {text}
                </p>
              ))}
            </motion.div>

            <SignatureAnimation />
          </div>
        </div>
      </div>
    </section>
  )
}
