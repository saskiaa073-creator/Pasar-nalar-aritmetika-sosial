import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  KUNCI_AKTIF,
  adalahDataSiswa,
  buatDataBaru,
  hapusNama,
  keluar,
  kodeAktif,
  kunciNama,
  kunciSiswa,
  masuk,
  muatNama,
  muatSiswa,
  simpanSiswa,
  tambahLog,
} from '../../src/lib/storage'

const WAKTU = new Date('2026-11-27T08:00:00.000Z')

afterEach(() => {
  vi.restoreAllMocks()
})

describe('buatDataBaru', () => {
  it('membuat data kosong sesuai DESAIN §11.2', () => {
    const d = buatDataBaru('S01', WAKTU)
    expect(d).toMatchObject({
      versi: 1,
      kodeSiswa: 'S01',
      dibuat: '2026-11-27T08:00:00.000Z',
      tes: { awal: null, akhir: null },
      prasyarat: null,
      progres: { selesai: [], posisi: null, rumusDibuka: [], lencana: [], bintang: {} },
      log: [],
      kuesionerBeban: null,
    })
    expect(adalahDataSiswa(d)).toBe(true)
  })
})

describe('masuk', () => {
  it('membuat data baru untuk kode yang belum ada', () => {
    const hasil = masuk('S01', 'Kawan', WAKTU)
    expect(hasil.baru).toBe(true)
    expect(hasil.rusak).toBe(false)
    expect(hasil.tersimpan).toBe(true)
    expect(kodeAktif()).toBe('S01')
    expect(muatSiswa('S01')).toEqual({ status: 'ok', data: hasil.data })
  })

  it('melanjutkan progres lama untuk kode yang sudah ada', () => {
    const awal = masuk('S01', null, WAKTU).data
    simpanSiswa({ ...awal, progres: { ...awal.progres, selesai: ['1A'] } })
    keluar()
    const lagi = masuk('S01', null, WAKTU)
    expect(lagi.baru).toBe(false)
    expect(lagi.data.progres.selesai).toEqual(['1A'])
  })

  it('menyimpan data tiap kode secara terpisah', () => {
    masuk('S01', null, WAKTU)
    masuk('S02', null, WAKTU)
    expect(muatSiswa('S01').status).toBe('ok')
    expect(muatSiswa('S02').status).toBe('ok')
    expect(kodeAktif()).toBe('S02')
  })

  it('nama panggilan TIDAK ikut tersimpan di data siswa (privasi F1)', () => {
    masuk('S01', 'Kawan', WAKTU)
    expect(muatNama('S01')).toBe('Kawan')
    expect(window.localStorage.getItem(kunciSiswa('S01'))).not.toContain('Kawan')
  })

  it('nama kosong tidak menghapus nama lama', () => {
    masuk('S01', 'Kawan', WAKTU)
    masuk('S01', null, WAKTU)
    expect(muatNama('S01')).toBe('Kawan')
  })

  it('data rusak dicadangkan, lalu dimulai data baru', () => {
    window.localStorage.setItem(kunciSiswa('S01'), '{bukan json')
    const hasil = masuk('S01', null, WAKTU)
    expect(hasil.rusak).toBe(true)
    expect(hasil.baru).toBe(true)
    const cadangan = Object.keys(window.localStorage).filter((k) => k.startsWith('pasarnalar:v1:rusak:S01'))
    expect(cadangan).toHaveLength(1)
    expect(window.localStorage.getItem(cadangan[0])).toBe('{bukan json')
  })

  it('tidak macet jika localStorage menolak menyimpan', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    const hasil = masuk('S01', null, WAKTU)
    expect(hasil.tersimpan).toBe(false)
    expect(hasil.data.kodeSiswa).toBe('S01')
  })
})

describe('muatSiswa', () => {
  it('data lama (sebelum Beranda) tetap terbaca dan kolom baru dilengkapi', () => {
    const lama = { ...buatDataBaru('S01', WAKTU), progres: { selesai: ['P', '1A'] } }
    window.localStorage.setItem(kunciSiswa('S01'), JSON.stringify(lama))
    const hasil = muatSiswa('S01')
    expect(hasil.status).toBe('ok')
    expect(hasil.status === 'ok' && hasil.data.progres).toEqual({
      selesai: ['P', '1A'],
      posisi: null,
      rumusDibuka: [],
      lencana: [],
      bintang: {},
    })
  })

  it('kosong jika belum pernah masuk', () => {
    expect(muatSiswa('S09')).toEqual({ status: 'kosong' })
  })

  it('rusak jika isinya bukan data siswa', () => {
    window.localStorage.setItem(kunciSiswa('S01'), JSON.stringify({ versi: 99 }))
    expect(muatSiswa('S01').status).toBe('rusak')
  })

  it('rusak jika kode di dalam data berbeda', () => {
    window.localStorage.setItem(kunciSiswa('S01'), JSON.stringify(buatDataBaru('S02')))
    expect(muatSiswa('S01').status).toBe('rusak')
  })
})

describe('keluar', () => {
  it('hanya melepas siswa aktif, data tetap ada', () => {
    masuk('S01', 'Kawan', WAKTU)
    keluar()
    expect(window.localStorage.getItem(KUNCI_AKTIF)).toBeNull()
    expect(muatSiswa('S01').status).toBe('ok')
    expect(window.localStorage.getItem(kunciNama('S01'))).toBe('Kawan')
  })
})

describe('hapusNama', () => {
  it('menghapus nama panggilan, data siswa tetap', () => {
    masuk('S01', 'Kawan', WAKTU)
    hapusNama('S01')
    expect(muatNama('S01')).toBeNull()
    expect(muatSiswa('S01').status).toBe('ok')
  })
})

describe('tambahLog', () => {
  it('menambah event dengan waktu, tanpa mengubah data lama', () => {
    const lama = buatDataBaru('S01', WAKTU)
    const baru = tambahLog(lama, { event: 'bukaLevel', level: '1A' }, WAKTU)
    expect(lama.log).toHaveLength(0)
    expect(baru.log).toEqual([{ event: 'bukaLevel', level: '1A', waktu: '2026-11-27T08:00:00.000Z' }])
  })
})
