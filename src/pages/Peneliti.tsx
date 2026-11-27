// Halaman Peneliti SEMENTARA (Fase 1). PIN dan ekspor CSV dibuat pada Fase 5 (F12).

import { HalamanSegera } from '../components/ui/HalamanSegera'
import { TautanTombol } from '../components/ui/Tombol'

export function Peneliti() {
  return (
    <HalamanSegera judul="Halaman Peneliti" fase="Fase 5 (PIN dan ekspor CSV)">
      <div className="mt-auto">
        <TautanTombol to="/" varian="kedua" penuh>
          Kembali
        </TautanTombol>
      </div>
    </HalamanSegera>
  )
}
