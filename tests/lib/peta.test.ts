import { describe, expect, it } from 'vitest'
import { PETA, cariSublevel, idPemanasan, statusLevel, syaratBuka, urutanUtama, type ProgresPeta } from '../../src/lib/peta'

const progres = (p: Partial<ProgresPeta>): ProgresPeta => ({
  prasyaratSelesai: true,
  pemanasanWajib: false,
  selesai: [],
  ...p,
})

describe('data peta.json', () => {
  it('urutan level sesuai PRD §7: 1A → 1B → 2A → 2B → 3A → 3B → 3C → Tantangan', () => {
    expect(idPemanasan(PETA)).toEqual(['P'])
    expect(urutanUtama(PETA)).toEqual(['1A', '1B', '2A', '2B', '3A', '3B', '3C', 'TD'])
  })

  it('setiap id unik dan setiap level punya tujuan', () => {
    const semua = PETA.tingkat.flatMap((t) => t.sublevel)
    expect(new Set(semua.map((s) => s.id)).size).toBe(semua.length)
    for (const s of semua) expect(s.tujuan.length).toBeGreaterThan(0)
  })

  it('tujuan level tidak lebih dari 20 kata', () => {
    for (const s of PETA.tingkat.flatMap((t) => t.sublevel)) {
      expect(s.tujuan.split(/\s+/).length).toBeLessThanOrEqual(20)
    }
  })

  it('diskon hanya ada di Tantangan Transfer, di urutan terakhir (T8)', () => {
    const diskon = PETA.tingkat.filter((t) => t.sublevel.some((s) => /diskon/i.test(s.judul + s.tujuan)))
    expect(diskon.map((t) => t.jenis)).toEqual(['tantangan'])
    expect(PETA.tingkat.at(-1)?.jenis).toBe('tantangan')
  })
})

describe('statusLevel', () => {
  it('semua terkunci sebelum Cek Prasyarat', () => {
    const p = progres({ prasyaratSelesai: false })
    for (const id of [...idPemanasan(PETA), ...urutanUtama(PETA)]) {
      expect(statusLevel(PETA, id, p)).toBe('terkunci')
    }
    expect(syaratBuka(PETA, '1A', p)).toBe('Kerjakan Cek Prasyarat dulu.')
  })

  it('skor tinggi: Pemanasan opsional dan 1A langsung terbuka', () => {
    const p = progres({})
    expect(statusLevel(PETA, 'P', p)).toBe('terbuka')
    expect(statusLevel(PETA, '1A', p)).toBe('terbuka')
    expect(statusLevel(PETA, '1B', p)).toBe('terkunci')
  })

  it('skor rendah: 1A terkunci sampai Pemanasan selesai', () => {
    const p = progres({ pemanasanWajib: true })
    expect(statusLevel(PETA, 'P', p)).toBe('terbuka')
    expect(statusLevel(PETA, '1A', p)).toBe('terkunci')
    expect(syaratBuka(PETA, '1A', p)).toBe('Selesaikan Pemanasan dulu.')

    const sesudah = progres({ pemanasanWajib: true, selesai: ['P'] })
    expect(statusLevel(PETA, 'P', sesudah)).toBe('selesai')
    expect(statusLevel(PETA, '1A', sesudah)).toBe('terbuka')
  })

  it('sublevel terbuka berurutan', () => {
    const p = progres({ selesai: ['1A'] })
    expect(statusLevel(PETA, '1A', p)).toBe('selesai')
    expect(statusLevel(PETA, '1B', p)).toBe('terbuka')
    expect(statusLevel(PETA, '2A', p)).toBe('terkunci')
    expect(syaratBuka(PETA, '2A', p)).toBe('Selesaikan 1B dulu.')
  })

  it('Tantangan diskon baru terbuka setelah 3C selesai', () => {
    const sampai3B = progres({ selesai: ['1A', '1B', '2A', '2B', '3A', '3B'] })
    expect(statusLevel(PETA, '3C', sampai3B)).toBe('terbuka')
    expect(statusLevel(PETA, 'TD', sampai3B)).toBe('terkunci')

    const sampai3C = progres({ selesai: ['1A', '1B', '2A', '2B', '3A', '3B', '3C'] })
    expect(statusLevel(PETA, 'TD', sampai3C)).toBe('terbuka')
  })

  it('status dibaca dari level tepat sebelumnya', () => {
    // Jika data diubah manual (2A selesai, 1B belum), 2B ikut terbuka dan 1B tetap terbuka.
    // Dalam pemakaian normal ini tidak terjadi karena level terkunci tidak bisa dibuka.
    const p = progres({ selesai: ['1A', '2A'] })
    expect(statusLevel(PETA, '2B', p)).toBe('terbuka')
    expect(statusLevel(PETA, '1B', p)).toBe('terbuka')
  })

  it('null untuk id yang tidak ada', () => {
    expect(statusLevel(PETA, 'ZZ', progres({}))).toBeNull()
    expect(cariSublevel(PETA, 'ZZ')).toBeNull()
  })
})
