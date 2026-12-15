import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import FlipCard from './FlipCard'
import { alasan, kejutan } from '../data/letter'
import { secretMessages } from '../data/secretMessages'

const WARNA = ['#dcb26f', '#e08a9e', '#f6cad4', '#b9556e', '#fbf1e6', '#b08a3c']

/**
 * Satu tangkai bunga yang dibuat dari div (tanpa gambar/emoji):
 * kelopak oval diputar mengelilingi putik emas.
 */
function Bunga({ warna = 'bg-rose', ukuran = 11 }) {
  return (
    <div className="relative" style={{ width: ukuran * 2.6, height: ukuran * 2.6 }}>
      {[0, 60, 120, 180, 240, 300].map((derajat) => (
        <span
          key={derajat}
          className={`absolute left-1/2 top-1/2 rounded-[50%] ${warna}`}
          style={{
            width: ukuran,
            height: ukuran * 1.3,
            marginLeft: -ukuran / 2,
            marginTop: -ukuran * 1.3,
            transformOrigin: `50% ${ukuran * 1.3}px`,
            transform: `rotate(${derajat}deg)`,
            opacity: 0.92,
          }}
        />
      ))}
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_8px_rgba(220,178,111,0.9)]" />
    </div>
  )
}

/**
 * Pop-up buket bunga: bucket-nya naik dari bawah, bunganya mekar,
 * plus ucapan selamat. Klik di mana saja (atau tombol tutup) untuk menutup.
 */
function BucketBunga({ onSelesai }) {
  const tangkai = [
    { tinggi: 58, warna: 'bg-rose', ukuran: 13, miring: -16 },
    { tinggi: 88, warna: 'bg-blush', ukuran: 11, miring: 10 },
    { tinggi: 70, warna: 'bg-gold', ukuran: 12, miring: -6 },
    { tinggi: 102, warna: 'bg-rose-deep', ukuran: 10, miring: 14 },
    { tinggi: 76, warna: 'bg-cream', ukuran: 11, miring: -10 },
    { tinggi: 62, warna: 'bg-rose', ukuran: 9, miring: 18 },
    { tinggi: 94, warna: 'bg-blush', ukuran: 10, miring: -14 },
  ]

  useEffect(() => {
    const waktu = setTimeout(onSelesai, 7000)
    return () => clearTimeout(waktu)
  }, [onSelesai])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onSelesai}
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/75 px-4 pb-10 backdrop-blur-sm sm:items-center sm:pb-0"
      role="dialog"
      aria-modal="true"
      aria-label="Buket bunga untukmu"
    >
      <motion.div
        initial={{ y: '45vh', scale: 0.75, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: '35vh', scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 130, damping: 16 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-md flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="text-center font-serif text-[clamp(1.5rem,5.5vw,2.1rem)] leading-tight text-gold-gradient"
        >
          Selamat ulang tahun, sayang! ❤️
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mb-5 mt-1 text-center font-hand text-lg text-blush/85"
        >
          — dari aku, yang masih sama kayak dulu —
        </motion.p>

        {/* Bunga mekar satu per satu */}
        <div className="flex items-end justify-center">
          {tangkai.map((t, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ delay: 0.18 + i * 0.07, type: 'spring', stiffness: 170, damping: 18 }}
              style={{ height: t.tinggi, transformOrigin: 'bottom' }}
              className="relative flex flex-col items-center justify-end"
            >
              <motion.div
                initial={{ scale: 0, rotate: t.miring * 2 }}
                animate={{ scale: 1, rotate: t.miring }}
                transition={{ delay: 0.4 + i * 0.08, type: 'spring', stiffness: 240, damping: 12 }}
                className="origin-bottom"
              >
                <Bunga warna={t.warna} ukuran={t.ukuran} />
              </motion.div>
              <span className="w-px flex-1 bg-gradient-to-t from-emerald-300/50 via-emerald-400/40 to-emerald-300/20" />
            </motion.div>
          ))}
        </div>

        {/* Bucket / ember anyaman */}
        <motion.div
          initial={{ y: 46, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 150, damping: 17 }}
          className="relative -mt-2 h-28 w-44 overflow-hidden"
          style={{ clipPath: 'polygon(6% 0, 94% 0, 78% 100%, 22% 100%)' }}
          aria-hidden="true"
        >
          <div className="h-full w-full bg-gradient-to-b from-gold via-gold-deep to-[#5f421b]" />
          <div className="absolute inset-0 flex flex-col justify-evenly">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-[2px] w-full bg-black/25" />
            ))}
          </div>
          <div className="absolute inset-x-0 top-0 h-2 bg-gold/80" />
        </motion.div>
        <div className="h-2 w-40 rounded-full bg-black/45 blur-md" aria-hidden="true" />

        <button
          type="button"
          onClick={onSelesai}
          className="mt-6 text-[10px] uppercase tracking-[0.28em] text-cream/45 transition-colors hover:text-gold"
        >
          tutup
        </button>
      </motion.div>
    </motion.div>
  )
}


/** Gambar satu hati kecil dengan path bezier (tanpa emoji, biar ringan). */
function gambarHati(ctx, ukuran) {
  const k = ukuran / 16
  ctx.beginPath()
  ctx.moveTo(0, 5 * k)
  ctx.bezierCurveTo(-9 * k, -2 * k, -5 * k, -10 * k, 0, -5 * k)
  ctx.bezierCurveTo(5 * k, -10 * k, 9 * k, -2 * k, 0, 5 * k)
  ctx.closePath()
  ctx.fill()
}

/** Ledakan konfeti sederhana di atas <canvas> (tanpa dependensi tambahan). */
function ledakanKonfeti(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = window.innerWidth
  const h = window.innerHeight
  canvas.width = w * dpr
  canvas.height = h * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const partikel = Array.from({ length: 220 }, (_, i) => {
    const dariKiri = i % 2 === 0
    const sudut = (-Math.PI / 2) + (Math.random() - 0.5) * 1.1
    const kecepatan = 9 + Math.random() * 15
    return {
      x: dariKiri ? w * 0.12 : w * 0.88,
      y: h + 20,
      vx: Math.cos(sudut) * kecepatan * (dariKiri ? 1 : -1) * 0.8,
      vy: Math.sin(sudut) * kecepatan,
      lebar: 5 + Math.random() * 8,
      tinggi: 8 + Math.random() * 10,
      rotasi: Math.random() * Math.PI,
      putar: (Math.random() - 0.5) * 0.3,
      warna: WARNA[i % WARNA.length],
      bulat: Math.random() > 0.75,
      hati: i % 4 === 0,
      kelopak: i % 3 === 0,
    }
  })

  const mulai = performance.now()
  let raf = 0

  const gambar = (waktu) => {
    const umur = waktu - mulai
    ctx.clearRect(0, 0, w, h)

    partikel.forEach((p) => {
      p.vy += 0.32
      p.vx *= 0.995
      p.x += p.vx
      p.y += p.vy
      p.rotasi += p.putar

      const sisa = Math.max(0, 1 - umur / 4200)
      ctx.save()
      ctx.globalAlpha = sisa
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotasi)
      ctx.fillStyle = p.warna
      if (p.hati) {
        gambarHati(ctx, p.lebar * 1.1)
      } else if (p.kelopak) {
        ctx.beginPath()
        ctx.ellipse(0, 0, p.lebar / 2, p.tinggi * 0.9, 0, 0, Math.PI * 2)
        ctx.fill()
      } else if (p.bulat) {
        ctx.beginPath()
        ctx.arc(0, 0, p.lebar / 2, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillRect(-p.lebar / 2, -p.tinggi / 2, p.lebar, p.tinggi)
      }
      ctx.restore()
    })

    if (umur < 4200) {
      raf = requestAnimationFrame(gambar)
    } else {
      ctx.clearRect(0, 0, w, h)
    }
  }

  raf = requestAnimationFrame(gambar)
  return () => cancelAnimationFrame(raf)
}

/** Kotak pesan rahasia: klik untuk membuka satu pesan acak. */
function KotakRahasia() {
  const [terbuka, setTerbuka] = useState(false)
  const [pesan, setPesan] = useState('')

  const buka = () => {
    const baru = secretMessages[Math.floor(Math.random() * secretMessages.length)]
    setPesan(baru === pesan ? secretMessages[(secretMessages.indexOf(baru) + 1) % secretMessages.length] : baru)
    setTerbuka(true)
  }

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={buka}
        className={`group w-full rounded-2xl border border-dashed px-6 py-6 text-center transition-all duration-500 ${
          terbuka
            ? 'border-rose/50 bg-rose/[0.07] shadow-[0_0_45px_-10px_rgba(224,138,158,0.6)]'
            : 'border-white/15 bg-white/[0.02] hover:border-gold/45'
        }`}
      >
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold/75">
          {terbuka ? 'pesan rahasia 👀' : 'kotak pesan rahasia (kepo? klik)'}
        </p>

        <AnimatePresence mode="wait">
          {terbuka ? (
            <motion.p
              key={pesan}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-4 max-w-xl font-hand text-[clamp(1.2rem,3.2vw,1.6rem)] leading-snug text-blush"
            >
              “{pesan}”
            </motion.p>
          ) : (
            <motion.p
              key="tertutup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm text-cream/45"
            >
              Ada beberapa hal yang belum pernah aku bilang. Klik aja kalau penasaran 👀
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-cream/25">
          {terbuka ? 'klik lagi kalau mau pesan lain' : 'cuma buat kamu 🤫'}
        </p>
      </button>
    </div>
  )
}

export default function Surprise() {
  const canvasRef = useRef(null)
  const bersihkanRef = useRef(() => {})
  const [terbuka, setTerbuka] = useState(false)
  const [bungaKe, setBungaKe] = useState(0)
  const [indeksAlasan, setIndeksAlasan] = useState(() =>
    Math.floor(Math.random() * alasan.length),
  )

  useEffect(() => () => bersihkanRef.current(), [])

  const selesaiBuket = useCallback(() => setBungaKe(0), [])

  const buka = useCallback(() => {
    bersihkanRef.current()
    if (canvasRef.current) {
      bersihkanRef.current = ledakanKonfeti(canvasRef.current)
    }
    setTerbuka(true)
    setBungaKe((n) => n + 1)
    setIndeksAlasan(Math.floor(Math.random() * alasan.length))
  }, [])

  const alasanLain = () => {
    setIndeksAlasan((kini) => {
      if (alasan.length < 2) return kini
      let baru = kini
      while (baru === kini) baru = Math.floor(Math.random() * alasan.length)
      return baru
    })
  }

  return (
    <section id="kejutan" className="relative py-24 sm:py-28">
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[60]"
        style={{ width: '100vw', height: '100vh' }}
        aria-hidden="true"
      />

      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-label">Satu hal lagi...</p>
          <h2 className="mt-4 font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Klik ini, ada <span className="italic text-gold-gradient">kejutan buat kamu! 🎁</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/55">
            Udah aku siapin dari lama. Kamu tinggal pencet satu tombol, terus biarin
            deh 😌
          </p>

            <button
              type="button"
              onClick={buka}
              className="group relative mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold via-rose to-gold-deep px-9 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-ink shadow-glow transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_60px_-6px_rgba(220,178,111,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
            >
              <span className="text-lg transition-transform duration-300 group-hover:-rotate-12">🎁</span>
              {terbuka ? 'Pencet lagi 🎁' : 'Pencet, ada kejutan 🎁'}
            </button>

          <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-cream/30">
            {terbuka ? 'kejutannya udah kebuka 🎉' : 'jangan bilang siapa-siapa dulu ya 🤫'}
          </p>
        </Reveal>

        {/* Isi kejutan */}
        <div
          className={`mx-auto mt-14 max-w-3xl transition-all duration-700 ${
            terbuka ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
          }`}
          aria-live="polite"
        >
          {terbuka && (
            <>
              <div className="card-glass text-center">
                <h3 className="font-serif text-2xl text-cream">{kejutan.judul}</h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream/60">
                  {kejutan.pesan}
                </p>

                <div className="mt-7 rounded-2xl border border-gold/25 bg-gold/[0.06] px-6 py-7">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                    Alasan ke-{indeksAlasan + 1} dari {alasan.length}
                  </p>
                  <p className="mt-3 font-hand text-[clamp(1.4rem,3.6vw,2rem)] leading-snug text-blush">
                    “{alasan[indeksAlasan]}”
                  </p>
                  <button
                    type="button"
                    onClick={alasanLain}
                    className="mt-5 text-xs uppercase tracking-[0.22em] text-cream/50 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold"
                  >
                    Kasih satu alasan lagi dong
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {kejutan.kupon.map((k, i) => (
                  <div
                    key={k.judul}
                    className="group relative overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-5 py-5 transition-colors duration-300 hover:border-gold/45"
                    style={{ animation: `fade-up 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 90}ms both` }}
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-serif text-lg text-gold/70">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-cream">{k.judul}</p>
                        <p className="mt-1 text-xs leading-relaxed text-cream/45">{k.detail}</p>
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-gold/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                ))}
              </div>

              <p className="mt-6 text-center text-[11px] leading-relaxed text-cream/30">
                Kuponnya nggak ada expired-nya. Tunjukin kapan aja, aku siap nebus 😌
              </p>
            </>
          )}
        </div>

        {/* Kartu ucapan interaktif */}
        <div className="mx-auto mt-16 max-w-3xl">
          <FlipCard />
        </div>

        {/* Pesan rahasia selalu tersedia, tidak perlu buka kejutan dulu */}
        <div className="mx-auto mt-6 max-w-3xl">
          <KotakRahasia />
        </div>

        {/* Pop-up buket bunga */}
        <AnimatePresence>
          {bungaKe > 0 && <BucketBunga key={bungaKe} onSelesai={selesaiBuket} />}
        </AnimatePresence>
      </div>
    </section>
  )
}
