// Tes Awal SEMENTARA (Fase 1). Soal tes dibuat dan divalidasi pada Fase 4 (F10).

import { HalamanSegera } from '../components/ui/HalamanSegera'
import { TautanTombol } from '../components/ui/Tombol'
import { useDataSiswa } from '../konteks/siswaKonteks'

export function TesAwal() {
  const { data } = useDataSiswa()
  return (
    <HalamanSegera judul="Tes Awal" fase="Fase 4">
      <div className="mt-auto">
        <TautanTombol to={data.prasyarat ? '/beranda' : '/cek-prasyarat'} replace penuh>
          Lanjut →
        </TautanTombol>
      </div>
    </HalamanSegera>
  )
}
