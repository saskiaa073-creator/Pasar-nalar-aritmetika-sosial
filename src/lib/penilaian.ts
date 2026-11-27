// Penilaian soal pilihan ganda dan penentuan jalur Cek Prasyarat (F2, T4).

import type { Jalur, SoalPilihan } from '../types'

export function jawabanBenar(soal: SoalPilihan, pilihan: number): boolean {
  return pilihan === soal.benar
}

/** Soal yang belum dijawab dihitung salah. */
export function nilaiPilihanGanda(
  soal: readonly SoalPilihan[],
  jawaban: readonly number[],
): { skor: number; maks: number } {
  const skor = soal.filter((s, i) => jawaban[i] !== undefined && jawabanBenar(s, jawaban[i])).length
  return { skor, maks: soal.length }
}

/** PRD F2: skor < batas (3) → Pemanasan wajib. */
export function tentukanJalur(skor: number, batasPemanasanWajib: number): Jalur {
  return skor < batasPemanasanWajib ? 'pemanasan' : 'langsung'
}
