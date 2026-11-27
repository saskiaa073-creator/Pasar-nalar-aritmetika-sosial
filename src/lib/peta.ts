// Aturan buka-kunci Peta Berjenjang (F2, T8). Logika murni, tanpa tampilan.
//
// 1. Sebelum Cek Prasyarat selesai, semua level terkunci.
// 2. Pemanasan terbuka setelah Cek Prasyarat (wajib jika skor < batas, opsional jika tidak).
// 3. Level utama terbuka BERURUTAN: 1A → 1B → 2A → 2B → 3A → 3B → 3C → Tantangan.
// 4. 1A baru terbuka setelah Pemanasan selesai, jika Pemanasan wajib.
// 5. Tantangan (diskon) baru terbuka setelah 3C selesai.

import petaJson from '../data/peta.json'
import type { DataSiswa, Peta, StatusLevel, Sublevel, Tingkat } from '../types'

export const PETA = petaJson as Peta

export interface ProgresPeta {
  prasyaratSelesai: boolean
  pemanasanWajib: boolean
  selesai: readonly string[]
}

export function progresDari(data: DataSiswa): ProgresPeta {
  return {
    prasyaratSelesai: data.prasyarat !== null,
    pemanasanWajib: data.prasyarat?.jalur === 'pemanasan',
    selesai: data.progres.selesai,
  }
}

/** Id level pemanasan, berurutan. */
export function idPemanasan(peta: Peta): string[] {
  return peta.tingkat.filter((t) => t.jenis === 'pemanasan').flatMap((t) => t.sublevel.map((s) => s.id))
}

/** Id level utama + tantangan, berurutan sesuai peta. */
export function urutanUtama(peta: Peta): string[] {
  return peta.tingkat.filter((t) => t.jenis !== 'pemanasan').flatMap((t) => t.sublevel.map((s) => s.id))
}

export function cariSublevel(peta: Peta, id: string): { tingkat: Tingkat; sublevel: Sublevel } | null {
  for (const tingkat of peta.tingkat) {
    const sublevel = tingkat.sublevel.find((s) => s.id === id)
    if (sublevel) return { tingkat, sublevel }
  }
  return null
}

/** Status satu level. null jika id tidak ada di peta. */
export function statusLevel(peta: Peta, id: string, progres: ProgresPeta): StatusLevel | null {
  const pemanasan = idPemanasan(peta)
  const utama = urutanUtama(peta)
  const iPem = pemanasan.indexOf(id)
  const iUtama = utama.indexOf(id)
  if (iPem === -1 && iUtama === -1) return null

  if (!progres.prasyaratSelesai) return 'terkunci'
  if (progres.selesai.includes(id)) return 'selesai'

  if (iPem !== -1) {
    return iPem === 0 || progres.selesai.includes(pemanasan[iPem - 1]) ? 'terbuka' : 'terkunci'
  }

  if (iUtama === 0) {
    const pemanasanBeres = !progres.pemanasanWajib || pemanasan.every((p) => progres.selesai.includes(p))
    return pemanasanBeres ? 'terbuka' : 'terkunci'
  }
  return progres.selesai.includes(utama[iUtama - 1]) ? 'terbuka' : 'terkunci'
}

/** Kalimat singkat yang menjelaskan cara membuka level yang terkunci. */
export function syaratBuka(peta: Peta, id: string, progres: ProgresPeta): string | null {
  if (statusLevel(peta, id, progres) !== 'terkunci') return null
  if (!progres.prasyaratSelesai) return 'Kerjakan Cek Prasyarat dulu.'

  const pemanasan = idPemanasan(peta)
  const utama = urutanUtama(peta)
  const iPem = pemanasan.indexOf(id)
  const iUtama = utama.indexOf(id)

  if (iPem > 0) return `Selesaikan ${pemanasan[iPem - 1]} dulu.`
  if (iUtama === 0) return 'Selesaikan Pemanasan dulu.'
  if (iUtama > 0) return `Selesaikan ${utama[iUtama - 1]} dulu.`
  return null
}
