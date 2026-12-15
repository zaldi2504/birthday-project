import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { timeline, timelineClosing } from '../data/timeline'

export default function Timeline() {
  const garisRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: garisRef,
    offset: ['start 85%', 'end 20%'],
  })
  const gambarGaris = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })
  const skalaGaris = useTransform(gambarGaris, [0, 1], [0, 1])
  return (
    <section id="kenangan" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="section-label">Cerita kita</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(1.8rem,4vw,2.9rem)] leading-tight">
            Cerita kita dari <span className="italic text-gold-gradient">awal sampai sekarang</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/55">
            Nggak selalu mulus, tapi ini punya kita. Tiap bagian di bawah ini masih aku
            inget, bahkan yang katanya nggak penting 😅
          </p>
        </Reveal>

        <div ref={garisRef} className="relative mt-16">
          {/* Garis tengah (desktop) / garis kiri (mobile) — digambar mengikuti scroll */}
          <motion.div
            style={{ scaleY: skalaGaris }}
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-gradient-to-b from-transparent via-gold/35 to-transparent sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-10 sm:space-y-14">
            {timeline.map((item, i) => {
              const kanan = i % 2 === 1
              return (
                <li key={item.judul} className="relative">
                  <Reveal delay={60} className="sm:grid sm:grid-cols-2 sm:items-center sm:gap-12">
                    {/* Kartu */}
                    <div className={kanan ? 'sm:order-2' : 'sm:order-1 sm:text-right'}>
                      <div className="ml-12 sm:ml-0">
                        <div className="card-glass transition-colors duration-300 hover:border-gold/40">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold/75">
                            {item.label ?? item.tanggal}
                          </p>
                          <h3 className="mt-2 font-serif text-xl text-cream sm:text-2xl">
                            {item.judul}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-cream/60">
                            {item.cerita}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Titik tengah — muncul dengan efek pop */}
                    <div className="absolute left-4 top-6 -translate-x-1/2 sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2">
                      <motion.span
                        initial={{ opacity: 0, scale: 0, rotate: -90 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true, amount: 0.9 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-ink text-sm shadow-glow"
                        aria-hidden="true"
                      >
                        {item.emoji}
                      </motion.span>
                    </div>

                    {/* Ruang kosong sisi lain (desktop) */}
                    <div className={kanan ? 'sm:order-1' : 'sm:order-2'} aria-hidden="true" />
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>

        <Reveal delay={120}>
          <div className="mx-auto mt-14 max-w-2xl text-center">
            <div className="hairline mx-auto mb-7 max-w-xs" />
            <p className="font-hand text-[clamp(1.4rem,3.4vw,2rem)] leading-relaxed text-blush/90">
              {timelineClosing}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
