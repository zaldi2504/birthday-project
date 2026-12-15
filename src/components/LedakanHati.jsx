import { useEffect, useRef } from 'react'
import { ledakanHati } from '../lib/ledakanHati'

/**
 * Kanvas full-screen untuk ledakan hati.
 * Naikkan nilai `picu` (angka) untuk memicu ledakan baru.
 */
export default function LedakanHati({ picu = 0, jumlah = 90 }) {
  const ref = useRef(null)
  const bersihkan = useRef(() => {})
  const pertama = useRef(true)

  useEffect(() => {
    if (pertama.current) {
      pertama.current = false
      return
    }
    if (!ref.current) return
    bersihkan.current()
    bersihkan.current = ledakanHati(ref.current, { jumlah })
  }, [picu, jumlah])

  useEffect(() => () => bersihkan.current(), [])

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[70]"
      style={{ width: '100vw', height: '100vh' }}
      aria-hidden="true"
    />
  )
}
