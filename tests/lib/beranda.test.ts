import { describe, expect, it } from 'vitest'
import { kemajuanLevel, levelLanjut, ringkasan, sapaan, waktuHari } from '../../src/lib/beranda'
import { PETA, cariSublevel } from '../../src/lib/peta'
import { buatDataBaru, tambahLog } from '../../src/lib/storage'
import type { DataSiswa, Jalur, Progres } from '../../src/types'

function siswa(jalur: Jalur | null, progres: Partial<Progres> = {}): DataSiswa {
  const d = buatDataBaru('S01')
  return {
    ...d,
    prasyarat: jalur ? { skor: jalur === 'pemanasan' ? 2 : 4, maks: 5, jalur } : null,
    progres: { ...d.progres, ...progres },
  }
}

function idLanjut(d: DataSiswa) {
  const t = levelLanjut(PETA, d)
  return t.jenis === 'level' ? { id: t.sublevel.id, mulai: t.mulai } : t.jenis
}

describe('waktuHari', () => {
  it.each([
    [4, 'pagi'],
    [10, 'pagi'],
    [11, 'siang'],
    [14, 'siang'],
    [15, 'sore'],
    [17, 'sore'],
    [18, 'malam'],
    [23, 'malam'],
    [0, 'malam'],
    [3, 'malam'],
  ] as const)('jam %i → %s', (jam, hasil) => {
    expect(waktuHari(jam)).toBe(hasil)
  })
})

describe('sapaan', () => {
  it('memakai nama panggilan jika ada', () => {
    expect(sapaan(8, 'Kawan')).toBe('Selamat pagi, Kawan!')
  })
  it('tanpa nama jika nama kosong', () => {
    expect(sapaan(16, null)).toBe('Selamat sore!')
  })
})

describe('levelLanjut', () => {
  it('Cek Prasyarat belum dikerjakan → arahkan ke tes', () => {
    expect(idLanjut(siswa(null))).toBe('tes')
  })

  it('belum mulai, jalur pemanasan → Pemanasan', () => {
    expect(idLanjut(siswa('pemanasan'))).toEqual({ id: 'P', mulai: true })
  })

  it('belum mulai, jalur langsung → 1A (Pemanasan opsional)', () => {
    expect(idLanjut(siswa('langsung'))).toEqual({ id: '1A', mulai: true })
  })

  it('setelah 1A selesai → 1B, bukan "mulai" lagi', () => {
    expect(idLanjut(siswa('langsung', { selesai: ['1A'] }))).toEqual({ id: '1B', mulai: false })
  })

  it('level terakhir yang dibuka dan masih terbuka diutamakan', () => {
    // Jalur langsung: siswa membuka Pemanasan (opsional) lalu keluar.
    const d = tambahLog(siswa('langsung'), { event: 'bukaLevel', level: 'P', dari: 'beranda' })
    expect(idLanjut(d)).toEqual({ id: 'P', mulai: false })
  })

  it('level terakhir yang dibuka diabaikan jika sudah selesai', () => {
    const d = tambahLog(siswa('langsung', { selesai: ['1A'] }), { event: 'bukaLevel', level: '1A' })
    expect(idLanjut(d)).toEqual({ id: '1B', mulai: false })
  })

  it('posisi soal (Fase 2) paling diutamakan', () => {
    const d = siswa('langsung', { selesai: ['1A'], posisi: { level: '1B', soalSelesai: 1, jumlahSoal: 4 } })
    expect(idLanjut(d)).toEqual({ id: '1B', mulai: false })
  })

  it('setelah 3C selesai → Tantangan diskon; setelah semuanya → selesai', () => {
    const utama = ['1A', '1B', '2A', '2B', '3A', '3B', '3C']
    expect(idLanjut(siswa('langsung', { selesai: utama }))).toEqual({ id: 'TD', mulai: false })
    expect(idLanjut(siswa('langsung', { selesai: [...utama, 'TD'] }))).toBe('selesai')
  })
})

describe('kemajuanLevel', () => {
  const satuB = cariSublevel(PETA, '1B')!

  it('memakai posisi soal jika ada', () => {
    const d = siswa('langsung', { selesai: ['1A'], posisi: { level: '1B', soalSelesai: 2, jumlahSoal: 4 } })
    expect(kemajuanLevel(d, satuB.tingkat, satuB.sublevel)).toEqual({ teks: 'Soal 3 dari 4', nilai: 2, maks: 4 })
  })

  it('tanpa posisi soal: sublevel selesai di tingkat yang sama', () => {
    const d = siswa('langsung', { selesai: ['1A'] })
    expect(kemajuanLevel(d, satuB.tingkat, satuB.sublevel)).toEqual({ teks: '1 dari 2 sublevel selesai', nilai: 1, maks: 2 })
  })
})

describe('ringkasan', () => {
  it('menghitung dari data progres, tanpa menghitung ganda', () => {
    const d = siswa('langsung', {
      selesai: ['1A', '1B', '1A', 'tidak-ada'],
      rumusDibuka: ['persen-untung'],
      lencana: [],
      bintang: { '1A': 3, '1B': 2 },
    })
    expect(ringkasan(PETA, d)).toEqual({ levelSelesai: 2, rumusDibuka: 1, lencana: 0, bintang: 5 })
  })

  it('siswa baru: semua 0', () => {
    expect(ringkasan(PETA, siswa('langsung'))).toEqual({ levelSelesai: 0, rumusDibuka: 0, lencana: 0, bintang: 0 })
  })
})
