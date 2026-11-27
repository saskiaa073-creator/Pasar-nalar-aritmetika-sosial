// F2 · Peta Pasar: Pemanasan → Tingkat 1 → 2 → 3 → Tantangan, terbuka berurutan (T8).
// Status ditandai ikon + teks, bukan hanya warna. Warna HB/HJ/untung/rugi tidak dipakai di sini.

import { Link, useNavigate } from 'react-router'
import { Tombol } from '../components/ui/Tombol'
import { useDataSiswa } from '../konteks/siswaKonteks'
import { PETA, progresDari, statusLevel, syaratBuka, type ProgresPeta } from '../lib/peta'
import type { StatusLevel, Sublevel, Tingkat } from '../types'

const LABEL_STATUS: Record<StatusLevel, string> = {
  terkunci: '🔒 Terkunci',
  terbuka: '▶ Terbuka',
  selesai: '✓ Selesai',
}

function labelTingkat(t: Tingkat, progres: ProgresPeta): string | null {
  if (t.jenis === 'pemanasan') return progres.pemanasanWajib ? 'Wajib' : 'Opsional'
  if (t.jenis === 'tantangan') return 'Opsional'
  return null
}

interface PropsKartuLevel {
  s: Sublevel
  progres: ProgresPeta
  onBuka: (id: string) => void
}

function KartuLevel({ s, progres, onBuka }: PropsKartuLevel) {
  const status = statusLevel(PETA, s.id, progres) ?? 'terkunci'
  const isi = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line font-bold">
        {s.id}
      </span>
      <span className="flex flex-1 flex-col">
        <span className="font-semibold">{s.judul}</span>
        <span className="text-sm text-ink-soft">
          {LABEL_STATUS[status]}
          {status === 'terkunci' && ` · ${syaratBuka(PETA, s.id, progres)}`}
        </span>
      </span>
    </>
  )

  if (status === 'terkunci') {
    return (
      <div
        aria-disabled="true"
        className="flex min-h-16 items-center gap-3 rounded-xl border border-dashed border-line bg-muted p-3 text-ink-soft"
      >
        {isi}
      </div>
    )
  }
  return (
    <Link
      to={`/level/${s.id}`}
      onClick={() => onBuka(s.id)}
      className={`flex min-h-16 items-center gap-3 rounded-xl border-2 bg-surface p-3 ${
        status === 'terbuka' ? 'border-ink' : 'border-line'
      }`}
    >
      {isi}
      <span aria-hidden="true" className="text-xl">
        ›
      </span>
    </Link>
  )
}

export function Peta() {
  const { data, nama, catat, keluar } = useDataSiswa()
  const navigate = useNavigate()
  const progres = progresDari(data)
  const buka = (id: string) => catat({ event: 'bukaLevel', level: id })

  return (
    <main className="flex flex-col gap-6 p-4">
      <header className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">🏪 Peta Pasar</h1>
          <p className="text-ink-soft">Halo, {nama ?? data.kodeSiswa}!</p>
        </div>
        <Tombol
          varian="kedua"
          onClick={() => {
            keluar()
            navigate('/', { replace: true })
          }}
        >
          Keluar
        </Tombol>
      </header>

      {PETA.tingkat.map((t) => {
        const label = labelTingkat(t, progres)
        return (
          <section key={t.id} aria-labelledby={`tingkat-${t.id}`} className="flex flex-col gap-2">
            <h2 id={`tingkat-${t.id}`} className="flex flex-wrap items-center gap-2 text-lg font-bold">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full bg-ink text-sm text-white"
              >
                {t.lencana}
              </span>
              {t.judul}
              {label && (
                <span className="rounded-full border border-line px-2 text-xs font-semibold text-ink-soft">
                  {label}
                </span>
              )}
            </h2>
            <ul className="flex flex-col gap-2">
              {t.sublevel.map((s) => (
                <li key={s.id}>
                  <KartuLevel s={s} progres={progres} onBuka={buka} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </main>
  )
}
