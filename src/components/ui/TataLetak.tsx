import type { ReactNode } from 'react'
import { useSiswa } from '../../konteks/siswaKonteks'

/** Kolom tunggal, lebar konten maksimal 480 px (DESAIN §8.3). */
export function TataLetak({ children }: { children: ReactNode }) {
  const { pesan, tutupPesan } = useSiswa()
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col">
      {pesan && (
        <div role="status" className="m-4 mb-0 flex items-start gap-3 rounded-xl border border-ink-soft bg-surface p-3 text-sm">
          <p className="flex-1">{pesan}</p>
          <button type="button" onClick={tutupPesan} className="min-h-11 min-w-11 font-semibold" aria-label="Tutup pesan">
            ✕
          </button>
        </div>
      )}
      {children}
    </div>
  )
}
