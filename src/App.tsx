// Daftar halaman (rute) sesuai DESAIN.md §2.

import { Navigate, Route, Routes } from 'react-router'
import { DenganNavigasi } from './components/ui/NavigasiBawah'
import { PerluMasuk } from './components/ui/PerluMasuk'
import { TataLetak } from './components/ui/TataLetak'
import { PenyediaSiswa } from './konteks/PenyediaSiswa'
import { Beranda } from './pages/Beranda'
import { CekPrasyarat } from './pages/CekPrasyarat'
import { Level } from './pages/Level'
import { Masuk } from './pages/Masuk'
import { Peneliti } from './pages/Peneliti'
import { Peta } from './pages/Peta'
import { Profil } from './pages/Profil'
import { Rumusku } from './pages/Rumusku'
import { TesAkhir } from './pages/TesAkhir'
import { TesAwal } from './pages/TesAwal'

export function App() {
  return (
    <PenyediaSiswa>
      <TataLetak>
        <Routes>
          <Route path="/" element={<Masuk />} />
          <Route path="/peneliti" element={<Peneliti />} />

          {/* Halaman di bawah ini hanya bisa dibuka setelah masuk. */}
          <Route element={<PerluMasuk />}>
            <Route path="/tes-awal" element={<TesAwal />} />
            <Route path="/cek-prasyarat" element={<CekPrasyarat />} />
            <Route path="/level/:id" element={<Level />} />
            <Route path="/tes-akhir" element={<TesAkhir />} />

            {/* Navigasi bawah hanya di Beranda, Peta, Rumusku, Profil. */}
            <Route element={<DenganNavigasi />}>
              <Route path="/beranda" element={<Beranda />} />
              <Route path="/peta" element={<Peta />} />
              <Route path="/rumusku" element={<Rumusku />} />
              <Route path="/profil" element={<Profil />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </TataLetak>
    </PenyediaSiswa>
  )
}
