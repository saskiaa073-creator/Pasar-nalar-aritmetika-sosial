// Halaman level SEMENTARA (Fase 1): menampilkan tujuan level (Aturan 12).
// Isi level (Kenalan → Contoh → Soal 3 tahap → Refleksi) dibuat pada Fase 2.

import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { Kartu } from '../components/ui/Kartu'
import { TautanTombol, Tombol } from '../components/ui/Tombol'
import { useDataSiswa } from '../konteks/siswaKonteks'
import { PETA, cariSublevel, progresDari, statusLevel } from '../lib/peta'
import { tambahLog } from '../lib/storage'

export function Level() {
  const { id = '' } = useParams()
  const { data, perbarui } = useDataSiswa()
  const navigate = useNavigate()
  const ketemu = cariSublevel(PETA, id)
  const status = statusLevel(PETA, id, progresDari(data))

  if (!ketemu || !status) {
    return (
      <main className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-2xl font-bold">Level tidak ditemukan</h1>
        <TautanTombol to="/peta" penuh>
          Ke Peta Pasar
        </TautanTombol>
      </main>
    )
  }
  // Level yang terkunci tidak bisa dibuka lewat alamat langsung (T8).
  if (status === 'terkunci') return <Navigate to="/peta" replace />

  const { sublevel } = ketemu

  function tandaiSelesai() {
    perbarui((d) =>
      tambahLog(
        { ...d, progres: { selesai: [...d.progres.selesai, sublevel.id] } },
        { event: 'selesaiLevel', level: sublevel.id, uji: true },
      ),
    )
    navigate('/peta')
  }

  return (
    <main className="flex flex-1 flex-col gap-6 p-4">
      <header className="flex items-center gap-3">
        <Link
          to="/peta"
          aria-label="Kembali ke peta"
          className="flex size-11 items-center justify-center rounded-lg text-xl"
        >
          ✕
        </Link>
        <h1 className="text-lg font-bold">
          {sublevel.id} · {sublevel.judul}
        </h1>
      </header>

      <Kartu className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-soft">🎯 Tujuan</h2>
        <p className="text-lg">{sublevel.tujuan}</p>
      </Kartu>

      <p className="text-ink-soft">Isi level ini (Kenalan, Contoh, Soal 3 tahap, Refleksi) dibuat pada Fase 2.</p>

      {/* Tombol uji: hanya muncul saat `npm run dev`, tidak ikut ke versi build. */}
      {import.meta.env.DEV && status !== 'selesai' && (
        <div className="mt-auto flex flex-col gap-2 rounded-xl border border-dashed border-ink-soft p-3">
          <p className="text-sm text-ink-soft">Mode pengembangan: untuk mencoba buka-kunci peta.</p>
          <Tombol varian="kedua" penuh onClick={tandaiSelesai}>
            Tandai selesai (uji)
          </Tombol>
        </div>
      )}
    </main>
  )
}
