import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import useReveal from '../hooks/useReveal'
import { letter } from '../data/letter'
import { config } from '../data/config'

const KECEPATAN = 16 // ms per huruf

export default function LoveLetter() {
  const [ref, terlihat] = useReveal({ threshold: 0.2 })
  const teks = useMemo(() => letter.paragraf.join('\n\n'), [])
  const [jumlah, setJumlah] = useState(0)
  const [selesai, setSelesai] = useState(false)

  useEffect(() => {
    if (!terlihat || selesai) return
    if (jumlah >= teks.length) {
      setSelesai(true)
      return
    }
    const timer = setTimeout(() => setJumlah((n) => Math.min(n + 1, teks.length)), KECEPATAN)
    return () => clearTimeout(timer)
  }, [terlihat, jumlah, teks.length, selesai])

  const lewati = () => {
    setJumlah(teks.length)
    setSelesai(true)
  }

  const ulangi = () => {
    setJumlah(0)
    setSelesai(false)
  }

  return (
    <section id="surat" className="relative py-24 sm:py-28">
      <div className="container-page">
        <div ref={ref} className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="section-label">Surat dari aku</p>
            <h2 className="mx-auto mt-4 max-w-xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
              Hal-hal yang <span className="italic text-gold-gradient">belum sempet aku bilang</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/55">
              Aku lebih jago nulis daripada ngomong. Jadi baca aja ya, pelan-pelan,
              huruf per huruf 🙂
            </p>
          </div>

          {/* Kertas surat */}
          <motion.article
            initial={{ opacity: 0, y: 60, rotateX: 12, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
            className="relative mt-12 overflow-hidden rounded-3xl shadow-soft"
          >
            <div className="paper px-6 py-9 sm:px-12 sm:py-12">
              <div className="paper-lines pointer-events-none absolute inset-0 opacity-60" />

              {/* Stempel lilin */}
              <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose-deep to-rose text-cream/95 shadow-lg sm:right-8 sm:top-8">
                <span className="text-lg">♥</span>
              </div>

              <div className="relative">
                <p className="font-hand text-2xl text-rose-deep sm:text-3xl">{letter.kepada}</p>

                <div className="hairline my-6 bg-gradient-to-r from-rose-deep/30 via-rose-deep/20 to-transparent" />

                <p className="min-h-[12rem] whitespace-pre-line text-[15px] leading-[1.9] text-[#3a2530]/90 sm:text-base">
                  {teks.slice(0, jumlah)}
                  {!selesai && (
                    <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] animate-blink bg-rose-deep" />
                  )}
                </p>

                <div
                  className={`mt-9 flex flex-col items-start gap-1 transition-all duration-700 ${
                    selesai ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                >
                  <p className="text-sm italic text-[#3a2530]/60">{letter.penutup}</p>
                  <p className="font-hand text-3xl text-rose-deep">{letter.tandaTangan}</p>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#3a2530]/40">
                    untuk {config.namaDia}, selalu
                  </p>
                </div>
              </div>
            </div>
          </motion.article>

          <div className="mt-6 flex items-center justify-center gap-3">
            {!selesai ? (
              <button type="button" onClick={lewati} className="btn-ghost">
                Langsung tampilin semua
              </button>
            ) : (
              <button type="button" onClick={ulangi} className="btn-ghost">
                Baca ulang dari awal
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
