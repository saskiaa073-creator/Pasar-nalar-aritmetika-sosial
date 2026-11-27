// Tes halaman Beranda dan Profil seperti yang dialami siswa.

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../../src/App'
import { masuk, muatNama, muatSiswa, simpanSiswa } from '../../src/lib/storage'
import type { Jalur, Progres } from '../../src/types'

function siapkan(kode: string, jalur: Jalur, progres: Partial<Progres> = {}, nama: string | null = 'Kawan') {
  const { data } = masuk(kode, nama)
  simpanSiswa({
    ...data,
    prasyarat: { skor: jalur === 'pemanasan' ? 2 : 4, maks: 5, jalur },
    progres: { ...data.progres, ...progres },
  })
}

function buka(alamat = '/beranda') {
  return render(
    <MemoryRouter initialEntries={[alamat]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Beranda', () => {
  it('menampilkan sapaan, avatar Kak Nala, dan bintang', () => {
    siapkan('S01', 'langsung', { bintang: { '1A': 2 } })
    buka()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Selamat (pagi|siang|sore|malam), Kawan!$/)
    expect(screen.getByRole('img', { name: 'Kak Nala' })).toBeInTheDocument()
    expect(screen.getByLabelText('Bintang: 2')).toBeInTheDocument()
  })

  it('tanpa nama panggilan: sapaan tanpa nama', () => {
    siapkan('S01', 'langsung', {}, null)
    buka()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Selamat (pagi|siang|sore|malam)!$/)
  })

  it('belum mulai: "Mulai dari Pemanasan" untuk jalur wajib', () => {
    siapkan('S01', 'pemanasan')
    buka()
    expect(screen.getByRole('heading', { name: 'Mulai dari Pemanasan' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mulai belajar' })).toHaveAttribute('href', '/level/P')
  })

  it('sedang belajar: sublevel, posisi soal, progress bar, tombol Lanjut belajar', () => {
    siapkan('S01', 'langsung', { selesai: ['1A'], posisi: { level: '1B', soalSelesai: 1, jumlahSoal: 4 } })
    buka()
    const kartu = screen.getByRole('heading', { name: '1B · Besar untung/rugi (Rp)' }).closest('section') as HTMLElement
    expect(within(kartu).getByText('Soal 2 dari 4')).toBeInTheDocument()
    const bar = within(kartu).getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '1')
    expect(bar).toHaveAttribute('aria-valuemax', '4')
    expect(within(kartu).getByRole('link', { name: 'Lanjut belajar' })).toHaveAttribute('href', '/level/1B')
  })

  it('tiga kartu ringkas diambil dari data progres', () => {
    siapkan('S01', 'langsung', { selesai: ['1A', '1B'], rumusDibuka: ['r1'], lencana: [] })
    buka()
    const ringkas = within(screen.getByRole('list', { name: 'Ringkasan belajarmu' }))
    expect(ringkas.getByText('level selesai').parentElement).toHaveTextContent('2level selesai')
    expect(ringkas.getByText('rumus dibuka').parentElement).toHaveTextContent('1rumus dibuka')
    expect(ringkas.getByText('lencana').parentElement).toHaveTextContent('0lencana')
  })

  it('jalur belajar: status selesai / terbuka / terkunci terbaca sebagai teks', () => {
    siapkan('S01', 'langsung', { selesai: ['1A'] })
    buka()
    expect(screen.getByRole('link', { name: '1A Untung, rugi, atau impas?, selesai.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '1B Besar untung/rugi (Rp), terbuka.' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: '2A Persen untung, terkunci. Selesaikan 1B dulu.' })).toBeInTheDocument()
    // Level terkunci bukan tautan.
    expect(screen.queryByRole('link', { name: /2A/ })).not.toBeInTheDocument()
  })

  it('tombol Lanjut membuka level dan mencatat bukaLevel dari beranda; ✕ kembali ke Beranda', async () => {
    const user = userEvent.setup()
    siapkan('S02', 'langsung', { selesai: ['1A'] })
    buka()
    await user.click(screen.getByRole('link', { name: 'Lanjut belajar' }))
    expect(screen.getByText('Kamu akan bisa menghitung besar untung atau rugi dalam rupiah.')).toBeInTheDocument()
    const hasil = muatSiswa('S02')
    expect(hasil.status === 'ok' && hasil.data.log.at(-1)).toMatchObject({ event: 'bukaLevel', level: '1B', dari: 'beranda' })

    await user.click(screen.getByRole('button', { name: 'Tutup level' }))
    expect(screen.getByRole('heading', { level: 1, name: /^Selamat/ })).toBeInTheDocument()
  })

  it('navigasi bawah 4 menu; tidak ada leaderboard, timer, atau streak', () => {
    siapkan('S01', 'langsung')
    buka()
    const nav = within(screen.getByRole('navigation', { name: 'Navigasi utama' }))
    expect(nav.getAllByRole('link').map((a) => a.textContent)).toEqual(['Beranda', 'Peta', 'Rumusku', 'Profil'])
    expect(nav.getByRole('link', { name: 'Beranda' })).toHaveAttribute('aria-current', 'page')
    expect(document.body).not.toHaveTextContent(/peringkat|leaderboard|streak|beruntun|waktu tersisa/i)
  })
})

describe('Profil', () => {
  it('menampilkan kode siswa dan bisa mengubah nama panggilan (hanya di perangkat)', async () => {
    const user = userEvent.setup()
    siapkan('S03', 'langsung')
    buka('/profil')
    expect(screen.getByText('S03')).toBeInTheDocument()

    const isian = screen.getByLabelText(/Nama panggilan/)
    await user.clear(isian)
    await user.type(isian, 'Teman')
    await user.click(screen.getByRole('button', { name: 'Simpan' }))
    expect(screen.getByRole('status')).toHaveTextContent('Nama panggilan tersimpan.')
    expect(muatNama('S03')).toBe('Teman')

    await user.click(screen.getByRole('link', { name: 'Beranda' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/, Teman!$/)
  })

  it('mengosongkan nama menghapusnya dari perangkat', async () => {
    const user = userEvent.setup()
    siapkan('S03', 'langsung')
    buka('/profil')
    await user.clear(screen.getByLabelText(/Nama panggilan/))
    await user.click(screen.getByRole('button', { name: 'Simpan' }))
    expect(muatNama('S03')).toBeNull()
  })

  it('Keluar kembali ke halaman Masuk, progres tetap tersimpan', async () => {
    const user = userEvent.setup()
    siapkan('S04', 'langsung', { selesai: ['1A'] })
    buka('/profil')
    await user.click(screen.getByRole('button', { name: 'Keluar' }))
    expect(screen.getByRole('button', { name: 'Masuk' })).toBeInTheDocument()
    const hasil = muatSiswa('S04')
    expect(hasil.status === 'ok' && hasil.data.progres.selesai).toEqual(['1A'])
  })
})
