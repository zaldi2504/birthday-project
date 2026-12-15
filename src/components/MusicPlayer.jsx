import { useEffect, useRef, useState } from 'react'
import { config } from '../data/config'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const sengajaJeda = useRef(false)
  const [main, setMain] = useState(false)
  const [hilang, setHilang] = useState(false)
  const [terbuka, setTerbuka] = useState(false)

  // Kalau tab ditutup/ditinggal, hentikan musiknya dengan sopan.
  useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (audio) audio.pause()
    }
  }, [])

  /**
   * "Musik otomatis" versi browser modern: autoplay tanpa interaksi diblokir,
   * jadi lagu diputar pada sentuhan/klik/ketukan tombol pertama pengunjung —
   * kecuali dia sudah menekan pause sendiri.
   */
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const mulaiOtomatis = () => {
      if (sengajaJeda.current || hilang) return
      audio.volume = 0.55
      audio
        .play()
        .then(() => setMain(true))
        .catch(() => setMain(false))
    }

    const bersihkan = () => {
      window.removeEventListener('pointerdown', mulaiOtomatis)
      window.removeEventListener('keydown', mulaiOtomatis)
      window.removeEventListener('touchstart', mulaiOtomatis)
    }

    window.addEventListener('pointerdown', mulaiOtomatis, { once: true })
    window.addEventListener('keydown', mulaiOtomatis, { once: true })
    window.addEventListener('touchstart', mulaiOtomatis, { once: true })

    return () => {
      bersihkan()
      window.removeEventListener('pointerdown', mulaiOtomatis)
      window.removeEventListener('keydown', mulaiOtomatis)
      window.removeEventListener('touchstart', mulaiOtomatis)
    }
  }, [hilang])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || hilang) {
      setTerbuka(true)
      return
    }

    if (main) {
      sengajaJeda.current = true
      audio.pause()
      setMain(false)
      return
    }

    try {
      sengajaJeda.current = false
      audio.volume = 0.55
      await audio.play()
      setMain(true)
    } catch {
      // Autoplay diblokir browser atau file tidak bisa diputar.
      setMain(false)
      setTerbuka(true)
    }
  }

  return (
    <div className="fixed bottom-5 right-4 z-[55] flex flex-col items-end gap-2 sm:right-6">
      <audio
        ref={audioRef}
        src={config.lagu.src}
        loop
        preload="none"
        onError={() => {
          setHilang(true)
          setMain(false)
        }}
        onPlay={() => setMain(true)}
        onPause={() => setMain(false)}
      />

      {terbuka && (
        <div className="w-64 rounded-2xl border border-white/10 bg-ink-2/95 p-4 text-xs leading-relaxed text-cream/60 shadow-soft backdrop-blur">
          <p className="font-medium text-cream/85">{hilang ? 'Musik belum tersedia' : 'Musik latar'}</p>
          <p className="mt-1.5">
            {hilang
              ? 'Letakkan file lagu di public/music/song.mp3 (atau ubah nama file di src/data/config.js) lalu muat ulang halaman.'
              : 'Tekan tombol play untuk memutar lagu latar.'}
          </p>
          <button
            type="button"
            onClick={() => setTerbuka(false)}
            className="mt-3 text-[10px] uppercase tracking-[0.2em] text-gold/80 hover:text-gold"
          >
            Tutup
          </button>
        </div>
      )}

      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-ink-2/90 py-2 pl-2 pr-3 shadow-soft backdrop-blur-md">
        <button
          type="button"
          onClick={toggle}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-rose-deep text-ink transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
          aria-label={main ? 'Jeda musik' : 'Putar musik'}
          aria-pressed={main}
        >
          {main ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="hidden leading-tight sm:block">
          <p className="text-[11px] font-medium text-cream/85">{config.lagu.judul}</p>
          <p className="text-[10px] text-cream/40">{config.lagu.artis}</p>
        </div>

        <div className="flex h-6 items-end gap-[3px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full bg-gold/70 transition-all duration-300 ${
                main ? 'animate-sway' : ''
              }`}
              style={{
                height: main ? `${8 + ((i * 7) % 12)}px` : '4px',
                animationDelay: `${i * 0.18}s`,
                animationDuration: '1.4s',
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setTerbuka((v) => !v)}
          className="flex h-6 w-6 items-center justify-center rounded-full text-cream/35 transition-colors hover:text-gold"
          aria-label="Info musik"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 10.5v6M12 7.5h.01" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
