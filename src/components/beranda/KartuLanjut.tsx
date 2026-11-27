// Kartu besar "Lanjutkan belajar" (#7C5A3A, teks putih).

import { Link } from 'react-router'
import { kemajuanLevel, type TujuanLanjut } from '../../lib/beranda'
import type { DataSiswa } from '../../types'

const KELAS_TOMBOL =
  'flex min-h-12 w-full items-center justify-center rounded-xl bg-surface px-5 py-3 text-base font-bold text-ink hover:bg-focus-bg'

interface PropsKartuLanjut {
  tujuan: TujuanLanjut
  data: DataSiswa
  onBuka: (id: string) => void
}

export function KartuLanjut({ tujuan, data, onBuka }: PropsKartuLanjut) {
  return (
    <section aria-labelledby="kartu-lanjut" className="flex flex-col gap-4 rounded-2xl bg-primary p-5 text-white">
      <IsiKartu tujuan={tujuan} data={data} onBuka={onBuka} />
    </section>
  )
}

function IsiKartu({ tujuan, data, onBuka }: PropsKartuLanjut) {
  if (tujuan.jenis === 'tes') {
    return (
      <>
        <div>
          <p className="text-sm text-focus-bg">Sebelum mulai</p>
          <h2 id="kartu-lanjut" className="text-xl font-bold">Kerjakan Tes Awal dan Cek Prasyarat</h2>
        </div>
        <Link to="/tes-awal" className={KELAS_TOMBOL}>
          Mulai tes
        </Link>
      </>
    )
  }

  if (tujuan.jenis === 'selesai') {
    return (
      <>
        <div>
          <p className="text-sm text-focus-bg">Hebat!</p>
          <h2 id="kartu-lanjut" className="text-xl font-bold">Semua level sudah selesai</h2>
        </div>
        <Link to="/tes-akhir" className={KELAS_TOMBOL}>
          Ke Tes Akhir
        </Link>
      </>
    )
  }

  const { sublevel, tingkat, mulai } = tujuan

  if (mulai) {
    const judul = tingkat.jenis === 'pemanasan' ? 'Mulai dari Pemanasan' : `Mulai dari ${sublevel.id} · ${sublevel.judul}`
    return (
      <>
        <div>
          <p className="text-sm text-focus-bg">Ayo mulai belajar</p>
          <h2 id="kartu-lanjut" className="text-xl font-bold">{judul}</h2>
          <p className="mt-1 text-focus-bg">{sublevel.tujuan}</p>
        </div>
        <Link to={`/level/${sublevel.id}`} onClick={() => onBuka(sublevel.id)} className={KELAS_TOMBOL}>
          Mulai belajar
        </Link>
      </>
    )
  }

  const kemajuan = kemajuanLevel(data, tingkat, sublevel)
  const persen = kemajuan.maks > 0 ? Math.round((kemajuan.nilai / kemajuan.maks) * 100) : 0
  return (
    <>
      <div>
        <p className="text-sm text-focus-bg">Lanjutkan belajar</p>
        <h2 id="kartu-lanjut" className="text-xl font-bold">
          {sublevel.id} · {sublevel.judul}
        </h2>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm">{kemajuan.teks}</p>
        {/* Progress bar tanpa animasi (Aturan 11). */}
        <div
          role="progressbar"
          aria-label={`Kemajuan ${sublevel.id}`}
          aria-valuemin={0}
          aria-valuemax={kemajuan.maks}
          aria-valuenow={kemajuan.nilai}
          aria-valuetext={kemajuan.teks}
          className="h-2.5 overflow-hidden rounded-full bg-primary-hover"
        >
          <div className="h-full rounded-full bg-surface" style={{ width: `${persen}%` }} />
        </div>
      </div>
      <Link to={`/level/${sublevel.id}`} onClick={() => onBuka(sublevel.id)} className={KELAS_TOMBOL}>
        Lanjut belajar
      </Link>
    </>
  )
}
