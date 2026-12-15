import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { photos } from '../data/photos'
import { EASE } from '../lib/animasi'

/**
 * Kartu foto: muncul dengan zoom-in + stagger, lalu fotonya
 * bergeser pelan (pan) mengikuti scroll seperti galeri film.
 */
function BingkaiFoto({ foto, urutan, onOpen }) {
  const [gagal, setGagal] = useState(false)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 44, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay: (urutan % 4) * 0.08, ease: EASE }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition-colors duration-500 hover:border-gold/45 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {gagal ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-rose/25 via-ink-3 to-gold/20 px-4 text-center">
            <span className="text-2xl opacity-70">📷</span>
            <span className="text-[11px] leading-snug text-cream/55">
              Fotonya belum ada
              <br />
              <span className="text-cream/35">public/images/</span>
            </span>
          </div>
        ) : (
          <motion.img
            src={foto.src}
            alt={foto.alt}
            loading="lazy"
            onError={() => setGagal(true)}
            style={{ y, scale: 1.14 }}
            className="h-full w-full object-cover will-change-transform"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold/85">{foto.date}</p>
          <p className="mt-1 font-serif text-base text-cream">{foto.caption}</p>
        </div>
      </div>
    </motion.button>
  )
}

export default function Gallery() {
  const [aktif, setAktif] = useState(null)
  const terbuka = aktif !== null

  const tutup = useCallback(() => setAktif(null), [])
  const geser = useCallback((arah) => {
    setAktif((kini) => {
      if (kini === null) return kini
      return (kini + arah + photos.length) % photos.length
    })
  }, [])

  useEffect(() => {
    if (!terbuka) return

    const onKey = (e) => {
      if (e.key === 'Escape') tutup()
      if (e.key === 'ArrowRight') geser(1)
      if (e.key === 'ArrowLeft') geser(-1)
    }

    document.addEventListener('keydown', onKey)
    const sebelum = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = sebelum
    }
  }, [terbuka, tutup, geser])

  const fotoAktif = terbuka ? photos[aktif] : null

  return (
    <section id="galeri" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Foto kita</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Foto-foto kita yang <span className="italic text-gold-gradient">bikin senyum 😊</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Beberapa foto yang aku simpen bukan karena bagus, tapi karena bikin senyum
            sendiri tiap lihat. Klik aja kalau mau lihat gede 😌
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((foto, i) => (
            <BingkaiFoto
              key={foto.src}
              foto={foto}
              urutan={i}
              onOpen={() => setAktif(i)}
            />
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 text-center text-xs text-cream/35">
            {photos.length} foto, dan bakal nambah terus 📸
          </p>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {terbuka && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${fotoAktif.caption} — foto ${aktif + 1} dari ${photos.length}`}
            onClick={tutup}
          >
            <button
              type="button"
              onClick={tutup}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold/60 hover:text-gold"
              aria-label="Tutup"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                geser(-1)
              }}
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold/60 hover:text-gold sm:left-6"
              aria-label="Foto sebelumnya"
            >
              ‹
            </button>

            <motion.figure
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-ink-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex max-h-[66vh] items-center justify-center overflow-hidden bg-black/40">
                <img
                  src={fotoAktif.src}
                  alt={fotoAktif.alt}
                  className="max-h-[66vh] w-auto max-w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.insertAdjacentHTML(
                      'afterbegin',
                      '<div class="flex h-56 w-full items-center justify-center text-sm text-cream/40">Fotonya belum ada di public/images/</div>',
                    )
                  }}
                />
              </div>
              <figcaption className="space-y-2 px-6 py-5">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                  {fotoAktif.date} · {aktif + 1}/{photos.length}
                </p>
                <h3 className="font-serif text-lg text-cream">{fotoAktif.caption}</h3>
                <p className="text-sm leading-relaxed text-cream/60">{fotoAktif.note}</p>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                geser(1)
              }}
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold/60 hover:text-gold sm:right-6"
              aria-label="Foto berikutnya"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
