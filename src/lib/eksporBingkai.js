/**
 * Menggambar bingkai foto ke <canvas> lalu mengunduhnya sebagai PNG.
 * Digambar manual (bukan screenshot DOM) supaya hasilnya bersih, tanpa
 * masalah CORS font/gambar dan tanpa dependensi tambahan.
 */
const LEBAR = 1080
const TINGGI = 1350

function bulat(ctx, x, y, w, h, r) {
  const jari = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + jari, y)
  ctx.arcTo(x + w, y, x + w, y + h, jari)
  ctx.arcTo(x + w, y + h, x, y + h, jari)
  ctx.arcTo(x, y + h, x, y, jari)
  ctx.arcTo(x, y, x + w, y, jari)
  ctx.closePath()
}

function muatGambar(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`gagal memuat ${src}`))
    img.src = src
  })
}

/** Gambar dengan mode "cover" di dalam kotak bersudut bulat. */
function gambarCover(ctx, img, x, y, w, h, radius = 0) {
  if (!img) return
  ctx.save()
  bulat(ctx, x, y, w, h, radius)
  ctx.clip()
  const skala = Math.max(w / img.width, h / img.height)
  const dw = img.width * skala
  const dh = img.height * skala
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)
  ctx.restore()
}

function tulis(ctx, teks, x, y, { font, warna, align = 'center', spasi = 0 }) {
  ctx.save()
  ctx.font = font
  ctx.fillStyle = warna
  ctx.textAlign = align
  ctx.textBaseline = 'middle'

  if (spasi > 0) {
    // canvas tidak punya letter-spacing: gambar per huruf
    const huruf = String(teks).toUpperCase().split('')
    const lebar = huruf.reduce((n, h) => n + ctx.measureText(h).width + spasi, -spasi)
    let posisi = align === 'center' ? x - lebar / 2 : align === 'right' ? x - lebar : x
    huruf.forEach((h) => {
      ctx.fillText(h, posisi, y)
      posisi += ctx.measureText(h).width + spasi
    })
  } else {
    ctx.fillText(String(teks), x, y)
  }
  ctx.restore()
}

const CAPTION_FONT = '600 46px "Dancing Script", "Segoe Script", cursive'
const TANGGAL_FONT = '500 22px "Plus Jakarta Sans", system-ui, sans-serif'

export async function gambarBingkai({
  frame = 'polaroid',
  src,
  caption = '',
  tanggal = '',
  latar,
  kecil = [],
}) {
  const canvas = document.createElement('canvas')
  canvas.width = LEBAR
  canvas.height = TINGGI
  const ctx = canvas.getContext('2d')

  const foto = src ? await muatGambar(src).catch(() => null) : null
  const latarImg = latar ? await muatGambar(latar).catch(() => null) : null
  const kecilImg = await Promise.all(kecil.map((s) => muatGambar(s).catch(() => null)))

  const judul = (caption || 'kita').slice(0, 40)

  if (frame === 'film') {
    ctx.fillStyle = '#0a0a0a'
    ctx.fillRect(0, 0, LEBAR, TINGGI)

    // lubang sprocket atas & bawah
    ctx.fillStyle = '#262626'
    for (let i = 0; i < 9; i += 1) {
      bulat(ctx, 54 + i * 112, 40, 52, 26, 6)
      ctx.fill()
      bulat(ctx, 54 + i * 112, TINGGI - 66, 52, 26, 6)
      ctx.fill()
    }

    gambarCover(ctx, foto, 60, 118, 960, 1080, 10)
    tulis(ctx, tanggal, 60, 1258, { font: TANGGAL_FONT, warna: '#8a8a8a', align: 'left', spasi: 3 })
    tulis(ctx, judul, LEBAR - 60, 1258, { font: TANGGAL_FONT, warna: '#8a8a8a', align: 'right', spasi: 3 })
  } else if (frame === 'love') {
    const grad = ctx.createLinearGradient(0, 0, LEBAR, TINGGI)
    grad.addColorStop(0, '#b9556e')
    grad.addColorStop(0.55, '#7d2338')
    grad.addColorStop(1, '#1c0a18')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, LEBAR, TINGGI)

    ctx.strokeStyle = 'rgba(224,138,158,0.55)'
    ctx.lineWidth = 6
    bulat(ctx, 34, 34, LEBAR - 68, TINGGI - 68, 54)
    ctx.stroke()

    gambarCover(ctx, foto, 84, 84, LEBAR - 168, 1010, 32)
    tulis(ctx, `♥  ${judul}  ♥`, LEBAR / 2, 1180, { font: CAPTION_FONT, warna: '#f6cad4' })
    tulis(ctx, tanggal, LEBAR / 2, 1246, {
      font: TANGGAL_FONT,
      warna: 'rgba(246,202,212,0.7)',
      spasi: 4,
    })
  } else if (frame === 'vintage') {
    ctx.fillStyle = '#efe0c2'
    ctx.fillRect(0, 0, LEBAR, TINGGI)

    ctx.strokeStyle = '#b89b63'
    ctx.lineWidth = 4
    ctx.strokeRect(40, 40, LEBAR - 80, TINGGI - 80)
    ctx.lineWidth = 1.5
    ctx.strokeRect(56, 56, LEBAR - 112, TINGGI - 112)

    gambarCover(ctx, foto, 92, 92, LEBAR - 184, 1000, 4)
    tulis(ctx, judul, LEBAR / 2, 1160, {
      font: 'italic 500 46px "Playfair Display", Georgia, serif',
      warna: '#5b4526',
    })

    ctx.strokeStyle = '#b89b63'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(LEBAR / 2 - 60, 1210)
    ctx.lineTo(LEBAR / 2 + 60, 1210)
    ctx.stroke()

    tulis(ctx, tanggal, LEBAR / 2, 1262, { font: TANGGAL_FONT, warna: '#8a7043', spasi: 5 })
  } else if (frame === 'foto') {
    // latar dari foto (blur), lalu foto utama dengan bingkai putih
    if (latarImg) {
      ctx.save()
      ctx.filter = 'blur(22px)'
      gambarCover(ctx, latarImg, -60, -60, LEBAR + 120, TINGGI + 120)
      ctx.restore()
    } else {
      ctx.fillStyle = '#1c0a18'
      ctx.fillRect(0, 0, LEBAR, TINGGI)
    }

    const gelap = ctx.createLinearGradient(0, 0, 0, TINGGI)
    gelap.addColorStop(0, 'rgba(18,6,16,0.45)')
    gelap.addColorStop(0.5, 'rgba(18,6,16,0.25)')
    gelap.addColorStop(1, 'rgba(18,6,16,0.85)')
    ctx.fillStyle = gelap
    ctx.fillRect(0, 0, LEBAR, TINGGI)

    // bingkai putih
    ctx.fillStyle = 'rgba(251,241,230,0.95)'
    bulat(ctx, 70, 90, LEBAR - 140, 1090, 18)
    ctx.fill()
    gambarCover(ctx, foto, 96, 116, LEBAR - 192, 1038, 10)

    tulis(ctx, judul, LEBAR / 2, 1235, { font: CAPTION_FONT, warna: '#fbf1e6' })
    tulis(ctx, tanggal, LEBAR / 2, 1296, { font: TANGGAL_FONT, warna: 'rgba(251,241,230,0.7)', spasi: 5 })
  } else if (frame === 'kolase') {
    ctx.fillStyle = '#1c0a18'
    ctx.fillRect(0, 0, LEBAR, TINGGI)

    ctx.strokeStyle = 'rgba(255,255,255,0.18)'
    ctx.lineWidth = 3
    bulat(ctx, 30, 30, LEBAR - 60, TINGGI - 60, 30)
    ctx.stroke()

    gambarCover(ctx, foto, 60, 60, LEBAR - 120, 880, 18)

    const kotak = (LEBAR - 120 - 24) / 2
    gambarCover(ctx, kecilImg[0], 60, 964, kotak, kotak, 16)
    gambarCover(ctx, kecilImg[1], 60 + kotak + 24, 964, kotak, kotak, 16)

    tulis(ctx, judul, LEBAR / 2, 1262, { font: CAPTION_FONT, warna: '#f6cad4' })
    tulis(ctx, tanggal, LEBAR / 2, 1312, { font: TANGGAL_FONT, warna: 'rgba(246,202,212,0.6)', spasi: 4 })
  } else {
    // polaroid
    ctx.fillStyle = '#fbf1e6'
    ctx.fillRect(0, 0, LEBAR, TINGGI)

    gambarCover(ctx, foto, 66, 66, LEBAR - 132, 1080, 10)

    tulis(ctx, judul, LEBAR / 2, 1218, { font: CAPTION_FONT, warna: '#b9556e' })
    tulis(ctx, tanggal, LEBAR / 2, 1278, {
      font: TANGGAL_FONT,
      warna: 'rgba(185,85,110,0.65)',
      spasi: 5,
    })
  }

  return canvas
}

/** Unduh / bagikan kanvas. Prioritas share sheet di HP (bisa simpan ke galeri). */
export function unduhKanvas(canvas, namaFile = 'bingkai-kita.png') {
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        resolve('gagal')
        return
      }

      const file = new File([blob], namaFile, { type: 'image/png' })

      try {
        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file], title: 'Bingkai kita' })
          resolve('share')
          return
        }
      } catch {
        /* dibatalkan / tidak didukung -> lanjut download */
      }

      try {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = namaFile
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(url), 5000)
        resolve('unduh')
      } catch {
        resolve('gagal')
      }
    }, 'image/png')
  })
}
