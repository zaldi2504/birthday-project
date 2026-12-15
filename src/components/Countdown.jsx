import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import LedakanHati from './LedakanHati'
import { config, getLamaBersama, getWaktuAcara } from '../data/config'
import { EASE } from '../lib/animasi'

const SATU_HARI = 86_400_000

function hitungSisa(target, sekarang) {
  const aman = Math.max(target.getTime() - sekarang, 0)
  return {
    hari: Math.floor(aman / SATU_HARI),
    jam: Math.floor((aman % SATU_HARI) / 3_600_000),
    menit: Math.floor((aman % 3_600_000) / 60_000),
    detik: Math.floor((aman % 60_000) / 1000),
    lewat: target.getTime() - sekarang <= 0,
  }
}

const KOTAK = [
  { key: 'hari', label: 'Hari lagi' },
  { key: 'jam', label: 'Jam' },
  { key: 'menit', label: 'Menit' },
  { key: 'detik', label: 'Detik' },
]

/**
 * Angka yang "bergulir" saat nilainya berubah:
 * angka lama jatuh ke bawah, angka baru masuk dari atas.
 */
function Angka({ nilai }) {
  return (
    <div
      className="relative h-[1.4em] w-full overflow-hidden text-lg leading-none sm:text-xl md:text-2xl"
      aria-hidden="true"
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={nilai}
          initial={{ y: '110%', opacity: 0, rotateX: -70 }}
          animate={{ y: '0%', opacity: 1, rotateX: 0 }}
          exit={{ y: '-110%', opacity: 0, rotateX: 70 }}
          transition={{ duration: 0.34, ease: EASE }}
          className="absolute inset-0 flex items-center justify-center font-serif tabular-nums"
        >
          {nilai}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function KartuAcara({ urutan, acara, target, sekarang, arah }) {
  const sisa = hitungSisa(target, sekarang)
  const samaHari = new Date(sekarang).toDateString() === target.toDateString()
  const [picu, setPicu] = useState(0)

  // Begitu waktunya tiba (semua nol), rayakan sekali.
  useEffect(() => {
    if (sisa.lewat) setPicu((n) => n + 1)
  }, [sisa.lewat])

  const tanggalPanjang = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(target)

  return (
    <motion.div
      initial={{ opacity: 0, y: 46, rotateY: arah * 16 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay: urutan * 0.12, ease: EASE }}
      whileHover={{ y: -4 }}
      style={{ transformPerspective: 1100 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2/75 p-6 shadow-soft backdrop-blur-md transition-colors duration-300 hover:border-gold/40 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-gold/10 blur-3xl" />

      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold/80">
            {String(urutan).padStart(2, '0')} · {acara.judul}
          </p>
          <h3 className="mt-2 font-serif text-xl text-cream sm:text-2xl">{acara.subjudul}</h3>
        </div>
        {(samaHari || sisa.lewat) && (
          <span className="shrink-0 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
            {sisa.lewat ? 'udah lewat' : 'hari ini'}
          </span>
        )}
      </div>

      <p className="mt-3 text-xs text-cream/45">
        {tanggalPanjang} · jam {acara.jamCasual ?? acara.jam}
      </p>

      {sisa.lewat ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/[0.16] via-rose/[0.10] to-transparent px-4 py-8 text-center">
          <LedakanHati picu={picu} jumlah={80} />
          <motion.p
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 190, damping: 13 }}
            className="font-serif text-[clamp(1.5rem,5vw,2rem)] leading-tight text-gold-gradient"
          >
            {urutan === 1 ? 'Selamat ulang tahun, sayang! ❤️' : 'Happy anniversary, kita! 🥳'}
          </motion.p>
          <p className="mt-3 font-hand text-xl text-blush/90">
            — dan ini selalu worth dirayain 🥳 —
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-4 gap-2">
          {KOTAK.map(({ key, label }) => (
            <div key={key} className="min-w-0 rounded-xl border border-white/10 bg-ink/40 px-0.5 py-3 text-center sm:px-1">
              <Angka nilai={String(sisa[key]).padStart(2, '0')} />
              <div className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-cream/40">
                {label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2 text-[11px]">
        <span className="rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-cream/85 backdrop-blur-sm">
          👗 {acara.dresscode}
        </span>
        <span className="rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-cream/85 backdrop-blur-sm">
          📍 {acara.lokasi}
        </span>
      </div>
    </motion.div>
  )
}

export default function Countdown() {
  const ref = useRef(null)
  const [sekarang, setSekarang] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setSekarang(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  /* Panel sedikit "berputar" mengikuti scroll — memberi rasa kedalaman */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [7, 0, -5])

  const daftar = useMemo(
    () =>
      ['birthday', 'anniversary'].map((key, i) => ({
        id: key,
        urutan: i + 1,
        arah: i === 0 ? 1 : -1,
        acara: config.acara[key],
        target: getWaktuAcara(config.acara[key]),
      })),
    [],
  )

  const lama = getLamaBersama()

  return (
    <section ref={ref} id="hitung-mundur" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Menuju hari spesial kita...</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Tinggal hitung{' '}
            <span className="italic text-gold-gradient">hari aja, sabar ya 😌</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/55">
            Dua tanggal buat kita. Detiknya jalan terus, dan aku masih nggak sabar
            kayak anak kecil 😅
          </p>
        </Reveal>

        <motion.div
          style={{ rotateX, transformPerspective: 1400 }}
          className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2"
        >
          {daftar.map((item) => (
            <KartuAcara key={item.id} {...item} sekarang={sekarang} />
          ))}
        </motion.div>

        <Reveal delay={220}>
          <p className="mt-8 text-center font-hand text-2xl text-blush/85">
            — udah {lama.tahun} tahun, dan aku masih nggak sabar kayak hari pertama 😅 —
          </p>
        </Reveal>
      </div>
    </section>
  )
}
