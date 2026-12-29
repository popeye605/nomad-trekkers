import { useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Compass, MapPin, MoveUpRight } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ServicesBento from './components/ServicesBento.jsx'
import JourneyTimeline from './components/JourneyTimeline.jsx'
import BookingSection from './components/BookingSection.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import { Metrics } from './components/Metrics.jsx'
import UpcomingTrips from './components/UpcomingTrips.jsx'
import ReviewsSection from './components/ReviewsSection.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'

const packages = [
  { name: 'Snowline stories', location: 'Hunza & Skardu', tag: 'Domestic · 5 days', image: 'photo-1464822759023-fed622ff2c3b', number: '01' },
  { name: 'A slower kind of escape', location: 'Nathia Gali', tag: 'Private · 2 days', image: 'photo-1448375240586-882707db888b', number: '02' },
  { name: 'A world beyond', location: 'Baku · Azerbaijan', tag: 'International · 6 days', image: 'photo-1533105079780-92b9be482077', number: '03' },
]

function SectionHeading({ eyebrow, title, copy }) {
  return <div className="section-heading"><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 })
  const bookingRef = useRef(null)
  const [adminOpen, setAdminOpen] = useState(false)

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Navbar onOpenAdmin={() => setAdminOpen(true)} />
      <main>
        <Hero />
        <section className="intro-band" id="about">
          <div className="section-wrap intro-layout">
            <p className="intro-index">01 / A DIFFERENT PACE</p>
            <div className="intro-copy"><p>Good journeys feel effortless.</p><h2>We take care of the details, so you can be <em>where you are.</em></h2></div>
            <div className="intro-note"><Compass size={18} strokeWidth={1.5} /><span>Islamabad born.<br />Open road minded.</span></div>
          </div>
        </section>
        <Metrics />
        <section id="services" className="services-section section-wrap">
          <SectionHeading eyebrow="Thoughtfully arranged" title={<>More than a booking.<br /><em>A better way to go.</em></>} copy="A trusted local team, a considered plan, and every moving part in good hands." />
          <ServicesBento />
        </section>
        <section className="journey-section" id="journey">
          <div className="section-wrap journey-wrap"><SectionHeading eyebrow="The Nomad way" title={<>From first thought<br />to <em>the long way home.</em></>} copy="One thoughtful conversation starts it all. We stay close from the first sketch to your safe return." /><JourneyTimeline /></div>
        </section>
        <section className="escapes-section" id="packages">
          <div className="section-wrap">
            <div className="escapes-top"><SectionHeading eyebrow="Places to begin" title={<>A few good reasons<br />to <em>pack a bag.</em></>} copy="Start with a favorite, then let us make it yours." /><a className="text-link" href="#contact">Build a custom trip <ArrowUpRight size={17} /></a></div>
            <div className="escape-grid">
              {packages.map((item) => <a className="escape-card" href="#contact" key={item.number} onClick={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })}>
                <img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85`} alt={`${item.location} travel landscape`} loading="lazy" />
                <span className="escape-number">{item.number}</span><div className="escape-shade" />
                <div className="escape-caption"><span>{item.tag}</span><strong>{item.name}</strong><small><MapPin size={13} />{item.location}</small></div><span className="escape-arrow"><ArrowUpRight size={18} /></span>
              </a>)}
            </div>
          </div>
        </section>
        <UpcomingTrips />
        <section className="story-section section-wrap">
          <div className="story-image-wrap"><img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85" alt="Mountain peak under a clear night sky" loading="lazy" /><div className="story-stamp"><Compass size={23} /><span>LOCAL<br />KNOW-HOW</span></div></div>
          <div className="story-copy"><span className="eyebrow"><i />A little about us</span><h2>Small beginnings.<br /><em>Far horizons.</em></h2><p>Nomad Trekkers began in Islamabad in 2023 with a simple belief: the best travel is personal. We bring local knowledge, reliable people, and clear communication to every itinerary.</p><p>From a northern escape with friends to a company retreat or a first trip abroad, we make the complicated feel simple.</p><a href="#contact" className="text-link">Meet your travel team <MoveUpRight size={17} /></a></div>
        </section>
        <FAQ />
        <ReviewsSection />
        <BookingSection ref={bookingRef} />
      </main>
      <Footer />
      <AdminDashboard open={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  )
}

export default App