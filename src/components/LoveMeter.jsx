import { motion } from 'framer-motion'
import Reveal from './Reveal'
import useLocalStorage from '../hooks/useLocalStorage'

const KUNCI = 'birthday.lovemeter.v1'

function pesanUntuk(nilai) {
  if (nilai === 0) return '0%? Kamu pasti salah geser. Coba lagi ya ❤️'
  if (nilai >= 100) return '100% cinta! ❤️ Sempurna — tapi jangan berhenti di sini ya.'
  if (nilai >= 90) return `${nilai}% cinta! ❤️ Hampir penuh — sisanya buat masa depan kita.`
  if (nilai >= 70) return `${nilai}% cinta! ❤️ Aman. Aku masih tenang.`
  if (nilai >= 45) return `${nilai}%… lumayan, tapi aku masih mau yang lebih.`
  if (nilai >= 15) return `${nilai}%? Hmm, geser lagi — aku tidak percaya segitu doang.`
  return `${nilai}%? Kamu bercanda, kan? ❤️`
}

export default function LoveMeter() {
  const [nilai, setNilai] = useLocalStorage(KUNCI, 90)
  const angka = Number(nilai) || 0
  const jumlahHati = Math.max(0, Math.round(angka / 12))

  return (
    <section id="lovemeter" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Love meter</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Cintanya seberapa sih, <span className="italic text-gold-gradient">sayang? 🥰</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Geser slidenya. Aku udah siapin komentar buat tiap angka — termasuk kalau kamu
            sengaja bikin rendah 😏
          </p>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-12 max-w-xl">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-9 backdrop-blur-sm sm:px-10">
            {/* Hati yang terbang, jumlahnya ikut nilai */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              {Array.from({ length: jumlahHati }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: [0, 0.5, 0], y: -140 }}
                  transition={{
                    duration: 4 + (i % 5),
                    repeat: Infinity,
                    delay: i * 0.45,
                    ease: 'easeOut',
                  }}
                  className="absolute bottom-0 text-sm text-rose/50"
                  style={{ left: `${6 + i * 7}%` }}
                >
                  ♥
                </motion.span>
              ))}
            </div>

            <div className="relative text-center">
              <motion.div
                animate={{ scale: [1, 1 + angka / 260, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-rose/40 bg-rose/10 text-3xl"
                aria-hidden="true"
              >
                ❤️
              </motion.div>

              <p className="mt-5 font-serif text-[clamp(2.6rem,10vw,4rem)] leading-none text-gold-gradient">
                {angka}%
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cream/60">
                {pesanUntuk(angka)}
              </p>

              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={angka}
                onChange={(e) => setNilai(Number(e.target.value))}
                aria-label="Love meter"
                className="mt-8 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-gold"
                style={{
                  background: `linear-gradient(to right, #dcb26f ${angka}%, rgba(255,255,255,0.12) ${angka}%)`,
                }}
              />

              <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.2em] text-cream/30">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>

              <button
                type="button"
                onClick={() => setNilai(100)}
                className="btn-ghost mt-7"
              >
                Isi sampai penuh dong
              </button>

              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-cream/25">
                angka terakhir kesimpen di HP kamu
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
