/**
 * Semua data personal ada di file ini.
 * Ganti nilainya, dan seluruh website ikut berubah.
 * (Ini satu-satunya file yang perlu kamu sentuh untuk kustomisasi cepat.)
 */
export const config = {
  // Nama kamu (yang membuat website ini)
  namaKamu: 'Zaldi',
  // Nama dia (yang berulang tahun)
  namaDia: 'Sayang',
  // Panggilan sayang yang dipakai di Hero
  panggilan: 'Macan',
  // Tanggal lahir: format YYYY-MM-DD (11 Desember 2005 -> genap 21 tahun di 2026)
  tanggalLahir: '2005-12-11',
  // Kota, dipakai di beberapa kalimat
  kota: 'Palembang',
  /**
   * Masa perayaan: berapa hari setelah tanggal lahir halaman masih menampilkan
   * mode "selamat ulang tahun" (umur tahun ini), sebelum beralih ke hitung
   * mundur ke ulang tahun berikutnya.
   */
  toleransiPerayaan: 30,
  // Tanggal jadian (dipakai untuk menghitung sudah berapa lama bersama)
  tanggalJadian: '2022-12-14',

  /**
   * Undangan: dua acara yang bakal kita rayakan.
   * Ubah tanggal/jam/dresscode/lokasi di sini — Countdown dan Invitation
   * membaca dari sumber yang sama.
   */
  acara: {
    birthday: {
      judul: 'Birthday',
      subjudul: 'Ultah kamu 🎂',
      tanggal: '2026-12-17',
      jam: '14.00',
      jamCasual: '2 siang',
      dresscode: 'atasan hitam aja, biar matching ✨',
      lokasi: 'Blok M',
      catatan:
        'Dateng ya. Aku udah siapin semuanya — termasuk doa yang belum sempet aku ucapin di hari ulang tahunmu 🥺',
    },
    anniversary: {
      judul: 'Anniversary',
      subjudul: '4 tahun kita 🥳',
      tanggal: '2026-12-19',
      jam: '16.00',
      jamCasual: '4 sore',
      dresscode: 'hitam-hitam, biar makin kece 🖤',
      lokasi: 'Beatriss Resto & Cafe',
      catatan: 'Hitam-hitam, tapi jangan hitam hatinya ya 😤',
    },
  },

  // Musik latar. File: public/music/best-part.mp3
  lagu: {
    src: '/music/best-part.mp3',
    judul: 'Best Part',
    artis: 'Daniel Caesar ft. H.E.R.',
  },
}

/**
 * Hitung ulang tahun berikutnya dari tanggal lahir.
 * Kalau hari ini tepat ulang tahun -> nextDate = hari ini (selisih 0).
 */
export function getNextBirthday(dateString = config.tanggalLahir, now = new Date()) {
  const [year, month, day] = dateString.split('-').map(Number)
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let target = new Date(now.getFullYear(), month - 1, day)

  if (target.getTime() < startOfToday.getTime()) {
    target = new Date(now.getFullYear() + 1, month - 1, day)
  }

  return target
}

/** Umur yang diraih pada ulang tahun berikutnya (dihitung dari tahun target). */
export function getTurningAge(dateString = config.tanggalLahir, now = new Date()) {
  return getStatusUlangTahun(dateString, now).usia
}

const SATU_HARI = 86_400_000

/** Tengah malam dari sebuah Date (supaya selisih hari tidak terpengaruh jam). */
function awalHari(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/**
 * Status lengkap: apakah sedang masa perayaan, umur yang ditampilkan,
 * dan tanggal untuk hitung mundur.
 *
 * Contoh: lahir 11 Des 2005, hari ini 15 Des 2026 (4 hari setelah ultah)
 *   -> { sedangPerayaan: true, hariKe: 4, usia: 21, ... }
 */
export function getStatusUlangTahun(dateString = config.tanggalLahir, now = new Date()) {
  const [tahunLahir, bulan, tanggal] = dateString.split('-').map(Number)
  const hariIni = awalHari(now)
  const ultahTahunIni = new Date(now.getFullYear(), bulan - 1, tanggal)
  const selisihHari = Math.round((hariIni.getTime() - ultahTahunIni.getTime()) / SATU_HARI)

  if (selisihHari >= 0 && selisihHari <= config.toleransiPerayaan) {
    return {
      sedangPerayaan: true,
      hariKe: selisihHari,
      usia: now.getFullYear() - tahunLahir,
      target: ultahTahunIni,
      hariLagi: 0,
    }
  }

  const target = getNextBirthday(dateString, now)
  return {
    sedangPerayaan: false,
    hariKe: 0,
    usia: target.getFullYear() - tahunLahir,
    target,
    hariLagi: Math.round((target.getTime() - hariIni.getTime()) / SATU_HARI),
  }
}

/** Umur berikutnya yang akan diraih (untuk hitung mundur). */
export function getNextAge(dateString = config.tanggalLahir, now = new Date()) {
  const tahunLahir = Number(dateString.split('-')[0])
  return getNextBirthday(dateString, now).getFullYear() - tahunLahir
}

/**
 * Sudah berapa lama bersama, dihitung dari tanggal jadian.
 * -> { tahun, bulan, hari, totalHari }
 */
export function getLamaBersama(dateString = config.tanggalJadian, now = new Date()) {
  const [tahun, bulan, tanggal] = dateString.split('-').map(Number)
  const mulai = new Date(tahun, bulan - 1, tanggal)
  const hariIni = awalHari(now)
  const totalHari = Math.round((hariIni.getTime() - mulai.getTime()) / SATU_HARI)

  let tahunBedha = hariIni.getFullYear() - mulai.getFullYear()
  let bulanBedha = hariIni.getMonth() - mulai.getMonth()
  let hariBedha = hariIni.getDate() - mulai.getDate()

  if (hariBedha < 0) {
    bulanBedha -= 1
    hariBedha += new Date(hariIni.getFullYear(), hariIni.getMonth(), 0).getDate()
  }
  if (bulanBedha < 0) {
    tahunBedha -= 1
    bulanBedha += 12
  }

  return { tahun: tahunBedha, bulan: bulanBedha, hari: hariBedha, totalHari }
}

/**
 * Ubah data acara (tanggal 'YYYY-MM-DD' + jam 'HH.MM') jadi objek Date.
 * Dipakai Countdown & Invitation.
 */
export function getWaktuAcara(acara) {
  const [tahun, bulan, tanggal] = acara.tanggal.split('-').map(Number)
  const [jam, menit = '0'] = acara.jam.split('.')
  return new Date(tahun, bulan - 1, tanggal, Number(jam), Number(menit))
}
