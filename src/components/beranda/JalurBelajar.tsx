// "Jalur belajarmu": tiap tingkat satu kartu, sublevel berupa lingkaran yang tersambung garis.
// Status dibedakan dengan bentuk + teks, tidak hanya warna (DESAIN §10):
//   selesai  = lingkaran cokelat + centang
//   terbuka  = lingkaran krem + garis karamel + kode level
//   terkunci = lingkaran abu-abu + gembok

import { Link } from 'react-router'
import { PETA, statusLevel, syaratBuka, type ProgresPeta } from '../../lib/peta'
import type { StatusLevel, Sublevel, Tingkat } from '../../types'
import { Ikon } from '../ui/Ikon'

const TEKS_STATUS: Record<StatusLevel, string> = {
  selesai: 'selesai',
  terbuka: 'terbuka',
  terkunci: 'terkunci',
}

const KELAS_LINGKARAN: Record<StatusLevel, string> = {
  selesai: 'bg-primary text-white',
  terbuka: 'border-[3px] border-focus bg-surface text-ink',
  terkunci: 'border border-line bg-muted text-ink-soft',
}

function Lingkaran({ s, status, progres, onBuka }: { s: Sublevel; status: StatusLevel; progres: ProgresPeta; onBuka: (id: string) => void }) {
  const syarat = status === 'terkunci' ? ` ${syaratBuka(PETA, s.id, progres) ?? ''}` : ''
  const label = `${s.id} ${s.judul}, ${TEKS_STATUS[status]}.${syarat}`
  const isi =
    status === 'selesai' ? (
      <Ikon nama="centang" className="size-6" strokeWidth={3} />
    ) : status === 'terkunci' ? (
      <Ikon nama="gembok" className="size-5" />
    ) : (
      <span className="font-bold">{s.id}</span>
    )
  const kelas = `flex size-13 items-center justify-center rounded-full ${KELAS_LINGKARAN[status]}`

  if (status === 'terkunci') {
    return (
      <span role="img" aria-label={label} className={kelas}>
        {isi}
      </span>
    )
  }
  return (
    <Link to={`/level/${s.id}`} aria-label={label} onClick={() => onBuka(s.id)} className={kelas}>
      {isi}
    </Link>
  )
}

function KartuTingkat({ t, progres, onBuka }: { t: Tingkat; progres: ProgresPeta; onBuka: (id: string) => void }) {
  const status = t.sublevel.map((s) => statusLevel(PETA, s.id, progres) ?? 'terkunci')
  const jumlahSelesai = status.filter((x) => x === 'selesai').length
  const label =
    t.jenis === 'pemanasan' ? (progres.pemanasanWajib ? 'Wajib' : 'Opsional') : t.jenis === 'tantangan' ? 'Opsional' : null

  return (
    <li className="rounded-2xl border border-line bg-surface p-4">
      <h3 className="mb-3 flex flex-wrap items-center gap-2 font-bold">
        {t.judul}
        {label && <span className="rounded-full border border-line px-2 text-xs font-semibold text-ink-soft">{label}</span>}
        <span className="ml-auto text-sm font-normal text-ink-soft">
          {jumlahSelesai}/{t.sublevel.length} selesai
        </span>
      </h3>
      <ol className="flex items-start">
        {t.sublevel.map((s, i) => (
          <li key={s.id} className="flex flex-1 items-start last:flex-none">
            <div className="flex w-14 flex-col items-center gap-1">
              <Lingkaran s={s} status={status[i]} progres={progres} onBuka={onBuka} />
              <span aria-hidden="true" className="text-sm font-semibold text-ink-soft">
                {s.id}
              </span>
            </div>
            {i < t.sublevel.length - 1 && (
              <div
                aria-hidden="true"
                className={`mx-1 mt-6 h-1 flex-1 rounded-full ${status[i] === 'selesai' ? 'bg-primary' : 'bg-line'}`}
              />
            )}
          </li>
        ))}
      </ol>
    </li>
  )
}

export function JalurBelajar({ progres, onBuka }: { progres: ProgresPeta; onBuka: (id: string) => void }) {
  return (
    <section aria-labelledby="jalur-belajar" className="flex flex-col gap-3">
      <h2 id="jalur-belajar" className="text-lg font-bold">
        Jalur belajarmu
      </h2>
      {/* Keterangan bentuk lingkaran, supaya status tidak hanya dibaca dari warna. */}
      <ul aria-hidden="true" className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
        <li className="flex items-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-white">
            <Ikon nama="centang" className="size-3.5" strokeWidth={3} />
          </span>
          selesai
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-5 rounded-full border-[3px] border-focus bg-surface" />
          terbuka
        </li>
        <li className="flex items-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-full border border-line bg-muted">
            <Ikon nama="gembok" className="size-3" />
          </span>
          terkunci
        </li>
      </ul>
      <ul className="flex flex-col gap-3">
        {PETA.tingkat.map((t) => (
          <KartuTingkat key={t.id} t={t} progres={progres} onBuka={onBuka} />
        ))}
      </ul>
    </section>
  )
}
