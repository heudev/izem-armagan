import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// Journey cities in chronological order
const cities = [
  {
    id: 'istanbul-origin',
    name: 'Istanbul',
    label: 'Origin',
    role: 'Where It Begins',
    details: ['Born and raised in Istanbul', 'The city that formed her culinary sensibility', 'Returns here as the creative base of Blondiechef'],
    // SVG coords in 900×480 viewBox (Europe + Middle East focus)
    x: 612, y: 198,
    order: 1,
  },
  {
    id: 'oxford',
    name: 'Oxford',
    label: 'Education',
    role: 'English Education',
    details: ['Studied English at Oxford Kings College', 'First chapter of international formation'],
    x: 198, y: 120,
    order: 2,
  },
  {
    id: 'vienna',
    name: 'Vienna',
    label: 'Academic',
    role: 'Academic Education',
    details: ['English Language & Literature', 'University of Wien', 'International academic chapter'],
    x: 432, y: 148,
    order: 3,
  },
  {
    id: 'london',
    name: 'London',
    label: 'Culinary Training',
    role: 'Le Cordon Bleu',
    details: ['Le Cordon Bleu — London', 'Diplôme de Cuisine', 'Hospitality & Management'],
    x: 188, y: 112,
    order: 4,
  },
  {
    id: 'milan',
    name: 'Milan',
    label: 'Professional',
    role: 'Professional Experience',
    details: ['International internship', 'Culinary & creative industry experience'],
    x: 378, y: 186,
    order: 5,
  },
  {
    id: 'dubai',
    name: 'Dubai',
    label: 'Professional',
    role: 'Professional Experience',
    details: ['International internship', 'Luxury hospitality sector experience'],
    x: 748, y: 286,
    order: 6,
  },
  {
    id: 'istanbul-return',
    name: 'Istanbul',
    label: 'Current Chapter',
    role: 'Creative Base',
    details: ['Returned to Istanbul', 'Building Blondiechef', 'Culinary creative direction, consulting & styling'],
    x: 618, y: 204,
    order: 7,
  },
]

// Route order indices (into cities array)
const routeOrder = [0, 1, 2, 3, 4, 5, 6]

// Simplified Europe + Middle East SVG landmass paths
const LAND = `
M 80 60 L 110 55 L 130 62 L 140 58 L 160 65 L 175 62 L 190 68
L 200 65 L 215 72 L 228 68 L 240 75 L 255 72 L 262 80 L 275 76
L 285 82 L 296 79 L 308 86 L 318 82 L 330 88 L 342 84 L 352 90
L 365 86 L 374 92 L 385 88 L 394 95 L 408 91 L 418 98 L 432 94
L 442 100 L 455 97 L 465 104 L 478 100 L 488 107 L 500 103
L 512 110 L 524 106 L 535 113 L 548 109 L 558 116 L 572 112
L 582 118 L 596 114 L 608 121 L 622 117 L 634 124 L 648 120
L 660 127 L 672 123 L 684 130 L 698 126 L 710 133 L 724 129
L 736 136 L 750 132 L 762 140 L 776 136 L 790 142 L 804 138
L 816 146 L 820 160 L 810 175 L 800 188 L 790 198 L 778 205
L 768 218 L 758 228 L 748 240 L 736 250 L 724 258 L 712 268
L 700 275 L 690 285 L 678 292 L 664 298 L 652 308 L 640 315
L 628 308 L 616 300 L 604 292 L 592 285 L 578 278 L 565 272
L 552 265 L 538 258 L 524 252 L 510 246 L 498 238 L 485 232
L 472 225 L 458 218 L 445 212 L 432 206 L 420 198 L 408 192
L 395 186 L 382 180 L 368 175 L 355 170 L 342 164 L 328 158
L 314 152 L 300 148 L 286 142 L 272 138 L 258 132 L 244 128
L 230 122 L 216 118 L 202 112 L 188 108 L 174 102 L 160 96
L 146 90 L 132 84 L 118 80 L 104 75 L 88 70 Z
M 220 88 L 230 80 L 240 76 L 246 82 L 240 90 L 228 94 Z
M 155 95 L 165 88 L 175 84 L 182 90 L 178 100 L 165 104 Z
`

function CurvedPath({ from, to, animated, active }) {
  const mx = (from.x + to.x) / 2
  const my = Math.min(from.y, to.y) - 40
  const d = `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`

  return (
    <g>
      {/* Base dim line */}
      <path d={d} fill="none" stroke="rgba(184,150,110,0.15)" strokeWidth="1.2" strokeLinecap="round" />
      {/* Animated gold line */}
      {animated && (
        <motion.path
          d={d}
          fill="none"
          stroke={active ? 'rgba(184,150,110,0.85)' : 'rgba(184,150,110,0.45)'}
          strokeWidth={active ? 1.8 : 1.2}
          strokeLinecap="round"
          strokeDasharray="4 3"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        />
      )}
    </g>
  )
}

function CityPin({ city, active, onClick, index }) {
  const isReturn = city.id === 'istanbul-return'
  return (
    <g
      style={{ cursor: 'pointer' }}
      onClick={() => onClick(city)}
    >
      {/* Outer pulse ring */}
      <motion.circle
        cx={city.x} cy={city.y} r={active ? 14 : 9}
        fill="none"
        stroke="rgba(184,150,110,0.3)"
        strokeWidth="1"
        animate={{ r: active ? [14, 18, 14] : [9, 12, 9], opacity: active ? [0.5, 0.15, 0.5] : [0.2, 0.05, 0.2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Inner dot */}
      <motion.circle
        cx={city.x} cy={city.y} r={active ? 5.5 : 3.5}
        fill={active ? 'var(--gold)' : isReturn ? 'rgba(184,150,110,0.5)' : 'rgba(184,150,110,0.65)'}
        stroke={active ? 'rgba(250,247,242,0.9)' : 'rgba(250,247,242,0.4)'}
        strokeWidth="1.2"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 + index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.4 }}
      />
      {/* City name label */}
      {!isReturn && (
        <motion.text
          x={city.x + 9} y={city.y - 6}
          fontSize="7.5"
          fill={active ? 'rgba(184,150,110,0.95)' : 'rgba(184,150,110,0.55)'}
          fontFamily="Jost, sans-serif"
          letterSpacing="1.5"
          style={{ textTransform: 'uppercase', userSelect: 'none' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 + index * 0.12 }}
        >
          {city.name}
        </motion.text>
      )}
    </g>
  )
}

function InfoCard({ city, onClose }) {
  const labelColors = {
    'Origin': '#b8966e',
    'Education': '#b8966e',
    'Academic': '#b8966e',
    'Culinary Training': '#b8966e',
    'Professional': '#b8966e',
    'Current Chapter': '#c8a87e',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative p-7"
      style={{
        background: 'rgba(250,247,242,0.96)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(184,150,110,0.22)',
        borderRadius: '2px',
        boxShadow: '0 20px 60px rgba(30,22,18,0.12)',
        minWidth: 230,
        maxWidth: 280,
      }}
    >
      {/* Gold top accent */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(to right, var(--gold), transparent)' }} />

      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-xs cursor-pointer border-none bg-transparent"
        style={{ color: 'rgba(184,150,110,0.5)', fontFamily:'var(--sans)', letterSpacing:'0.1em' }}
      >
        ✕
      </button>

      <p style={{ fontFamily:'var(--sans)', fontSize:'0.6rem', letterSpacing:'0.25em', textTransform:'uppercase', color: labelColors[city.label] || 'var(--gold)', marginBottom:4 }}>
        {city.label}
      </p>
      <h3 style={{ fontFamily:'var(--serif)', fontSize:'1.4rem', fontWeight:400, color:'var(--espresso)', marginBottom:6 }}>
        {city.name}
      </h3>
      <p style={{ fontFamily:'var(--sans)', fontSize:'0.7rem', fontWeight:400, letterSpacing:'0.12em', color:'var(--gold)', marginBottom:12, textTransform:'uppercase' }}>
        {city.role}
      </p>
      <div style={{ width:32, height:1, background:'var(--gold)', opacity:0.5, marginBottom:14 }} />
      <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:5 }}>
        {city.details.map((d, i) => (
          <li key={i} style={{ fontFamily:'var(--sans)', fontSize:'0.82rem', color:'var(--charcoal-light)', fontWeight:300, lineHeight:1.7 }}>
            {d}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function GlobalJourney() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCity, setActiveCity] = useState(null)

  const handleCityClick = (city) => {
    setActiveCity(prev => prev?.id === city.id ? null : city)
  }

  return (
    <section
      id="journey"
      ref={ref}
      className="relative py-28 lg:py-40 overflow-hidden"
      style={{ background: 'var(--espresso)' }}
    >
      {/* Radial warm glow */}
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(184,150,110,0.06) 0%, transparent 70%)', pointerEvents:'none' }} />
      {/* Top/bottom champagne lines */}
      {['top','bottom'].map(pos => (
        <div key={pos} style={{ position:'absolute', [pos]:0, left:48, right:48, height:1, background:'linear-gradient(to right, transparent, rgba(184,150,110,0.25), transparent)', pointerEvents:'none' }} />
      ))}

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">

        {/* ── Header ── */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.p
            className="section-label mb-4"
            style={{ color:'rgba(184,150,110,0.7)' }}
            initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}} transition={{ duration:0.8 }}
          >
            An International Story
          </motion.p>
          <motion.h2
            style={{ fontFamily:'var(--serif)', fontSize:'clamp(2.4rem,5vw,4rem)', fontWeight:300, color:'var(--ivory)', lineHeight:1.1, marginBottom:'1rem' }}
            initial={{ opacity:0, y:30 }} animate={inView ? { opacity:1, y:0 } : {}} transition={{ duration:1.1, ease:[0.22,1,0.36,1], delay:0.15 }}
          >
            Global Journey
          </motion.h2>
          <motion.p
            style={{ fontFamily:'var(--serif)', fontSize:'clamp(0.95rem,1.6vw,1.15rem)', fontStyle:'italic', color:'rgba(240,230,211,0.55)', maxWidth:520, margin:'0 auto' }}
            initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}} transition={{ duration:0.9, delay:0.3 }}
          >
            From education to culinary direction — the cities that shaped İzem Armağan.
          </motion.p>
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">

          {/* Left — Timeline sidebar */}
          <motion.div
            className="flex flex-col gap-0"
            initial={{ opacity:0, x:-30 }} animate={inView ? { opacity:1, x:0 } : {}} transition={{ duration:1, ease:[0.22,1,0.36,1], delay:0.4 }}
          >
            <p style={{ fontFamily:'var(--sans)', fontSize:'0.65rem', letterSpacing:'0.25em', textTransform:'uppercase', color:'rgba(184,150,110,0.5)', marginBottom:24 }}>
              The Journey
            </p>
            {cities.filter(c => c.id !== 'istanbul-return').map((city, i) => {
              const isActive = activeCity?.id === city.id
              return (
                <button
                  key={city.id}
                  onClick={() => handleCityClick(city)}
                  className="text-left py-4 border-none bg-transparent cursor-pointer group"
                  style={{ borderBottom: i < cities.length - 2 ? '1px solid rgba(184,150,110,0.1)' : 'none' }}
                >
                  <div className="flex items-center gap-3">
                    <div style={{
                      width: 6, height: 6, borderRadius:'50%', flexShrink:0,
                      background: isActive ? 'var(--gold)' : 'rgba(184,150,110,0.3)',
                      transition:'background 0.4s, transform 0.4s',
                      transform: isActive ? 'scale(1.5)' : 'scale(1)',
                    }} />
                    <div>
                      <p style={{ fontFamily:'var(--serif)', fontSize:'1rem', fontWeight:400, color: isActive ? 'var(--ivory)' : 'rgba(240,230,211,0.5)', transition:'color 0.4s', lineHeight:1.3 }}>
                        {city.name}
                      </p>
                      <p style={{ fontFamily:'var(--sans)', fontSize:'0.65rem', letterSpacing:'0.15em', textTransform:'uppercase', color: isActive ? 'rgba(184,150,110,0.8)' : 'rgba(184,150,110,0.35)', fontWeight:300, transition:'color 0.4s' }}>
                        {city.label}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}

            {/* Divider */}
            <div style={{ height:1, background:'rgba(184,150,110,0.15)', margin:'20px 0' }} />

            {/* Bottom copy */}
            <p style={{ fontFamily:'var(--sans)', fontSize:'0.82rem', color:'rgba(240,230,211,0.45)', lineHeight:1.8, fontWeight:300 }}>
              A journey shaped by language, culture, culinary discipline and international creative experience.
            </p>
          </motion.div>

          {/* Right — Map */}
          <motion.div
            className="relative"
            initial={{ opacity:0, scale:0.97 }} animate={inView ? { opacity:1, scale:1 } : {}} transition={{ duration:1.2, ease:[0.22,1,0.36,1], delay:0.5 }}
          >
            {/* Map container */}
            <div
              className="relative overflow-hidden"
              style={{ borderRadius:2, border:'1px solid rgba(184,150,110,0.12)', background:'rgba(30,22,18,0.7)' }}
            >
              <svg
                viewBox="0 0 900 380"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width:'100%', display:'block' }}
              >
                {/* Graticule grid */}
                {[0,1,2,3,4,5,6].map(i => (
                  <line key={`v${i}`} x1={i*150} y1={0} x2={i*150} y2={380} stroke="rgba(184,150,110,0.05)" strokeWidth="1" />
                ))}
                {[0,1,2,3,4].map(i => (
                  <line key={`h${i}`} x1={0} y1={i*95} x2={900} y2={i*95} stroke="rgba(184,150,110,0.05)" strokeWidth="1" />
                ))}

                {/* Simplified landmass */}
                <motion.path
                  d={LAND}
                  fill="rgba(184,150,110,0.07)"
                  stroke="rgba(184,150,110,0.14)"
                  strokeWidth="0.8"
                  initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:1.5, delay:0.6 }}
                />

                {/* Route lines */}
                {inView && routeOrder.slice(0,-1).map((fromIdx, i) => {
                  const from = cities[fromIdx]
                  const to = cities[routeOrder[i+1]]
                  const routeActive = activeCity?.id === from.id || activeCity?.id === to.id
                  return (
                    <CurvedPath
                      key={`route-${i}`}
                      from={from} to={to}
                      animated={true}
                      active={routeActive}
                    />
                  )
                })}

                {/* City pins */}
                {inView && cities.map((city, i) => (
                  <CityPin
                    key={city.id}
                    city={city}
                    active={activeCity?.id === city.id}
                    onClick={handleCityClick}
                    index={i}
                  />
                ))}
              </svg>

              {/* Info card overlay on desktop */}
              <AnimatePresence>
                {activeCity && (
                  <div className="absolute bottom-4 left-4 hidden lg:block z-10">
                    <InfoCard city={activeCity} onClose={() => setActiveCity(null)} />
                  </div>
                )}
              </AnimatePresence>

              {/* Map caption */}
              <div className="px-5 py-3" style={{ borderTop:'1px solid rgba(184,150,110,0.1)' }}>
                <p style={{ fontFamily:'var(--sans)', fontSize:'0.6rem', letterSpacing:'0.22em', textTransform:'uppercase', color:'rgba(184,150,110,0.35)' }}>
                  Istanbul · Oxford · Vienna · London · Milan · Dubai
                </p>
              </div>
            </div>

            {/* Mobile info card — below map */}
            <AnimatePresence>
              {activeCity && (
                <div className="lg:hidden mt-4">
                  <InfoCard city={activeCity} onClose={() => setActiveCity(null)} />
                </div>
              )}
            </AnimatePresence>

            {/* Hint text */}
            <motion.p
              initial={{ opacity:0 }} animate={inView ? { opacity:1 } : {}} transition={{ delay:2, duration:1 }}
              style={{ fontFamily:'var(--sans)', fontSize:'0.62rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(184,150,110,0.3)', textAlign:'center', marginTop:12 }}
            >
              Select a city to explore
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
