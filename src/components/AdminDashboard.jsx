import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Eye, EyeOff, LogOut, Plus, ShieldCheck, Trash2, X } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import nomadLogo from '../nomad logo.png'

const emptyTrip = { title: '', destination: '', description: '', start_date: '', end_date: '', trip_type: 'Domestic', price_note: '', image_url: '' }

function formatDate(value) {
  return new Intl.DateTimeFormat('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T00:00:00`))
}

export default function AdminDashboard({ open, onClose }) {
  const [user, setUser] = useState(null)
  const [admin, setAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [trips, setTrips] = useState([])
  const [reviews, setReviews] = useState([])
  const [requests, setRequests] = useState([])
  const [tripForm, setTripForm] = useState(emptyTrip)

  async function loadData() {
    if (!supabase) return
    const [tripResult, reviewResult, requestResult] = await Promise.all([
      supabase.from('upcoming_trips').select('*').order('start_date'),
      supabase.from('client_reviews').select('*').eq('published', false).order('created_at', { ascending: false }),
      supabase.from('trip_join_requests').select('id,trip_id,name,phone,group_size,note,status,created_at,upcoming_trips(title,destination)').order('created_at', { ascending: false }),
    ])
    const failed = [tripResult, reviewResult, requestResult].find((result) => result.error)
    if (failed) {
      setError('Could not load the dashboard. Check the Supabase schema and access policies.')
      return
    }
    setTrips(tripResult.data || [])
    setReviews(reviewResult.data || [])
    setRequests(requestResult.data || [])
  }

  async function verifySession(session) {
    if (!session?.user || !supabase) {
      setUser(null)
      setAdmin(false)
      setLoading(false)
      return
    }
    setUser(session.user)
    const { data, error: roleError } = await supabase.from('nomad_admins').select('user_id').eq('user_id', session.user.id).maybeSingle()
    if (roleError || !data) {
      setAdmin(false)
      setError('This account is signed in but is not on the Nomad Trekkers admin list.')
      setLoading(false)
      return
    }
    setAdmin(true)
    setLoading(false)
    await loadData()
  }

  useEffect(() => {
    if (!open) return undefined
    let active = true
    setLoading(true)
    setError('')
    if (!supabase) {
      setLoading(false)
      return undefined
    }
    supabase.auth.getSession().then(({ data }) => { if (active) verifySession(data.session) })
    return () => { active = false }
  }, [open])

  async function signIn(event) {
    event.preventDefault()
    if (!supabase) return
    setBusy(true)
    setError('')
    const data = new FormData(event.currentTarget)
    const { data: result, error: signInError } = await supabase.auth.signInWithPassword({ email: data.get('email'), password: data.get('password') })
    if (signInError) {
      setError('Sign-in failed. Check your email and password, then try again.')
      setBusy(false)
      return
    }
    await verifySession(result.session)
    setBusy(false)
  }

  async function signOut() {
    await supabase.auth.signOut()
    setUser(null)
    setAdmin(false)
    setTrips([])
    setReviews([])
    setRequests([])
    setError('')
    setNotice('You are signed out.')
  }

  async function saveTrip(event) {
    event.preventDefault()
    const form = event.currentTarget
    setBusy(true)
    setError('')
    setNotice('')
    const trip = { ...tripForm, price_note: tripForm.price_note.trim() || 'Request details', image_url: tripForm.image_url.trim() || null, published: event.currentTarget.elements.published.checked }
    const { error: saveError } = await supabase.from('upcoming_trips').insert(trip)
    if (saveError) setError('Could not save this trip. Check the required fields and Supabase policies.')
    else {
      setTripForm(emptyTrip)
      form.reset()
      setNotice('Trip saved. Published trips now appear on the website.')
      await loadData()
    }
    setBusy(false)
  }

  async function toggleTrip(trip) {
    setError('')
    const { error: updateError } = await supabase.from('upcoming_trips').update({ published: !trip.published }).eq('id', trip.id)
    if (updateError) setError('Could not update this trip.')
    else await loadData()
  }

  async function deleteTrip(trip) {
    if (!window.confirm(`Delete “${trip.title}” and its join requests?`)) return
    const { error: deleteError } = await supabase.from('upcoming_trips').delete().eq('id', trip.id)
    if (deleteError) setError('Could not delete this trip.')
    else await loadData()
  }

  async function publishReview(review) {
    const { error: updateError } = await supabase.from('client_reviews').update({ published: true }).eq('id', review.id)
    if (updateError) setError('Could not publish that review.')
    else await loadData()
  }

  async function deleteReview(review) {
    if (!window.confirm(`Delete the review from ${review.client_name}?`)) return
    const { error: deleteError } = await supabase.from('client_reviews').delete().eq('id', review.id)
    if (deleteError) setError('Could not delete that review.')
    else await loadData()
  }

  async function updateRequest(request, status) {
    const { error: updateError } = await supabase.from('trip_join_requests').update({ status }).eq('id', request.id)
    if (updateError) setError('Could not update this join request.')
    else await loadData()
  }

  if (!open) return null

  return <div className="portal-overlay admin-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="admin-panel" role="dialog" aria-modal="true" aria-labelledby="admin-title">
      <header className="admin-header"><a className="brand-lockup" href="#home" onClick={onClose}><span className="brand-mark"><img src={nomadLogo} alt="" /></span><span className="brand-name">NOMAD <small>ADMIN DESK</small></span></a><div className="admin-header-actions">{user && <button className="admin-logout" type="button" onClick={signOut}><LogOut size={15} />Sign out</button>}<button className="portal-close" type="button" onClick={onClose} aria-label="Close admin panel"><X size={19} /></button></div></header>
      <div className="admin-content">
        {!isSupabaseConfigured ? <div className="admin-gate"><ShieldCheck size={30} /><h1 id="admin-title">Admin access</h1><p>Connect this site to Supabase by adding the project URL and public anon key to your environment, then apply <code>supabase/schema.sql</code>.</p><p className="admin-gate-note">Create the admin account in Supabase Auth, then add its user ID to <code>public.nomad_admins</code>. No password is stored in this site.</p></div> : loading ? <p className="admin-loading" role="status">Checking admin access…</p> : !admin ? <div className="admin-gate"><ShieldCheck size={30} /><h1 id="admin-title">Admin access</h1><p>Sign in with an account that has been added to the Nomad Trekkers admin list.</p><form className="admin-login-form" onSubmit={signIn}><label>Email<input name="email" type="email" required autoComplete="username" /></label><label>Password<input name="password" type="password" required autoComplete="current-password" /></label><button className="form-submit" type="submit" disabled={busy}>{busy ? 'Signing in…' : <>Sign in securely <ArrowUpRight size={16} /></>}</button></form></div> : <>
          <div className="admin-welcome"><div><span className="eyebrow"><i />NOMAD TREKKERS / ADMIN</span><h1 id="admin-title">Travel desk</h1><p>Signed in as {user.email}</p></div><div className="admin-counts"><span><strong>{trips.length}</strong> trips</span><span><strong>{reviews.length}</strong> reviews to check</span><span><strong>{requests.filter((request) => request.status === 'new').length}</strong> new requests</span></div></div>
          {error && <p className="admin-alert" role="alert">{error}</p>}{notice && <p className="admin-notice" role="status">{notice}</p>}
          <div className="admin-grid">
            <section className="admin-block"><div className="admin-block-heading"><div><span className="admin-kicker">PUBLISH A DEPARTURE</span><h2>Upcoming trip</h2></div><Plus size={19} /></div>
              <form className="admin-trip-form" onSubmit={saveTrip}>
                <label>Trip title<input value={tripForm.title} onChange={(event) => setTripForm({ ...tripForm, title: event.target.value })} name="title" minLength="4" maxLength="100" required /></label>
                <div className="admin-form-row"><label>Destination<input value={tripForm.destination} onChange={(event) => setTripForm({ ...tripForm, destination: event.target.value })} name="destination" maxLength="120" required /></label><label>Trip type<select value={tripForm.trip_type} onChange={(event) => setTripForm({ ...tripForm, trip_type: event.target.value })}><option>Domestic</option><option>Corporate</option><option>International</option><option>Hotel & Vehicle</option></select></label></div>
                <label>Trip details<textarea value={tripForm.description} onChange={(event) => setTripForm({ ...tripForm, description: event.target.value })} name="description" minLength="20" maxLength="1800" rows="3" required placeholder="Itinerary highlights, inclusions, and what travelers should know" /></label>
                <div className="admin-form-row"><label>Departure<input value={tripForm.start_date} onChange={(event) => setTripForm({ ...tripForm, start_date: event.target.value })} name="start_date" type="date" required /></label><label>Return<input value={tripForm.end_date} onChange={(event) => setTripForm({ ...tripForm, end_date: event.target.value })} name="end_date" type="date" required /></label></div>
                <div className="admin-form-row"><label>Price note<input value={tripForm.price_note} onChange={(event) => setTripForm({ ...tripForm, price_note: event.target.value })} name="price_note" maxLength="100" placeholder="e.g. Contact for pricing" /></label><label>Cover image URL<input value={tripForm.image_url} onChange={(event) => setTripForm({ ...tripForm, image_url: event.target.value })} name="image_url" type="url" placeholder="https://…" /></label></div>
                <label className="admin-publish-toggle"><input name="published" type="checkbox" />Publish on the website now</label>
                <button className="form-submit" type="submit" disabled={busy}>{busy ? 'Saving trip…' : <>Save trip <ArrowUpRight size={16} /></>}</button>
              </form>
            </section>
            <section className="admin-block"><div className="admin-block-heading"><div><span className="admin-kicker">DEPARTURES</span><h2>Manage trips</h2></div><span className="admin-badge">{trips.length}</span></div>
              <div className="admin-record-list">{trips.length ? trips.map((trip) => <article className="admin-record" key={trip.id}><div><strong>{trip.title}</strong><span>{trip.destination} · {formatDate(trip.start_date)}{trip.published ? ' · Live' : ' · Draft'}</span></div><div className="admin-record-actions"><button type="button" onClick={() => toggleTrip(trip)} aria-label={trip.published ? 'Unpublish trip' : 'Publish trip'} title={trip.published ? 'Unpublish' : 'Publish'}>{trip.published ? <EyeOff size={16} /> : <Eye size={16} />}</button><button type="button" onClick={() => deleteTrip(trip)} aria-label="Delete trip" title="Delete"><Trash2 size={16} /></button></div></article>) : <p className="admin-empty">No trips have been added yet.</p>}</div>
              <div className="admin-block-heading admin-subheading"><div><span className="admin-kicker">CLIENT STORIES</span><h2>Reviews to approve</h2></div><span className="admin-badge">{reviews.length}</span></div>
              <div className="admin-record-list">{reviews.length ? reviews.map((review) => <article className="admin-record admin-review-record" key={review.id}><div><strong>{review.client_name} · {review.rating}/5</strong><span>{review.trip_name}</span><p>{review.review_text}</p></div><div className="admin-record-actions"><button type="button" onClick={() => publishReview(review)} aria-label="Approve and publish review" title="Approve"><Check size={16} /></button><button type="button" onClick={() => deleteReview(review)} aria-label="Delete review" title="Delete"><Trash2 size={16} /></button></div></article>) : <p className="admin-empty">No reviews waiting for approval.</p>}</div>
            </section>
            <section className="admin-block admin-requests-block"><div className="admin-block-heading"><div><span className="admin-kicker">TRAVELERS</span><h2>Join requests</h2></div><span className="admin-badge">{requests.length}</span></div>
              <div className="admin-record-list">{requests.length ? requests.map((request) => <article className="admin-record admin-request-record" key={request.id}><div><strong>{request.name} · {request.group_size} traveler{request.group_size === 1 ? '' : 's'}</strong><span>{request.upcoming_trips?.title || 'Trip'} · <a href={`tel:${request.phone}`}>{request.phone}</a></span>{request.note && <p>{request.note}</p>}</div><select aria-label={`Request status for ${request.name}`} value={request.status} onChange={(event) => updateRequest(request, event.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select></article>) : <p className="admin-empty">Join requests for published trips appear here.</p>}</div>
            </section>
          </div>
        </>}
        {error && !admin && isSupabaseConfigured && !loading && <p className="admin-alert" role="alert">{error}</p>}
      </div>
    </section>
  </div>
}
