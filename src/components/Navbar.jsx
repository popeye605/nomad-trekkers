import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LockKeyhole, Menu, X } from 'lucide-react'
import nomadLogo from '../nomad logo.png'

const links = [['Our story', '#about'], ['Experiences', '#services'], ['Upcoming trips', '#upcoming'], ['Reviews', '#reviews'], ['FAQs', '#faq']]
export default function Navbar({ onOpenAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-nav">
      <div className="nav-inner">
        <a className="brand-lockup" href="#home" aria-label="Nomad Trekkers home">
          <span className="brand-mark"><img src={nomadLogo} alt="" /></span>
          <span className="brand-name">NOMAD <small>TREKKERS</small></span>
        </a>
        <nav className="desktop-links" aria-label="Main navigation">
          {links.map(([name, href]) => <a key={name} href={href}>{name}</a>)}
        </nav>
        <button className="admin-nav-button" type="button" onClick={onOpenAdmin}><LockKeyhole size={13} /> Admin</button>
        <a className="nav-cta" href="#contact">Plan a trip <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} aria-label="Mobile navigation">
            {links.map(([name, href]) => <a key={name} href={href} onClick={() => setMenuOpen(false)}>{name}<ArrowUpRight size={15} /></a>)}
            <a href="#contact" onClick={() => setMenuOpen(false)}>Plan a trip<ArrowUpRight size={15} /></a>
            <button type="button" onClick={() => { setMenuOpen(false); onOpenAdmin() }}><LockKeyhole size={14} />Admin access</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}