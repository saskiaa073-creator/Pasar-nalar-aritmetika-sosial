// Beranda: halaman pertama setelah masuk (untuk siswa yang sudah mengerjakan Cek Prasyarat).
// Tanpa leaderboard, timer, atau streak harian (DESAIN §9).

import { useState } from 'react'
import { JalurBelajar } from '../components/beranda/JalurBelajar'
import { KartuLanjut } from '../components/beranda/KartuLanjut'
import { KartuRingkas } from '../components/beranda/KartuRingkas'
import { Sapaan } from '../components/beranda/Sapaan'
import { useDataSiswa } from '../konteks/siswaKonteks'
import { levelLanjut, ringkasan } from '../lib/beranda'
import { PETA, progresDari } from '../lib/peta'

export function Beranda() {
  const { data, nama, catat } = useDataSiswa()
  // Jam dibaca sekali saat halaman dibuka.
  const [jam] = useState(() => new Date().getHours())
  const ringkas = ringkasan(PETA, data)
  const buka = (id: string) => catat({ event: 'bukaLevel', level: id, dari: 'beranda' })

  return (
    <main className="flex flex-col gap-6 p-4">
      <Sapaan nama={nama} bintang={ringkas.bintang} jam={jam} />
      <KartuLanjut tujuan={levelLanjut(PETA, data)} data={data} onBuka={buka} />
      <KartuRingkas ringkasan={ringkas} />
      <JalurBelajar progres={progresDari(data)} onBuka={buka} />
    </main>
  )
}
