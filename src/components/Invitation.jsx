import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { config, getWaktuAcara } from '../data/config'

const IKON = {
  tanggal: (
    <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
  ),
  jam: <path d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />,
  dresscode: <path d="M8 3l4 3 4-3 3 4-2 2v10H7V9L5 7l3-4z" />,
  lokasi: (
    <>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
}

/** Pesan yang muncul saat kartu dibalik. */
const PESAN_BALIK = {
  birthday:
    'Yang aku inget dari ultahmu bukan bunganya, tapi kamu yang peluk duluan. Kalau boleh ngulang satu momen, mungkin itu 🥺',
  anniversary:
    '4 tahun bukan angka gede. Yang gede itu: kamu masih di sini, dan aku masih milih kamu tiap hari. Makasih ya udah bertahan ❤️',
}

function Baris({ ikon, label, nilai }) {
  return (
    <div className="flex items-start gap-3 border-t border-white/[0.07] py-3 first:border-t-0">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {IKON[ikon]}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-cream/35">
          {label}
        </p>
        <p className="mt-0.5 text-sm leading-snug text-cream/85">{nilai}</p>
      </div>
    </div>
  )
}

/** Kartu undangan yang bisa dibalik (klik / Enter / Spasi). */
function KartuUndangan({ urutan, acara }) {
  const [balik, setBalik] = useState(false)
  const waktu = getWaktuAcara(acara)
  const pesan = PESAN_BALIK[urutan === 1 ? 'birthday' : 'anniversary']

  const tanggal = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(waktu)

  const toggle = () => setBalik((b) => !b)
  const lewatKeyboard = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div className="h-full [perspective:1400px]">
      <div
        className={`relative h-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${
          balik ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* Sisi depan */}
        <div
          role="button"
          tabIndex={0}
          onClick={toggle}
          onKeyDown={lewatKeyboard}
          aria-label={`Buka pesan di balik undangan ${acara.judul}`}
          className="relative h-full cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-ink-2/75 shadow-soft backdrop-blur-md transition-colors duration-300 hover:border-gold/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 [backface-visibility:hidden]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

          <div className="relative px-6 pb-7 pt-7 sm:px-8 sm:pt-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold/80">
                  Date {String(urutan).padStart(2, '0')}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-cream sm:text-3xl">{acara.judul}</h3>
                <p className="mt-1 font-hand text-xl text-blush/85">{acara.subjudul}</p>
              </div>
              <span className="font-serif text-4xl leading-none text-gold/25 sm:text-5xl">
                {String(urutan).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-6">
              <Baris ikon="tanggal" label="Tanggalnya" nilai={tanggal} />
              <Baris ikon="jam" label="Kita ketemu" nilai={`Jam ${acara.jamCasual ?? acara.jam}, jangan telat ya!`} />
              <Baris ikon="dresscode" label="Outfit" nilai={acara.dresscode} />
              <Baris ikon="lokasi" label="Lokasinya" nilai={acara.lokasi} />
            </div>

            <p className="mt-5 border-l-2 border-gold/40 pl-3 font-hand text-lg leading-snug text-blush/85">
              {acara.catatan}
            </p>

            <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-gold/60">
              kepo? ketuk kartunya dong 👀
            </p>
          </div>
        </div>

        {/* Sisi belakang */}
        <div
          role="button"
          tabIndex={0}
          onClick={toggle}
          onKeyDown={lewatKeyboard}
          aria-label={`Tutup pesan ${acara.judul}`}
          className="absolute inset-0 flex cursor-pointer flex-col justify-between rounded-3xl border border-gold/35 bg-gradient-to-br from-gold/[0.16] via-rose/[0.10] to-ink-2 px-6 py-7 shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)] sm:px-8 sm:py-9"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-gold/85">
              Psst, ini isinya 👀
            </p>
            <p className="mt-4 font-hand text-[clamp(1.35rem,3.6vw,1.75rem)] leading-snug text-cream/95">
              “{pesan}”
            </p>
          </div>

          <div className="flex items-end justify-between">
            <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40">
              {acara.jam} · {acara.lokasi}
            </p>
            <span className="text-lg text-gold/70">❤</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Kartu undangan dengan efek 3D: masuk sambil membalik (flip)
 * dan miring mengikuti scroll — seperti kartu yang diangkat dari meja.
 */
function TiltCard({ arah = 1, children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })
  const rotateY = useTransform(scrollYProgress, [0, 1], [arah * 22, 0])
  const rotateX = useTransform(scrollYProgress, [0, 1], [8, 0])
  const skala = useTransform(scrollYProgress, [0, 1], [0.92, 1])

  return (
    <motion.div
      ref={ref}
      style={{ rotateY, rotateX, scale: skala, transformPerspective: 1400 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export default function Invitation() {
  const daftar = [
    { urutan: 1, acara: config.acara.birthday },
    { urutan: 2, acara: config.acara.anniversary },
  ]

  return (
    <section id="undangan" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[40vh] w-[40vh] -translate-x-1/2 rounded-full bg-rose/10 blur-[100px]" />

      <div className="container-page relative">
        <Reveal className="text-center">
          <p className="section-label">Date kita</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Date kita nanti,{' '}
            <span className="italic text-gold-gradient">jangan lupa ya!</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/55">
            Aku udah siapin dua hari buat kita: satu buat ngerayain harimu, satu buat
            ngerayain kita. Catet tanggalnya ya — dan jangan lupa balik kartunya 😌
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {daftar.map((item, i) => (
            <Reveal key={item.acara.judul} delay={i * 120}>
              <TiltCard arah={i === 0 ? 1 : -1}>
                <KartuUndangan {...item} />
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mx-auto mt-10 max-w-2xl text-center">
            <div className="hairline mx-auto mb-6 max-w-[10rem]" />
            <p className="text-xs leading-relaxed text-cream/45">
              Make up yang cantik ya gak sabar buat dua hari itu😏
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-cream/25">
              bikinnya sambil mikirin kamu, serius
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
