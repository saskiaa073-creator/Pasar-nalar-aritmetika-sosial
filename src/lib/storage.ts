// Penyimpanan data siswa di localStorage (memori browser di HP).
//
// - Data disimpan PER KODE SISWA, karena satu HP bisa dipakai bergantian.
// - Nama panggilan disimpan di kunci terpisah, supaya tidak ikut terekspor.
// - Jika data rusak, data lama dicadangkan dulu (tidak dihapus) lalu dibuat data baru.
// - Jika localStorage tidak bisa dipakai, fungsi tidak membuat aplikasi macet.

import type { DataSiswa, EventBaru, EventLog, Progres } from '../types'

const AWALAN = 'pasarnalar:v1'
export const KUNCI_AKTIF = `${AWALAN}:aktif`
export const kunciSiswa = (kode: string) => `${AWALAN}:siswa:${kode}`
export const kunciNama = (kode: string) => `${AWALAN}:nama:${kode}`
export const kunciCadanganRusak = (kode: string, waktu: Date) =>
  `${AWALAN}:rusak:${kode}:${waktu.toISOString()}`

// ---------- Akses aman ke localStorage ----------

function baca(kunci: string): string | null {
  try {
    return window.localStorage.getItem(kunci)
  } catch {
    return null
  }
}

function tulis(kunci: string, nilai: string): boolean {
  try {
    window.localStorage.setItem(kunci, nilai)
    return true
  } catch {
    return false
  }
}

function hapus(kunci: string): void {
  try {
    window.localStorage.removeItem(kunci)
  } catch {
    // diabaikan: tidak ada yang bisa dihapus
  }
}

// ---------- Data siswa ----------

function progresKosong(): Progres {
  return { selesai: [], posisi: null, rumusDibuka: [], lencana: [], bintang: {} }
}

/** Data versi 1 yang tersimpan sebelum kolom progres baru ditambahkan (Beranda). */
export type DataSiswaMentah = Omit<DataSiswa, 'progres'> & {
  progres: Partial<Progres> & { selesai: string[] }
}

/**
 * Melengkapi kolom progres yang belum ada pada data lama dengan nilai kosong.
 * Data yang sudah ada tidak diubah, jadi tidak ada progres yang hilang.
 */
export function lengkapiData(d: DataSiswaMentah): DataSiswa {
  return { ...d, progres: { ...progresKosong(), ...d.progres } }
}

export function buatDataBaru(kodeSiswa: string, waktu: Date = new Date()): DataSiswa {
  return {
    versi: 1,
    kodeSiswa,
    dibuat: waktu.toISOString(),
    tes: { awal: null, akhir: null },
    prasyarat: null,
    progres: progresKosong(),
    log: [],
    refleksi: [],
    jelaskan: [],
    kuesionerBeban: null,
  }
}

/** Pemeriksaan sederhana: apakah isi yang dibaca benar-benar data siswa versi 1? */
export function adalahDataSiswa(x: unknown, kode?: string): x is DataSiswaMentah {
  if (typeof x !== 'object' || x === null) return false
  const d = x as Record<string, unknown>
  const progres = d.progres as Record<string, unknown> | null | undefined
  const tes = d.tes as Record<string, unknown> | null | undefined
  return (
    d.versi === 1 &&
    typeof d.kodeSiswa === 'string' &&
    (kode === undefined || d.kodeSiswa === kode) &&
    typeof d.dibuat === 'string' &&
    typeof tes === 'object' && tes !== null &&
    'prasyarat' in d &&
    typeof progres === 'object' && progres !== null &&
    Array.isArray(progres.selesai) &&
    Array.isArray(d.log) &&
    Array.isArray(d.refleksi) &&
    Array.isArray(d.jelaskan)
  )
}

export type HasilMuat =
  | { status: 'kosong' }
  | { status: 'ok'; data: DataSiswa }
  | { status: 'rusak'; mentah: string }

export function muatSiswa(kode: string): HasilMuat {
  const mentah = baca(kunciSiswa(kode))
  if (mentah === null) return { status: 'kosong' }
  try {
    const isi: unknown = JSON.parse(mentah)
    if (adalahDataSiswa(isi, kode)) return { status: 'ok', data: lengkapiData(isi) }
  } catch {
    // JSON tidak bisa dibaca → dianggap rusak
  }
  return { status: 'rusak', mentah }
}

/** Mengembalikan false jika gagal menyimpan (mis. memori penuh atau diblokir). */
export function simpanSiswa(data: DataSiswa): boolean {
  return tulis(kunciSiswa(data.kodeSiswa), JSON.stringify(data))
}

/** Menambah satu event ke log. Fungsi murni: data lama tidak diubah. */
export function tambahLog(data: DataSiswa, event: EventBaru, waktu: Date = new Date()): DataSiswa {
  const lengkap = { ...event, waktu: waktu.toISOString() } as EventLog
  return { ...data, log: [...data.log, lengkap] }
}

// ---------- Nama panggilan (hanya di perangkat) ----------

export function muatNama(kode: string): string | null {
  return baca(kunciNama(kode))
}

export function simpanNama(kode: string, nama: string): boolean {
  return tulis(kunciNama(kode), nama)
}

export function hapusNama(kode: string): void {
  hapus(kunciNama(kode))
}

// ---------- Siswa yang sedang masuk ----------

export function kodeAktif(): string | null {
  return baca(KUNCI_AKTIF)
}

export interface HasilMasuk {
  data: DataSiswa
  /** true jika kode ini belum pernah ada di perangkat ini. */
  baru: boolean
  /** true jika data lama rusak dan sudah dicadangkan. */
  rusak: boolean
  /** false jika data tidak bisa disimpan ke perangkat. */
  tersimpan: boolean
}

/**
 * Masuk dengan kode siswa yang SUDAH dirapikan (lihat kodeSiswa.ts).
 * Nama kosong/null → nama lama (jika ada) tetap dipakai.
 */
export function masuk(kode: string, nama: string | null, waktu: Date = new Date()): HasilMasuk {
  const lama = muatSiswa(kode)
  let data: DataSiswa
  let rusak = false

  if (lama.status === 'ok') {
    data = lama.data
  } else {
    if (lama.status === 'rusak') {
      rusak = true
      tulis(kunciCadanganRusak(kode, waktu), lama.mentah)
    }
    data = buatDataBaru(kode, waktu)
  }

  const okAktif = tulis(KUNCI_AKTIF, kode)
  const okNama = nama ? simpanNama(kode, nama) : true
  const okData = simpanSiswa(data)

  return { data, baru: lama.status !== 'ok', rusak, tersimpan: okAktif && okNama && okData }
}

/** Keluar: hanya melepas siswa aktif. Data dan progres tetap tersimpan. */
export function keluar(): void {
  hapus(KUNCI_AKTIF)
}
