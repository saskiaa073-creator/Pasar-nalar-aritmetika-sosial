import { describe, expect, it } from 'vitest'
import { BANK_PRASYARAT } from '../../src/lib/bankSoal'
import { jawabanBenar, nilaiPilihanGanda, tentukanJalur } from '../../src/lib/penilaian'

const soal = BANK_PRASYARAT.soal
const kunci = soal.map((s) => s.benar)

describe('nilaiPilihanGanda', () => {
  it('semua benar → skor penuh', () => {
    expect(nilaiPilihanGanda(soal, kunci)).toEqual({ skor: 5, maks: 5 })
  })

  it('menghitung jawaban yang benar saja', () => {
    const jawaban = kunci.map((k, i) => (i < 2 ? k : (k + 1) % 4))
    expect(nilaiPilihanGanda(soal, jawaban)).toEqual({ skor: 2, maks: 5 })
  })

  it('soal yang belum dijawab dihitung salah', () => {
    expect(nilaiPilihanGanda(soal, [kunci[0]])).toEqual({ skor: 1, maks: 5 })
  })
})

describe('jawabanBenar', () => {
  it('membandingkan dengan kunci', () => {
    expect(jawabanBenar(soal[0], soal[0].benar)).toBe(true)
    expect(jawabanBenar(soal[0], (soal[0].benar + 1) % 4)).toBe(false)
  })
})

describe('tentukanJalur (PRD F2: skor < 3 → Pemanasan wajib)', () => {
  it.each([
    [0, 'pemanasan'],
    [2, 'pemanasan'],
    [3, 'langsung'],
    [5, 'langsung'],
  ] as const)('skor %i → %s', (skor, jalur) => {
    expect(tentukanJalur(skor, BANK_PRASYARAT.batasPemanasanWajib)).toBe(jalur)
  })

  it('batas di data adalah 3', () => {
    expect(BANK_PRASYARAT.batasPemanasanWajib).toBe(3)
  })
})
