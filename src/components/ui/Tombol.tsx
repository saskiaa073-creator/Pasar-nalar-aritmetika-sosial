import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router'

type Varian = 'utama' | 'kedua'

// Tinggi minimal 44 px (target sentuh, DESAIN §8.3).
function kelas(varian: Varian, penuh: boolean, tambahan = '') {
  const dasar =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold ' +
    'disabled:cursor-not-allowed disabled:opacity-50'
  const gaya =
    varian === 'utama'
      ? 'bg-primary text-white hover:bg-primary-hover'
      : 'border border-line bg-surface text-ink hover:bg-muted'
  return `${dasar} ${gaya} ${penuh ? 'w-full' : ''} ${tambahan}`.trim()
}

interface PropsTombol extends ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: Varian
  penuh?: boolean
}

export function Tombol({ varian = 'utama', penuh = false, className, type = 'button', ...sisa }: PropsTombol) {
  return <button type={type} className={kelas(varian, penuh, className)} {...sisa} />
}

interface PropsTautan extends LinkProps {
  varian?: Varian
  penuh?: boolean
}

export function TautanTombol({ varian = 'utama', penuh = false, className, ...sisa }: PropsTautan) {
  return <Link className={kelas(varian, penuh, className)} {...sisa} />
}
