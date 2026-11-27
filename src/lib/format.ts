// Format angka untuk ditampilkan ke siswa: Rp600.000 dan 20%.
// Dibuat sendiri (tidak memakai Intl) supaya hasilnya sama di semua HP:
// tanpa spasi setelah "Rp", titik untuk ribuan, koma untuk desimal.

/** 600000 → "600.000" (bilangan bulat). */
export function formatRibuan(n: number): string {
  const bulat = Math.round(Math.abs(n))
  const teks = String(bulat).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return n < 0 && bulat !== 0 ? `-${teks}` : teks
}

/** 600000 → "Rp600.000" · -5000 → "-Rp5.000". Dibulatkan ke rupiah terdekat. */
export function formatRupiah(n: number): string {
  const bulat = Math.round(n)
  if (bulat < 0) return `-Rp${formatRibuan(-bulat)}`
  return `Rp${formatRibuan(bulat)}`
}

/** 20 → "20%" · 16.6667 → "16,67%" · 12.5 → "12,5%". */
export function formatPersen(n: number, desimal = 2): string {
  const dibulatkan = Number(n.toFixed(desimal))
  const nilai = Object.is(dibulatkan, -0) ? 0 : dibulatkan
  return `${String(nilai).replace('.', ',')}%`
}
