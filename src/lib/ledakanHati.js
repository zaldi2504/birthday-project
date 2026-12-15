/**
 * Ledakan hati di atas <canvas> — dipakai tombol "Aku Sayang Kamu"
 * dan perayaan countdown. Fisika sederhana: menyebar lalu melayang naik.
 */
function gambarHati(ctx, ukuran) {
  const k = ukuran / 16
  ctx.beginPath()
  ctx.moveTo(0, 5 * k)
  ctx.bezierCurveTo(-9 * k, -2 * k, -5 * k, -10 * k, 0, -5 * k)
  ctx.bezierCurveTo(5 * k, -10 * k, 9 * k, -2 * k, 0, 5 * k)
  ctx.closePath()
  ctx.fill()
}

export function ledakanHati(canvas, opsi = {}) {
  const ctx = canvas?.getContext?.('2d')
  if (!ctx) return () => {}

  const { jumlah = 90, durasi = 2600 } = opsi
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = window.innerWidth
  const h = window.innerHeight
  canvas.width = w * dpr
  canvas.height = h * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const warna = ['#e08a9e', '#f6cad4', '#b9556e', '#dcb26f', '#fbf1e6']
  const pusatX = w / 2
  const pusatY = h * 0.6

  const partikel = Array.from({ length: jumlah }, (_, i) => {
    const sudut = Math.random() * Math.PI * 2
    const kecepatan = 2 + Math.random() * 9
    return {
      x: pusatX,
      y: pusatY,
      vx: Math.cos(sudut) * kecepatan,
      vy: Math.sin(sudut) * kecepatan,
      ukuran: 8 + Math.random() * 18,
      warna: warna[i % warna.length],
      rotasi: Math.random() * Math.PI,
      putar: (Math.random() - 0.5) * 0.14,
      angkat: -0.05 - Math.random() * 0.06,
    }
  })

  const mulai = performance.now()
  let raf = 0

  const gambar = (waktu) => {
    const umur = waktu - mulai
    ctx.clearRect(0, 0, w, h)

    partikel.forEach((p) => {
      p.vy += p.angkat
      p.vx *= 0.99
      p.x += p.vx
      p.y += p.vy
      p.rotasi += p.putar

      const sisa = Math.max(0, 1 - umur / durasi)
      ctx.save()
      ctx.globalAlpha = sisa
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotasi)
      ctx.fillStyle = p.warna
      gambarHati(ctx, p.ukuran)
      ctx.restore()
    })

    if (umur < durasi) raf = requestAnimationFrame(gambar)
    else ctx.clearRect(0, 0, w, h)
  }

  raf = requestAnimationFrame(gambar)
  return () => cancelAnimationFrame(raf)
}
