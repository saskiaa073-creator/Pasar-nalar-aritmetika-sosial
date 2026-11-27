# PasarNalar

Game belajar **Menghitung Persentase Untung dan Rugi** (Matematika SMP kelas VII). Aplikasi web yang bisa dibuka di browser dan dipasang di HP Android. Dikembangkan dengan model **ADDIE**, berlandaskan **Rigorous Mathematical Thinking (RMT)** dan **Cognitive Load Theory**.

> Mata kuliah Algoritma dan Pemrograman · S1 Pendidikan Matematika

## Dokumen Perencanaan

| File | Isi |
|---|---|
| [`PRD.md`](PRD.md) | Apa dan mengapa: analisis wawancara, matriks temuan → fitur, landasan RMT, fitur, rencana ADDIE |
| [`DESAIN.md`](DESAIN.md) | Bagaimana: prinsip tampilan, alur layar, model batang HB = 100%, data, arsitektur, catatan keputusan (§13) |
| [`CLAUDE.md`](CLAUDE.md) | Aturan kerja untuk Claude Code (dibaca otomatis) |

## Menjalankan Proyek

Butuh [Node.js](https://nodejs.org) versi 22.12 ke atas (disarankan versi LTS terbaru).

```bash
npm install            # sekali saja, memasang library
npm run dev            # buka http://localhost:5173 di browser
npm run dev -- --host  # coba di HP yang tersambung ke Wi-Fi yang sama
npm run test           # menjalankan semua tes
npm run lint           # memeriksa kerapian kode
npm run build          # membuat versi siap pakai di folder dist/
```

**Mencoba di HP:** jalankan `npm run dev -- --host`, lalu buka alamat `Network: http://192.168.x.x:5173` yang muncul di terminal dari browser HP.

**Versi online:** https://saskiaa073-creator.github.io/Pasar-nalar-aritmetika-sosial/ . Setiap push ke `main` otomatis dites, di-build, dan di-deploy oleh GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). Progresnya terlihat di tab **Actions** repositori.

**Mengulang dari awal:** tekan "Keluar" di Peta Pasar. Untuk menghapus semua data, hapus data situs di pengaturan browser.

## Struktur Singkat

```
src/
├── pages/       halaman (Masuk, CekPrasyarat, Peta, Level, …)
├── components/  komponen tampilan
├── konteks/     data siswa yang sedang masuk
├── lib/         logika murni: storage, format, penilaian, aturan peta
├── data/        peta.json dan bank soal (JSON)
└── types.ts     bentuk data
tests/           tes otomatis (Vitest)
```

## Status

ADDIE · Development · **Fase 1 selesai** (kerangka, F1 Masuk, F2 Cek Prasyarat + Peta). Berikutnya Fase 2.
