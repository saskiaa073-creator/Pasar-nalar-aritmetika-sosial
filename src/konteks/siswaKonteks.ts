// "Konteks" = tempat menyimpan data siswa yang sedang masuk,
// supaya semua halaman bisa membacanya tanpa dioper satu per satu.

import { createContext, useContext } from 'react'
import type { DataSiswa, EventBaru } from '../types'

export interface NilaiSiswa {
  /** Data siswa yang sedang masuk, atau null jika belum masuk. */
  data: DataSiswa | null
  /** Nama panggilan (hanya di perangkat ini). */
  nama: string | null
  /** Pesan penting untuk siswa, mis. data tidak bisa disimpan. */
  pesan: string | null
  masuk: (kode: string, nama: string | null) => DataSiswa
  keluar: () => void
  /** Mengubah nama panggilan (hanya di perangkat). null = hapus. */
  ubahNama: (nama: string | null) => void
  /** Mengubah data lalu langsung menyimpannya. */
  perbarui: (ubah: (data: DataSiswa) => DataSiswa) => void
  /** Mencatat satu event penelitian. */
  catat: (event: EventBaru) => void
  tutupPesan: () => void
}

export const SiswaKonteks = createContext<NilaiSiswa | null>(null)

export function useSiswa(): NilaiSiswa {
  const nilai = useContext(SiswaKonteks)
  if (!nilai) throw new Error('useSiswa harus dipakai di dalam <PenyediaSiswa>.')
  return nilai
}

/** Untuk halaman yang hanya bisa dibuka setelah masuk (dijaga oleh <PerluMasuk>). */
export function useDataSiswa() {
  const nilai = useSiswa()
  if (!nilai.data) throw new Error('Halaman ini membutuhkan siswa yang sudah masuk.')
  return { ...nilai, data: nilai.data }
}
