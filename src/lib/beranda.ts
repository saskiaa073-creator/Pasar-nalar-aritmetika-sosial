// Logika murni halaman Beranda: sapaan, level yang dilanjutkan, dan ringkasan progres.
// Semua data diambil dari DataSiswa (storage.ts) dan aturan peta (peta.ts).

import type { DataSiswa, Peta, Sublevel, Tingkat } from '../types'
import { cariSublevel, idPemanasan, progresDari, statusLevel, urutanUtama } from './peta'

// ---------- Sapaan ----------

export type WaktuHari = 'pagi' | 'siang' | 'sore' | 'malam'

/** Pagi 04.00–10.59 · siang 11.00–14.59 · sore 15.00–17.59 · malam 18.00–03.59. */
export function waktuHari(jam: number): WaktuHari {
  if (jam >= 4 && jam < 11) return 'pagi'
  if (jam >= 11 && jam < 15) return 'siang'
  if (jam >= 15 && jam < 18) return 'sore'
  return 'malam'
}

export function sapaan(jam: number, nama: string | null): string {
  const waktu = waktuHari(jam)
  return nama ? `Selamat ${waktu}, ${nama}!` : `Selamat ${waktu}!`
}

// ---------- Kartu "Lanjutkan belajar" ----------

export type TujuanLanjut =
  /** Tes Awal / Cek Prasyarat belum dikerjakan. */
  | { jenis: 'tes' }
  /** Ada level yang bisa dikerjakan. `mulai` = siswa belum pernah membuka level apa pun. */
  | { jenis: 'level'; tingkat: Tingkat; sublevel: Sublevel; mulai: boolean }
  /** Tidak ada level terbuka yang belum selesai. */
  | { jenis: 'selesai' }

/**
 * Menentukan level di kartu "Lanjutkan belajar", dengan urutan prioritas:
 * 1. level yang sedang dikerjakan (posisi soal), jika masih terbuka;
 * 2. level terakhir yang dibuka, jika masih terbuka dan belum selesai;
 * 3. level berikutnya menurut aturan peta (Pemanasan dulu jika wajib, lalu 1A, 1B, …).
 */
export function levelLanjut(peta: Peta, data: DataSiswa): TujuanLanjut {
  if (!data.prasyarat) return { jenis: 'tes' }

  const progres = progresDari(data)
  const terbuka = (id: string) => statusLevel(peta, id, progres) === 'terbuka'
  const pernahBuka = data.log.some((e) => e.event === 'bukaLevel')
  const mulai = !pernahBuka && progres.selesai.length === 0

  const jadikan = (id: string, mulaiLevel: boolean): TujuanLanjut => {
    const ketemu = cariSublevel(peta, id)
    return ketemu ? { jenis: 'level', ...ketemu, mulai: mulaiLevel } : { jenis: 'selesai' }
  }

  const posisi = data.progres.posisi
  if (posisi && terbuka(posisi.level)) return jadikan(posisi.level, false)

  const terakhir = [...data.log].reverse().find((e) => e.event === 'bukaLevel')
  if (terakhir && terakhir.event === 'bukaLevel' && terbuka(terakhir.level)) {
    return jadikan(terakhir.level, false)
  }

  if (progres.pemanasanWajib) {
    const pem = idPemanasan(peta).find(terbuka)
    if (pem) return jadikan(pem, mulai)
  }
  const berikut = urutanUtama(peta).find(terbuka)
  return berikut ? jadikan(berikut, mulai) : { jenis: 'selesai' }
}

export interface Kemajuan {
  teks: string
  nilai: number
  maks: number
}

/**
 * Kemajuan untuk progress bar kartu "Lanjutkan".
 * Jika posisi soal sudah ada (Fase 2): soal di dalam level.
 * Jika belum: jumlah sublevel selesai di tingkat yang sama.
 */
export function kemajuanLevel(data: DataSiswa, tingkat: Tingkat, sublevel: Sublevel): Kemajuan {
  const posisi = data.progres.posisi
  if (posisi && posisi.level === sublevel.id && posisi.jumlahSoal > 0) {
    const nilai = Math.min(posisi.soalSelesai, posisi.jumlahSoal)
    const sekarang = Math.min(nilai + 1, posisi.jumlahSoal)
    return { teks: `Soal ${sekarang} dari ${posisi.jumlahSoal}`, nilai, maks: posisi.jumlahSoal }
  }
  const maks = tingkat.sublevel.length
  const nilai = tingkat.sublevel.filter((s) => data.progres.selesai.includes(s.id)).length
  return { teks: `${nilai} dari ${maks} sublevel selesai`, nilai, maks }
}

// ---------- Kartu ringkas ----------

export interface Ringkasan {
  levelSelesai: number
  rumusDibuka: number
  lencana: number
  bintang: number
}

export function ringkasan(peta: Peta, data: DataSiswa): Ringkasan {
  const adaDiPeta = new Set(peta.tingkat.flatMap((t) => t.sublevel.map((s) => s.id)))
  const selesai = new Set(data.progres.selesai.filter((id) => adaDiPeta.has(id)))
  const bintang = Object.values(data.progres.bintang).reduce((a, b) => a + b, 0)
  return {
    levelSelesai: selesai.size,
    rumusDibuka: new Set(data.progres.rumusDibuka).size,
    lencana: new Set(data.progres.lencana).size,
    bintang,
  }
}
