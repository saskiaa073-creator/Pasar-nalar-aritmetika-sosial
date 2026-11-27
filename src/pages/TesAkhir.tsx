// Tes Akhir SEMENTARA (Fase 1). Dibuat pada Fase 4 (F10) bersama kuesioner beban kognitif (F11).

import { HalamanSegera } from '../components/ui/HalamanSegera'
import { TautanTombol } from '../components/ui/Tombol'

export function TesAkhir() {
  return (
    <HalamanSegera judul="Tes Akhir" fase="Fase 4">
      <div className="mt-auto">
        <TautanTombol to="/beranda" penuh>
          Ke Beranda
        </TautanTombol>
      </div>
    </HalamanSegera>
  )
}
