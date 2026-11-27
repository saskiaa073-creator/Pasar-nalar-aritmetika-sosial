// Rumusku SEMENTARA (Fase 1). Isinya rumus yang sudah dibuka di level (F5, Fase 2).

import { Kartu } from '../components/ui/Kartu'

export function Rumusku() {
  return (
    <main className="flex flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">📐 Rumusku</h1>
      <Kartu>
        <p className="text-ink-soft">Rumus yang sudah kamu buka di level akan muncul di sini.</p>
      </Kartu>
    </main>
  )
}
