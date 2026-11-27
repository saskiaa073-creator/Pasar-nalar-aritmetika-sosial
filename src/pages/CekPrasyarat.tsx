// F2 · Cek Prasyarat: 5 soal pecahan/persen → menentukan jalur (T4).
// Tidak ada tanda benar/salah selama tes, supaya hasilnya murni kemampuan awal.

import { useState } from 'react'
import { Navigate } from 'react-router'
import { Kartu } from '../components/ui/Kartu'
import { TautanTombol, Tombol } from '../components/ui/Tombol'
import { useDataSiswa } from '../konteks/siswaKonteks'
import { BANK_PRASYARAT } from '../lib/bankSoal'
import { jawabanBenar, nilaiPilihanGanda, tentukanJalur } from '../lib/penilaian'
import { tambahLog } from '../lib/storage'

type Fase = 'pengantar' | 'soal' | 'hasil'

export function CekPrasyarat() {
  const { data, catat, perbarui } = useDataSiswa()
  const daftar = BANK_PRASYARAT.soal
  const [fase, setFase] = useState<Fase>('pengantar')
  const [indeks, setIndeks] = useState(0)
  const [pilihan, setPilihan] = useState<number | null>(null)
  const [jawaban, setJawaban] = useState<number[]>([])

  // Cek Prasyarat hanya dikerjakan sekali.
  if (data.prasyarat && fase !== 'hasil') return <Navigate to="/beranda" replace />

  if (fase === 'pengantar') {
    return (
      <main className="flex flex-1 flex-col gap-6 p-4">
        <h1 className="text-2xl font-bold">Cek Prasyarat</h1>
        <Kartu className="flex flex-col gap-2">
          <p>Ada {daftar.length} soal singkat tentang pecahan dan persen.</p>
          <p>Tidak ada batas waktu. Pilih satu jawaban di tiap soal.</p>
        </Kartu>
        <div className="mt-auto">
          <Tombol penuh onClick={() => setFase('soal')}>
            Mulai
          </Tombol>
        </div>
      </main>
    )
  }

  if (fase === 'hasil' && data.prasyarat) {
    const { skor, maks, jalur } = data.prasyarat
    return (
      <main className="flex flex-1 flex-col gap-6 p-4">
        <h1 className="text-2xl font-bold">Cek Prasyarat selesai</h1>
        <Kartu className="flex flex-col gap-2">
          <p className="text-lg">
            Kamu menjawab <strong>{skor}</strong> dari {maks} soal dengan tepat.
          </p>
          <p>
            {jalur === 'pemanasan'
              ? 'Kita mulai dari Pemanasan dulu, ya. Supaya hitungan persen nanti terasa lebih ringan.'
              : 'Kamu siap ke Tingkat 1. Pemanasan tetap bisa dibuka kalau mau.'}
          </p>
        </Kartu>
        <div className="mt-auto">
          <TautanTombol to="/beranda" replace penuh>
            Ke Beranda
          </TautanTombol>
        </div>
      </main>
    )
  }

  const soal = daftar[indeks]
  const terakhir = indeks === daftar.length - 1

  function lanjut() {
    if (pilihan === null) return
    catat({ event: 'jawabPrasyarat', soalId: soal.id, pilihan, benar: jawabanBenar(soal, pilihan) })
    const semua = [...jawaban, pilihan]
    setJawaban(semua)
    setPilihan(null)

    if (!terakhir) {
      setIndeks(indeks + 1)
      return
    }
    const { skor, maks } = nilaiPilihanGanda(daftar, semua)
    const jalur = tentukanJalur(skor, BANK_PRASYARAT.batasPemanasanWajib)
    perbarui((d) => tambahLog({ ...d, prasyarat: { skor, maks, jalur } }, { event: 'jalurPrasyarat', skor, maks, jalur }))
    setFase('hasil')
  }

  return (
    <main className="flex flex-1 flex-col gap-6 p-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold">Cek Prasyarat</h1>
        <p className="text-sm text-ink-soft">
          Soal {indeks + 1} dari {daftar.length}
        </p>
      </header>

      <fieldset key={soal.id} className="flex flex-col gap-3">
        <legend className="mb-4 text-lg font-semibold">{soal.pertanyaan}</legend>
        {soal.pilihan.map((teks, i) => (
          <label
            key={teks}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 border-line bg-surface px-4 py-3 text-lg has-checked:border-ink has-checked:font-semibold has-focus-visible:bg-focus-bg has-focus-visible:outline-3 has-focus-visible:outline-focus"
          >
            <input
              type="radio"
              name={soal.id}
              value={i}
              checked={pilihan === i}
              onChange={() => setPilihan(i)}
              className="size-5 accent-primary"
            />
            {teks}
          </label>
        ))}
      </fieldset>

      <div className="mt-auto">
        <Tombol penuh disabled={pilihan === null} onClick={lanjut}>
          {terakhir ? 'Selesai' : 'Lanjut →'}
        </Tombol>
      </div>
    </main>
  )
}
