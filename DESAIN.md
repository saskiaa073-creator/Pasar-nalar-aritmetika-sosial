# DESAIN — PasarNalar

> Dokumen tahap **Design** (ADDIE). Isinya **BAGAIMANA** aplikasi terlihat dan bekerja: prinsip tampilan, alur layar, komponen, model data, dan arsitektur.
> Kebutuhan dan alasannya ada di `PRD.md` (kode **T1–T15** merujuk ke matriks temuan di PRD §3.3). Jika dua dokumen bertentangan, **PRD yang menang**, lalu perbarui dokumen ini.

---

## 1. Prinsip Desain

Prinsip 1–5 menurunkan **extraneous load**. Prinsip 6–8 mengelola **intrinsic load** dan menaikkan **germane load**.

| # | Prinsip | Artinya di layar | Dasar |
|---|---|---|---|
| 1 | **Satu langkah, satu layar** | Soal, alat, dan jawaban tidak tampil sekaligus | CLT segmentasi · T3 |
| 2 | **Rumus ada di tempat soal** | Kartu Rumus muncul di layar soal; tidak perlu pindah halaman | Split-attention · T6 (EL02) |
| 3 | **Warna = makna, selalu sama** | HB selalu biru, HJ selalu oranye, di teks, model, maupun rumus | Tanda & simbol RMT · T7 (EL03) |
| 4 | **Bersih dan pendek** | Tanpa paragraf teori; satu kalimat ≤ 20 kata; warna lembut | T7 (DS03) |
| 5 | **Tenang saat berpikir** | Tanpa timer, animasi dekoratif, atau suara latar di layar soal | CLT |
| 6 | **HB adalah 100%** | Setiap soal persentase memakai model batang dengan HB sebagai batang acuan | Bagian-keseluruhan · T1, T2 |
| 7 | **Rupiah dulu, baru persen; konkret dulu, baru rumus** | Besar untung dihitung dalam rupiah sebelum dijadikan persen; rumus muncul setelah model | GL01 · concreteness fading · T9 |
| 8 | **Bertanya, bukan memberi tahu; bantuan memudar** | Umpan balik berupa pertanyaan; sorot otomatis dan contoh berkurang seiring level | MLE · ZPD · T12 |

---

## 2. Peta Layar

```
/                Masuk (kode siswa, nama panggilan opsional)
/tes-awal        Tes Awal (tanpa bantuan)
/cek-prasyarat   5 soal pecahan/persen → menentukan jalur
/beranda         Beranda: sapaan, Lanjutkan belajar, ringkasan, Jalur belajarmu
/peta            Peta Pasar: daftar semua level + cara membukanya
/level/:id       Tujuan → Kenalan → Contoh → Soal 3 tahap → (Jelaskan ke Teman) → Refleksi
/rumusku         Ringkasan rumus yang sudah dibuka (masing-masing dengan gambar model)
/profil          Kode siswa, ubah nama panggilan (hanya di perangkat), Keluar
/tes-akhir       Tes Akhir + kuesioner beban kognitif
/peneliti        PIN → ringkasan & ekspor CSV
```

**Setelah Masuk:**
- Siswa baru: Masuk → Tes Awal → Cek Prasyarat → **Beranda**. Tes Awal wajib sebelum belajar, supaya skornya mengukur kemampuan *sebelum* belajar (validitas pre-test).
- Siswa lama (Cek Prasyarat sudah dikerjakan): Masuk → **Beranda**.

**Navigasi bawah** (hanya di /beranda, /peta, /rumusku, /profil): **Beranda · Peta · Rumusku · Profil**.
- Ikon garis SVG satu warna (`Ikon.tsx`), bukan emoji, karena warna emoji bisa bentrok dengan warna makna (Aturan 7).
- Menu aktif ditandai garis atas cokelat dan teks tebal.
- Di dalam level, navigasi bawah disembunyikan agar siswa fokus. Tombol ✕ di level kembali ke halaman sebelumnya (Beranda atau Peta).

### 2.1 Anatomi Beranda (360 px)

```
┌──────────────────────────────┐
│ (Kak Nala) Selamat pagi, Kawan!  ★ 5 │  ← sapaan sesuai jam; bintang = warna accent
├──────────────────────────────┤
│ ▓ Lanjutkan belajar        ▓ │  ← kartu --primary, teks putih/krem
│ ▓ 1B · Besar untung/rugi   ▓ │
│ ▓ Soal 2 dari 4  [███░░░░] ▓ │  ← tanpa animasi
│ ▓ [   Lanjut belajar   ]   ▓ │
├──────────────────────────────┤
│ [✓ 2 level] [◺ 0 rumus] [🏅 0 lencana] │
├──────────────────────────────┤
│ Jalur belajarmu   ● selesai ◯ terbuka 🔒 terkunci │
│ ┌ Tingkat 1 ─────── 1/2 ┐    │
│ │ (✓)━━━━━━━━━(1B)      │    │  ← lingkaran tersambung garis
│ └───────────────────────┘    │
├──────────────────────────────┤
│ Beranda · Peta · Rumusku · Profil │
└──────────────────────────────┘
```

| Bagian | Aturan |
|---|---|
| Sapaan | Pagi 04.00–10.59 · siang 11.00–14.59 · sore 15.00–17.59 · malam 18.00–03.59. Tanpa nama panggilan → "Selamat pagi!". Avatar Kak Nala: SVG orisinal sementara (cokelat/krem saja). |
| Bintang | Jumlah bintang semua level (`progres.bintang`, mulai Fase 3). Bukan peringkat. |
| Lanjutkan belajar | Urutan: (1) level dengan posisi soal, (2) level terakhir yang dibuka dan masih terbuka, (3) level berikutnya menurut peta. Belum mulai: jalur wajib → "Mulai dari Pemanasan"; jalur langsung → "Mulai dari 1A · …". Cek Prasyarat belum dikerjakan → "Mulai tes". Semua selesai → "Ke Tes Akhir". |
| Progress bar | Posisi soal di dalam level (Fase 2). Sebelum soal ada: sublevel selesai di tingkat yang sama. |
| Kartu ringkas | Level selesai · rumus dibuka (`progres.rumusDibuka`, Fase 2) · lencana (`progres.lencana`, Fase 3). |
| Jalur belajarmu | Satu kartu per tingkat. Selesai = lingkaran `--primary` + centang. Terbuka = lingkaran krem + garis `--focus`. Terkunci = lingkaran `--muted` + gembok, tidak bisa diketuk. Status juga dibacakan sebagai teks ("1B …, terbuka."). |
| Tidak ada | Leaderboard, timer, streak harian, animasi (DESAIN §9, Aturan 11). |

---

## 3. Peta Berjenjang

```
          [Tes Awal] → [Cek Prasyarat]
                            │ skor < 3
                            ▼
                    🧺 Pemanasan (pecahan ↔ persen)
                            │
  ① Tingkat 1  Hitung Untung/Rugi     1A Untung/rugi/impas?   1B Besarnya (Rp)
                            │
  ② Tingkat 2  Hitung Persentase      2A % untung             2B % rugi
                            │
  ③ Tingkat 3  Soal Cerita Gabungan   3A Cari HJ   3B Cari HB   3C Cerita panjang
                            │
  ⭐ Tantangan Transfer (TD): Diskon (opsional)
                            │
                       [Tes Akhir]
```

Urutan ini menjawab EL04 ("bertahap: cari untung dulu, baru persentasenya; jangan loncat ke diskon").

**Aturan buka-kunci** (`src/lib/peta.ts`):
- Semua level terkunci sampai Cek Prasyarat selesai.
- Sublevel terbuka **berurutan**: P → 1A → 1B → 2A → 2B → 3A → 3B → 3C → TD.
- P wajib jika skor < 3, opsional jika tidak.
- Level terkunci juga tidak bisa dibuka lewat alamat langsung.

Lencana tingkat memakai angka dalam lingkaran netral (bukan 🟦🟨🟧), karena biru dan oranye adalah warna HB/HJ (Aturan 7).

---

## 4. Alur Satu Level

```
┌─────────────────────────────────────────────────────────────┐
│ 1 TUJUAN          "Kamu akan bisa menghitung persen untung  │ MLE: Intensionalitas
│                    dari harga beli."  [Kenapa penting?]     │ + Makna
├─────────────────────────────────────────────────────────────┤
│ 2 KENALAN         Kartu: Harga Beli (HB) 🟦 · Harga Jual     │ Pre-training (singkat,
│                    (HJ) 🟧 · Untung · Rugi                   │ bergambar, tanpa teori)
├─────────────────────────────────────────────────────────────┤
│ 3 CONTOH LENGKAP  Cerita warung, diselesaikan langkah demi  │ Worked example (GL03)
│                    langkah; ketuk "Kenapa?" di tiap langkah  │
├─────────────────────────────────────────────────────────────┤
│ 4 CONTOH SEBAGIAN Langkah terakhir dikosongkan              │ Fading
├─────────────────────────────────────────────────────────────┤
│ 5 SOAL 3 TAHAP    PAHAMI → HITUNG → PERIKSA (2–4 soal)       │ Input → Elaborasi →
│                    Latihan: sorot otomatis · Mandiri: manual │ Output
├─────────────────────────────────────────────────────────────┤
│ 6 JELASKAN KE     (Tingkat 2–3) "Kak Nala bingung, kenapa    │ Self-explanation
│   TEMAN            pembaginya HB? Bantu jelaskan!"           │ (GL04) · T11
├─────────────────────────────────────────────────────────────┤
│ 7 REFLEKSI        "Di mana lagi cara ini dipakai?"           │ Transendensi
│                    + skala usaha 1–9                         │ + ukur beban
└─────────────────────────────────────────────────────────────┘
```

**Expertise reversal:** jika siswa benar tanpa bantuan di 2 soal pertama, tampilkan tombol "Aku sudah paham, langsung soal" pada level berikutnya.

---

## 5. Anatomi Layar Soal 3 Tahap

Lebar acuan 360 px. Contoh: sublevel 2A, mode Mandiri.

### Tahap 1 · PAHAMI (Input) · T5, T13

```
┌──────────────────────────────┐
│ ✕   2A · % Untung      1/3   │
│ ● PAHAMI ○ HITUNG ○ PERIKSA  │
├──────────────────────────────┤
│ Ketuk angka, lalu beri label │
│                         🔊   │
│ ┌──────────────────────────┐ │
│ │ Bu Sari membeli 1 lusin  │ │  ← soal per kalimat
│ │ kaos seharga Rp600.000.  │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Setiap kaos dijual       │ │
│ │ Rp60.000.                │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Berapa persen untung     │ │
│ │ Bu Sari?                 │ │
│ └──────────────────────────┘ │
│ Label: [🟦 HB] [🟧 HJ] [❓ Ditanya]│
│                              │
│ Soal ini menanyakan…         │  ← jenis pertanyaan (GL05)
│ ( ) besar untung/rugi (Rp)   │
│ ( ) persen untung/rugi       │
│ ( ) harga awal / harga jual  │
├──────────────────────────────┤
│ [💡 Bantu aku]    [Lanjut →] │
└──────────────────────────────┘
```

**Pemudaran sorot:**
| Mode | Perilaku |
|---|---|
| Contoh | Kata kunci sudah disorot dan diberi label |
| Latihan Terbimbing | Kata kunci disorot otomatis; siswa **mengonfirmasi** labelnya (HB/HJ/ditanya) |
| Mandiri | Tanpa sorot; siswa mengetuk dan memberi label sendiri |

Jika label keliru, umpan balik berupa pertanyaan: "Rp60.000 itu harga untuk berapa kaos? Apakah itu harga jual semuanya?"

### Tahap 2 · HITUNG (Elaborasi) · T1, T3, T10

```
┌──────────────────────────────┐
│ 📌 Catatanku (sticky)        │
│ 🟦 HB Rp600.000 (12 kaos)    │
│ 🟧 HJ Rp60.000/kaos ❓ % untung│
├──────────────────────────────┤
│ Tebak dulu: untungnya…       │  ← prediksi (GL02)
│ ( ) < 10% (•) 10–30% ( ) >30%│
├──────────────────────────────┤
│  🟦 HB = 100%                │  ← Model Batang
│ [████████████████]           │
│  🟧 HJ                       │
│ [████████████████▒▒▒]        │
│                  └untung┘    │
├──────────────────────────────┤
│ Langkah 1 · Besar untung (Rp)│  ← Kalkulator Langkah
│  HJ total  [720.000]         │
│  − HB      [600.000]         │
│  = untung  [120.000] ✓       │
│ Langkah 2 · Bandingkan dengan│
│  yang 100%                   │
│  120.000 ÷ [ pilih ▾ ]       │  ← siswa memilih pembagi
│            🟦 HB / 🟧 HJ     │
│ Langkah 3 · × 100% = [ ] %   │
│                              │
│ 📐 Kartu Rumus (terbuka)     │
│ % untung = untung ÷ 🟦HB ×100%│ ← penyebut menyala biru
├──────────────────────────────┤
│ [💡 Bantu aku]    [Lanjut →] │
└──────────────────────────────┘
```

### Tahap 3 · PERIKSA (Output) · T10, T14

```
┌──────────────────────────────┐
│ 📌 Catatanku ▾               │
├──────────────────────────────┤
│ Hasilmu: 20%                 │
│ Tebakanmu: 10–30% ✓          │
├──────────────────────────────┤
│ Masuk akal?                  │
│ Untung Rp120.000 dari modal  │
│ Rp600.000. Sekitar 1/5?      │
│ (•) Ya  ( ) Cek lagi         │
├──────────────────────────────┤
│ Pilih kesimpulan:            │
│ ( ) Bu Sari untung 20%.      │
│ ( ) Bu Sari untung Rp20.     │
│ ( ) Bu Sari rugi 20%.        │
├──────────────────────────────┤
│ [💡 Bantu aku]    [Selesai ✓]│
└──────────────────────────────┘
```

---

## 6. Komponen Alat Psikologis

| Komponen | Fungsi RMT | Perilaku | Temuan |
|---|---|---|---|
| `ModelBatang` | Bagian-keseluruhan; HB = unit 100% | Batang HB (biru) selalu acuan 100%. Batang HJ (oranye) lebih panjang (untung, hijau) atau lebih pendek (rugi). Mode "cari harga awal": label HJ = (100 ± p)% | T1, T2 |
| `KartuRumus` | Rumus sebagai alat, bukan hafalan | Satu rumus per kartu; tiap bagian rumus ditautkan ke ruas model; penyebut selalu berwarna HB | T1, T6 |
| `KalkulatorLangkah` | Perencanaan tindakan (Learning Activity) | Langkah berurutan; aritmetika dihitung otomatis; **pembagi dipilih siswa** | T3, T4 |
| `KalimatSoal` | Input: persepsi terorganisasi | Soal per kalimat; sorot otomatis/manual; label HB/HJ/ditanya | T5 |
| `PilihJenisPertanyaan` | Analisis tugas | 3 pilihan jenis pertanyaan | T13 |
| `Catatanku` | Mengurangi beban memori kerja | Sticky, bisa dilipat | T3, T6 |
| `TebakPeriksa` | Metakognisi (Output) | Prediksi kisaran → bandingkan → "masuk akal?" | T10 |
| `GarisPersenGanda` | Prasyarat persen | Dua garis sejajar 0–100% ↔ nilai | Pemanasan (T4) |

**Satu model untuk semua kasus (T2):**

```
% untung      HB ████████████ 100%      HJ ████████████▒▒▒ (100+p)%
% rugi        HB ████████████ 100%      HJ █████████░░░    (100−p)%
cari HB       HJ diketahui = (100+p)% dari HB  →  HB = HJ ÷ (100+p)%
diskon        Harga awal ████████████ 100%   Bayar █████████░░░ (100−d)%
```

---

## 7. Bantuan Bertingkat & Umpan Balik

### 7.1 Bantuan "Kak Nala" (T12)
Kak Nala adalah karakter orisinal (penjaga warung), tampil sebagai ikon kecil di balon bantuan.

| Tingkat | Nama | Contoh (2A) | Bintang |
|---|---|---|---|
| 1 | Orientasi | "Persen untung dibandingkan dengan harga yang mana, yang jadi 100%?" | Tetap |
| 2 | Alat | "Lihat model batang. Batang mana yang panjangnya 100%?" | Tetap |
| 3 | Langkah | "Langkah 2: 120.000 ÷ HB. HB-nya berapa?" | −1 |
| 4 | Contoh serupa | Contoh lengkap dengan angka lain (HB Rp400.000, HJ Rp500.000 → 25%) | −1 |

Tingkat berikutnya hanya muncul jika siswa menekan "Masih bingung" (jeda 10 detik). Bantuan dibedakan per tahap.

### 7.2 Umpan balik diagnostik (T14): beri tahu langkah yang keliru

| Fase | Pola kesalahan | Umpan balik |
|---|---|---|
| Input | Memakai Rp60.000 sebagai HJ total | "Langkah 1 perlu dicek. Rp60.000 itu harga untuk berapa kaos?" |
| Elaborasi | Pembagi HJ: 120.000 ÷ 720.000 ≈ 16,7% | "Langkah 2 perlu dicek. Di model batang, yang 100% itu HB atau HJ?" |
| Elaborasi | Cari HB: 69.000 − 15% × 69.000 = 58.650 | "15% itu dihitung dari HB, bukan dari HJ. Coba lihat: HJ = 115% dari HB." |
| Output | "20" tanpa %, atau "untung Rp20" | "Angkanya sudah benar. Satuannya apa?" |
| Tidak dikenali | — | "Belum tepat. Cek Langkah 1 dulu, atau minta bantuan Kak Nala?" |

"Belum tepat" ditampilkan dengan warna amber, bukan merah, dan selalu disertai teks.

---

## 8. Desain Visual

### 8.1 Warna
Tema warung pagi: krem hangat, lembut dan tidak mencolok (EL03, DS03). **Warna makna tidak boleh dipakai untuk hal lain.**

Di kode, setiap token ditulis dengan awalan `--color-` di `src/index.css`. Contoh: `--hb` → `--color-hb` → kelas `text-hb`.

**Warna tampilan (tema krem hangat):**

| Token | Hex | Pemakaian |
|---|---|---|
| `--bg` | `#FFF9F0` | Latar halaman (krem) |
| `--surface` | `#FFFDF8` | Kartu dan kotak isian |
| `--line` | `#E8D9C0` | Garis tepi kartu dan kotak isian |
| `--focus-bg` | `#F5E9D6` | Latar kotak isian/pilihan saat fokus (teks di atasnya hanya `--ink`) |
| `--focus` | `#C08A52` | Garis fokus |
| `--primary` | `#7C5A3A` | Tombol utama, tulisan putih |
| `--primary-hover` | `#6A4C30` | Tombol utama saat disorot |
| `--ink` | `#3B2F25` | Teks utama |
| `--ink-soft` | `#5B6675` | Teks sekunder |
| `--muted` | `#F3EEE6` | Latar level yang terkunci |

**Warna makna (tidak berubah):**

| Token | Hex | Makna |
|---|---|---|
| `--hb` | `#2563EB` | **Harga Beli** (biru) |
| `--hj` | `#C2410C` | **Harga Jual** (oranye tua) |
| `--untung` | `#15803D` | Ruas untung |
| `--rugi` | `#9F1239` | Ruas rugi (merah tua; bukan untuk "salah") |
| `--retry` | `#B45309` | Umpan balik "belum tepat" (amber) |
| `--accent` | `#FACC15` | Bintang (hanya di luar layar soal) |

Warna HB/HJ selalu disertai label teks "HB"/"HJ" (untuk siswa yang buta warna).

**Cek kontras (WCAG, dihitung 27-11-2026):**

| Pasangan | Rasio | Target |
|---|---|---|
| `--ink` di `--bg` / `--surface` / `--focus-bg` | 12,39 / 12,76 / 10,81 | ≥ 4,5 ✔ |
| `--ink-soft` di `--bg` / `--surface` / `--muted` | 5,57 / 5,73 / 5,05 | ≥ 4,5 ✔ |
| Putih di `--primary` / `--primary-hover` | 6,21 / 7,81 | ≥ 4,5 ✔ |
| `--hb` / `--hj` / `--untung` / `--retry` di `--surface` | 5,08 / 5,09 / 4,93 / 4,94 | ≥ 4,5 ✔ |
| `--hb` / `--hj` / `--untung` / `--retry` di `--focus-bg` | 4,31 / 4,32 / 4,18 / 4,19 | ✘. Karena itu warna makna **tidak boleh** ditaruh di atas `--focus-bg` atau `--muted`. |
| Garis `--focus` di `--bg` / `--surface` | 2,87 / 2,95 | Di bawah 3:1 (WCAG 1.4.11, komponen non-teks). Alternatif yang lolos: `#A8743F` (3,83 / 3,95). |

### 8.2 Tipografi
- **Nunito** atau **Plus Jakarta Sans**, di-host sendiri agar bisa offline.
- Teks soal 18 px · teks biasa 16 px · minimum 14 px.
- Angka rupiah di soal ditebalkan.
- Format: `Rp600.000`, `20%`.

### 8.3 Tata letak
Kolom tunggal, lebar konten maksimal 480 px, jarak kelipatan 8 px, target sentuh ≥ 44 px, tombol utama selebar layar di bawah.

---

## 9. Gamifikasi yang Aman

| Dipakai ✅ | Tidak dipakai ❌ |
|---|---|
| Peta warung/pasar yang terbuka bertahap | Leaderboard |
| Bintang 1–3 berdasarkan proses (tahap lengkap, cek kewajaran, refleksi) | Bintang berdasarkan kecepatan, timer |
| Lencana "Penjaga Harga Beli" (5 soal berturut-turut pembagi tepat) | Animasi/suara saat mengerjakan |
| Perayaan singkat setelah level selesai | Warna ramai (EL03) |

---

## 10. Aksesibilitas

- Label teks di semua tombol; warna tidak menjadi satu-satunya penanda.
- 🔊 baca soal (`speechSynthesis`, `id-ID`), disembunyikan jika tidak didukung.
- Model batang bisa diisi lewat ketukan dan angka, tanpa wajib menyeret.
- Hormati `prefers-reduced-motion`.

---

## 11. Model Data

### 11.1 Soal (`src/data/soal/*.json`)

```json
{
  "id": "2A-M-01",
  "sublevel": "2A",
  "mode": "mandiri",
  "jenisPertanyaan": "persen",
  "temuan": ["T1", "T5", "T10"],
  "petaKognitif": {
    "konten": "persentase untung",
    "modalitas": ["verbal", "numerik", "visual"],
    "operasiMental": ["identifikasi", "perbandingan", "bagian-keseluruhan"],
    "fungsiPrasyarat": ["persepsi data jelas", "presisi"],
    "kompleksitas": 2,
    "abstraksi": 2
  },
  "literasi": "menerapkan",
  "kalimat": [
    "Bu Sari membeli 1 lusin kaos seharga Rp600.000.",
    "Setiap kaos dijual Rp60.000.",
    "Berapa persen untung Bu Sari?"
  ],
  "kataKunci": [
    { "teks": "1 lusin", "nilai": 12, "label": "jumlah" },
    { "teks": "Rp600.000", "nilai": 600000, "label": "HB" },
    { "teks": "Rp60.000", "nilai": 60000, "label": "HJ-satuan" },
    { "teks": "persen untung", "label": "ditanya" }
  ],
  "prediksi": { "pilihan": ["< 10%", "10–30%", "> 30%"], "benar": 1 },
  "model": { "acuan": "HB", "kasus": "untung" },
  "langkah": [
    { "id": 1, "label": "HJ total", "jawaban": 720000 },
    { "id": 2, "label": "Besar untung", "jawaban": 120000 },
    { "id": 3, "label": "Pembagi", "jawaban": "HB" },
    { "id": 4, "label": "% untung", "jawaban": 20, "satuan": "%" }
  ],
  "polaKesalahan": [
    { "langkah": 1, "nilai": 60000, "fase": "input",
      "umpanBalik": "Rp60.000 itu harga untuk berapa kaos?" },
    { "langkah": 3, "nilai": "HJ", "fase": "elaborasi",
      "umpanBalik": "Di model batang, yang 100% itu HB atau HJ?" },
    { "langkah": 4, "nilai": 16.67, "toleransi": 0.1, "fase": "elaborasi",
      "umpanBalik": "Sepertinya kamu membagi dengan HJ. Persen untung dibandingkan dengan modal awal." }
  ],
  "bantuan": {
    "pahami":  ["Kalimat mana yang menyebut harga beli?", "…", "…", "…"],
    "hitung":  ["Yang jadi 100% itu harga yang mana?", "Lihat batang biru.", "120.000 ÷ HB = …", "Contoh: HB Rp400.000, HJ Rp500.000 …"],
    "periksa": ["Untung Rp120.000 dari Rp600.000, kira-kira berapa bagian?", "…", "…", "…"]
  },
  "kesimpulan": { "pilihan": ["Bu Sari untung 20%.", "Bu Sari untung Rp20.", "Bu Sari rugi 20%."], "benar": 0 },
  "transendensi": "Kalau Bu Sari menjual tas, cara menghitung persennya sama, yaitu dibandingkan dengan …"
}
```

**Cek hitungan contoh di dokumen ini:**
- 2A: HJ total 12 × 60.000 = 720.000; untung 120.000; 120.000 ÷ 600.000 = 20% ✔ (salah pembagi HJ: 120.000 ÷ 720.000 ≈ 16,67%)
- 2B: HB Rp800.000, HJ Rp680.000 → rugi 120.000 → 120.000 ÷ 800.000 = 15% ✔ (salah pembagi HJ ≈ 17,65%)
- 3B: HJ Rp69.000, untung 15% → HB = 69.000 ÷ 1,15 = 60.000 ✔ (miskonsepsi 69.000 − 10.350 = 58.650)
- Bantuan tingkat 4: HB 400.000, HJ 500.000 → 100.000 ÷ 400.000 = 25% ✔

### 11.2 Log (localStorage → CSV)

```json
{
  "kodeSiswa": "S01",
  "tes": { "awal": { "skor": 4, "maks": 10 }, "akhir": null },
  "prasyarat": { "skor": 2, "jalur": "pemanasan" },
  "log": [
    { "soalId": "2A-M-01", "tahap": "pahami", "event": "label", "kata": "Rp60.000", "label": "HJ-total", "benar": false },
    { "soalId": "2A-M-01", "tahap": "hitung", "event": "pilihPembagi", "nilai": "HB", "benar": true },
    { "soalId": "2A-M-01", "tahap": "hitung", "event": "bantuan", "tingkat": 1 },
    { "soalId": "2A-M-01", "tahap": "periksa", "event": "cekKewajaran", "ubahJawaban": false }
  ],
  "refleksi": [{ "level": "2A", "usaha": 5, "transendensi": "jualan online" }],
  "jelaskan": [{ "level": "2A", "teks": "karena harga beli itu modal awal jadi 100%" }],
  "kuesionerBeban": null
}
```

Nama panggilan disimpan terpisah (`displayName`) dan **tidak** ikut diekspor.

**Kunci localStorage** (diterapkan di Fase 1, `src/lib/storage.ts`):

| Kunci | Isi |
|---|---|
| `pasarnalar:v1:siswa:<KODE>` | Data siswa seperti di atas, ditambah `versi`, `dibuat`, dan `progres` (lihat di bawah). Setiap event di `log` memiliki `waktu` (ISO). Event `bukaLevel` juga mencatat `dari: "beranda" \| "peta"`. |
| `pasarnalar:v1:nama:<KODE>` | Nama panggilan (hanya di perangkat, tidak diekspor) |
| `pasarnalar:v1:aktif` | Kode siswa yang sedang masuk |
| `pasarnalar:v1:rusak:<KODE>:<waktu>` | Cadangan data yang tidak bisa dibaca (tidak dihapus, untuk peneliti) |

Data disimpan **per kode siswa** supaya satu HP bisa dipakai bergantian. "Keluar" hanya melepas siswa aktif; data tetap ada.

**Isi `progres`:**

```json
"progres": {
  "selesai": ["P", "1A"],
  "posisi": { "level": "1B", "soalSelesai": 1, "jumlahSoal": 4 },
  "rumusDibuka": [],
  "lencana": [],
  "bintang": { "P": 2, "1A": 3 }
}
```

`posisi` dan `rumusDibuka` diisi mulai Fase 2; `lencana` dan `bintang` mulai Fase 3. Data lama yang belum punya kolom ini dilengkapi otomatis dengan nilai kosong saat dibaca (`lengkapiData`), jadi progres yang sudah ada tidak hilang.

---

## 12. Arsitektur Teknis

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Build | Vite | Ringan, cepat |
| UI | React + TypeScript | Komponen reusable; tipe data soal aman |
| Styling | Tailwind CSS | Token warna HB/HJ konsisten |
| Routing | React Router | Halaman sesuai §2 |
| Simpan | `localStorage` lewat `storage.ts` | Tanpa server di MVP |
| Android | `vite-plugin-pwa` (dapat dipasang). APK via Capacitor jika diwajibkan | PRD §11 |
| Uji | Vitest + Testing Library | Logika penilaian & diagnosis |
| Deploy | Vercel / Netlify / GitHub Pages | Gratis, cukup bagikan link |

### Struktur folder

```
game Aritmetika sosial/
├── CLAUDE.md
├── PRD.md
├── DESAIN.md
├── README.md
├── docs/
│   └── pedoman-wawancara-S01.docx   ← pedoman + hasil wawancara (tanpa nama siswa)
├── public/icons/
├── src/
│   ├── pages/        Masuk, TesAwal, CekPrasyarat, Beranda, Peta, Level, Rumusku, Profil, TesAkhir, Peneliti
│   ├── components/
│   │   ├── alat/     ModelBatang, KartuRumus, KalkulatorLangkah, GarisPersenGanda
│   │   ├── soal/     KalimatSoal, PilihJenisPertanyaan, Catatanku, TebakPeriksa,
│   │   │             TahapPahami, TahapHitung, TahapPeriksa, JelaskanKeTeman
│   │   ├── beranda/  Sapaan, KartuLanjut, KartuRingkas, JalurBelajar
│   │   └── ui/       Tombol, Kartu, Ikon, AvatarNala, NavigasiBawah, BalonBantuan, SkalaUsaha
│   ├── data/
│   │   ├── peta.json
│   │   └── soal/     prasyarat.json, pemanasan.json, 1A.json … 3C.json,
│   │                 transfer-diskon.json, tes-awal.json, tes-akhir.json
│   ├── konteks/      siswaKonteks.ts, PenyediaSiswa.tsx (data siswa aktif untuk semua halaman)
│   ├── lib/          penilaian.ts, diagnosis.ts, storage.ts, format.ts, ekspor.ts,
│   │                 kodeSiswa.ts, peta.ts, beranda.ts, bankSoal.ts
│   └── types.ts
└── tests/            lib/, data/ (cek ulang kunci jawaban), pages/ (alur siswa)
```

---

## 13. Catatan Keputusan Development

Jejak keputusan yang diambil saat pengembangan (ADDIE). Tambahkan baris baru setiap kali keputusan berubah.

| Tanggal | Fase | Keputusan | Alasan |
|---|---|---|---|
| 27-11-2026 | 1 | Kode siswa: huruf dan angka, 2–10 karakter, otomatis huruf besar (`s01` → `S01`) | Sederhana; sama dengan format kode informan |
| 27-11-2026 | 1 | Data disimpan per kode siswa; data rusak dicadangkan, tidak dihapus | HP bisa dipakai bergantian; data penelitian tidak boleh hilang |
| 27-11-2026 | 1 | Cek Prasyarat: 5 soal pilihan ganda, satu per layar, tanpa tanda benar/salah selama tes, dikerjakan sekali | Mengukur kemampuan awal secara murni (asesmen) |
| 27-11-2026 | 1 | Soal prasyarat masih **contoh**, belum divalidasi ahli | Divalidasi bersama bank soal di Fase 4 |
| 27-11-2026 | 1 | Sublevel terbuka berurutan (1A → 1B → …), bukan hanya per tingkat | EL04: bertahap, tidak melompat |
| 27-11-2026 | 1 | Lencana tingkat memakai angka netral, bukan 🟦🟨🟧 | Biru/oranye khusus HB/HJ (Aturan 7) |
| 27-11-2026 | 1 | Font sementara memakai huruf bawaan HP; Nunito di-host sendiri di Fase 5 | Tanpa library tambahan; bersamaan dengan fitur offline |
| 27-11-2026 | 1 | Token warna Tailwind memakai nama `--color-bg`, `--color-hb`, dst. (kelas `bg-bg`, `text-hb`) | Tailwind v4 mewajibkan awalan `--color-`; nama tetap sama dengan §8.1 |
| 27-11-2026 | 1 | Halaman **Beranda** (`/beranda`) menjadi halaman utama setelah masuk; navigasi bawah 4 menu (Beranda · Peta · Rumusku · Profil); halaman **Profil** baru; tombol Keluar pindah dari Peta ke Profil | Permintaan pemilik proyek: bergaya aplikasi belajar |
| 27-11-2026 | 1 | Siswa baru tetap Tes Awal → Cek Prasyarat **sebelum** Beranda | Validitas pre-test dan N-gain (PRD §4.2) |
| 27-11-2026 | 1 | Kartu "Lanjutkan" mengikuti jalur: wajib → "Mulai dari Pemanasan", langsung → "Mulai dari 1A" | Pemanasan opsional bagi skor ≥ 3 (PRD F2) |
| 27-11-2026 | 1 | Ikon navigasi dan Beranda berupa SVG garis satu warna; avatar Kak Nala SVG orisinal sementara | Warna emoji bisa bentrok dengan warna makna (Aturan 7); karakter harus orisinal |
| 27-11-2026 | 1 | Kolom `progres.posisi`, `rumusDibuka`, `lencana`, `bintang` ditambahkan sekarang; Beranda menampilkan 0 sampai fase pengisinya selesai | Supaya Fase 2–3 tinggal mengisi data, tanpa mengubah Beranda |
| 27-11-2026 | 1 | Lingkaran "terbuka" memakai `--focus` (#C08A52, 2,87:1). Status juga ditandai bentuk (✓/kode/🔒) dan teks, tidak hanya warna | Kontras garis di bawah 3:1; penanda lain menutupi kekurangan ini |
| 27-11-2026 | 1 | Tema krem hangat: kartu `#FFFDF8`, garis `#E8D9C0`, fokus `#C08A52` dengan latar `#F5E9D6`, tombol utama `#7C5A3A`, teks `#3B2F25`. Warna makna tetap. | Permintaan pemilik proyek; tampilan lebih hangat dan lembut (EL03). Kontras teks dicek di §8.1. |
| 27-11-2026 | 1 | Halaman Level sementara punya tombol "Tandai selesai (uji)" yang **hanya** muncul saat `npm run dev`; event dicatat dengan `uji: true` | Untuk mencoba buka-kunci sebelum isi level dibuat |
| 27-11-2026 | 1 | Deploy ke **GitHub Pages** (`/Pasar-nalar-aritmetika-sosial/`) lewat GitHub Actions setiap push ke `main`. Base path hanya untuk build; `index.html` disalin menjadi `404.html` agar refresh di rute mana pun tidak 404 | Gratis, cukup bagikan link (§11). Pages tidak mengenal rute React; salinan 404.html adalah cara tanpa library tambahan |