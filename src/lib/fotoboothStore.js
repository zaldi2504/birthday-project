/**
 * Penyimpanan pilihan foto booth (localStorage).
 * Dipisah ke modul sendiri supaya bisa diuji tanpa browser.
 */
export const KUNCI = 'birthday.fotobooth.v2'
export const KUNCI_LAMA = 'birthday.fotobooth.v1'

export const DEFAULT = {
  indeks: 0,
  caption: '',
  frame: 'polaroid',
  latarIndeks: 1,
  kolase: [2, 5],
  tersimpan: null,
}

/** Ambil pilihan tersimpan; kalau belum ada, coba migrasi dari versi lama. */
export function muatPilihan(storage) {
  const simpanan =
    storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined)
  if (!simpanan) return { ...DEFAULT }

  try {
    const mentah = simpanan.getItem(KUNCI)
    if (mentah) {
      const data = JSON.parse(mentah)
      if (data && typeof data === 'object') return { ...DEFAULT, ...data }
    }

    const lama = simpanan.getItem(KUNCI_LAMA)
    if (lama) {
      const data = JSON.parse(lama)
      if (data && typeof data === 'object') {
        return { ...DEFAULT, indeks: data.indeks ?? 0, caption: data.caption ?? '' }
      }
    }
  } catch {
    /* data rusak / storage diblokir */
  }

  return { ...DEFAULT }
}

/** Tulis pilihan ke storage. Mengembalikan true kalau berhasil. */
export function simpanPilihan(nilai, storage) {
  const simpanan =
    storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined)
  if (!simpanan) return false

  try {
    simpanan.setItem(KUNCI, JSON.stringify(nilai))
    return simpanan.getItem(KUNCI) !== null
  } catch {
    return false
  }
}
