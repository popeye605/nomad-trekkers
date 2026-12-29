import { forwardRef, useState } from 'react'
import { ArrowUpRight, Check, MapPin, Phone } from 'lucide-react'
import MagneticButton from './MagneticButton.jsx'

const BookingSection = forwardRef(function BookingSection(_, ref) {
  const [sent, setSent] = useState(false)
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const fields = [
      'Assalam-o-Alaikum Nomad Trekkers! I would like to plan a trip.',
      `Name: ${data.get('name')}`, `Phone: ${data.get('phone') || 'Not provided'}`, `Trip type: ${data.get('type')}`,
      `Travel dates: ${data.get('startDate') || 'Flexible'}${data.get('endDate') ? ` to ${data.get('endDate')}` : ''}`,
      `Group size: ${data.get('group') || 'Not specified'}`, `Notes: ${data.get('notes') || 'None'}`,
    ]
    const url = `https://wa.me/923356321123?text=${encodeURIComponent(fields.join('\n'))}`
    setSent(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }
  return <section className="booking-section" id="contact" ref={ref}><div className="booking-orbit booking-orbit-one" /><div className="booking-orbit booking-orbit-two" /><div className="section-wrap booking-layout">
    <div className="booking-copy"><span className="eyebrow eyebrow-light"><i />Your next chapter</span><h2>Somewhere<br />is calling.</h2><p>Tell us what you have in mind. We’ll come back with a thoughtful plan and a clear next step.</p><div className="booking-contact"><span><MapPin size={16} /> Islamabad, Pakistan</span><a href="tel:+923356321123"><Phone size={15} /> 0335 6321123</a><a href="https://wa.me/923101009162" target="_blank" rel="noreferrer"><Phone size={15} /> 0310 1009162</a></div><MagneticButton href="https://wa.me/923356321123" target="_blank" rel="noreferrer" className="button-outline-light">Chat on WhatsApp <ArrowUpRight size={16} /></MagneticButton></div>
    <form className="booking-form" onSubmit={handleSubmit}><div className="form-heading"><span>TRIP INQUIRY</span><span>01 <i /> 03</span></div><div className="form-row"><label>Your name<input name="name" type="text" placeholder="Full name" autoComplete="name" required /></label><label>Phone or WhatsApp<input name="phone" type="tel" placeholder="03XX XXXXXXX" autoComplete="tel" /></label></div><label>What are you planning?<select name="type" defaultValue="Domestic"><option value="Domestic">Domestic trips · Pakistan</option><option value="Corporate">Corporate retreat</option><option value="International">International tour</option><option value="Hotel & Vehicle">Hotel &amp; vehicle booking</option></select></label><div className="form-row"><label>Departure date<input name="startDate" type="date" /></label><label>Return date<input name="endDate" type="date" /></label></div><div className="form-row form-row-bottom"><label>Group size<input name="group" type="number" min="1" placeholder="How many travelers?" /></label><label>Anything else?<input name="notes" type="text" placeholder="Destination, preferences, etc." /></label></div><button type="submit" className="form-submit">{sent ? <><Check size={17} /> Message ready on WhatsApp</> : <>Send trip inquiry <ArrowUpRight size={17} /></>}</button><p className="form-privacy">Your details go directly to our Islamabad booking desk.</p></form>
  </div></section>
})
export default BookingSection