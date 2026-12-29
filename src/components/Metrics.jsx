import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'

const metrics = [
  { value: 2023, label: 'Year founded' },
  { value: 3, label: 'Travel divisions' },
  { value: 24, label: 'Trip support', suffix: '/7' },
  { value: 100, label: 'Managed logistics', suffix: '%' },
]
function Metric({ value, label, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      animate(0, value, { duration: 1.7, ease: [0.16, 1, 0.3, 1], onUpdate: (latest) => setCount(Math.round(latest)) })
      observer.disconnect()
    }, { threshold: 0.65 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])
  return <div className="metric" ref={ref}><strong>{prefix}{count}{suffix}</strong><span>{label}</span></div>
}
export function Metrics() { return <section className="metrics-section"><div className="section-wrap metrics-grid">{metrics.map((metric) => <Metric key={metric.label} {...metric} />)}</div></section> }