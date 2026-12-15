import Reveal from './Reveal'
import { config, getLamaBersama } from '../data/config'

export default function Footer() {
  const tahun = new Date().getFullYear()
  const lama = getLamaBersama()

  const tanggalJadian = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${config.tanggalJadian}T00:00:00`))

  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20">
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-rose/10 blur-[90px]" />

      <div className="container-page relative">
        {/* Sudah berapa lama bersama */}
        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-8 text-center backdrop-blur-sm">
            <p className="section-label">Sejak {tanggalJadian}</p>
            <div className="mt-5 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10">
              <div>
                <p className="font-serif text-[clamp(2.4rem,8vw,3.6rem)] leading-none text-gold-gradient">
                  {lama.totalHari.toLocaleString('id-ID')}
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-cream/40">
                  hari bareng
                </p>
              </div>
              <div className="hidden h-14 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent sm:block" />
              <div>
                <p className="font-serif text-[clamp(2.4rem,8vw,3.6rem)] leading-none text-cream">
                  {lama.tahun}
                  <span className="ml-1 font-hand text-2xl text-blush/80">tahun</span>
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-cream/40">
                  {lama.bulan} bulan {lama.hari} hari
                </p>
              </div>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-cream/45">
              Mulai dari kelas yang beda, satu bunga pertama, dan teleponan sampai tahun
              ganti. Sekarang udah {lama.tahun} tahun {lama.bulan} bulan bareng — dan belum
              selesai 😌
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-16 max-w-2xl text-center">
          <p className="section-label">Sampai ketemu di cerita selanjutnya</p>
          <p className="mt-6 font-serif text-[clamp(1.5rem,3.6vw,2.3rem)] italic leading-snug text-cream/90">
            “Kalau ada satu hal yang pengen aku ulang terus, itu
            <span className="text-gold-gradient"> mengenalmu</span>.”
          </p>

          <div className="hairline mx-auto my-9 max-w-xs" />

          <p className="text-sm leading-relaxed text-cream/50">
            Makasih udah jadi kamu, sayang ❤️ Empat tahun ini nggak selalu gampang, tapi kamu
            selalu milih buat tetap di sini — dan itu salah satu hal terbaik yang pernah
            aku terima.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-cream/50">
            Selamat ulang tahun, {config.namaDia} 🎂 Semoga tahun ini banyak hal baik yang
            dateng ke kamu — termasuk dari orang yang nulis halaman ini tengah malam 😌
          </p>

          <p className="mt-8 font-hand text-3xl text-blush">
            {config.namaKamu} &amp; {config.namaDia}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-cream/30">
            sejak hari pertama, sampai nanti
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/5 py-7 text-[11px] text-cream/30 sm:flex-row">
          <p>
            © {tahun} — dibuat pakai <span className="text-rose">♥</span> buat {config.namaDia}
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold/60" />
            React · Tailwind CSS · Vite
          </p>
        </div>
      </div>
    </footer>
  )
}
