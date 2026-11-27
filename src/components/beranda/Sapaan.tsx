import { sapaan } from '../../lib/beranda'
import { AvatarNala } from '../ui/AvatarNala'
import { IkonBintang } from '../ui/Ikon'

interface PropsSapaan {
  nama: string | null
  bintang: number
  jam: number
}

/** Baris paling atas Beranda: avatar Kak Nala, sapaan sesuai jam, jumlah bintang. */
export function Sapaan({ nama, bintang, jam }: PropsSapaan) {
  return (
    <header className="flex items-center gap-3">
      <AvatarNala className="size-12 shrink-0" />
      <h1 className="flex-1 text-xl font-bold leading-tight">{sapaan(jam, nama)}</h1>
      <p
        className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 font-bold"
        aria-label={`Bintang: ${bintang}`}
      >
        <IkonBintang className="size-5" />
        <span aria-hidden="true">{bintang}</span>
      </p>
    </header>
  )
}
