// Ikon garis sederhana satu warna (mengikuti warna teks / currentColor).
// Digambar sendiri tanpa library. Tidak memakai emoji, karena warna emoji
// bisa bentrok dengan warna makna HB/HJ/untung/rugi (Aturan 7).

import type { ReactNode, SVGProps } from 'react'

export type NamaIkon = 'beranda' | 'peta' | 'rumus' | 'profil' | 'centang' | 'gembok' | 'lencana' | 'levelSelesai'

const GAMBAR: Record<NamaIkon, ReactNode> = {
  beranda: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v10h5v-6h3v6h5V10" />
    </>
  ),
  peta: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  rumus: (
    <>
      <path d="M4 20V4l16 16H4Z" />
      <path d="M8 16v-4l4 4H8Z" />
    </>
  ),
  profil: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
    </>
  ),
  centang: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  gembok: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    </>
  ),
  lencana: (
    <>
      <circle cx="12" cy="15" r="5" />
      <path d="M8.8 11.2 6 3h4l2 4 2-4h4l-2.8 8.2" />
    </>
  ),
  levelSelesai: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
}

interface PropsIkon extends SVGProps<SVGSVGElement> {
  nama: NamaIkon
}

/** Ikon dekoratif: selalu disertai teks di sebelahnya, jadi disembunyikan dari pembaca layar. */
export function Ikon({ nama, className = 'size-6', ...sisa }: PropsIkon) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...sisa}
    >
      {GAMBAR[nama]}
    </svg>
  )
}

/** Bintang: satu-satunya pemakaian warna accent, hanya di luar layar soal (DESAIN §8.1). */
export function IkonBintang({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path
        d="m12 3 2.8 5.9 6.2.7-4.6 4.3 1.3 6.3L12 17l-5.7 3.2 1.3-6.3L3 9.6l6.2-.7L12 3Z"
        className="fill-accent stroke-ink"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  )
}
