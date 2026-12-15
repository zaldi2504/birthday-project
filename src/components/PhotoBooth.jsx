import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import useLocalStorage from '../hooks/useLocalStorage'
import { photos } from '../data/photos'
import { EASE } from '../lib/animasi'
import { KUNCI, muatPilihan, simpanPilihan } from '../lib/fotoboothStore'
import { gambarBingkai, unduhKanvas } from '../lib/eksporBingkai'

// penyimpanan dipisah ke modul sendiri (bisa diuji tanpa browser)

/** Pilihan bingkai. `chip` cuma warna kecil di tombol pemilih. */
const BINGKAI = [
  { id: 'polaroid', nama: 'Polaroid', chip: 'bg-cream' },
  { id: 'film', nama: 'Film', chip: 'bg-neutral-800' },
  { id: 'love', nama: 'Love', chip: 'bg-gradient-to-br from-rose-deep to-rose' },
  { id: 'vintage', nama: 'Vintage', chip: 'bg-[#e8d3a9]' },
  { id: 'foto', nama: 'Dari foto', chip: 'bg-gradient-to-br from-gold to-rose-deep' },
  { id: 'kolase', nama: 'Kolase foto', chip: 'bg-gradient-to-br from-blush to-ink-3' },
]

/** Foto yang tampil di dalam bingkai, dengan animasi zoom-in. */
function IsiFoto({ src, alt }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-3">
      <AnimatePresence mode="wait">
        <motion.img
          key={src ?? 'kosong'}
          src={src}
          alt={alt}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>
      {!src && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-rose-deep/60">
          <span className="text-3xl">📷</span>
          <span className="px-6 text-[11px] leading-snug">pilih foto dulu ya</span>
        </div>
      )}
    </div>
  )
}

/** Semua varian bingkai. */
function TampilanBingkai({ frame, src, caption, tanggal, latar, kecil }) {
  const isi = (
    <div className="relative aspect-[4/5] w-full overflow-hidden">
      <IsiFoto src={src} alt={caption || 'Foto kita'} />
    </div>
  )

  if (frame === 'film') {
    return (
      <div className="rounded-[10px] bg-neutral-950 p-3 shadow-soft">
        <div className="flex justify-between pb-2" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-2 w-3 rounded-[2px] bg-neutral-700" />
          ))}
        </div>
        <div className="overflow-hidden rounded-[4px]">{isi}</div>
        <div className="flex justify-between pt-2 text-[9px] uppercase tracking-[0.18em] text-neutral-500">
          <span>{tanggal}</span>
          <span className="max-w-[55%] truncate">{caption || 'KITA'}</span>
        </div>
      </div>
    )
  }

  if (frame === 'love') {
    return (
      <div className="rounded-[24px] bg-gradient-to-br from-rose-deep via-[#7d2338] to-ink-2 p-2 shadow-soft">
        <div className="rounded-[20px] border-2 border-rose/40 p-3">
          <div className="overflow-hidden rounded-[14px]">{isi}</div>
          <p className="mt-3 text-center font-hand text-xl text-blush">
            ♥ {caption || 'kita'} ♥
          </p>
          <p className="text-center text-[9px] uppercase tracking-[0.25em] text-blush/60">
            {tanggal}
          </p>
        </div>
      </div>
    )
  }

  if (frame === 'vintage') {
    return (
      <div className="rounded-[6px] bg-[#efe0c2] p-3 shadow-soft ring-1 ring-[#c9ab74]">
        <div className="border border-[#b89b63] p-2">
          {isi}
          <div className="mt-3 text-center">
            <p className="font-serif text-lg italic text-[#5b4526]">
              {caption || 'kenangan kita'}
            </p>
            <div className="mx-auto mt-1 h-px w-10 bg-[#b89b63]" />
            <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[#8a7043]">
              {tanggal}
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (frame === 'foto') {
    return (
      <div className="relative overflow-hidden rounded-[18px] p-4 shadow-soft">
        {latar && (
          <img
            src={latar}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-md"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/25 to-ink/80" aria-hidden="true" />
        <div className="relative">
          <div className="rounded-[12px] border-2 border-white/70 p-1.5">
            <div className="overflow-hidden rounded-[8px]">{isi}</div>
          </div>
          <p className="mt-3 text-center font-hand text-2xl text-cream drop-shadow">
            {caption || 'foto kita'}
          </p>
          <p className="text-center text-[9px] uppercase tracking-[0.3em] text-cream/70">
            {tanggal}
          </p>
        </div>
      </div>
    )
  }

  if (frame === 'kolase') {
    return (
      <div className="rounded-[18px] bg-ink-2/85 p-3 shadow-soft ring-1 ring-white/15">
        <div className="overflow-hidden rounded-[10px]">{isi}</div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(kecil ?? []).map((s, i) => (
            <div key={`${s}-${i}`} className="aspect-square overflow-hidden rounded-[8px] ring-1 ring-white/20">
              <img src={s} alt="" aria-hidden="true" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center font-hand text-xl text-blush">{caption || 'kita'}</p>
        <p className="text-center text-[9px] uppercase tracking-[0.25em] text-cream/50">{tanggal}</p>
      </div>
    )
  }

  // polaroid (default)
  return (
    <div className="rounded-[18px] bg-cream p-4 pb-14 shadow-soft">
      <div className="overflow-hidden rounded-[6px]">{isi}</div>
      <p className="mt-3 text-center font-hand text-2xl leading-tight text-rose-deep">
        {caption || 'Foto kita'}
      </p>
      <p className="mt-1 text-center text-[10px] uppercase tracking-[0.25em] text-rose-deep/60">
        {tanggal}
      </p>
    </div>
  )
}

export default function PhotoBooth() {
  const [pilihan, setPilihan] = useLocalStorage(KUNCI, muatPilihan())
  const [caption, setCaption] = useState(() => pilihan.caption ?? '')
  const [mode, setMode] = useState('galeri')
  const [unggahan, setUnggahan] = useState(null)
  const [toast, setToast] = useState('')
  const [mengunduh, setMengunduh] = useState(false)
  const urlRef = useRef(null)

  const tanggal = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  const bersihkanUrl = () => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
  }

  useEffect(() => () => bersihkanUrl(), [])

  /** Semua perubahan langsung disimpan (nggak perlu nunggu tombol). */
  const ubah = (sebagian) => {
    const baru = { ...pilihan, ...sebagian, tersimpan: Date.now() }
    setPilihan(baru)
    simpanPilihan(baru) // simpan langsung, nggak nunggu tombol
  }

  const pilihGaleri = (i) => {
    bersihkanUrl()
    setUnggahan(null)
    setMode('galeri')
    ubah({ indeks: i, caption })
  }

  const pilihUnggahan = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    bersihkanUrl()
    const url = URL.createObjectURL(file)
    urlRef.current = url
    setUnggahan({ url, nama: file.name })
    setMode('upload')
  }

  const pilihFrame = (id) => ubah({ frame: id })

  /** Bikin PNG dari bingkai lalu simpan ke HP (galeri/Download). */
  const unduh = async () => {
    if (mengunduh) return
    setMengunduh(true)
    setToast('Lagi nyiapin gambarnya…')
    try {
      const kanvas = await gambarBingkai({
        frame: pilihan.frame,
        src,
        caption: captionTampil,
        tanggal,
        latar,
        kecil,
      })
      const hasil = await unduhKanvas(kanvas, `bingkai-kita-${Date.now()}.png`)
      setToast(
        hasil === 'share'
          ? 'Pilih "Simpan ke Galeri" di menu yang muncul 📥'
          : hasil === 'unduh'
            ? 'Foto ke-download! Cek folder Download 📥'
            : 'Gagal nyimpen, coba lagi ya',
      )
    } catch {
      setToast('Gagal bikin gambar, coba lagi ya')
    } finally {
      setMengunduh(false)
      setTimeout(() => setToast(''), 3600)
    }
  }

  const simpan = () => {
    const baru = { ...pilihan, caption, tersimpan: Date.now() }
    setPilihan(baru)
    simpanPilihan(baru)
    unduh() // simpan pengaturan + langsung simpan gambarnya ke HP
  }

  const reset = () => {
    bersihkanUrl()
    setUnggahan(null)
    setMode('galeri')
    setCaption('')
    const awal = muatPilihan({ getItem: () => null })
    setPilihan(awal)
    simpanPilihan(awal)
    setToast('Bingkai direset ke awal')
    setTimeout(() => setToast(''), 2400)
  }

  const src = mode === 'upload' ? unggahan?.url : photos[pilihan.indeks]?.src
  const latar = photos[pilihan.latarIndeks]?.src
  const kecil = (pilihan.kolase ?? [2, 5]).map((i) => photos[i]?.src).filter(Boolean)
  const captionTampil = caption.trim() || (mode === 'upload' ? 'Foto baru kita' : photos[pilihan.indeks]?.caption)

  return (
    <section id="fotobooth" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Foto booth</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Bikin bingkai <span className="italic text-gold-gradient">foto kita 📸</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Upload foto sendiri, atau pilih dari galeri kita. Bingkainya ada beberapa model —
            pilih yang paling kamu suka, langsung kesimpen kok.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-[minmax(0,1fr)_340px]">
          {/* Bingkai */}
          <Reveal>
            <div className="mx-auto w-full max-w-sm">
              <TampilanBingkai
                frame={pilihan.frame}
                src={src}
                caption={captionTampil}
                tanggal={tanggal}
                latar={latar}
                kecil={kecil}
              />
              <AnimatePresence>
                {toast && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mt-4 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-center text-[11px] text-gold"
                  >
                    {toast}
                  </motion.p>
                )}
              </AnimatePresence>

              {pilihan.tersimpan && (
                <p className="mt-2 text-center text-[10px] uppercase tracking-[0.22em] text-cream/30">
                  tersimpan ·{' '}
                  {new Intl.DateTimeFormat('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }).format(new Date(pilihan.tersimpan))}
                </p>
              )}
            </div>
          </Reveal>

          {/* Kontrol */}
          <Reveal delay={120}>
            <div className="space-y-6">
              {/* Pilih bingkai */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold/80">
                  Model bingkai
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {BINGKAI.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => pilihFrame(b.id)}
                      aria-pressed={pilihan.frame === b.id}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
                        pilihan.frame === b.id
                          ? 'border-gold/70 bg-gold/15 text-gold'
                          : 'border-white/15 text-cream/55 hover:border-gold/40 hover:text-cream'
                      }`}
                    >
                      <span className={`h-3 w-3 rounded-full ${b.chip}`} aria-hidden="true" />
                      {b.nama}
                    </button>
                  ))}
                </div>
              </div>

              {/* Latar dari foto (khusus bingkai "Dari foto") */}
              {pilihan.frame === 'foto' && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-cream/45">
                    Foto buat latar bingkai
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {photos.map((f, i) => (
                      <button
                        key={f.src}
                        type="button"
                        onClick={() => ubah({ latarIndeks: i })}
                        aria-label={`Pakai ${f.caption} sebagai latar`}
                        className={`overflow-hidden rounded-lg border transition-all ${
                          pilihan.latarIndeks === i
                            ? 'border-gold/70 ring-1 ring-gold/40'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={f.src} alt={f.alt} className="aspect-square w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Foto tambahan untuk kolase */}
              {pilihan.frame === 'kolase' && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-cream/45">
                    Dua foto kecil di bawah
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {[0, 1].map((slot) => (
                      <select
                        key={slot}
                        aria-label={`Foto kecil ${slot + 1}`}
                        value={(pilihan.kolase ?? [2, 5])[slot]}
                        onChange={(e) => {
                          const baru = [...(pilihan.kolase ?? [2, 5])]
                          baru[slot] = Number(e.target.value)
                          ubah({ kolase: baru })
                        }}
                        className="w-full rounded-full border border-white/10 bg-ink/60 px-3 py-2 text-[11px] text-cream/80 focus:border-gold/50 focus:outline-none"
                      >
                        {photos.map((f, i) => (
                          <option key={f.src} value={i}>
                            {i + 1}. {f.caption}
                          </option>
                        ))}
                      </select>
                    ))}
                  </div>
                </div>
              )}

              {/* Sumber foto */}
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
                      aria-label={`Pilih foto ${i + 1}`}
                      className={`overflow-hidden rounded-lg border transition-all duration-300 ${
                        pilihan.indeks === i && mode === 'galeri'
                          ? 'border-gold/70 ring-1 ring-gold/40'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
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
                  onChange={(e) => {
                    const isi = e.target.value.slice(0, 60)
                    setCaption(isi)
                    ubah({ caption: isi })
                  }}
                  placeholder="misal: foto kita sore itu"
                  className="mt-2 w-full rounded-full border border-white/10 bg-ink/40 px-4 py-2.5 text-sm text-cream placeholder:text-cream/25 focus:border-gold/50 focus:outline-none"
                />

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={simpan}
                    disabled={mengunduh}
                    className="btn-gold flex-1 disabled:cursor-wait disabled:opacity-70"
                  >
                    {mengunduh ? 'Nyiapin gambar…' : 'Simpen & Download 📥'}
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full border border-white/15 px-4 text-[11px] uppercase tracking-[0.15em] text-cream/45 transition-colors hover:border-rose/50 hover:text-rose"
                  >
                    Reset
                  </button>
                </div>

                <button
                  type="button"
                  onClick={unduh}
                  disabled={mengunduh}
                  className="mt-2 w-full rounded-full border border-white/15 py-2 text-[11px] uppercase tracking-[0.15em] text-cream/50 transition-colors hover:border-gold/50 hover:text-gold disabled:opacity-50"
                >
                  Download aja (tanpa ubah pilihan)
                </button>

                <p className="mt-2 text-center text-[10px] leading-relaxed text-cream/30">
                  di HP akan muncul menu share → pilih <b>Simpan ke Galeri</b>. Di laptop
                  langsung masuk folder Download. Pilihan bingkai otomatis kesimpen di HP ini —
                  kecuali foto hasil upload.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
