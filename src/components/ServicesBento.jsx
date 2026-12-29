import { ArrowUpRight, Building2, CarFront, Mountain, Plane } from 'lucide-react'
import SpotlightCard from './SpotlightCard.jsx'

const services = [
  { index: '01', title: 'Domestic trips', text: 'Northern Pakistan, snow-dusted trails, and bonfire nights. The kind of escape that makes the group chat quiet.', icon: Mountain, image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1100&q=85', className: 'service-domestic', note: 'Find your north' },
  { index: '02', title: 'Corporate retreats', text: 'Team-building, thoughtful venues, executive itineraries, and logistics handled end to end.', icon: Building2, image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1000&q=85', className: 'service-corporate', note: 'Bring the team together' },
  { index: '03', title: 'International tours', text: 'Flights, stays, visas, and the details between. One clear plan from departure to return.', icon: Plane, image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85', className: 'service-international', note: 'Go a little further' },
  { index: '04', title: 'Hotels & vehicles', text: 'Verified stays, private transport, coasters, and comfortable rides that get you there well.', icon: CarFront, image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85', className: 'service-logistics', note: 'The details, sorted' },
]

export default function ServicesBento() {
  return <div className="services-bento">{services.map(({ index, title, text, icon: Icon, image, className, note }) => <SpotlightCard key={index} className={className} image={image}>
    <div className="service-topline"><span>{index} / 04</span><Icon size={20} strokeWidth={1.45} /></div><div className="service-bottom"><p>{note}</p><h3>{title}</h3><span>{text}</span></div><a href="#contact" className="service-link" aria-label={`Ask about ${title}`}><ArrowUpRight size={18} /></a>
  </SpotlightCard>)}</div>
}