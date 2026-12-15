import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import useLocalStorage from '../hooks/useLocalStorage'
import { EASE } from '../lib/animasi'

const KUNCI = 'birthday.wishdate.v1'

/** Ide date yang bisa langsung diklik. */
const IDE = [
  'Nonton bioskop',
  'Makan malam romantis',
  'Jalan-jalan ke pantai',
  'Karaoke berdua',
  'Masak bareng di rumah',
  'Sunset hunting',
  'Piknik di taman',
  'Foto booth keliling kota',
]

/** Pindahkan data wish list lama (kalau ada) ke format wish list date. */
function muatAwal() {
  if (typeof window === 'undefined') return []
  try {
    const baru = JSON.parse(window.localStorage.getItem(KUNCI))
    if (Array.isArray(baru)) return baru

    const lama = JSON.parse(window.localStorage.getItem('birthday.wishlist.v1'))
    if (Array.isArray(lama)) {
      return lama.map((w) => ({
        id: w.id ?? Date.now() + Math.random(),
        teks: w.teks,
        tanggal: '',
        selesai: Boolean(w.selesai),
      }))
    }
  } catch {
    /* abaikan */
  }
  return []
}

export default function WishList() {
  const [daftar, setDaftar] = useLocalStorage(KUNCI, muatAwal())
  const [teks, setTeks] = useState('')
  const [tanggal, setTanggal] = useState('')

  const tambah = (isi, waktu = '') => {
    const bersih = String(isi).trim()
    if (!bersih) return
    const sudahAda = daftar.some((d) => d.teks.toLowerCase() === bersih.toLowerCase())
    if (sudahAda) {
      setTeks('')
      return
    }
    setDaftar([
      { id: Date.now(), teks: bersih, tanggal: waktu, selesai: false, waktu: new Date().toISOString() },
      ...daftar,
    ])
    setTeks('')
    setTanggal('')
  }

  const kirim = (e) => {
    e.preventDefault()
    tambah(teks, tanggal)
  }

  const toggle = (id) =>
    setDaftar(daftar.map((d) => (d.id === id ? { ...d, selesai: !d.selesai } : d)))

  const hapus = (id) => setDaftar(daftar.filter((d) => d.id !== id))

  const sisa = daftar.filter((d) => !d.selesai).length

  const formatTanggal = (iso) =>
    iso
      ? new Intl.DateTimeFormat('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }).format(new Date(`${iso}T00:00:00`))
      : null

  return (
    <section id="wishlist" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Date kita</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Date yang pengen kita <span className="italic text-gold-gradient">lakuin bareng 💛</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Ini bukan daftar barang ya — daftar waktu. Pilih yang udah ada, atau tulis ide
            kita sendiri. Nanti kita centang satu-satu 😌
          </p>
        </Reveal>

        <Reveal delay={100} className="mx-auto mt-10 max-w-2xl">
          <div className="flex flex-wrap justify-center gap-2">
            {IDE.map((ide) => {
              const sudah = daftar.some((d) => d.teks.toLowerCase() === ide.toLowerCase())
              return (
                <button
                  key={ide}
                  type="button"
                  onClick={() => tambah(ide)}
                  disabled={sudah}
                  className={`rounded-full border px-4 py-2 text-[11px] tracking-wide transition-colors duration-300 ${
                    sudah
                      ? 'border-gold/50 bg-gold/15 text-gold'
                      : 'border-white/15 text-cream/60 hover:border-gold/50 hover:text-gold'
                  }`}
                >
                  {sudah ? '✓ ' : '+ '}
                  {ide}
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={160} className="mx-auto mt-8 max-w-2xl">
          <form
            onSubmit={kirim}
            className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:flex-row sm:items-center"
          >
            <input
              type="text"
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              placeholder="Mau date apa lagi? Tulis di sini..."
              aria-label="Ide date baru"
              className="w-full rounded-full border border-white/10 bg-ink/40 px-5 py-3 text-sm text-cream placeholder:text-cream/25 focus:border-gold/50 focus:outline-none"
            />
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              aria-label="Rencana tanggal"
              className="w-full rounded-full border border-white/10 bg-ink/40 px-4 py-3 text-sm text-cream/80 focus:border-gold/50 focus:outline-none sm:w-44"
            />
            <button type="submit" className="btn-gold shrink-0" disabled={!teks.trim()}>
              Tambah
            </button>
          </form>
        </Reveal>

        <div className="mx-auto mt-8 max-w-2xl">
          {daftar.length > 0 && (
            <p className="mb-3 text-center text-[11px] uppercase tracking-[0.25em] text-cream/30">
              {daftar.length} rencana · {sisa} belum jalan
            </p>
          )}

          <ul className="space-y-2">
            <AnimatePresence initial={false}>
              {daftar.map((d) => (
                <motion.li
                  key={d.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 26 }}
                  transition={{ duration: 0.38, ease: EASE }}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <button
                    type="button"
                    onClick={() => toggle(d.id)}
                    aria-label={d.selesai ? 'Batalkan tanda' : 'Tandai sudah jalan'}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] transition-colors ${
                      d.selesai
                        ? 'border-gold/70 bg-gold/25 text-gold'
                        : 'border-white/20 text-transparent hover:border-gold/50'
                    }`}
                  >
                    ✓
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm ${
                        d.selesai ? 'text-cream/35 line-through' : 'text-cream/85'
                      }`}
                    >
                      {d.teks}
                    </p>
                    {d.tanggal && (
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-gold/60">
                        rencana · {formatTanggal(d.tanggal)}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => hapus(d.id)}
                    className="text-[10px] uppercase tracking-[0.18em] text-cream/25 transition-colors hover:text-rose"
                  >
                    hapus
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {daftar.length === 0 && (
            <p className="text-center font-hand text-xl text-cream/35">
              masih kosong nih. Pilih satu di atas dong 😌
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
