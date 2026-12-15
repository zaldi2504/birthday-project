import { Fragment, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import LedakanHati from './LedakanHati'
import { config, getStatusUlangTahun } from '../data/config'
import { potongKata, varianKata, varianWadah } from '../lib/animasi'

const HATI = [
  { left: '8%', delay: 0, size: 18 },
  { left: '27%', delay: 3, size: 12 },
  { left: '46%', delay: 6, size: 22 },
  { left: '63%', delay: 1.5, size: 14 },
  { left: '81%', delay: 8, size: 20 },
  { left: '94%', delay: 4.5, size: 11 },
]

const BINTANG = Array.from({ length: 42 }, (_, i) => ({
  top: `${(i * 37) % 96}%`,
  left: `${(i * 61) % 98}%`,
  size: i % 5 === 0 ? 3 : 2,
  delay: (i % 9) * 0.6,
}))

/** Teks yang muncul kata per kata. */
function KataBergiliran({ teks, className = '' }) {
  const kata = potongKata(teks)

  return (
    <span className={className}>
      {kata.map((k, i) => (
        <Fragment key={`${k}-${i}`}>
          <motion.span variants={varianKata} className="inline-block will-change-transform">
            {k}
          </motion.span>
          {i < kata.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const kurangiGerak = useReducedMotion()
  const timerSayang = useRef(null)
  const [picuHati, setPicuHati] = useState(0)
  const [pesanSayang, setPesanSayang] = useState(false)

  const ucapkanSayang = () => {
    setPicuHati((n) => n + 1)
    setPesanSayang(true)
    if (timerSayang.current) clearTimeout(timerSayang.current)
    timerSayang.current = setTimeout(() => setPesanSayang(false), 4200)
  }

  const { tanggalFormatted, usia, sedangPerayaan, hariKe } = useMemo(() => {
    const status = getStatusUlangTahun()
    return {
      tanggalFormatted: new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
      }).format(status.target),
      usia: status.usia,
      sedangPerayaan: status.sedangPerayaan,
      hariKe: status.hariKe,
    }
  }, [])

  /* Parallax scroll — tiap lapisan punya kecepatan sendiri */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const yBintang = useTransform(scrollYProgress, [0, 1], [0, 120])
  const yHati = useTransform(scrollYProgress, [0, 1], [0, -150])
  const yTeks = useTransform(scrollYProgress, [0, 1], [0, 150])
  const oTeks = useTransform(scrollYProgress, [0, 0.72], [1, 0])
  const skalaTeks = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const skalaGlow = useTransform(scrollYProgress, [0, 1], [1, 1.45])

  /* Parallax mouse — elemen terasa "hidup" mengikuti kursor */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.4 })

  const xTeks = useTransform(sx, [-1, 1], [-8, 8])
  const yTeksMouse = useTransform(sy, [-1, 1], [-8, 8])

  const geserMouse = (e) => {
    if (kurangiGerak) return
    const kotak = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - kotak.left) / kotak.width - 0.5) * 2)
    my.set(((e.clientY - kotak.top) / kotak.height - 0.5) * 2)
  }

  const cerita = sedangPerayaan
    ? hariKe === 0
      ? 'Hari ini hari kamu. Aku nggak punya kado yang bisa dibungkus rapi, jadi aku bikin halaman ini — pelan-pelan, satu perasaan demi satu perasaan 🥺'
      : `Harimu ${hariKe} hari lalu, dan aku belum selesai ngerayain. Halaman ini nggak ada expired-nya — sama kayak rasanya sayang sama kamu 😌`
    : 'Aku siapin halaman kecil ini dari jauh-jauh hari, biar pas harinya tiba kamu tahu: ada satu orang yang ngitung hari buat kamu 🥺'

  return (
    <section
      ref={ref}
      id="pembuka"
      onMouseMove={geserMouse}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      <LedakanHati picu={picuHati} jumlah={110} />
      {/* Lapisan 1: cahaya lembut (paling belakang) */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <motion.div
          style={{ scale: skalaGlow }}
          className="h-[60vh] w-[60vh] rounded-full bg-rose/20 blur-[110px] animate-pulse-glow"
        />
      </div>

      {/* Lapisan 2: bintang — bergerak paling lambat ke bawah */}
      <motion.div
        style={{ y: yBintang }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {BINTANG.map((b, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-cream animate-twinkle"
            style={{
              top: b.top,
              left: b.left,
              width: b.size,
              height: b.size,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </motion.div>

      {/* Lapisan 4: hati */}
      <motion.div
        style={{ y: yHati }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {HATI.map((h, i) => (
          <span
            key={i}
            className="absolute bottom-0 text-rose/70 animate-heart-drift"
            style={{ left: h.left, fontSize: h.size, animationDelay: `${h.delay}s` }}
          >
            ♥
          </span>
        ))}
      </motion.div>

      {/* Konten */}
      <motion.div
        style={{ y: yTeks, opacity: oTeks, scale: skalaTeks, x: xTeks }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] font-semibold uppercase tracking-[0.45em] text-gold/85"
        >
          Hei sayang, aku bikin sesuatu buat kamu ❤️
        </motion.p>

        <motion.h1
          variants={varianWadah(0.12, 0.15)}
          initial="hidden"
          animate="tampil"
          style={{ perspective: 900 }}
          className="mt-7 font-serif text-[clamp(2.6rem,8vw,5.6rem)] leading-[1.03]"
        >
          <motion.span variants={varianKata} className="block will-change-transform text-cream/90">
            Selamat
          </motion.span>
          <motion.span
            variants={varianKata}
            className="block italic text-gold-gradient will-change-transform"
          >
            Ulang Tahun
          </motion.span>
        </motion.h1>

        <motion.p
          variants={varianWadah(0.1, 0.45)}
          initial="hidden"
          animate="tampil"
          style={{ perspective: 900 }}
          className="mt-6 font-hand text-[clamp(2rem,5vw,3.2rem)] text-blush"
        >
          <KataBergiliran teks={config.panggilan} />
        </motion.p>

        {/* Paragraf: muncul kata per kata (stagger) */}
        <motion.p
          variants={varianWadah(0.014, 0.6)}
          initial="hidden"
          animate="tampil"
          style={{ perspective: 900, y: yTeksMouse }}
          className="mx-auto mt-6 max-w-xl text-balance text-sm leading-relaxed text-cream/65 sm:text-base"
        >
          <KataBergiliran teks={cerita} />
        </motion.p>

        <motion.div
          variants={varianWadah(0.1, 0.95)}
          initial="hidden"
          animate="tampil"
          className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <motion.a
            variants={varianKata}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#undangan"
            className="btn-gold w-full sm:w-auto"
          >
            Ada kejutan buat kamu 🎁
          </motion.a>
          <motion.a
            variants={varianKata}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#surat"
            className="btn-ghost w-full sm:w-auto"
          >
            Baca surat dari aku
          </motion.a>
          <motion.button
            type="button"
            variants={varianKata}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={ucapkanSayang}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose/50 bg-rose/10 px-7 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-blush transition-colors hover:border-rose hover:text-cream sm:w-auto"
          >
            Aku Sayang Kamu
            <motion.span
              animate={{ scale: [1, 1.22, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              ❤️
            </motion.span>
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {pesanSayang && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-6 inline-flex items-center gap-2 rounded-2xl border border-gold/45 bg-gold/10 px-6 py-3 text-sm text-gold shadow-glow"
              role="status"
            >
              Aku juga sayang kamu! ❤️
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-xs tracking-wide text-cream/55 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          {sedangPerayaan
            ? `Udah ${usia} tahun${hariKe > 0 ? ` · ${hariKe} hari lalu` : ' hari ini'}`
            : `Menuju ${usia} tahun`}
        </motion.div>
      </motion.div>

      <motion.a
        href="#hitung-mundur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 animate-bounce-slow text-cream/45 transition-colors hover:text-gold"
        aria-label="Gulir ke bawah"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 4v15M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.a>
    </section>
  )
}
