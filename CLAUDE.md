# CLAUDE.md

File ini dibaca otomatis oleh Claude Code setiap sesi. **Baca dua dokumen ini sebelum menulis kode:**

@PRD.md
@DESAIN.md

---

## Tentang Proyek

**PasarNalar**: game belajar **Menghitung Persentase Untung dan Rugi** (Matematika kelas VII). Aplikasi web mobile-first yang bisa dipasang di Android (PWA).
- Penelitian pengembangan **ADDIE**. Tahap Analysis (wawancara S01) sudah selesai; dokumen ini dipakai pada tahap Design → Development.
- Tujuan: mengelola beban kognitif (intrinsic, extraneous, germane) agar literasi matematis siswa meningkat.
- Pendekatan: **Rigorous Mathematical Thinking (RMT)**, gabungan alat psikologis Vygotsky + Mediated Learning Experience Feuerstein.
- Gagasan inti: **Harga Beli (HB) selalu menjadi keseluruhan 100%** pada model batang (menjawab temuan utama: siswa tertukar pembagi HB/HJ).
- Pemilik: mahasiswa S1 Pendidikan Matematika, mata kuliah Algoritma dan Pemrograman, masih pemula dalam pemrograman. **Jelaskan setiap perubahan dengan bahasa sederhana.**

## Tech Stack

Vite · React · TypeScript (`strict`) · Tailwind CSS · React Router · `localStorage` via `src/lib/storage.ts` · `vite-plugin-pwa` · Vitest + Testing Library.
**Jangan menambah library tanpa bertanya.** Sebutkan nama, ukuran, dan alasannya.

## Perintah

```bash
npm install            # sekali
npm run dev            # http://localhost:5173
npm run dev -- --host  # coba di HP pada Wi-Fi yang sama
npm run build
npm run test
npm run lint
```

## Struktur

Ikuti `DESAIN.md` §12.
- `src/data/`: semua soal dalam JSON, tidak boleh di-hardcode di komponen.
- `src/lib/`: logika murni (penilaian, diagnosis, storage, format, ekspor), wajib ada tes.

## Aturan Pedagogis (WAJIB)

Berasal dari RMT, Cognitive Load Theory, dan temuan wawancara (kode T1–T15 di PRD §3.3). Jika sebuah permintaan bertentangan dengan aturan ini, ingatkan pemilik proyek sebelum mengerjakan.

1. **HB = 100%.** Setiap soal persentase memakai `ModelBatang` dengan HB sebagai batang acuan. Jangan menampilkan rumus persentase yang tidak menautkan penyebutnya ke HB. (T1, T2)
2. **Jangan pernah menampilkan jawaban akhir** sebelum siswa mencoba. Bantuan tingkat 4 berupa contoh serupa dengan angka berbeda.
3. **Pembagi dipilih siswa.** `KalkulatorLangkah` boleh menghitung aritmetika, tetapi tidak boleh menyarankan atau mengisi pembagi. (T3, T4)
4. **Satu tahap per layar:** PAHAMI (Input) → HITUNG (Elaborasi) → PERIKSA (Output). "Catatanku" sticky di tahap 2–3.
5. **Rupiah dulu, baru persen. Model dulu, baru rumus.** `KartuRumus` terbuka setelah model batang dipakai. (T9)
6. **Rumus ada di layar soal**, satu kartu sekali tampil, tanpa pindah halaman. (T6)
7. **Kode warna tetap:** HB biru, HJ oranye, untung hijau, rugi merah tua. Jangan pakai warna-warna ini untuk hal lain, dan selalu sertai label teks. "Belum tepat" berwarna amber. (T7)
8. **Sorot kata kunci memudar:** otomatis di Latihan Terbimbing, manual di Mandiri. (T5)
9. **Umpan balik menunjuk langkah yang keliru** dan berbentuk pertanyaan mediasi, dengan label fase `input` | `elaborasi` | `output`. (T14)
10. **Urutan berjenjang terkunci:** Tingkat 1 → 2 → 3 → Tantangan. Diskon hanya di Tantangan Transfer. (T8)
11. **Layar tenang dan teks pendek:** tanpa timer, animasi dekoratif, suara latar, atau paragraf teori panjang. Tanpa leaderboard.
12. Setiap level dibuka dengan **tujuan** dan ditutup dengan **refleksi transendensi** + skala usaha 1–9.
13. **Catat semua event penelitian:** label kata kunci, jenis pertanyaan, pilihan pembagi, prediksi, cek kewajaran, bantuan, kesalahan, refleksi.

## Aturan Konten

- Materi hanya **persentase untung dan rugi** (+ diskon sebagai transfer). Jangan menambah pajak, bunga, bruto-neto-tara tanpa persetujuan.
- Bahasa Indonesia singkat; satu kalimat soal ≤ 20 kata.
- Konteks warung, pasar, jualan online, koperasi sekolah.
- Format melalui `src/lib/format.ts`: `Rp600.000`, `20%`.
- **Periksa ulang setiap hitungan soal** dan tuliskan pengecekannya. Satu angka salah merusak validitas penelitian.
- Soal latihan **tidak boleh sama** dengan soal Tes Awal/Akhir maupun bahan pemicu wawancara.
- Karakter mediator: **Kak Nala** (orisinal). Jangan memakai karakter atau merek milik pihak lain.
- Butir kuesioner beban kognitif hanya diambil dari instrumen yang disetujui pemilik proyek (Leppink dkk., 2013 / Klepsch dkk., 2017). **Jangan mengarang butir.**

## Etika & Privasi

- Gunakan **kode informan** (S01, S02). Jangan menulis nama siswa di kode, data, commit, maupun prompt.
- Data yang diekspor hanya kode siswa; nama panggilan tetap di perangkat.
- Jangan menambahkan analitik pihak ketiga atau pengiriman data ke server tanpa persetujuan.

## Aturan Kode

- Komponen fungsional + hooks; hindari `any`.
- Nama komponen berbahasa Indonesia sesuai `DESAIN.md` (`ModelBatang.tsx`).
- Logika penilaian/diagnosis ditaruh di `src/lib/` beserta tesnya, bukan di komponen.
- Mobile-first 360 px; target sentuh ≥ 44 px; teks soal ≥ 18 px; hormati `prefers-reduced-motion`.

## Cara Kerja

- Kerjakan **satu fase** dari PRD §13 per sesi.
- Sebelum fitur besar: tulis rencana singkat (file yang dibuat/diubah) dan tunggu persetujuan.
- Sesudahnya: jalankan `npm run build` + `npm run test`, lalu jelaskan perubahan dan cara mencobanya di HP.
- Jika keputusan desain berubah, **perbarui PRD/DESAIN juga** (jejak keputusan ADDIE).
- Jika ragu soal teori, tanyakan. Jangan mengarang rujukan.

## Definisi Selesai

- [ ] Memenuhi kriteria diterima di PRD §8 dan tercantum di matriks §3.3
- [ ] Tidak melanggar Aturan Pedagogis
- [ ] Rapi di 360 px dan 1280 px
- [ ] Build dan tes lolos
- [ ] Event penelitian tercatat

## Status Saat Ini

- ADDIE: **Development**. Fase 1 selesai (27-11-2026): kerangka aplikasi, rute, `storage.ts`, F1 Masuk, F2 Cek Prasyarat + Peta Berjenjang.
- Isi Tes Awal/Akhir, Level, Rumusku, dan Peneliti masih halaman sementara.
- Soal prasyarat di `src/data/soal/prasyarat.json` masih **contoh** dan belum divalidasi.
- Masih tertunda dari tahap sebelumnya: wawancara S02, konsultasi PRD/DESAIN dengan dosen, dan pencocokan data S01 dengan rekaman (PRD §3.1).
- Berikutnya: Fase 2 (F3–F6, sublevel 2A berjalan penuh).
- Keputusan development dicatat di `DESAIN.md` §13.

*(Perbarui bagian ini setiap akhir fase.)*