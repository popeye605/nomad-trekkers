import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'

const headlineWords = ['Crafted', 'Journeys', 'Since 2023']
const heroReveal = { hidden: { y: '110%', opacity: 0 }, visible: (index) => ({ y: '0%', opacity: 1, transition: { duration: 0.78, delay: 0.2 + index * 0.13, ease: [0.22, 1, 0.36, 1] } }) }

export default function Hero() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const foregroundY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '13%'])
  const fade = useTransform(scrollYProgress, [0, 0.82], [1, 0])
  return (
    <section ref={heroRef} id="home" className="hero-section">
      <motion.div className="hero-landscape" style={{ y: imageY }} aria-hidden="true"><img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90" alt="" fetchPriority="high" /></motion.div>
      <div className="hero-colorwash" /><div className="hero-halo hero-halo-one" /><div className="hero-halo hero-halo-two" />
      <motion.div className="hero-content section-wrap" style={{ y: foregroundY, opacity: fade }}>
        <div className="hero-kicker"><span className="live-dot" /> Independent travel design <span className="kicker-divider" /> Islamabad, Pakistan</div>
        <h1 aria-label="Crafted Journeys Since 2023.">{headlineWords.map((word, index) => <span className="headline-line" key={word}><motion.span custom={index} variants={heroReveal} initial="hidden" animate="visible">{word}{index === 2 && <i className="gold-period">.</i>}</motion.span></span>)}</h1>
        <motion.p className="hero-description" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }}>Thoughtful trips, grounded in local knowledge.<br className="desktop-break" /> Made for the places that stay with you.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
          <MagneticButton href="#contact" className="button-gold">Book Your Trip <ArrowUpRight size={17} /></MagneticButton>
          <MagneticButton href="https://wa.me/923356321123" className="button-glass" target="_blank" rel="noreferrer"><span className="whatsapp-mark">✳</span> Chat on WhatsApp</MagneticButton>
        </motion.div>
      </motion.div>
      <motion.div className="hero-compass" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 0.8 }}><div className="compass-ring"><Compass size={27} strokeWidth={1} /><span className="compass-north">N</span></div><span>Nomad Trekkers <i /> Islamabad <i /> Est. 2023</span></motion.div>
      <a href="#about" className="hero-scroll"><span>Scroll to explore</span><span className="scroll-icon"><ArrowDown size={15} /></span></a><div className="hero-coordinate">33°41' N&nbsp; 73°03' E</div>
    </section>
  )
}