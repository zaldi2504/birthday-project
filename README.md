# Website Happy Birthday Interaktif 🎂

Website ulang tahun satu halaman (single page) yang dibuat khusus untuk orang tersayang.
Dibangun dengan **React + Tailwind CSS + Vite**, tanpa dependensi animasi tambahan —
semua animasi (balon, hati, konfeti, mesin tik) ditulis manual.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # hasil produksi di folder dist/
npm run preview  # cek hasil build
```

## Yang perlu kamu isi (3 langkah)

### 1. Data personal — `src/data/config.js`
```js
namaKamu: 'Zaldi',
namaDia: 'Sayang',
panggilan: 'Macan',
tanggalLahir: '2005-12-11',   // 11 Desember 2005 -> genap 21 tahun
toleransiPerayaan: 30,        // masih mode "selamat ulang tahun" 30 hari setelahnya
tanggalJadian: '2022-12-14',  // dipakai untuk hitungan "sudah berapa lama bersama"
```
Countdown otomatis menghitung ulang tahun **berikutnya**. Kalau tanggalnya sudah lewat
tapi masih di dalam `toleransiPerayaan`, halaman tetap tampil dalam mode perayaan
(menampilkan umur tahun ini), lalu hitung mundur diarahkan ke ulang tahun berikutnya.

### 2. Foto — `public/images/`
Sudah terisi 8 foto (nama file sudah dirapikan ke huruf kecil tanpa spasi, mis.
`pelukan-pertama.jpg`, `anniversary-2.jpg`). Foto asli dengan nama panjang / format HEIC
dipindahkan ke `arsip-foto/` di root proyek agar tidak ikut terkirim ke browser.
Ganti atau tambah foto: simpan file baru di `public/images/`, lalu sesuaikan entri di
`src/data/photos.js`. Kalau sebuah file hilang, galeri tetap tampil rapi memakai bingkai
gradasi + caption (tidak ada ikon gambar rusak).

### 3. Musik — `public/music/`
Sudah terisi: `best-part.mp3` (Daniel Caesar — Best Part ft. H.E.R.). Kalau ingin mengganti
lagu, taruh file baru di `public/music/` lalu ubah `lagu` di `src/data/config.js`
(`src`, `judul`, `artis`). Musik tidak autoplay (diblokir browser); pengunjung menekan tombol
play di pojok kanan bawah.

## Struktur

```
birthday-project/
├── public/
│   ├── images/            # taruh foto di sini
│   └── music/             # taruh lagu di sini
├── src/
│   ├── components/
│   │   ├── Hero.jsx       # pembuka: balon, hati, bintang, judul
│   │   ├── Countdown.jsx  # hitung mundur ke 2 acara (birthday 17, anniversary 19)
│   │   ├── Invitation.jsx # undangan: waktu, dresscode, lokasi + fade-in scroll
│   │   ├── Timeline.jsx   # timeline kenangan (zig-zag, reveal on scroll)
│   │   ├── Gallery.jsx    # galeri foto + lightbox (Esc / ← / →)
│   │   ├── LoveLetter.jsx # surat cinta dengan efek mesin tik
│   │   ├── Surprise.jsx   # tombol kejutan: konfeti + kupon + alasan random
│   │   ├── MusicPlayer.jsx# pemutar musik latar (pojok kanan bawah)
│   │   ├── Footer.jsx     # penutup + tanda tangan
│   │   └── Reveal.jsx     # pembungkus animasi muncul saat scroll
│   ├── data/
│   │   ├── config.js      # nama, tanggal lahir, lagu
│   │   ├── photos.js      # daftar foto + caption
│   │   ├── timeline.js    # bab-bab kenangan
│   │   └── letter.js      # isi surat, alasan, isi kejutan
│   ├── hooks/
│   │   └── useReveal.js   # IntersectionObserver
│   ├── styles/index.css   # Tailwind + warna, tombol, kertas surat
│   ├── App.jsx
│   └── main.jsx
├── index.html             # font Google + meta
├── tailwind.config.js     # palet warna & keyframes animasi
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Detail interaksi

| Bagian | Interaksi |
| --- | --- |
| Hero | balon naik, hati terbang, bintang berkelip, tombol scroll |
| Countdown | berdetak tiap detik, otomatis mode "hari ini" saat tanggal tiba |
| Timeline | kartu muncul satu per satu saat discroll, garis emas di tengah |
| Gallery | hover zoom, lightbox dengan navigasi keyboard |
| Love Letter | teks diketik huruf per huruf, tombol lewati / baca ulang |
| Surprise | konfeti canvas, kupon cinta, tombol "kasih satu alasan lagi" |
| Music | tombol play/jeda + info kalau file lagu belum ada |

Palet: latar plum gelap `#120610`, krem `#fbf1e6`, rose `#e08a9e`, emas `#dcb26f`.
Font: Playfair Display (judul), Plus Jakarta Sans (isi), Dancing Script (tulisan tangan).

## Interaksi (state + localStorage)

| # | Interaksi | Lokasi | Penyimpanan |
| --- | --- | --- | --- |
| 1 | Tombol "Aku Sayang Kamu ❤️" → ledakan hati + pesan balasan | Hero | — |
| 2 | Kartu undangan bisa dibalik (3D flip) → pesan di baliknya | Invitation | — |
| 3 | Kuis 8 soal "Seberapa Kenal Kamu?" + skor persen | `Quiz.jsx` | `birthday.quiz.v1` |
| 6 | Tulis harapan untuk anniversary | `Wish.jsx` | `birthday.harapan.v1` |
| 7 | Tombol "Buka Kejutan" → konfeti + pesan acak | Surprise | — |
| 9 | Foto booth: upload / pilih dari galeri + bingkai polaroid | `PhotoBooth.jsx` | `birthday.fotobooth.v1` |
| 11 | Kotak pesan rahasia (acak, glow) | Surprise | — |
| 12 | Kartu ucapan interaktif: sampul → pesan (3D flip, hitung berapa kali dibuka) | `FlipCard.jsx` | `birthday.kartu.v1` |
| 13 | Wish list **date**: ide date siap klik + tanggal rencana + tanda selesai | `WishList.jsx` | `birthday.wishdate.v1` |
| 15 | Love Meter: slider 0–100%, pesan berubah + hati berdenyut | `LoveMeter.jsx` | `birthday.lovemeter.v1` |
| 14 | Countdown mencapai 0 → "Selamat Ulang Tahun! ❤️" + hati | Countdown | — |

Catatan: foto hasil **upload** hanya hidup selama sesi (object URL, tidak disimpan ke
localStorage karena ukurannya besar) — pilihan dari galeri dan tulisan bingkainya tetap
tersimpan. Semua data localStorage hanya ada di perangkat pengunjung, tidak dikirim ke mana pun.

## Animasi (framer-motion)

Halaman ini memakai **framer-motion** untuk seluruh animasi scroll. Semua nilai animasi
hanya menyentuh `transform` dan `opacity` (tidak ada `width`/`top`/`left` yang dipaksa
berubah), jadi browser bisa memakai compositor dan tetap 60fps.

| Bagian | Animasi |
| --- | --- |
| App | progress bar emas (spring), latar warna/lampu bergerak per section, garis pemisah tumbuh |
| Hero | parallax 6 lapisan (balon jauh vs dekat beda kecepatan), parallax mouse, teks muncul kata per kata |
| Countdown | digit bergulir (AnimatePresence), panel miring mengikuti scroll |
| Invitation | kartu flip 3D + tilt mengikuti scroll |
| Timeline | garis digambar mengikuti scroll (spring), titik pop dengan pegas |
| Gallery | kartu zoom-in + stagger, foto pan saat scroll, lightbox scale/fade |
| LoveLetter | kertas masuk miring (rotateX), teks tetap mesin tik |
| Surprise | konfeti + hati + kelopak canvas dengan fisika, pop-up buket bunga (bucket naik + bunga mekar), kartu ucapan 3D flip |

Semua hormati `prefers-reduced-motion` lewat `<MotionConfig reducedMotion="user">` dan
`useReducedMotion()`.

## Undangan dua acara

Semua detail acara diatur di `src/data/config.js` → `acara`, dan dipakai bersama oleh
`Countdown` dan `Invitation` (satu sumber data, tidak ada yang dobel):

```js
acara: {
  birthday:    { tanggal: '2026-12-17', jam: '14.00', dresscode: 'Atasan hitam', lokasi: '...' },
  anniversary: { tanggal: '2026-12-19', jam: '16.00', dresscode: 'Hitam–hitam', lokasi: '...' },
}
```

Ganti `lokasi` dengan tempat sebenarnya sebelum halaman dikirim.

## Catatan

- Responsif dari 320px sampai desktop lebar; menghormati `prefers-reduced-motion`.
- Tidak ada cookie, analytics, atau backend — cukup hosting statis (`dist/`).
- Proyek ini berdiri sendiri dan tidak menyentuh kode proyek lain.
