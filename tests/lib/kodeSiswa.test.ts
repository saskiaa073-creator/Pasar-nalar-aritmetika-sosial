import { describe, expect, it } from 'vitest'
import { cekKode, rapikanKode, rapikanNama } from '../../src/lib/kodeSiswa'

describe('rapikanKode', () => {
  it('membuang spasi dan mengubah ke huruf besar', () => {
    expect(rapikanKode(' s01 ')).toBe('S01')
    expect(rapikanKode('s 01')).toBe('S01')
  })
})

describe('cekKode', () => {
  it('menerima kode huruf dan angka 2–10 karakter', () => {
    expect(cekKode('S01')).toEqual({ valid: true, kode: 'S01' })
    expect(cekKode('s02')).toEqual({ valid: true, kode: 'S02' })
    expect(cekKode('AB')).toEqual({ valid: true, kode: 'AB' })
    expect(cekKode('KLS7A12345')).toEqual({ valid: true, kode: 'KLS7A12345' })
  })

  it('menolak kode kosong', () => {
    expect(cekKode('   ')).toEqual({ valid: false, pesan: 'Tulis kode siswa dari peneliti.' })
  })

  it('menolak tanda baca', () => {
    expect(cekKode('S-01').valid).toBe(false)
    expect(cekKode('S01!').valid).toBe(false)
  })

  it('menolak kode terlalu pendek atau terlalu panjang', () => {
    expect(cekKode('S').valid).toBe(false)
    expect(cekKode('S0123456789').valid).toBe(false)
  })
})

describe('rapikanNama', () => {
  it('membuang spasi berlebih', () => {
    expect(rapikanNama('  Kawan   Baik ')).toBe('Kawan Baik')
  })

  it('mengembalikan null jika kosong', () => {
    expect(rapikanNama('   ')).toBeNull()
  })

  it('memotong nama sampai 20 karakter', () => {
    expect(rapikanNama('a'.repeat(30))).toHaveLength(20)
  })
})
