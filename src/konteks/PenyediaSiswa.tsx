import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import * as storage from '../lib/storage'
import type { DataSiswa, EventBaru } from '../types'
import { SiswaKonteks, type NilaiSiswa } from './siswaKonteks'

const PESAN_TIDAK_TERSIMPAN =
  'Progres tidak bisa disimpan di HP ini. Coba buka di browser biasa (bukan mode samaran).'
const PESAN_RUSAK =
  'Data lama di HP ini tidak bisa dibaca, jadi dimulai dari awal. Data lama sudah dicadangkan untuk peneliti.'

/** Saat aplikasi dibuka: apakah ada siswa yang masih masuk? */
function muatAwal(): { data: DataSiswa | null; nama: string | null } {
  const kode = storage.kodeAktif()
  if (!kode) return { data: null, nama: null }
  const hasil = storage.muatSiswa(kode)
  if (hasil.status !== 'ok') return { data: null, nama: null }
  return { data: hasil.data, nama: storage.muatNama(kode) }
}

export function PenyediaSiswa({ children }: { children: ReactNode }) {
  const [awal] = useState(muatAwal)
  const [data, setData] = useState<DataSiswa | null>(awal.data)
  const [nama, setNama] = useState<string | null>(awal.nama)
  const [pesan, setPesan] = useState<string | null>(null)
  // Salinan data terbaru, supaya beberapa perubahan berturut-turut tidak saling menimpa.
  const dataRef = useRef<DataSiswa | null>(awal.data)

  const pasang = useCallback((baru: DataSiswa | null) => {
    dataRef.current = baru
    setData(baru)
  }, [])

  const perbarui = useCallback(
    (ubah: (d: DataSiswa) => DataSiswa) => {
      const kini = dataRef.current
      if (!kini) return
      const baru = ubah(kini)
      pasang(baru)
      if (!storage.simpanSiswa(baru)) setPesan(PESAN_TIDAK_TERSIMPAN)
    },
    [pasang],
  )

  const catat = useCallback(
    (event: EventBaru) => perbarui((d) => storage.tambahLog(d, event)),
    [perbarui],
  )

  const masuk = useCallback(
    (kode: string, namaBaru: string | null) => {
      const hasil = storage.masuk(kode, namaBaru)
      const dicatat = storage.tambahLog(hasil.data, { event: 'masuk', baru: hasil.baru })
      const ok = storage.simpanSiswa(dicatat) && hasil.tersimpan
      pasang(dicatat)
      setNama(namaBaru ?? storage.muatNama(kode))
      setPesan(!ok ? PESAN_TIDAK_TERSIMPAN : hasil.rusak ? PESAN_RUSAK : null)
      return dicatat
    },
    [pasang],
  )

  const keluar = useCallback(() => {
    storage.keluar()
    pasang(null)
    setNama(null)
    setPesan(null)
  }, [pasang])

  const ubahNama = useCallback((namaBaru: string | null) => {
    const kode = dataRef.current?.kodeSiswa
    if (!kode) return
    if (namaBaru) {
      if (!storage.simpanNama(kode, namaBaru)) setPesan(PESAN_TIDAK_TERSIMPAN)
    } else {
      storage.hapusNama(kode)
    }
    setNama(namaBaru)
  }, [])

  const tutupPesan = useCallback(() => setPesan(null), [])

  const nilai = useMemo<NilaiSiswa>(
    () => ({ data, nama, pesan, masuk, keluar, ubahNama, perbarui, catat, tutupPesan }),
    [data, nama, pesan, masuk, keluar, ubahNama, perbarui, catat, tutupPesan],
  )

  return <SiswaKonteks.Provider value={nilai}>{children}</SiswaKonteks.Provider>
}
