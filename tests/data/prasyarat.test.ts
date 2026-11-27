// Pengecekan ulang kunci jawaban soal prasyarat dengan hitungan (Aturan Konten:
// "Periksa ulang setiap hitungan soal"). Jika ada angka yang diubah di JSON,
// tes ini akan gagal sampai kuncinya benar lagi.

import { describe, expect, it } from 'vitest'
import { BANK_PRASYARAT } from '../../src/lib/bankSoal'

const soal = Object.fromEntries(BANK_PRASYARAT.soal.map((s) => [s.id, s]))
const kunci = (id: string) => soal[id].pilihan[soal[id].benar]

const fpb = (a: number, b: number): number => (b === 0 ? a : fpb(b, a % b))
const sederhanakan = (p: number, q: number) => `${p / fpb(p, q)}/${q / fpb(p, q)}`

describe('bentuk bank soal prasyarat', () => {
  it('ada 5 soal (PRD F2) dengan id unik', () => {
    expect(BANK_PRASYARAT.soal).toHaveLength(5)
    expect(Object.keys(soal)).toHaveLength(5)
  })

  it('setiap soal punya 4 pilihan berbeda dan indeks kunci yang sah', () => {
    for (const s of BANK_PRASYARAT.soal) {
      expect(new Set(s.pilihan).size).toBe(s.pilihan.length)
      expect(s.benar).toBeGreaterThanOrEqual(0)
      expect(s.benar).toBeLessThan(s.pilihan.length)
    }
  })

  it('kalimat soal tidak lebih dari 20 kata', () => {
    for (const s of BANK_PRASYARAT.soal) expect(s.pertanyaan.split(/\s+/).length).toBeLessThanOrEqual(20)
  })

  it('posisi kunci bervariasi (tidak selalu pilihan yang sama)', () => {
    expect(new Set(BANK_PRASYARAT.soal.map((s) => s.benar)).size).toBeGreaterThan(1)
  })
})

describe('kunci jawaban dihitung ulang', () => {
  it('PR-01: 1/4 = 25%', () => {
    expect(kunci('PR-01')).toBe(`${(1 / 4) * 100}%`)
  })

  it('PR-02: 3/5 = 60%', () => {
    expect(kunci('PR-02')).toBe(`${(3 / 5) * 100}%`)
  })

  it('PR-03: 15/60 paling sederhana = 1/4, dan hanya satu pilihan yang paling sederhana & senilai', () => {
    expect(kunci('PR-03')).toBe(sederhanakan(15, 60))
    const benarSemua = soal['PR-03'].pilihan.filter((pil) => {
      const [p, q] = pil.split('/').map(Number)
      return p * 60 === 15 * q && fpb(p, q) === 1
    })
    expect(benarSemua).toEqual(['1/4'])
  })

  it('PR-04: 40% = 2/5, dan hanya satu pilihan yang paling sederhana & senilai', () => {
    expect(kunci('PR-04')).toBe(sederhanakan(40, 100))
    const benarSemua = soal['PR-04'].pilihan.filter((pil) => {
      const [p, q] = pil.split('/').map(Number)
      return p * 100 === 40 * q && fpb(p, q) === 1
    })
    expect(benarSemua).toEqual(['2/5'])
  })

  it('PR-05: 45 dari 60 = 75%; pengecoh 133% = 60 ÷ 45 (pembagi terbalik)', () => {
    expect(kunci('PR-05')).toBe(`${(45 / 60) * 100}%`)
    expect(soal['PR-05'].pilihan).toContain(`${Math.floor((60 / 45) * 100)}%`)
  })
})
