import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageCircle, Map, TicketCheck, Luggage } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)
const steps = [
  { number: '01', title: 'Inquiry', detail: 'Tell us where you want to go, who is coming, and what matters most.', icon: MessageCircle },
  { number: '02', title: 'Custom plan', detail: 'We shape a clear itinerary around your pace, preferences, and budget.', icon: Map },
  { number: '03', title: 'Seamless booking', detail: 'Stays, transport, activities, and travel essentials all confirmed.', icon: TicketCheck },
  { number: '04', title: 'Trip management', detail: 'We stay close throughout your journey, whenever you need us.', icon: Luggage },
]

export default function JourneyTimeline() {
  const sectionRef = useRef(null)
  const pathRef = useRef(null)
  useLayoutEffect(() => {
    const path = pathRef.current
    const length = path.getTotalLength()
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
    const context = gsap.context(() => gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top 68%', end: 'bottom 60%', scrub: 0.8 } }), sectionRef)
    return () => context.revert()
  }, [])
  return <div className="timeline" ref={sectionRef}><svg className="timeline-path" viewBox="0 0 4 1000" preserveAspectRatio="none" aria-hidden="true"><path ref={pathRef} d="M2 0V1000" /></svg>{steps.map(({ number, title, detail, icon: Icon }, index) => <article className={`timeline-step ${index % 2 ? 'timeline-step-right' : ''}`} key={number}><div className="timeline-marker"><span>{number}</span></div><div className="timeline-card"><span className="timeline-icon"><Icon size={19} strokeWidth={1.5} /></span><span className="timeline-label">STEP {number}</span><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
}