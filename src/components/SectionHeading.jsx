export default function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <div className={`section-heading ${light ? 'section-heading-light' : ''}`}><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}