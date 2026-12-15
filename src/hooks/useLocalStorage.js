import { useEffect, useState } from 'react'

/**
 * useLocalStorage — state React yang otomatis disimpan di localStorage.
 * Aman untuk SSR: saat window belum ada, pakai nilai awal.
 */
export default function useLocalStorage(kunci, nilaiAwal) {
  const [nilai, setNilai] = useState(() => {
    if (typeof window === 'undefined') return nilaiAwal
    try {
      const mentah = window.localStorage.getItem(kunci)
      return mentah === null ? nilaiAwal : JSON.parse(mentah)
    } catch {
      return nilaiAwal
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(kunci, JSON.stringify(nilai))
    } catch {
      /* kuota penuh / mode privat — biarkan saja, aplikasi tetap jalan */
    }
  }, [kunci, nilai])

  return [nilai, setNilai]
}
