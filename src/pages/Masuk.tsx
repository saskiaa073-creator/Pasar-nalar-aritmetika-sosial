// F1 · Masuk dengan kode siswa (PRD §8). Tanpa email dan password.

import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { Tombol } from '../components/ui/Tombol'
import { useSiswa } from '../konteks/siswaKonteks'
import { NAMA_MAKS, PANJANG_MAKS, cekKode, rapikanNama } from '../lib/kodeSiswa'
import type { DataSiswa } from '../types'

/**
 * Ke mana siswa diarahkan setelah masuk (alur PRD §10).
 * Siswa baru wajib Tes Awal + Cek Prasyarat dulu, supaya skor Tes Awal benar-benar
 * mengukur kemampuan SEBELUM belajar. Siswa lama langsung ke Beranda.
 */
function tujuanSetelahMasuk(data: DataSiswa): string {
  return data.prasyarat ? '/beranda' : '/tes-awal'
}

export function Masuk() {
  const { data, masuk } = useSiswa()
  const navigate = useNavigate()
  const [kode, setKode] = useState('')
  const [nama, setNama] = useState('')
  const [galat, setGalat] = useState<string | null>(null)

  if (data) return <Navigate to={tujuanSetelahMasuk(data)} replace />

  function kirim(e: FormEvent) {
    e.preventDefault()
    const hasil = cekKode(kode)
    if (!hasil.valid) {
      setGalat(hasil.pesan)
      return
    }
    const baru = masuk(hasil.kode, rapikanNama(nama))
    navigate(tujuanSetelahMasuk(baru), { replace: true })
  }

  return (
    <main className="flex flex-1 flex-col justify-center gap-8 p-6">
      <header className="text-center">
        <p aria-hidden="true" className="text-5xl">🏪</p>
        <h1 className="mt-2 text-3xl font-bold">PasarNalar</h1>
        <p className="mt-2 text-ink-soft">Belajar persen untung dan rugi di warung.</p>
      </header>

      <form onSubmit={kirim} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="kode" className="font-semibold">
            Kode siswa
          </label>
          <input
            id="kode"
            name="kode"
            value={kode}
            onChange={(e) => {
              setKode(e.target.value)
              setGalat(null)
            }}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={PANJANG_MAKS + 4}
            aria-describedby="kode-bantu kode-galat"
            aria-invalid={galat !== null}
            className="min-h-12 rounded-xl border border-line bg-surface px-4 text-lg focus:bg-focus-bg uppercase tracking-wider"
          />
          <p id="kode-bantu" className="text-sm text-ink-soft">
            Kode dari peneliti, misalnya S01.
          </p>
          {/* "Belum tepat" berwarna amber dan selalu berupa teks (Aturan 7). */}
          <p id="kode-galat" role="alert" className="text-sm font-semibold text-retry">
            {galat}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="nama" className="font-semibold">
            Nama panggilan <span className="font-normal text-ink-soft">(boleh dikosongkan)</span>
          </label>
          <input
            id="nama"
            name="nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            autoComplete="off"
            maxLength={NAMA_MAKS}
            aria-describedby="nama-bantu"
            className="min-h-12 rounded-xl border border-line bg-surface px-4 text-lg focus:bg-focus-bg"
          />
          <p id="nama-bantu" className="text-sm text-ink-soft">
            Hanya tersimpan di HP ini, tidak dikirim ke mana pun.
          </p>
        </div>

        <Tombol type="submit" penuh>
          Masuk
        </Tombol>
      </form>
    </main>
  )
}
