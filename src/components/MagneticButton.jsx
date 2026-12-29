import { useMotionValue, useSpring, motion } from 'framer-motion'

export default function MagneticButton({ children, href, className = '', ...props }) {
  const x = useSpring(useMotionValue(0), { stiffness: 190, damping: 15, mass: 0.18 })
  const y = useSpring(useMotionValue(0), { stiffness: 190, damping: 15, mass: 0.18 })
  function move(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.14)
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.18)
  }
  function reset() { x.set(0); y.set(0) }
  const shared = { className: `magnetic-button ${className}`, onMouseMove: move, onMouseLeave: reset, style: { x, y }, ...props }
  return href ? <motion.a href={href} {...shared}>{children}<span className="button-shine" aria-hidden="true" /></motion.a> : <motion.button type="button" {...shared}>{children}<span className="button-shine" aria-hidden="true" /></motion.button>
}