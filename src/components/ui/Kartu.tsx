import type { HTMLAttributes } from 'react'

export function Kartu({ className = '', ...sisa }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border border-line bg-surface p-4 ${className}`} {...sisa} />
}
