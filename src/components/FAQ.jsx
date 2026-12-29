import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'

const questions = [
  { q: 'How do I book a trip with Nomad Trekkers?', a: 'Send us an inquiry with your destination, preferred dates, and group size. We will follow up with a tailored itinerary and a clear quote before you decide.' },
  { q: 'Can you arrange transport without a complete tour?', a: 'Yes. We can arrange airport transfers, private cars, 4x4 vehicles, Hiace vans, and coasters for day trips or longer journeys from Islamabad.' },
  { q: 'Do you plan corporate retreats and team offsites?', a: 'Absolutely. We coordinate venues, transport, activities, accommodation, and executive itineraries, with clear communication throughout.' },
  { q: 'Can I book a hotel on its own?', a: 'Yes. We can help arrange stays in destinations across Pakistan and abroad, whether you need a single night or accommodation for a longer itinerary.' },
]
const answerMotion = { initial: { height: 0, opacity: 0 }, animate: { height: 'auto', opacity: 1 }, exit: { height: 0, opacity: 0 } }
export default function FAQ() {
  const [open, setOpen] = useState(0)
  return <section className="faq-section" id="faq"><div className="section-wrap faq-layout"><SectionHeading eyebrow="Good to know" title={<>A few things<br /><em>you might wonder.</em></>} copy="Still have a question? Our Islamabad team is one message away." /><div className="faq-list">{questions.map(({ q, a }, index) => <motion.article className="faq-item" layout key={q}><button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span className="faq-number">0{index + 1}</span><span className="faq-question">{q}</span><span className={`faq-plus ${open === index ? 'is-open' : ''}`}><Plus size={17} /></span></button><AnimatePresence initial={false}>{open === index && <motion.div className="faq-answer-wrap" variants={answerMotion} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}><p>{a}</p></motion.div>}</AnimatePresence></motion.article>)}</div></div></section>
}