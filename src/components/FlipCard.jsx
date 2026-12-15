import { useState } from 'react'
import { motion } from 'framer-motion'
import useLocalStorage from '../hooks/useLocalStorage'
import { config } from '../data/config'

/**
 * Kartu ucapan interaktif: sisi depan berisi "sampul",
 * sisi belakang pesan romantis. Klik / Enter / Spasi untuk membalik.
 */
export default function FlipCard() {
  const [balik, setBalik] = useState(false)
  const [riwayat, setRiwayat] = useLocalStorage('birthday.kartu.v1', { dibuka: 0 })

  const toggle = () => {
    setBalik((b) => {
      const berikut = !b
      if (berikut) {
        setRiwayat({ dibuka: (riwayat?.dibuka ?? 0) + 1, waktu: new Date().toISOString() })
      }
      return berikut
    })
  }

  const lewatKeyboard = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div className="text-center">
      <p className="section-label">Kartu buat kamu</p>
      <p className="mx-auto mt-3 max-w-md text-sm text-cream/50">
        Satu kartu, ditulis sambil mikirin kamu. Klik buat buka ya 🙂
      </p>

      <div className="mx-auto mt-7 w-full max-w-sm [perspective:1400px]">
        <div
          className={`relative aspect-[4/5] w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${
            balik ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* Sampul */}
          <div
            role="button"
            tabIndex={0}
            onClick={toggle}
            onKeyDown={lewatKeyboard}
            aria-label="Buka kartu ucapan"
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-ink-2 via-ink-3 to-ink px-8 text-center shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 [backface-visibility:hidden]"
          >
            <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_50%_20%,rgba(224,138,158,0.35),transparent_60%)]" />
            <span className="relative text-[10px] font-semibold uppercase tracking-[0.35em] text-gold/80">
              buat {config.panggilan}
            </span>
            <p className="relative mt-5 font-hand text-[clamp(2rem,7vw,2.6rem)] leading-tight text-blush">
              Sebuah kartu kecil
            </p>
            <p className="relative mt-1 font-serif text-lg text-cream/80">
              dari {config.namaKamu}
            </p>
            <div className="relative my-6 h-px w-16 bg-gold/40" />
            <p className="relative text-[10px] uppercase tracking-[0.28em] text-cream/35">
              klik buat buka
            </p>
            <span className="relative mt-4 text-xl">💌</span>
          </div>

          {/* Isi */}
          <div
            role="button"
            tabIndex={0}
            onClick={toggle}
            onKeyDown={lewatKeyboard}
            aria-label="Tutup kartu ucapan"
            className="absolute inset-0 flex cursor-pointer flex-col justify-between rounded-3xl border border-gold/45 bg-[#fbf1e6] px-7 py-8 text-left shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,rgba(58,37,48,0.08)_32px)]" />

            <div className="relative">
              <p className="font-hand text-2xl text-rose-deep">Aku sayang kamu! ❤️</p>
              <p className="mt-4 text-[13px] leading-relaxed text-[#3a2530]/90">
                Kalau suatu hari kamu lupa seberapa besar aku menghargai kamu, buka lagi kartu
                ini. Aku tidak akan berubah pikiran — aku cuma akan menulis ulang pesan yang
                sama, dengan tinta yang lebih tebal.
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#3a2530]/80">
                Terima kasih sudah bertahan, sudah sabar, dan sudah memilih aku bahkan sebelum
                kamu yakin.
              </p>
            </div>

            <div className="relative">
              <p className="text-[11px] italic text-[#3a2530]/55">Yang masih sama,</p>
              <p className="font-hand text-2xl text-rose-deep">{config.namaKamu}</p>
              {riwayat?.dibuka > 0 && (
                <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-[#3a2530]/40">
                  udah kamu buka {riwayat.dibuka}×
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={toggle}
        whileTap={{ scale: 0.96 }}
        className="btn-ghost mt-6"
      >
        {balik ? 'Tutup kartu' : 'Buka kartu'}
      </motion.button>
    </div>
  )
}
