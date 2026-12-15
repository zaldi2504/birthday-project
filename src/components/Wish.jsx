import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import useLocalStorage from '../hooks/useLocalStorage'
import { EASE } from '../lib/animasi'

const KUNCI = 'birthday.harapan.v1'
const MAKS = 300

export default function Wish() {
  const [daftar, setDaftar] = useLocalStorage(KUNCI, [])
  const [teks, setTeks] = useState('')
  const [toast, setToast] = useState(false)

  const simpan = (e) => {
    e.preventDefault()
    const isi = teks.trim()
    if (!isi) return

    setDaftar([
      { id: Date.now(), teks: isi.slice(0, MAKS), waktu: new Date().toISOString() },
      ...daftar,
    ])
    setTeks('')
    setToast(true)
    setTimeout(() => setToast(false), 3200)
  }

  const hapus = (id) => setDaftar(daftar.filter((h) => h.id !== id))

  const tanggal = (iso) =>
    new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))

  return (
    <section id="harapan" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Tulis harapan</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Kamu pengen <span className="italic text-gold-gradient">apa tahun ini? 🥺</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Tulis apa aja, besar atau kecil. Aku simpen di sini, dan aku baca tiap buka
            halaman ini 😌
          </p>
        </Reveal>

        <Reveal delay={100} className="mx-auto mt-12 max-w-2xl">
          <form onSubmit={simpan} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
            <label htmlFor="harapan" className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
              Buat anniversary kita
            </label>
            <textarea
              id="harapan"
              value={teks}
              onChange={(e) => setTeks(e.target.value.slice(0, MAKS))}
              rows={4}
              placeholder="Aku harap tahun ini kita..."
              className="mt-3 w-full resize-none rounded-2xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream placeholder:text-cream/25 focus:border-gold/50 focus:outline-none"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] text-cream/30">
                {teks.length}/{MAKS} karakter
              </span>
              <button type="submit" className="btn-gold" disabled={!teks.trim()}>
                Simpen harapannya
              </button>
            </div>
          </form>
        </Reveal>

        <div className="mx-auto mt-6 max-w-2xl">
          <AnimatePresence>
            {toast && (
              <motion.p
                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="rounded-2xl border border-gold/40 bg-gold/10 px-5 py-3 text-center text-sm text-gold"
                role="status"
              >
                Harapanmu udah kesimpen! ❤️
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="mx-auto mt-10 max-w-2xl space-y-3">
          <AnimatePresence initial={false}>
            {daftar.map((h) => (
              <motion.div
                key={h.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
              >
                <p className="text-sm leading-relaxed text-cream/80">“{h.teks}”</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-cream/30">
                    {tanggal(h.waktu)}
                  </span>
                  <button
                    type="button"
                    onClick={() => hapus(h.id)}
                    className="text-[10px] uppercase tracking-[0.2em] text-cream/25 transition-colors hover:text-rose"
                  >
                    hapus
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {daftar.length === 0 && (
            <p className="text-center font-hand text-xl text-cream/35">
              belum ada harapan nih. Tulis satu dong 🥺
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
