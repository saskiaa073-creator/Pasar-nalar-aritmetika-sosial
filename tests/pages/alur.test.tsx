// Tes alur F1 + F2 seperti yang dialami siswa: masuk → Tes Awal → Cek Prasyarat → Peta.

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../../src/App'
import { BANK_PRASYARAT } from '../../src/lib/bankSoal'
import { kunciSiswa, masuk, muatSiswa, simpanSiswa } from '../../src/lib/storage'

function buka(alamat = '/') {
  return render(
    <MemoryRouter initialEntries={[alamat]}>
      <App />
    </MemoryRouter>,
  )
}

/** Mengerjakan Cek Prasyarat dengan `jumlahBenar` jawaban benar. */
async function kerjakanPrasyarat(user: ReturnType<typeof userEvent.setup>, jumlahBenar: number) {
  await user.click(screen.getByRole('button', { name: 'Mulai' }))
  for (const [i, s] of BANK_PRASYARAT.soal.entries()) {
    const pilih = i < jumlahBenar ? s.benar : (s.benar + 1) % s.pilihan.length
    await user.click(screen.getByRole('radio', { name: s.pilihan[pilih] }))
    await user.click(screen.getByRole('button', { name: /Lanjut|Selesai/ }))
  }
}

function kartu(id: string) {
  return screen.getByText(id, { selector: 'span' }).closest('a, div') as HTMLElement
}

describe('F1 · Masuk', () => {
  it('kode tidak sah → pesan "belum tepat", tetap di halaman Masuk', async () => {
    const user = userEvent.setup()
    buka()
    await user.click(screen.getByRole('button', { name: 'Masuk' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Tulis kode siswa dari peneliti.')
    await user.type(screen.getByLabelText('Kode siswa'), 'S-01')
    await user.click(screen.getByRole('button', { name: 'Masuk' }))
    expect(screen.getByRole('alert')).toHaveTextContent('huruf dan angka')
  })

  it('kode sah → Tes Awal; nama tidak tersimpan di data siswa', async () => {
    const user = userEvent.setup()
    buka()
    await user.type(screen.getByLabelText('Kode siswa'), 's01')
    await user.type(screen.getByLabelText(/Nama panggilan/), 'Kawan')
    await user.click(screen.getByRole('button', { name: 'Masuk' }))

    expect(screen.getByRole('heading', { name: 'Tes Awal' })).toBeInTheDocument()
    const mentah = window.localStorage.getItem(kunciSiswa('S01')) ?? ''
    expect(mentah).toContain('"event":"masuk"')
    expect(mentah).not.toContain('Kawan')
  })

  it('halaman lain tidak bisa dibuka sebelum masuk', () => {
    buka('/peta')
    expect(screen.getByRole('button', { name: 'Masuk' })).toBeInTheDocument()
  })

  it('siswa lama langsung ke Beranda dan progresnya berlanjut', () => {
    const { data } = masuk('S01', 'Kawan')
    simpanSiswa({
      ...data,
      prasyarat: { skor: 4, maks: 5, jalur: 'langsung' },
      progres: { ...data.progres, selesai: ['1A'] },
    })
    buka('/')
    expect(screen.getByRole('heading', { level: 1, name: /^Selamat (pagi|siang|sore|malam), Kawan!$/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '1A Untung, rugi, atau impas?, selesai.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '1B Besar untung/rugi (Rp), terbuka.' })).toBeInTheDocument()
  })

  it('siswa baru TIDAK langsung ke Beranda: Tes Awal dulu (validitas pre-test)', async () => {
    const user = userEvent.setup()
    buka()
    await user.type(screen.getByLabelText('Kode siswa'), 'S09')
    await user.click(screen.getByRole('button', { name: 'Masuk' }))
    expect(screen.getByRole('heading', { name: 'Tes Awal' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Navigasi utama' })).not.toBeInTheDocument()
  })
})

describe('F2 · Cek Prasyarat & Peta', () => {
  async function masukBaru() {
    const user = userEvent.setup()
    buka()
    await user.type(screen.getByLabelText('Kode siswa'), 'S02')
    await user.click(screen.getByRole('button', { name: 'Masuk' }))
    await user.click(screen.getByRole('link', { name: /Lanjut/ }))
    return user
  }

  it('skor 2 → Pemanasan wajib, 1A terkunci; semua jawaban tercatat', async () => {
    const user = await masukBaru()
    await kerjakanPrasyarat(user, 2)

    expect(screen.getByText(/menjawab/)).toHaveTextContent('Kamu menjawab 2 dari 5 soal dengan tepat.')
    await user.click(screen.getByRole('link', { name: 'Ke Beranda' }))
    expect(screen.getByRole('heading', { name: 'Mulai dari Pemanasan' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Peta' }))

    expect(screen.getByText('Wajib')).toBeInTheDocument()
    expect(within(kartu('P')).getByText(/Terbuka/)).toBeInTheDocument()
    expect(within(kartu('1A')).getByText(/Selesaikan Pemanasan dulu/)).toBeInTheDocument()
    expect(within(kartu('TD')).getByText(/Terkunci/)).toBeInTheDocument()

    const hasil = muatSiswa('S02')
    if (hasil.status !== 'ok') throw new Error('data tidak ada')
    expect(hasil.data.prasyarat).toEqual({ skor: 2, maks: 5, jalur: 'pemanasan' })
    const jawab = hasil.data.log.filter((e) => e.event === 'jawabPrasyarat')
    expect(jawab).toHaveLength(5)
    expect(jawab.map((e) => e.benar)).toEqual([true, true, false, false, false])
    expect(hasil.data.log.some((e) => e.event === 'jalurPrasyarat' && e.jalur === 'pemanasan')).toBe(true)
  })

  it('skor 3 → Pemanasan opsional, 1A terbuka', async () => {
    const user = await masukBaru()
    await kerjakanPrasyarat(user, 3)
    await user.click(screen.getByRole('link', { name: 'Ke Beranda' }))
    expect(screen.getByRole('heading', { name: 'Mulai dari 1A · Untung, rugi, atau impas?' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Peta' }))
    // Pemanasan dan Tantangan sama-sama "Opsional"; tidak ada label "Wajib".
    expect(screen.getAllByText('Opsional', { selector: 'h2 span' })).toHaveLength(2)
    expect(screen.queryByText('Wajib')).not.toBeInTheDocument()
    expect(within(kartu('1A')).getByText(/Terbuka/)).toBeInTheDocument()
  })

  it('tombol Lanjut tidak aktif sebelum memilih jawaban', async () => {
    const user = await masukBaru()
    await user.click(screen.getByRole('button', { name: 'Mulai' }))
    expect(screen.getByRole('button', { name: /Lanjut/ })).toBeDisabled()
  })

  it('level terkunci tidak bisa dibuka lewat alamat langsung (T8)', () => {
    const { data } = masuk('S03', null)
    simpanSiswa({ ...data, prasyarat: { skor: 5, maks: 5, jalur: 'langsung' } })
    buka('/level/TD')
    expect(screen.getByRole('heading', { level: 1, name: /^Selamat/ })).toBeInTheDocument()
  })

  it('membuka level menampilkan tujuan dan mencatat event bukaLevel', async () => {
    const user = userEvent.setup()
    const { data } = masuk('S04', null)
    simpanSiswa({ ...data, prasyarat: { skor: 5, maks: 5, jalur: 'langsung' } })
    buka('/peta')
    await user.click(kartu('1A'))
    expect(screen.getByText('Kamu akan bisa menentukan pedagang untung, rugi, atau impas.')).toBeInTheDocument()
    const hasil = muatSiswa('S04')
    expect(hasil.status === 'ok' && hasil.data.log.at(-1)).toMatchObject({ event: 'bukaLevel', level: '1A', dari: 'peta' })
  })

  it('navigasi bawah ada di Peta, tidak ada di Level', async () => {
    const user = userEvent.setup()
    const { data } = masuk('S05', null)
    simpanSiswa({ ...data, prasyarat: { skor: 5, maks: 5, jalur: 'langsung' } })
    buka('/peta')
    expect(screen.getByRole('navigation', { name: 'Navigasi utama' })).toBeInTheDocument()
    await user.click(kartu('1A'))
    expect(screen.queryByRole('navigation', { name: 'Navigasi utama' })).not.toBeInTheDocument()
  })
})
