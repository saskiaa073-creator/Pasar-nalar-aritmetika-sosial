// Tipe data utama PasarNalar. Bentuknya mengikuti DESAIN.md §11.

// ---------- Peta berjenjang (src/data/peta.json) ----------

/** pemanasan = prasyarat · utama = Tingkat 1–3 · tantangan = Tantangan Transfer (diskon). */
export type JenisTingkat = 'pemanasan' | 'utama' | 'tantangan'

export interface Sublevel {
  id: string
  judul: string
  /** Satu kalimat tujuan yang dibaca siswa di awal level (MLE: intensionalitas). */
  tujuan: string
}

export interface Tingkat {
  id: string
  judul: string
  /** Lencana netral (angka/emoji). Tidak memakai warna HB/HJ/untung/rugi. */
  lencana: string
  jenis: JenisTingkat
  sublevel: Sublevel[]
}

export interface Peta {
  catatan: string
  tingkat: Tingkat[]
}

export type StatusLevel = 'terkunci' | 'terbuka' | 'selesai'

// ---------- Soal pilihan ganda (Cek Prasyarat) ----------

export interface SoalPilihan {
  id: string
  indikator: string
  pertanyaan: string
  pilihan: string[]
  /** Indeks pilihan yang benar (mulai dari 0). */
  benar: number
  /** Pengecekan hitungan, untuk peneliti. Tidak ditampilkan ke siswa. */
  cek: string
}

export interface BankPrasyarat {
  catatan: string
  /** Skor di bawah angka ini → Pemanasan wajib (PRD F2: skor < 3). */
  batasPemanasanWajib: number
  soal: SoalPilihan[]
}

// ---------- Data siswa (localStorage) ----------

export type Jalur = 'pemanasan' | 'langsung'

export interface HasilTes {
  skor: number
  maks: number
}

export interface HasilPrasyarat extends HasilTes {
  jalur: Jalur
}

export interface Refleksi {
  level: string
  usaha: number
  transendensi: string
}

export interface Penjelasan {
  level: string
  teks: string
}

/** Setiap event penelitian punya waktu kejadian (format ISO). */
interface DasarEvent {
  waktu: string
}

export interface EventMasuk extends DasarEvent {
  event: 'masuk'
  /** true jika kode ini baru pertama kali dipakai di perangkat ini. */
  baru: boolean
}

export interface EventJawabPrasyarat extends DasarEvent {
  event: 'jawabPrasyarat'
  soalId: string
  pilihan: number
  benar: boolean
}

export interface EventJalurPrasyarat extends DasarEvent {
  event: 'jalurPrasyarat'
  skor: number
  maks: number
  jalur: Jalur
}

export interface EventBukaLevel extends DasarEvent {
  event: 'bukaLevel'
  level: string
  /** Dari halaman mana level dibuka (jalur navigasi siswa). Kosong pada log sebelum Beranda ada. */
  dari?: 'beranda' | 'peta'
}

export interface EventSelesaiLevel extends DasarEvent {
  event: 'selesaiLevel'
  level: string
  /** true jika ditandai lewat tombol uji (hanya ada saat pengembangan). */
  uji: boolean
}

export type EventLog =
  | EventMasuk
  | EventJawabPrasyarat
  | EventJalurPrasyarat
  | EventBukaLevel
  | EventSelesaiLevel

/** Event tanpa waktu; waktu diisi otomatis saat dicatat. */
type TanpaWaktu<T> = T extends unknown ? Omit<T, 'waktu'> : never
export type EventBaru = TanpaWaktu<EventLog>

/** Posisi siswa di dalam satu level (diisi mulai Fase 2, saat soal sudah ada). */
export interface PosisiSoal {
  level: string
  /** Jumlah soal yang sudah diselesaikan di level ini. */
  soalSelesai: number
  jumlahSoal: number
}

export interface Progres {
  /** Id level yang sudah selesai. */
  selesai: string[]
  /** Level dan soal yang sedang dikerjakan (Fase 2). */
  posisi: PosisiSoal | null
  /** Id kartu rumus yang sudah terbuka (Fase 2, F5). */
  rumusDibuka: string[]
  /** Id lencana yang sudah didapat (Fase 3, DESAIN §9). */
  lencana: string[]
  /** Bintang 1–3 per level, berdasarkan proses, bukan kecepatan (Fase 3, DESAIN §9). */
  bintang: Record<string, number>
}

export interface DataSiswa {
  versi: 1
  kodeSiswa: string
  dibuat: string
  tes: { awal: HasilTes | null; akhir: HasilTes | null }
  prasyarat: HasilPrasyarat | null
  progres: Progres
  log: EventLog[]
  refleksi: Refleksi[]
  jelaskan: Penjelasan[]
  kuesionerBeban: Record<string, number> | 'dilewati' | null
}
