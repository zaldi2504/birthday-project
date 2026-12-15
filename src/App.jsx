import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Invitation from './components/Invitation'
import Timeline from './components/Timeline'
import Gallery from './components/Gallery'
import LoveLetter from './components/LoveLetter'
import Surprise from './components/Surprise'
import Quiz from './components/Quiz'
import Wish from './components/Wish'
import WishList from './components/WishList'
import PhotoBooth from './components/PhotoBooth'
import LoveMeter from './components/LoveMeter'
import MusicPlayer from './components/MusicPlayer'
import BalonTerbang from './components/BalonTerbang'
import Footer from './components/Footer'
import { EASE } from './lib/animasi'

/** Garis emas di atas layar: menunjukkan posisi scroll (spring, tanpa layout thrash). */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const skala = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })

  return (
    <div className="fixed inset-x-0 top-0 z-[65] h-[3px] bg-white/5" aria-hidden="true">
      <motion.div
        style={{ scaleX: skala }}
        className="h-full origin-left bg-gradient-to-r from-gold via-rose to-gold-deep shadow-[0_0_12px_rgba(220,178,111,0.6)]"
      />
    </div>
  )
}

/**
 * Suasana latar: warna & dua bola cahaya bergerak mengikuti scroll,
 * jadi tiap section terasa punya "mood" sendiri.
 */
function Suasana() {
  const { scrollYProgress } = useScroll()

  const yKiri = useTransform(scrollYProgress, [0, 1], ['-12%', '38%'])
  const yKanan = useTransform(scrollYProgress, [0, 1], ['14%', '-30%'])
  const skala = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.18, 1])
  const warna = useTransform(
    scrollYProgress,
    [0, 0.3, 0.62, 1],
    [
      'rgba(224, 138, 158, 0.20)',
      'rgba(220, 178, 111, 0.17)',
      'rgba(185, 85, 110, 0.19)',
      'rgba(176, 138, 60, 0.16)',
    ],
  )

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div style={{ backgroundColor: warna }} className="absolute inset-0" />
      <motion.div
        style={{ y: yKiri, scale: skala }}
        className="absolute -left-[22vw] top-[-10vh] h-[55vh] w-[60vw] rounded-full bg-rose/25 blur-[130px]"
      />
      <motion.div
        style={{ y: yKanan }}
        className="absolute -right-[18vw] bottom-[-12vh] h-[50vh] w-[55vw] rounded-full bg-gold/20 blur-[130px]"
      />
    </div>
  )
}

/** Pemisah antar section: garis emas yang "tumbuh" saat masuk layar. */
function Pemisah() {
  return (
    <div className="container-page" aria-hidden="true">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.3, ease: EASE }}
        className="h-px origin-center bg-gradient-to-r from-transparent via-gold/45 to-transparent"
      />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden">
        <Suasana />
        <BalonTerbang />
        <ScrollProgress />
        <MusicPlayer />

        <main className="relative z-10">
          <Hero />
          <Pemisah />
          <Countdown />
          <Pemisah />
          <Invitation />
          <Pemisah />
          <Timeline />
          <Pemisah />
          <Gallery />
          <Pemisah />
          <LoveLetter />
          <Pemisah />
          <Surprise />
          <Pemisah />
          <LoveMeter />
          <Pemisah />
          <Quiz />
          <Pemisah />
          <Wish />
          <Pemisah />
          <WishList />
          <Pemisah />
          <PhotoBooth />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
