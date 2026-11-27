// Memeriksa dan merapikan kode siswa (F1).
// Aturan: huruf dan angka saja, 2–10 karakter, otomatis huruf besar.
// Contoh: " s01 " → "S01", "s 01" → "S01".

export const PANJANG_MIN = 2
export const PANJANG_MAKS = 10
export const NAMA_MAKS = 20

export function rapikanKode(input: string): string {
  return input.replace(/\s+/g, '').toUpperCase()
}

export type HasilCekKode = { valid: true; kode: string } | { valid: false; pesan: string }

export function cekKode(input: string): HasilCekKode {
  const kode = rapikanKode(input)
  if (kode === '') {
    return { valid: false, pesan: 'Tulis kode siswa dari peneliti.' }
  }
  if (!/^[A-Z0-9]+$/.test(kode)) {
    return { valid: false, pesan: 'Kode hanya boleh berisi huruf dan angka.' }
  }
  if (kode.length < PANJANG_MIN || kode.length > PANJANG_MAKS) {
    return { valid: false, pesan: `Kode terdiri dari ${PANJANG_MIN}–${PANJANG_MAKS} huruf atau angka.` }
  }
  return { valid: true, kode }
}

/** Nama panggilan: spasi berlebih dibuang, maksimal 20 karakter. Kosong → null. */
export function rapikanNama(input: string): string | null {
  const nama = input.trim().replace(/\s+/g, ' ').slice(0, NAMA_MAKS)
  return nama === '' ? null : nama
}
