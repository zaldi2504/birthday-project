/**
 * Soal kuis "Coba tebak, aku seberapa kenal kamu?".
 * Jawaban benar ada di index `jawaban` (mulai dari 0).
 */
export const quiz = [
  {
    tanya: 'Pertama kali kita ketemu di mana, coba?',
    pilihan: ['Sekelas', 'SMA, beda kelas', 'Kantin', 'DM Instagram'],
    jawaban: 1,
    catatan: 'Kamu tiap hari nyamperin kelasku, katanya mau ketemu sahabatmu. Katanya 😏',
  },
  {
    tanya: 'Kenapa dulu kamu sering nongkrong di kelasku?',
    pilihan: ['Pinjam buku', 'Karena sahabatmu di situ', 'Ada tugas kelompok', 'Deket kantin'],
    jawaban: 1,
    catatan: 'Alasan resminya sahabat. Alasan aslinya… aku masih penasaran 🙃',
  },
  {
    tanya: 'Aku nggak di-follback di second account-mu berapa lama?',
    pilihan: ['Tiga hari', 'Tiga minggu', 'Tiga bulan', 'Langsung follback'],
    jawaban: 2,
    catatan: 'Tiga bulan aku pura-pura nggak ngitung 🙃',
  },
  {
    tanya: 'Pas ulang tahunmu, aku dateng bawa apa?',
    pilihan: ['Kue', 'Bunga', 'Boneka', 'Surat'],
    jawaban: 1,
    catatan: 'Dan kamu malah peluk duluan. Aku bingung sampai sekarang 😅',
  },
  {
    tanya: 'Malam tahun baru pertama kita ngapain?',
    pilihan: ['Nonton kembang api', 'Teleponan berjam-jam', 'Tidur lebih awal', 'Chat bentar terus tidur'],
    jawaban: 1,
    catatan: 'Belum ada status, tapi udah kayak orang pacaran 😌',
  },
  {
    tanya: 'Tanggal jadian kita?',
    pilihan: ['14 Desember 2021', '14 Desember 2022', '17 Desember 2022', '19 Desember 2023'],
    jawaban: 1,
    catatan: 'Tanggalnya ditentuin di Januari, tapi dihitung dari Desember 😌',
  },
  {
    tanya: 'Lagu yang muter di halaman ini apa?',
    pilihan: ['Best Part — Daniel Caesar', 'Until I Found You', 'Perfect — Ed Sheeran', 'Yellow — Coldplay'],
    jawaban: 0,
    catatan: 'Karena kamu emang best part-nya hari-hariku ❤️',
  },
  {
    tanya: 'Aku panggil kamu apa di halaman ini?',
    pilihan: ['Sayang', 'Ayang', 'Macan', 'Beb'],
    jawaban: 2,
    catatan: 'Kecil sih, tapi jangan diganggu 😤',
  },
]

/** Pesan hasil akhir kuis, dipilih sesuai skor (persen). */
export const pesanSkor = [
  { min: 100, teks: 'Wah, kamu kenal aku banget! 100% ❤️ Nggak ada yang meleset — kamu yakin nggak ikut nulis halamannya? 😏' },
  { min: 80, teks: 'Kamu kenal aku banget! Sisanya nanti aku ceritain sambil ngopi ☕' },
  { min: 60, teks: 'Lumayan! Kayaknya ada beberapa cerita yang belum sempet aku ceritain deh 😅' },
  { min: 40, teks: 'Yah, kamu cuma kenal aku segini 😅 Nggak apa-apa, kita ulang ingatannya bareng-bareng ya' },
  { min: 0, teks: 'Yaah… kamu lupa banyak hal 😭 Tapi tenang, aku inget semuanya. Nanti aku ceritain pelan-pelan ❤️' },
]
