# PRD — PasarNalar: Game Belajar Persentase Untung dan Rugi Berbasis RMT

> **Product Requirements Document** · Versi 0.2 · Model pengembangan **ADDIE**. Dokumen ini adalah luaran tahap **Analysis** dan dasar tahap **Design**.
> Mata kuliah: Algoritma dan Pemrograman · Penyusun: (lihat pedoman wawancara) · Nama aplikasi masih nama kerja.
> Dokumen ini menjawab **APA** yang dibangun dan **MENGAPA**. Tampilan dan cara kerjanya ada di `DESAIN.md`; aturan kerja untuk Claude Code ada di `CLAUDE.md`.

---

## 1. Ringkasan

PasarNalar adalah aplikasi web mobile-first yang bisa **dipasang di HP Android seperti aplikasi** (Progressive Web App/PWA) dan juga dibuka di browser laptop. Materi yang dicakup adalah **Menghitung Persentase Untung dan Rugi** (Matematika kelas VII).

Tujuannya mengelola beban kognitif siswa saat mengerjakan soal cerita perdagangan:
- **Intrinsic load** (kerumitan materi) dikelola lewat tahapan dan prasyarat.
- **Extraneous load** (beban karena penyajian) diturunkan lewat sorot kata kunci, rumus yang modular, dan tampilan bersih.
- **Germane load** (usaha membangun pemahaman) dinaikkan lewat konteks jual-beli nyata, cek kewajaran, dan refleksi.

Dengan beban kognitif yang terkelola, literasi matematis siswa diharapkan meningkat.

Pendekatan pedagoginya mengikuti **Rigorous Mathematical Thinking (RMT)** dari Kinard & Kozulin:
- **Vygotsky**: alat psikologis (tanda, organizer grafis, rumus, bahasa matematika), konsep ilmiah, ZPD, dan Learning Activity.
- **Feuerstein**: Mediated Learning Experience (MLE), fungsi kognitif Input–Elaborasi–Output, Peta Kognitif, dan asesmen dinamis.

Di aplikasi ini, **aplikasi berperan sebagai mediator**. Aplikasi tidak memberi jawaban, tetapi memandu cara berpikir lewat pertanyaan terpimpin, alat visual, dan refleksi.

**Gagasan inti:** temuan wawancara menunjukkan masalah utama siswa adalah **tertukar menentukan pembagi (HB atau HJ)**. Dalam RMT, ini adalah masalah hubungan **bagian–keseluruhan**: Harga Beli adalah "keseluruhan = 100%". Karena itu, alat psikologis utama aplikasi adalah **model batang yang selalu menjadikan HB sebagai batang 100%**. Rumus persentase untung, persentase rugi, dan mencari harga awal semuanya dibaca dari satu model yang sama. Siswa memahami satu skema, bukan menghafal banyak rumus.

---

## 2. Latar Belakang & Masalah

| Masalah | Bukti wawancara (S01) | Kaitan teori |
|---|---|---|
| Tertukar pembagi HB/HJ pada rumus persentase | K01, K03, IL05, GL04 | RMT: konsep bagian-keseluruhan belum terbentuk sebagai konsep ilmiah; masih hafalan |
| Rumus dihafal terpisah-pisah dan sering terbalik | IL01, EL02 | RMT Bab 2: kritik orientasi hasil/hafalan; CLT: banyak unsur berinteraksi (intrinsic) |
| Banyak langkah harus diingat berurutan | IL02 | CLT: interaktivitas unsur tinggi → perlu segmentasi |
| Soal sulit jika yang diketahui persentase lalu ditanya harga awal | IL04, DS01 | Lompatan kompleksitas dan abstraksi (Peta Kognitif) |
| Kalimat soal panjang sehingga bingung mana HB dan mana HJ | EL01, EL05 | Extraneous load; fungsi kognitif fase **Input** |
| Tabel rumus padat, harus bolak-balik halaman | EL02 | Extraneous load: *split-attention* |
| Penjelasan terlalu cepat, langsung loncat ke diskon | EL04 | Pacing; ZPD dilompati |
| Paham saat dijelaskan, ragu saat mengerjakan sendiri | K02 | Belum terinternalisasi; perlu mediasi yang dipudarkan bertahap (fading) |

**Hipotesis produk:** Jika (1) HB selalu divisualkan sebagai keseluruhan 100%, (2) soal cerita dipecah menjadi tahap Input → Elaborasi → Output dengan sorot kata kunci, (3) rumus disajikan modular di tempat yang sama dengan soal, dan (4) bantuan diberikan bertingkat lalu dipudarkan, maka beban ekstrinsik turun, beban germane naik, dan siswa konsisten menempatkan HB sebagai pembagi.

---

## 3. Analisis Wawancara (Tahap Analysis ADDIE)

### 3.1 Identitas

| | |
|---|---|
| Instrumen | Kisi-Kisi dan Pedoman Wawancara Mendalam (dari dosen, disesuaikan ke materi) |
| Informan | **S01** · kelas IX · pernah mempelajari materi di kelas VII |
| Tanggal / durasi | Rabu, 4 November 2026 · 45 menit · rekaman disetujui |
| Artefak pemicu | PPT pembelajaran aritmetika sosial (untung dan rugi) dari media sosial |
| Target informan | Minimal 2 siswa. **S02 belum diwawancarai**, sehingga tabel ini perlu ditambah setelah S02. |

> ⚠️ **Catatan validitas data.** Lampiran H pada pedoman berisi *simulasi rekaan* yang "tidak boleh dilaporkan sebagai data lapangan". Jawaban di bagian E (data S01) hampir sama kata per kata dengan simulasi itu. **Pastikan jawaban di bagian E memang berasal dari transkrip rekaman S01.** Jika belum, ganti dengan transkrip asli sebelum dokumen ini dipakai sebagai dasar laporan.

### 3.2 Ringkasan Temuan per Kode Kisi-Kisi

| Kode | Indikator | Temuan S01 (ringkas) | Butir |
|---|---|---|---|
| K0 | Pengalaman & prasyarat | Paham HJ > HB berarti untung. Mulai bingung saat masuk rumus persentase. Guru menulis rumus lalu memberi contoh soal cerita; siswa paham saat dijelaskan, ragu saat mengerjakan sendiri. | K01–K03 |
| IL1 | Kompleksitas konsep | Paling sulit: rumus persentase rugi dan mencari HB jika diketahui HJ dan % untung. Rumus sering terbalik. | IL01 |
| IL2 | Interaktivitas unsur | Harus memisahkan HB dan HJ, menghitung selisih, lalu memasukkan ke rumus persen. Banyak langkah berurutan. | IL02, IL05 |
| IL3 | Prasyarat & variasi | Perlu lancar operasi pecahan, menyederhanakan, pecahan → persen. Pembagian angka besar tanpa kalkulator lama. Kesulitan naik saat yang diketahui adalah persentase. | IL03, IL04 |
| EL1 | Kejelasan instruksi | Kalimat soal panjang dan bertele-tele sehingga bingung mana HB dan mana HJ. Sulit mengubah cerita menjadi angka; takut salah memasukkan nilai ke rumus. | EL01, EL05 |
| EL2 | Tampilan & sumber | Tabel rumus di buku padat; bolak-balik halaman rumus dan contoh. Warna ramai dan teks panjang mengganggu. Ingin tampilan bersih dengan penekanan warna khusus untuk HB dan HJ. | EL02, EL03 |
| EL3 | Pacing & navigasi | Penjelasan terlalu cepat dan loncat ke diskon. Ingin bertahap: cari untung dulu, baru persentasenya. | EL04 |
| GL1 | Strategi memahami | Paling paham jika dihubungkan dengan jual-beli nyata/warung: untung dalam rupiah dulu, baru dijadikan persen. | GL01 |
| GL2 | Penalaran & refleksi | Mengecek kewajaran: untung kecil tetapi persen ratusan berarti pembagi keliru. Saat menjelaskan ke teman, jadi ingat pembagi selalu HB. | GL02, GL04 |
| GL3 | Umpan balik & transfer | Terbantu oleh contoh langkah demi langkah. Memakai pola kata kunci pertanyaan (besar untung / % untung / harga awal) untuk soal baru. | GL03, GL05 |
| DS | Rekomendasi desain | Ringkasan rumus interaktif, kalkulator langkah bertahap, latihan berjenjang dasar → lanjut. Bagian pembagi HB dan soal rumit dijelaskan pelan dengan petunjuk saat salah. Hindari teks teori panjang dan warna mencolok; rumus dipisah jelas; beri tahu bagian mana yang keliru. | DS01–DS03 |

### 3.3 Matriks Jejak Keputusan: Temuan → Fitur

Ini adalah pengembangan bagian F pedoman wawancara, ditambah kolom prinsip RMT. **Setiap fitur di §8 harus muncul di tabel ini.**

| ID | Bukti temuan | Interpretasi | Prinsip RMT / CLT | Keputusan fitur | Cara menguji |
|---|---|---|---|---|---|
| T1 | Tertukar pembagi HB/HJ (K01, K03, IL05) | Komponen rumus belum stabil (IL1) | Bagian-keseluruhan; bilangan sebagai rasio terhadap unit (Davydov): HB = unit = 100% | **F4 Model Batang HB=100%** + **F5 Kartu Rumus** yang menunjuk HB sebagai penyebut | Beri soal % untung dan % rugi; amati apakah siswa konsisten menaruh HB sebagai penyebut |
| T2 | Rumus % rugi dan mencari HB sulit, sering terbalik (IL01, IL04) | Rumus dihafal terpisah, bukan dipahami (IL1) | Konsep ilmiah bersifat sistematis dan generatif | **F4**: satu model untuk semua kasus (100% + p% = HJ; 100% − p% = HJ) | Siswa menyelesaikan soal mencari HB tanpa melihat daftar rumus |
| T3 | Banyak langkah berurutan (IL02) | Interaktivitas unsur tinggi (IL2) | Learning Activity: analisis tugas → perencanaan; CLT segmentasi | **F3 Soal 3 Tahap** + **F6 Kalkulator Langkah** | Waktu dan kesalahan per tahap tercatat; bandingkan antar-level |
| T4 | Prasyarat pecahan/persen dan pembagian besar (IL03) | Kesenjangan prasyarat (IL3) | ZPD; asesmen dinamis | **F2 Cek Prasyarat** → jalur adaptif; **F6** mengerjakan aritmetika berat | Siswa dengan skor prasyarat rendah diarahkan ke Pemanasan |
| T5 | Kalimat soal panjang, bingung HB/HJ (EL01, EL05) | Extraneous load dari struktur kalimat (EL1) | Fungsi kognitif **Input**: persepsi data jelas | **F3 tahap PAHAMI**: soal per kalimat + **sorot kata kunci** (otomatis → dipudarkan menjadi siswa yang menyorot) | Siswa mengidentifikasi HB, HJ, dan yang ditanya dengan benar |
| T6 | Tabel rumus padat, bolak-balik halaman (EL02) | *Split-attention* (EL2) | Alat psikologis: rumus dan persamaan | **F5 Kartu Rumus** muncul di layar soal, satu rumus sekali tampil | Tidak ada navigasi keluar dari layar soal untuk melihat rumus |
| T7 | Warna ramai, teks panjang; ingin warna khusus HB/HJ (EL03, DS03) | Fokus perhatian (EL2) | Tanda dan simbol: pengodean makna yang konsisten | **Kode warna tetap HB dan HJ** di teks, model, dan rumus; tampilan bersih (`DESAIN.md` §8) | Uji keterbacaan; siswa menunjuk HB/HJ berdasarkan warna |
| T8 | Terlalu cepat, loncat ke diskon (EL04) | Pacing (EL3) | ZPD; Peta Kognitif (kompleksitas naik bertahap) | **F2 Peta Berjenjang**: Tingkat 1 → 2 → 3, diskon hanya di Tantangan Transfer | Urutan level terkunci; tidak ada diskon sebelum Tingkat 3 |
| T9 | Paham bila dihubungkan dengan warung/jual-beli nyata (GL01) | Germane: representasi terhubung (GL1) | MLE: pemberian makna; konsep sehari-hari → ilmiah | Konteks warung/pasar; **rupiah dulu, baru persen** di setiap soal | Respons siswa pada angket kebermaknaan |
| T10 | Cek kewajaran persen terhadap uang (GL02) | Penalaran reflektif (GL2) | Fungsi **Output**; metakognisi | **F7 Tebak & Periksa**: prediksi sebelum menghitung, "masuk akal?" sesudahnya | Proporsi siswa yang memperbaiki jawaban setelah cek kewajaran |
| T11 | Jadi ingat pembagi HB saat menjelaskan ke teman (GL04) | Self-explanation (GL2) | MLE: resiprositas; bahasa matematika | **F9 "Jelaskan ke Teman"**: menyusun penjelasan kenapa pembaginya HB | Kualitas penjelasan (rubrik sederhana) |
| T12 | Terbantu contoh langkah demi langkah (GL03); butuh petunjuk saat salah (DS02) | Butuh mediasi yang dipudarkan (GL3) | ZPD; asesmen dinamis format *cake* | **F8 Bantuan Bertingkat** + contoh lengkap → contoh sebagian → mandiri | Jumlah bantuan per soal turun antar-level |
| T13 | Memakai pola kata kunci pertanyaan (GL05) | Transfer melalui pengenalan struktur (GL3) | Analisis tugas (Learning Activity) | **F3 tahap PAHAMI**: siswa memilih **jenis pertanyaan** (besar untung / % untung-rugi / harga awal) | Ketepatan memilih jenis pertanyaan |
| T14 | Ingin diberi tahu bagian yang keliru (DS03) | Umpan balik spesifik (GL3) | Diagnosis fase Input/Elaborasi/Output | **F8 Umpan Balik Diagnostik** | Siswa memperbaiki di langkah yang ditunjuk |
| T15 | Ingin ringkasan rumus interaktif, kalkulator bertahap, latihan berjenjang (DS01) | Kebutuhan pengorganisasian (DS) | Alat psikologis; Learning Activity | **F5**, **F6**, **F2** | Tingkat penyelesaian level |

---

## 4. Tujuan & Indikator Keberhasilan

### 4.1 Tujuan pembelajaran
1. Siswa dapat menentukan untung atau rugi dan besarnya dari HB dan HJ.
2. Siswa dapat menghitung persentase untung/rugi dengan **HB sebagai keseluruhan (100%)** dan menjelaskan alasannya.
3. Siswa dapat mencari HJ atau HB jika diketahui persentase untung/rugi.
4. Siswa dapat mengubah soal cerita menjadi representasi matematika (merumuskan), menghitung (menerapkan), lalu menafsirkan dan mengecek kewajaran hasil (menafsirkan).
5. Siswa dapat mentransfer skema yang sama ke situasi baru, misalnya diskon (transendensi MLE).

### 4.2 Indikator produk
| Indikator | Target awal | Cara ukur |
|---|---|---|
| Peningkatan skor pre-test → post-test | N-gain ≥ 0,3 | F10 |
| Ketepatan menempatkan HB sebagai pembagi | ≥ 80% soal di Tingkat 2–3 | Log jawaban + diagnosis |
| Bantuan per soal turun dari Tingkat 1 ke Tingkat 3 | Turun ≥ 30% | Log bantuan |
| Extraneous load (persepsi siswa) | Lebih rendah dari intrinsic load | Kuesioner beban kognitif IL/EL/GL (F11) |
| Usable di HP Android kelas bawah | Halaman pertama < 3 detik di 4G; tanpa scroll horizontal di 360 px | Lighthouse, uji di HP nyata |

> Angka target bersifat usulan. Diskusikan dengan dosen.

---

## 5. Pengguna

| Peran | Deskripsi | Kebutuhan utama |
|---|---|---|
| **Siswa (utama)** | SMP kelas VII, 12–14 tahun, kebanyakan memakai HP Android | Tidak tertukar HB/HJ, soal tidak bertele-tele, bantuan saat salah |
| **Peneliti/Guru (sekunder)** | Mahasiswa peneliti atau guru matematika | Data proses belajar untuk evaluasi ADDIE |

**Persona (dari S01):** Paham untung = HJ − HB. Ragu saat persentase dan takut pembaginya terbalik. Bingung pada soal panjang. Paling terbantu oleh contoh warung dan langkah bertahap. Tidak suka teks teori panjang dan warna ramai.

---

## 6. Landasan Teori → Keputusan Produk

| Prinsip | Sumber | Keputusan di aplikasi |
|---|---|---|
| MLE: Intensionalitas & Resiprositas | RMT Bab 4 | Tiap level dibuka dengan tujuan satu kalimat. Setiap langkah menuntut respons siswa. |
| MLE: Pemberian Makna | RMT Bab 4; T9 | Konteks warung/pasar; rupiah dulu baru persen. |
| MLE: Transendensi | RMT Bab 4; T13 | Refleksi "di mana lagi?" dan Tantangan Transfer (diskon). |
| Fungsi kognitif Input–Elaborasi–Output | RMT Bab 4–5; T3, T5, T10 | Soal 3 tahap: PAHAMI → HITUNG → PERIKSA. |
| Alat psikologis: organizer grafis | RMT Bab 1, 3, 5; T1, T2 | Model batang HB = 100%. |
| Alat psikologis: tanda & simbol | RMT Bab 1; T7 | Kode warna tetap untuk HB, HJ, untung, rugi. |
| Alat psikologis: rumus & persamaan | RMT Bab 1; T6 | Kartu Rumus ditautkan ke bagian model. |
| Alat psikologis: bahasa matematika | RMT Bab 1; T11 | "Jelaskan ke Teman". |
| Bilangan sebagai rasio terhadap unit (Davydov) | RMT Bab 3; T1 | Persen = perbandingan terhadap HB. |
| Learning Activity: analisis tugas → perencanaan → refleksi | RMT Bab 3; T13 | Pilih jenis pertanyaan → rencanakan langkah → refleksi. |
| ZPD + asesmen dinamis (*cake* & *sandwich*) | RMT Bab 3–4; T4, T12 | Bantuan bertingkat; Cek Prasyarat; Tes Awal → belajar → Tes Akhir. |
| Peta Kognitif (7 dimensi) | RMT Bab 4; T8 | Metadata tiap soal untuk mengurutkan kompleksitas dan abstraksi. |
| CLT: segmentasi, *split-attention*, *signaling* | Sweller; T3, T5, T6 | Satu tahap per layar, rumus di tempat, sorot kata kunci. |
| CLT: worked example → fading | Sweller, Renkl; T12 | Contoh lengkap → sebagian → mandiri; sorot otomatis → manual. |
| Pengukuran beban kognitif | Paas (1992); Leppink dkk. (2013); Klepsch dkk. (2017) | Skala usaha 1 butir per level; kuesioner IL/EL/GL di akhir. |

---

## 7. Ruang Lingkup Materi

Fokus: **Menghitung Persentase Untung dan Rugi** (kelas VII). Urutan mengikuti EL04 ("cari untung dulu, baru persentasenya") dan matriks pedoman (Level 1–3).

| Bagian | Isi | Alat utama | Miskonsepsi / temuan yang disasar |
|---|---|---|---|
| **P · Pemanasan Prasyarat** (adaptif) | Pecahan ↔ persen, menyederhanakan pecahan, "berapa persen a dari b" | Garis persen ganda, kotak 10×10 | IL03 |
| **Tingkat 1 · Hitung Untung/Rugi** | 1A Untung, rugi, atau impas? · 1B Besar untung/rugi dalam rupiah | Model batang (HB vs HJ) | Tertukar HB dan HJ (EL01) |
| **Tingkat 2 · Hitung Persentase** | 2A Persentase untung · 2B Persentase rugi | Model batang HB = 100% + Kartu Rumus | Pembagi HJ (K03, IL05); rumus % rugi (IL01) |
| **Tingkat 3 · Soal Cerita Gabungan** | 3A Mencari HJ jika diketahui HB dan % · 3B Mencari HB jika diketahui HJ dan % · 3C Soal cerita panjang multi-langkah | Model batang (100% ± p%) | IL04; "HB = HJ − p% × HJ" |
| **Tantangan Transfer** (opsional) | Diskon/rabat dengan skema yang sama (harga awal = 100%) | Model batang | GL3 transfer; EL04 (diskon setelah paham) |

Setiap sublevel berisi: **Kenalan** (istilah + contoh lengkap) → **Latihan Terbimbing** (contoh sebagian + soal dengan sorot otomatis) → **Mandiri** (soal 3 tahap, siswa menyorot sendiri).

---

## 8. Fitur MVP

Format: **ID · Nama** (temuan) · deskripsi · *kriteria diterima*

### F1 · Masuk dengan Kode Siswa
Siswa memasukkan **kode siswa** dari peneliti (mis. `S01`) dan nama panggilan opsional. Tanpa email atau password.
- [ ] Nama panggilan hanya disimpan di perangkat dan tidak ikut diekspor.
- [ ] Progres tersimpan dan bisa dilanjutkan.

### F2 · Cek Prasyarat & Peta Berjenjang (T4, T8, T15)
- Cek Prasyarat: 5 soal singkat pecahan/persen. Jika skor < 3, Pemanasan wajib; jika tidak, opsional.
- Peta pasar: Tingkat 1 → 2 → 3 → Tantangan, terbuka berurutan.
- [ ] Diskon tidak muncul sebelum Tingkat 3 selesai.

### F3 · Soal 3 Tahap (T3, T5, T13)
1. **PAHAMI (Input):** soal dipecah per kalimat. Kata kunci disorot dengan warna HB/HJ. Siswa memilih **jenis pertanyaan**: besar untung/rugi · persentase untung/rugi · harga awal/harga jual.
   - Pemudaran sorot: Latihan Terbimbing → sorot otomatis, siswa mengonfirmasi. Mandiri → siswa yang menyorot dan memberi label.
2. **HITUNG (Elaborasi):** siswa menaruh nilai pada model batang, lalu mengikuti Kalkulator Langkah.
3. **PERIKSA (Output):** cek kewajaran, tulis jawaban dengan satuan, pilih kesimpulan sesuai konteks.
- [ ] Satu tahap per layar; "Catatanku" (HB, HJ, ditanya) selalu terlihat di tahap 2–3.
- [ ] Tombol 🔊 membacakan soal jika perangkat mendukung.

### F4 · Model Batang HB = 100% (T1, T2)
Batang HB **selalu** menjadi batang acuan 100%. Batang HJ digambar lebih panjang (untung) atau lebih pendek (rugi). Selisihnya diberi label untung/rugi dalam rupiah dan persen.
- [ ] Kasus mencari harga awal: siswa menandai bahwa HJ = (100 + p)% atau (100 − p)% dari HB.
- [ ] Bisa dioperasikan dengan ketuk + isian angka (tidak wajib menyeret).

### F5 · Kartu Rumus Interaktif (T1, T6, T15)
Rumus muncul **di layar soal**, satu per satu, dan bagian-bagiannya ditautkan ke model batang: penyebut menyala dengan warna HB disertai label "HB = 100%".
- [ ] Kartu Rumus baru terbuka setelah siswa memakai model batang (konkret → simbol).
- [ ] Ada halaman "Rumusku" berisi ringkasan rumus yang sudah dibuka, setiap rumus dengan gambar model kecilnya.

### F6 · Kalkulator Langkah (T3, T4, T15)
Pemandu langkah berurutan: Langkah 1 cari besar untung/rugi (rupiah) → Langkah 2 bagi dengan **pembagi yang dipilih siswa** → Langkah 3 kali 100%. Pembagian angka besar dihitung oleh kalkulator, tetapi **pemilihan pembagi tetap dilakukan siswa**.
- [ ] Kalkulator tidak menyarankan pembagi.
- [ ] Setiap pilihan pembagi dicatat (data T1).

### F7 · Tebak & Periksa Kewajaran (T10)
Sebelum menghitung, siswa memprediksi kisaran persen. Sesudahnya, aplikasi membandingkan prediksi dengan hasil dan bertanya "masuk akal?". Contoh pertanyaan: "Untungnya Rp5.000 dari Rp50.000. Mungkinkah 1000%?"
- [ ] Jika hasil > 100% pada soal sederhana, muncul pertanyaan kewajaran sebelum jawaban dikirim.

### F8 · Bantuan Bertingkat & Umpan Balik Diagnostik (T12, T14)
- Tombol **"Bantu aku"**: 4 tingkat (Orientasi → Alat → Langkah → Contoh serupa dengan angka berbeda).
- Jawaban salah dicocokkan dengan pola kesalahan, lalu ditunjukkan **langkah mana yang keliru** dengan pertanyaan mediasi.
- [ ] Jawaban akhir tidak pernah diberikan langsung.
- [ ] Label fase (`input`/`elaborasi`/`output`) dan langkah yang keliru tersimpan.

### F9 · Jelaskan ke Teman (T11)
Di akhir Tingkat 2 dan 3, siswa menyusun penjelasan untuk "teman" (Kak Nala berpura-pura bingung). Siswa menyusun kartu kalimat atau mengetik bebas: "Kenapa pembaginya harga beli?"
- [ ] Teks disimpan untuk analisis kualitatif.

### F10 · Tes Awal & Tes Akhir
Soal setara tanpa bantuan. **Soal tes tidak sama dengan soal latihan dan bahan pemicu wawancara.**
- [ ] Skor per indikator (merumuskan/menerapkan/menafsirkan) dan waktu tercatat.

### F11 · Refleksi & Pengukuran Beban Kognitif
- Setiap akhir level: skala usaha mental 1–9 (Paas, 1992) dan kartu transendensi.
- Setelah Tes Akhir: kuesioner beban kognitif IL/EL/GL, **diadaptasi** dari Leppink dkk. (2013) atau Klepsch dkk. (2017). Butir diterjemahkan dan divalidasi sebelum dipakai; jangan mengarang butir baru.
- [ ] Bisa dilewati, tetapi tercatat "dilewati".

### F12 · Ekspor Data Peneliti
Halaman peneliti (PIN) untuk mengekspor CSV: kode siswa, skor, pilihan pembagi, bantuan, kesalahan, beban kognitif, refleksi.
- [ ] Tanpa server di MVP. Tidak ada nama asli dalam data.

---

## 9. Di Luar Lingkup (MVP)

- Materi aritmetika sosial lain (pajak, bruto-neto-tara, bunga) dan diskon sebagai materi utama
- Server, akun online, dashboard kelas real-time (opsional di fase lanjut)
- Leaderboard, timer wajib
- Chatbot AI bebas (bisa memberi jawaban langsung)
- Teks teori panjang (DS03)

---

## 10. Alur Pengguna Utama

```
Buka web / ikon di layar HP → Masuk (kode siswa)
  → (siswa baru) Tes Awal → Cek Prasyarat ─(skor rendah)→ Pemanasan wajib
  → Beranda (kartu "Lanjutkan belajar" + Jalur belajarmu)   ← siswa lama langsung ke sini
  → Tingkat 1 → Tingkat 2 → Tingkat 3 → Tantangan Transfer
       Level: Tujuan → Kenalan → Contoh lengkap → Contoh sebagian
              → Soal 3 tahap (PAHAMI → HITUNG → PERIKSA)
                  ↺ Bantuan bertingkat · ↺ Umpan balik diagnostik
              → (Tingkat 2–3) Jelaskan ke Teman
              → Refleksi + skala usaha
  → Tes Akhir → Kuesioner beban kognitif
```

---

## 11. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
|---|---|
| Platform | Web mobile-first + PWA yang bisa dipasang di Android ("Tambahkan ke layar utama"). Jika dosen mewajibkan file APK, bungkus dengan Capacitor di fase lanjut. |
| Performa | Bundel awal < 500 KB; halaman pertama < 3 detik di 4G |
| Offline | Bisa dipakai tanpa internet setelah dibuka sekali |
| Bahasa | Bahasa Indonesia singkat; satu kalimat soal ≤ 20 kata; tanpa paragraf teori panjang (DS03) |
| Tampilan | Bersih, warna tidak mencolok, kode warna HB/HJ konsisten (EL03, DS03) |
| Aksesibilitas | Kontras WCAG AA, target sentuh ≥ 44 px, teks soal ≥ 18 px, warna selalu disertai label |
| Etika & privasi | Kode informan saja; tanpa nama asli di data, repositori, maupun prompt AI. Persetujuan sekolah, orang tua/wali, dan siswa. |
| Pemeliharaan | Soal disimpan sebagai JSON, terpisah dari kode |

---

## 12. Data yang Dicatat

| Data | Untuk apa |
|---|---|
| Pilihan pembagi pada setiap soal persentase | Indikator utama T1 |
| Skor Tes Awal/Akhir per indikator literasi | Peningkatan hasil |
| Bantuan per soal (tahap, tingkat) | Potensi belajar (asesmen dinamis) |
| Kesalahan + fase + langkah | Diagnosis fungsi kognitif |
| Ketepatan sorot/label dan jenis pertanyaan | Indikator fase Input (T5, T13) |
| Prediksi vs hasil, perbaikan setelah cek kewajaran | Indikator metakognisi (T10) |
| Skala usaha + kuesioner IL/EL/GL | Pengukuran beban kognitif |
| Teks "Jelaskan ke Teman" dan refleksi | Analisis kualitatif |

---

## 13. Rencana Pengerjaan (ADDIE)

| ADDIE | Fase kerja | Isi | Output |
|---|---|---|---|
| **Analysis** | 0a | Wawancara S01 ✅, wawancara S02 ⏳, analisis kurikulum | §3 lengkap |
| **Design** | 0b | Finalkan PRD & DESAIN, rancang bank soal dan instrumen, konsultasi dosen | Dokumen disetujui |
| **Development** | 1 ✅ | Setup proyek, layout mobile, penyimpanan, F1, F2 (soal prasyarat masih contoh) | Kerangka aplikasi |
| | 2 | F3, F4, F5, F6: satu sublevel (2A) berjalan penuh | Prototipe inti |
| | 3 | F7, F8, F9, F11 (skala usaha) | Mediasi lengkap |
| | 4 | Bank soal semua tingkat, F10; validasi ahli materi & media | Konten tervalidasi |
| | 5 | F12, PWA/offline, uji di HP Android nyata | Versi uji coba |
| **Implementation** | 6 | Uji coba kelompok kecil, lalu uji lapangan | Data penggunaan |
| **Evaluation** | Formatif di tiap fase; sumatif setelah fase 6 | Revisi + laporan |

---

## 14. Risiko & Mitigasi

| Risiko | Mitigasi |
|---|---|
| Data S01 tercampur dengan simulasi (lampiran H) | Cocokkan dengan rekaman; tambahkan S02 |
| Sorot otomatis membuat siswa pasif (Input tidak terlatih) | Pemudaran: sorot otomatis hanya di Latihan Terbimbing |
| Kalkulator membuat siswa tidak berpikir | Kalkulator hanya untuk aritmetika; pembagi dipilih siswa |
| Siswa menekan bantuan terus-menerus | Jeda 10 detik; bantuan tingkat 3–4 mengurangi bintang |
| Validitas soal dan instrumen | Validasi ahli sebelum uji coba |
| localStorage terhapus | Ekspor setelah setiap sesi |

---

## 15. Pertanyaan Terbuka

1. Apakah dosen mewajibkan **APK Android**, atau PWA yang bisa dipasang di Android sudah cukup?
2. Kapan wawancara S02? Apakah temuannya mengubah matriks §3.3?
3. Instrumen beban kognitif yang dipakai: Leppink (2013) atau Klepsch (2017)? Siapa yang menerjemahkan dan memvalidasi?
4. Apakah Tantangan Transfer (diskon) masuk MVP atau fase lanjut?
5. Desain uji coba: satu kelompok pre-post, atau dengan kelas pembanding?