import { useEffect, useState } from 'react'
import { ArrowUpRight, CalendarDays, MapPin, Users, X } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

const fallbackImage = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85'

function formatDate(value) {
  return new Intl.DateTimeFormat('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T00:00:00`))
}

function JoinTripDialog({ trip, onClose }) {
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function submit(event) {
    event.preventDefault()
    if (!supabase) return
    const form = event.currentTarget
    setSubmitting(true)
    setMessage('')
    const data = new FormData(event.currentTarget)
    const { error } = await supabase.from('trip_join_requests').insert({
      trip_id: trip.id,
      name: data.get('name'),
      phone: data.get('phone'),
      group_size: Number(data.get('group_size')),
      note: data.get('note') || '',
    })
    setSubmitting(false)
    setMessage(error ? 'We could not send that request. Please try WhatsApp instead.' : 'Request received. Our team will contact you shortly.')
    if (!error) form.reset()
  }

  return <div className="portal-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="portal-dialog trip-dialog" role="dialog" aria-modal="true" aria-labelledby="join-trip-title">
      <button className="portal-close" type="button" onClick={onClose} aria-label="Close join request"><X size={19} /></button>
      <span className="eyebrow"><i />Join a Nomad trip</span>
      <h2 id="join-trip-title">{trip.title}</h2>
      <p className="portal-intro">{trip.destination} · {formatDate(trip.start_date)} to {formatDate(trip.end_date)}</p>
      <form className="portal-form" onSubmit={submit}>
        <label>Your name<input name="name" required maxLength="100" autoComplete="name" /></label>
        <label>WhatsApp number<input name="phone" required maxLength="30" autoComplete="tel" placeholder="03XX XXXXXXX" /></label>
        <div className="portal-form-row"><label>Travelers<input name="group_size" type="number" min="1" max="100" defaultValue="1" required /></label><label>Note for the team<input name="note" maxLength="1000" placeholder="Optional" /></label></div>
        <button className="form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending…' : <>Request a place <ArrowUpRight size={16} /></>}</button>
        {message && <p className="portal-feedback" role="status">{message}</p>}
      </form>
    </section>
  </div>
}

export default function UpcomingTrips() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTrip, setSelectedTrip] = useState(null)

  useEffect(() => {
    let active = true
    if (!isSupabaseConfigured) {
      setLoading(false)
      return () => { active = false }
    }
    supabase.from('upcoming_trips').select('id,title,destination,description,start_date,end_date,trip_type,price_note,image_url')
      .eq('published', true).gte('end_date', new Date().toISOString().slice(0, 10)).order('start_date')
      .then(({ data }) => { if (active) { setTrips(data || []); setLoading(false) } })
    return () => { active = false }
  }, [])

  return <section className="upcoming-section" id="upcoming">
    <div className="section-wrap">
      <div className="upcoming-heading"><div className="section-heading"><span className="eyebrow"><i />Come along</span><h2>Trips on the <em>horizon.</em></h2><p>Join a planned departure and share the road with fellow travelers.</p></div><span className="upcoming-stamp">OPEN<br />DEPARTURES</span></div>
      {loading ? <p className="empty-trips" role="status">Finding the next departures…</p> : trips.length ? <div className="upcoming-grid">{trips.map((trip) => <article className="upcoming-card" key={trip.id}>
        <div className="upcoming-image"><img src={trip.image_url || fallbackImage} alt={`${trip.destination} trip`} loading="lazy" /><span>{trip.trip_type}</span></div>
        <div className="upcoming-card-copy"><h3>{trip.title}</h3><p className="upcoming-destination"><MapPin size={14} />{trip.destination}</p><p className="upcoming-description">{trip.description}</p><div className="upcoming-meta"><span><CalendarDays size={14} />{formatDate(trip.start_date)} – {formatDate(trip.end_date)}</span><span><Users size={14} />{trip.price_note}</span></div><button className="upcoming-join" type="button" onClick={() => setSelectedTrip(trip)}>Join this trip <ArrowUpRight size={16} /></button></div>
      </article>)}</div> : <div className="empty-trips"><span className="empty-trips-mark"><CalendarDays size={21} /></span><div><h3>{isSupabaseConfigured ? 'New departures are being planned.' : 'The next departure is being planned.'}</h3><p>Message our Islamabad team for current availability, or check back soon for trips you can join.</p></div><a href="https://wa.me/923356321123" target="_blank" rel="noreferrer">Ask about a trip <ArrowUpRight size={15} /></a></div>}
    </div>
    {selectedTrip && <JoinTripDialog trip={selectedTrip} onClose={() => setSelectedTrip(null)} />}
  </section>
}