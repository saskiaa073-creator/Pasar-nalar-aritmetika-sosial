// Profil: kode siswa, nama panggilan (bisa diubah, hanya di perangkat), dan tombol Keluar.
// Tidak ada statistik perbandingan dengan siswa lain (DESAIN §9).

import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { Kartu } from '../components/ui/Kartu'
import { Ikon } from '../components/ui/Ikon'
import { Tombol } from '../components/ui/Tombol'
import { useDataSiswa } from '../konteks/siswaKonteks'
import { NAMA_MAKS, rapikanNama } from '../lib/kodeSiswa'

export function Profil() {
  const { data, nama, ubahNama, keluar } = useDataSiswa()
  const navigate = useNavigate()
  const [isian, setIsian] = useState(nama ?? '')
  const [tersimpan, setTersimpan] = useState(false)

  function simpan(e: FormEvent) {
    e.preventDefault()
    const baru = rapikanNama(isian)
    ubahNama(baru)
    setIsian(baru ?? '')
    setTersimpan(true)
  }

  return (
    <main className="flex flex-col gap-6 p-4">
      <header className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-full bg-focus-bg text-primary">
          <Ikon nama="profil" className="size-7" />
        </span>
        <h1 className="text-2xl font-bold">Profil</h1>
      </header>

      <Kartu className="flex flex-col gap-1">
        <p className="text-sm text-ink-soft">Kode siswa</p>
        <p className="text-xl font-bold tracking-wider">{data.kodeSiswa}</p>
      </Kartu>

      <Kartu>
        <form onSubmit={simpan} className="flex flex-col gap-2">
          <label htmlFor="nama-profil" className="font-semibold">
            Nama panggilan <span className="font-normal text-ink-soft">(boleh dikosongkan)</span>
          </label>
          <input
            id="nama-profil"
            value={isian}
            onChange={(e) => {
              setIsian(e.target.value)
              setTersimpan(false)
            }}
            autoComplete="off"
            maxLength={NAMA_MAKS}
            aria-describedby="nama-profil-bantu nama-profil-status"
            className="min-h-12 rounded-xl border border-line bg-surface px-4 text-lg focus:bg-focus-bg"
          />
          <p id="nama-profil-bantu" className="text-sm text-ink-soft">
            Hanya tersimpan di HP ini, tidak dikirim ke mana pun.
          </p>
          <p id="nama-profil-status" role="status" className="text-sm font-semibold">
            {tersimpan ? 'Nama panggilan tersimpan.' : ''}
          </p>
          <Tombol type="submit" penuh>
            Simpan
          </Tombol>
        </form>
      </Kartu>

      <Tombol
        varian="kedua"
        penuh
        onClick={() => {
          keluar()
          navigate('/', { replace: true })
        }}
      >
        Keluar
      </Tombol>
      <p className="-mt-4 text-center text-sm text-ink-soft">Progresmu tetap tersimpan di HP ini.</p>
    </main>
  )
}
