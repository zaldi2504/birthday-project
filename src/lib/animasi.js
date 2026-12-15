/**
 * Kurva & varian animasi bersama.
 * Semua nilai di sini dioptimalkan untuk transform/opacity saja
 * (tidak memicu layout) supaya tetap 60fps.
 */
export const EASE = [0.16, 1, 0.3, 1]

/** Muncul dari bawah + memudar + sedikit membesar. */
export const varianNaik = {
  hidden: { opacity: 0, y: 34, scale: 0.97 },
  tampil: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE } },
}

/** Untuk induk yang anaknya muncul berurutan (stagger). */
export const varianWadah = (jeda = 0.08, tunda = 0) => ({
  hidden: {},
  tampil: { transition: { staggerChildren: jeda, delayChildren: tunda } },
})

/** Satu kata: naik sambil berputar halus di sumbu X. */
export const varianKata = {
  hidden: { opacity: 0, y: '0.55em', rotateX: -62 },
  tampil: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.85, ease: EASE } },
}

/** Titik timeline: pop dengan pegas. */
export const popTitik = {
  hidden: { opacity: 0, scale: 0, rotate: -90 },
  tampil: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 260, damping: 16 },
  },
}

/** Pecah teks jadi kata-kata yang siap dianimasikan satu per satu. */
export function potongKata(teks) {
  return String(teks).split(' ')
}
