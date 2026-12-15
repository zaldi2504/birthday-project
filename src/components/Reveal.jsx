import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/animasi'

/**
 * Reveal — pembungkus animasi muncul saat discroll (fade + slide + scale).
 * <Reveal delay={120}>...</Reveal>
 *
 * `delay` dalam milidetik (agar kompatibel dengan pemakaian sebelumnya).
 * `amount` = porsi elemen yang harus terlihat sebelum animasi dipicu.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  y = 34,
  scale = 0.97,
  amount = 0.25,
  durasi = 0.9,
}) {
  const kurangiGerak = useReducedMotion()

  if (kurangiGerak) {
    const Datar = as
    return <Datar className={className}>{children}</Datar>
  }

  const Tag = motion[as] ?? motion.div

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration: durasi, delay: delay / 1000, ease: EASE }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </Tag>
  )
}
