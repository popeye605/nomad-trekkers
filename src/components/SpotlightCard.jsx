import { useMotionValue, useSpring, motion, useTransform } from 'framer-motion'

export default function SpotlightCard({ children, className = '', image, style = {} }) {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-4, 4]), { stiffness: 180, damping: 22 })
  function track(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
  }
  function reset(event) { pointerX.set(0); pointerY.set(0); event.currentTarget.style.setProperty('--spot-x', '50%'); event.currentTarget.style.setProperty('--spot-y', '50%') }
  return <motion.article className={`spotlight-card ${className}`} style={{ ...style, rotateX, rotateY, transformStyle: 'preserve-3d' }} onMouseMove={track} onMouseLeave={reset}>{image && <img className="spotlight-image" src={image} alt="" loading="lazy" />}<div className="spotlight-glow" aria-hidden="true" /><div className="spotlight-content">{children}</div></motion.article>
}