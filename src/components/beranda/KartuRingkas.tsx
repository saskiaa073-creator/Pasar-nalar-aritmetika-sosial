import type { Ringkasan } from '../../lib/beranda'
import { Ikon, type NamaIkon } from '../ui/Ikon'

/** Tiga kartu ringkas: level selesai, rumus dibuka, lencana. Tanpa perbandingan dengan siswa lain. */
export function KartuRingkas({ ringkasan }: { ringkasan: Ringkasan }) {
  const isi: { ikon: NamaIkon; angka: number; label: string }[] = [
    { ikon: 'levelSelesai', angka: ringkasan.levelSelesai, label: 'level selesai' },
    { ikon: 'rumus', angka: ringkasan.rumusDibuka, label: 'rumus dibuka' },
    { ikon: 'lencana', angka: ringkasan.lencana, label: 'lencana' },
  ]
  return (
    <ul aria-label="Ringkasan belajarmu" className="grid grid-cols-3 gap-2">
      {isi.map((k) => (
        <li key={k.label} className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-surface px-2 py-3 text-center">
          <Ikon nama={k.ikon} className="size-6 text-primary" />
          <span className="text-2xl font-bold leading-none">{k.angka}</span>
          <span className="text-sm leading-tight text-ink-soft">{k.label}</span>
        </li>
      ))}
    </ul>
  )
}
