import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import useLocalStorage from '../hooks/useLocalStorage'
import { quiz, pesanSkor } from '../data/quiz'
import { EASE } from '../lib/animasi'

const KUNCI = 'birthday.quiz.v1'

export default function Quiz() {
  const [riwayat, setRiwayat] = useLocalStorage(KUNCI, null)
  const [indeks, setIndeks] = useState(0)
  const [pilihan, setPilihan] = useState(null)
  const [benar, setBenar] = useState(0)
  const [selesai, setSelesai] = useState(false)

  const soal = quiz[indeks]
  const persen = Math.round((benar / quiz.length) * 100)
  const pesan = useMemo(
    () => pesanSkor.find((p) => persen >= p.min)?.teks ?? pesanSkor[pesanSkor.length - 1].teks,
    [persen],
  )

  const jawab = (i) => {
    if (pilihan !== null || selesai) return
    setPilihan(i)
    const tepat = i === soal.jawaban
    const totalBenar = benar + (tepat ? 1 : 0)
    if (tepat) setBenar(totalBenar)

    setTimeout(() => {
      if (indeks + 1 >= quiz.length) {
        setSelesai(true)
        setRiwayat({
          skor: totalBenar,
          total: quiz.length,
          persen: Math.round((totalBenar / quiz.length) * 100),
          waktu: new Date().toISOString(),
        })
      } else {
        setIndeks((n) => n + 1)
        setPilihan(null)
      }
    }, 780)
  }

  const ulangi = () => {
    setIndeks(0)
    setPilihan(null)
    setBenar(0)
    setSelesai(false)
  }

  return (
    <section id="kuis" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Kuis receh</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Coba tebak, seberapa kenal <span className="italic text-gold-gradient">kamu sama aku? 🤔</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            {quiz.length} pertanyaan receh soal kita. Jawab jujur ya, nggak ada nilai rapor
            kok 😌
          </p>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-12 max-w-2xl">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8">
            <AnimatePresence mode="wait">
              {!selesai ? (
                <motion.div
                  key={`soal-${indeks}`}
                  initial={{ opacity: 0, x: 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -26 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-cream/40">
                    <span>
                      Soal {indeks + 1} / {quiz.length}
                    </span>
                    <span className="text-gold/80">bener {benar}</span>
                  </div>

                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-rose"
                      initial={{ width: 0 }}
                      animate={{ width: `${((indeks + 1) / quiz.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  </div>

                  <h3 className="mt-6 font-serif text-xl leading-snug text-cream sm:text-2xl">
                    {soal.tanya}
                  </h3>

                  <div className="mt-5 space-y-2">
                    {soal.pilihan.map((teks, i) => {
                      const terjawab = pilihan !== null
                      const iniBenar = i === soal.jawaban
                      const iniDipilih = i === pilihan

                      let gaya =
                        'border-white/10 bg-white/[0.03] text-cream/75 hover:border-gold/45 hover:text-cream'
                      if (terjawab && iniBenar) gaya = 'border-gold/70 bg-gold/15 text-cream'
                      else if (terjawab && iniDipilih)
                        gaya = 'border-rose/70 bg-rose/15 text-cream'

                      return (
                        <button
                          key={teks}
                          type="button"
                          onClick={() => jawab(i)}
                          disabled={terjawab}
                          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors duration-200 ${gaya} disabled:cursor-default`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 text-[10px]">
                            {String.fromCharCode(65 + i)}
                          </span>
                          {teks}
                        </button>
                      )
                    })}
                  </div>

                  <AnimatePresence>
                    {pilihan !== null && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 border-l-2 border-gold/40 pl-3 text-xs leading-relaxed text-cream/55"
                      >
                        {soal.catatan}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  key="hasil"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="text-center"
                >
                  <p className="text-[10px] uppercase tracking-[0.32em] text-gold/80">
                    hasil kamu nih
                  </p>
                  <p className="mt-3 font-serif text-[clamp(3rem,12vw,5rem)] leading-none text-gold-gradient">
                    {persen}%
                  </p>
                  <p className="mt-2 text-sm text-cream/50">
                    {benar} dari {quiz.length} bener
                  </p>
                  <p className="mx-auto mt-5 max-w-md font-hand text-2xl leading-snug text-blush/90">
                    {pesan}
                  </p>

                  {riwayat?.waktu && (
                    <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-cream/30">
                      tersimpan ·{' '}
                      {new Intl.DateTimeFormat('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        hour: '2-digit',
                        minute: '2-digit',
                      }).format(new Date(riwayat.waktu))}
                    </p>
                  )}

                  <button type="button" onClick={ulangi} className="btn-ghost mt-7">
                    Ulangi ah
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
