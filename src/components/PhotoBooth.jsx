import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import useLocalStorage from '../hooks/useLocalStorage'
import { photos } from '../data/photos'
import { EASE } from '../lib/animasi'

const KUNCI = 'birthday.fotobooth.v1'

export default function PhotoBooth() {
  const [pilihan, setPilihan] = useLocalStorage(KUNCI, { sumber: 'galeri', indeks: 0, caption: '' })
  const [mode, setMode] = useState(pilihan.sumber === 'upload' ? 'galeri' : pilihan.sumber)
  const [indeksGaleri, setIndeksGaleri] = useState(pilihan.indeks ?? 0)
  const [caption, setCaption] = useState(pilihan.caption ?? '')
  const [unggahan, setUnggahan] = useState(null)
  const urlRef = useRef(null)

  const tanggal = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  // Bersihkan object URL lama supaya memori tidak bocor.
  const bersihkanUrl = () => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
  }

  useEffect(() => () => bersihkanUrl(), [])

  const pilihUnggahan = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    bersihkanUrl()
    const url = URL.createObjectURL(file)
    urlRef.current = url
    setUnggahan({ url, nama: file.name })
    setMode('upload')
    setPilihan({ ...pilihan, sumber: 'upload' })
  }

  const pilihGaleri = (i) => {
    bersihkanUrl()
    setUnggahan(null)
    setIndeksGaleri(i)
    setMode('galeri')
    setPilihan({ sumber: 'galeri', indeks: i, caption })
  }

  const simpanCaption = () => {
    setPilihan({ sumber: mode === 'upload' ? 'upload' : 'galeri', indeks: indeksGaleri, caption })
  }

  const foto = mode === 'upload' ? unggahan?.url : photos[indeksGaleri]?.src
  const teksCaption =
    caption.trim() || (mode === 'upload' ? 'Foto baru kita' : photos[indeksGaleri]?.caption)

  return (
    <section id="fotobooth" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Foto booth</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Bikin bingkai <span className="italic text-gold-gradient">foto kita 📸</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Upload foto sendiri, atau pilih dari galeri kita. Bingkainya udah aku siapin —
            tinggal kamu isi 🙂
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-[minmax(0,1fr)_320px]">
          {/* Bingkai polaroid */}
          <Reveal>
            <div className="mx-auto w-full max-w-sm rounded-[18px] bg-cream p-4 pb-16 shadow-soft">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] bg-ink-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={foto ?? 'kosong'}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="h-full w-full"
                  >
                    {foto ? (
                      <img
                        src={foto}
                        alt={teksCaption ?? 'Foto'}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-rose-deep/60">
                        <span className="text-3xl">📷</span>
                        <span className="px-6 text-[11px] leading-snug">
                          pilih foto atau upload, bebas
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="mt-4 text-center font-hand text-2xl leading-tight text-rose-deep">
                {teksCaption}
              </p>
              <p className="mt-1 text-center text-[10px] uppercase tracking-[0.25em] text-rose-deep/60">
                {tanggal}
              </p>
            </div>
          </Reveal>

          {/* Kontrol */}
          <Reveal delay={120}>
            <div className="space-y-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMode('galeri')}
                  className={`flex-1 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                    mode === 'galeri'
                      ? 'border-gold/60 bg-gold/15 text-gold'
                      : 'border-white/15 text-cream/50 hover:border-gold/40'
                  }`}
                >
                  Dari galeri
                </button>
                <button
                  type="button"
                  onClick={() => setMode('upload')}
                  className={`flex-1 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                    mode === 'upload'
                      ? 'border-gold/60 bg-gold/15 text-gold'
                      : 'border-white/15 text-cream/50 hover:border-gold/40'
                  }`}
                >
                  Upload
                </button>
              </div>

              {mode === 'upload' ? (
                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/20 px-4 py-6 text-center transition-colors hover:border-gold/50">
                  <span className="text-lg">⬆️</span>
                  <span className="text-xs text-cream/60">
                    {unggahan ? unggahan.nama : 'Pilih foto dari HP'}
                  </span>
                  <span className="text-[10px] text-cream/30">
                    foto upload cuma bertahan selama halaman kebuka
                  </span>
                  <input type="file" accept="image/*" onChange={pilihUnggahan} className="hidden" />
                </label>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  {photos.map((f, i) => (
                    <button
                      key={f.src}
                      type="button"
                      onClick={() => pilihGaleri(i)}
                      className={`overflow-hidden rounded-lg border transition-all duration-300 ${
                        indeksGaleri === i
                          ? 'border-gold/70 ring-1 ring-gold/40'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                      aria-label={`Pilih foto ${i + 1}`}
                    >
                      <img src={f.src} alt={f.alt} className="aspect-square w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div>
                <label
                  htmlFor="caption-foto"
                  className="text-[10px] uppercase tracking-[0.28em] text-gold/80"
                >
                  Tulisannya di bingkai
                </label>
                <input
                  id="caption-foto"
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value.slice(0, 60))}
                  placeholder="misal: foto kita sore itu"
                  className="mt-2 w-full rounded-full border border-white/10 bg-ink/40 px-4 py-2.5 text-sm text-cream placeholder:text-cream/25 focus:border-gold/50 focus:outline-none"
                />
                <button type="button" onClick={simpanCaption} className="btn-gold mt-3 w-full">
                  Simpen bingkainya
                </button>
                <p className="mt-2 text-center text-[10px] text-cream/30">
                  pilihan sama tulisannya kesimpen di HP ini
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
