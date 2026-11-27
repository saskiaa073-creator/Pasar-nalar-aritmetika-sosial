import { describe, expect, it } from 'vitest'
import { formatPersen, formatRibuan, formatRupiah } from '../../src/lib/format'

describe('formatRupiah', () => {
  it('menulis Rp tanpa spasi dan titik ribuan', () => {
    expect(formatRupiah(600000)).toBe('Rp600.000')
    expect(formatRupiah(60000)).toBe('Rp60.000')
    expect(formatRupiah(1250000)).toBe('Rp1.250.000')
    expect(formatRupiah(500)).toBe('Rp500')
    expect(formatRupiah(0)).toBe('Rp0')
  })

  it('membulatkan ke rupiah terdekat', () => {
    expect(formatRupiah(58650.4)).toBe('Rp58.650')
    expect(formatRupiah(999.5)).toBe('Rp1.000')
  })

  it('menulis tanda minus di depan', () => {
    expect(formatRupiah(-5000)).toBe('-Rp5.000')
  })
})

describe('formatRibuan', () => {
  it('memberi titik setiap tiga angka', () => {
    expect(formatRibuan(720000)).toBe('720.000')
    expect(formatRibuan(1000)).toBe('1.000')
    expect(formatRibuan(999)).toBe('999')
  })
})

describe('formatPersen', () => {
  it('menulis bilangan bulat tanpa desimal', () => {
    expect(formatPersen(20)).toBe('20%')
    expect(formatPersen(15)).toBe('15%')
  })

  it('memakai koma desimal dan membuang nol di belakang', () => {
    expect(formatPersen(12.5)).toBe('12,5%')
    expect(formatPersen((120000 / 720000) * 100)).toBe('16,67%')
    expect(formatPersen((120000 / 680000) * 100)).toBe('17,65%')
  })

  it('tidak menulis -0%', () => {
    expect(formatPersen(-0.001)).toBe('0%')
  })
})
