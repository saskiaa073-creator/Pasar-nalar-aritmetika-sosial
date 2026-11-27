import type { ReactNode } from 'react'
import { Kartu } from './Kartu'

/** Halaman sementara untuk fitur yang dibuat di fase berikutnya. */
export function HalamanSegera({ judul, fase, children }: { judul: string; fase: string; children?: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">{judul}</h1>
      <Kartu>
        <p className="text-ink-soft">Bagian ini disiapkan pada {fase}.</p>
      </Kartu>
      {children}
    </main>
  )
}
