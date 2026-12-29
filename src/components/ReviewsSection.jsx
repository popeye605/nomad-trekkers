import { useEffect, useState } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true
    if (!isSupabaseConfigured) {
      setLoading(false)
      return () => { active = false }
    }
    supabase.from('client_reviews').select('id,client_name,location,trip_name,rating,review_text,created_at')
      .eq('published', true).order('created_at', { ascending: false })
      .then(({ data }) => { if (active) { setReviews(data || []); setLoading(false) } })
    return () => { active = false }
  }, [])

  async function submitReview(event) {
    event.preventDefault()
    if (!supabase) return
    const form = event.currentTarget
    setSubmitting(true)
    setMessage('')
    const data = new FormData(event.currentTarget)
    const { error } = await supabase.from('client_reviews').insert({
      client_name: data.get('client_name'),
      location: data.get('location') || '',
      trip_name: data.get('trip_name'),
      rating: Number(data.get('rating')),
      review_text: data.get('review_text'),
    })
    setSubmitting(false)
    setMessage(error ? 'We could not submit your review. Please try again or message us.' : 'Thank you. Your review is with our team for approval.')
    if (!error) form.reset()
  }

  return <section className="reviews-section" id="reviews">
    <div className="section-wrap reviews-layout">
      <div className="reviews-intro"><span className="eyebrow"><i />Notes from the road</span><h2>Good trips leave <em>good stories.</em></h2><p>Every journey is personal. If you have traveled with us, we would love to hear what stayed with you.</p><a href="https://wa.me/923356321123" target="_blank" rel="noreferrer" className="text-link">Talk to our team <ArrowUpRight size={16} /></a></div>
      <div className="reviews-content">
        {loading ? <p className="review-empty" role="status">Loading client stories…</p> : reviews.length ? <div className="review-list">{reviews.map((review) => <article className="review-card" key={review.id}><div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill={index < review.rating ? 'currentColor' : 'none'} />)}</div><blockquote>“{review.review_text}”</blockquote><div className="review-byline"><strong>{review.client_name}</strong><span>{[review.trip_name, review.location].filter(Boolean).join(' · ')}</span></div></article>)}</div> : <div className="review-empty"><span className="review-empty-stars"><Star size={15} /><Star size={15} /><Star size={15} /></span><h3>Your story belongs here.</h3><p>Client reviews are shared here after the traveler approves them.</p></div>}
        <form className="review-form" onSubmit={submitReview}>
          <div className="review-form-heading"><span>SHARE A REVIEW</span><span>Published after approval</span></div>
          <div className="review-form-row"><label>Your name<input name="client_name" required maxLength="80" autoComplete="name" /></label><label>Trip or service<input name="trip_name" required maxLength="120" placeholder="e.g. Skardu trip" /></label></div>
          <div className="review-form-row"><label>City (optional)<input name="location" maxLength="100" placeholder="Islamabad" /></label><label>Rating<select name="rating" defaultValue="5" required><option value="5">5 · Loved it</option><option value="4">4 · Great trip</option><option value="3">3 · Good experience</option><option value="2">2 · Could improve</option><option value="1">1 · Needs attention</option></select></label></div>
          <label>Your experience<textarea name="review_text" minLength="20" maxLength="1200" rows="3" required placeholder="What would you tell a friend planning the same trip?" /></label>
          <button type="submit" className="review-submit" disabled={submitting || !isSupabaseConfigured}>{submitting ? 'Sending review…' : <>Send for review <ArrowUpRight size={15} /></>}</button>
          {!isSupabaseConfigured && <p className="review-setup-note">Reviews will be enabled once the booking desk connects its publishing account.</p>}
          {message && <p className="review-feedback" role="status">{message}</p>}
        </form>
      </div>
    </div>
  </section>
}