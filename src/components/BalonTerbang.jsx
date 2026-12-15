import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Balon-balon yang terbang dari bawah ke atas di SELURUH halaman,
 * bukan cuma di header. Lapisan ini fixed di belakang konten, jadi
 * ke mana pun kamu scroll, selalu ada balon yang naik.
 */
const BALON = [
  { left: '2%', size: 74, durasi: 26, jeda: 0, geser: 90, paint: 'from-rose to-rose-deep/70', tipis: 0.55 },
  { left: '9%', size: 46, durasi: 19, jeda: 6, geser: 140, paint: 'from-gold to-gold-deep/70', tipis: 0.45 },
  { left: '17%', size: 96, durasi: 32, jeda: 12, geser: 60, paint: 'from-blush to-rose/60', tipis: 0.6 },
  { left: '26%', size: 58, durasi: 22, jeda: 2, geser: 120, paint: 'from-gold-deep to-rose-deep/70', tipis: 0.5 },
  { left: '35%', size: 84, durasi: 29, jeda: 16, geser: 80, paint: 'from-rose-deep to-ink-3', tipis: 0.65 },
  { left: '44%', size: 42, durasi: 17, jeda: 9, geser: 160, paint: 'from-gold to-rose/60', tipis: 0.4 },
  { left: '53%', size: 68, durasi: 24, jeda: 4, geser: 100, paint: 'from-rose to-gold-deep/60', tipis: 0.55 },
  { left: '62%', size: 104, durasi: 34, jeda: 20, geser: 55, paint: 'from-blush to-gold/60', tipis: 0.6 },
  { left: '71%', size: 50, durasi: 20, jeda: 13, geser: 130, paint: 'from-gold to-gold-deep/70', tipis: 0.45 },
  { left: '80%', size: 88, durasi: 27, jeda: 7, geser: 75, paint: 'from-rose-deep to-rose/70', tipis: 0.6 },
  { left: '88%', size: 44, durasi: 18, jeda: 18, geser: 150, paint: 'from-blush to-rose/60', tipis: 0.4 },
  { left: '95%', size: 72, durasi: 25, jeda: 11, geser: 95, paint: 'from-gold-deep to-rose-deep/70', tipis: 0.5 },
]

function Balon({ left, size, durasi, jeda, geser, paint, tipis }) {
  // Parallax ringan: tiap balon bergeser beda kecepatan saat halaman discroll.
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 3000], [0, -geser])

  return (
    <div
      className="absolute bottom-[-20vh] animate-float-up"
      style={{ left, animationDuration: `${durasi}s`, animationDelay: `${jeda}s` }}
    >
      <motion.div style={{ y, opacity: tipis }} className="animate-sway">
        <div
          className={`relative rounded-[50%] bg-gradient-to-b ${paint} shadow-soft`}
          style={{ width: size, height: size * 1.22 }}
        >
          <span
            className="absolute left-[22%] top-[16%] rotate-[22deg] rounded-full bg-white/55 blur-[1.5px]"
            style={{ width: size * 0.16, height: size * 0.26 }}
          />
        </div>
        <div className="mx-auto -mt-[3px] h-2 w-2 rotate-45 bg-white/25" />
        <div className="mx-auto h-28 w-px bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </div>
  )
}

export default function BalonTerbang() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden opacity-65"
      aria-hidden="true"
    >
      {BALON.map((b, i) => (
        <Balon key={i} {...b} />
      ))}
    </div>
  )
}
