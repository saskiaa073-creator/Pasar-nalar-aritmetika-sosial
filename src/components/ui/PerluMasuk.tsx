import { Navigate, Outlet } from 'react-router'
import { useSiswa } from '../../konteks/siswaKonteks'

/** Penjaga rute: siswa yang belum masuk dikembalikan ke halaman Masuk. */
export function PerluMasuk() {
  const { data } = useSiswa()
  if (!data) return <Navigate to="/" replace />
  return <Outlet />
}
