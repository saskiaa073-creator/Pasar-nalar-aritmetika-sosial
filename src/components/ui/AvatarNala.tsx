// Avatar Kak Nala (karakter orisinal, penjaga warung). Gambar SVG sederhana SEMENTARA;
// bisa diganti jika pemilik proyek menyiapkan desain sendiri.
// Hanya memakai warna cokelat/krem dari palet: tanpa biru, oranye, hijau, atau merah (Aturan 7).

export function AvatarNala({ className = 'size-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Kak Nala" className={className}>
      {/* latar lingkaran */}
      <circle cx="24" cy="24" r="24" className="fill-focus-bg" />
      {/* badan / baju */}
      <path d="M9 46c1.5-8 7.5-12 15-12s13.5 4 15 12a24 24 0 0 1-30 0Z" className="fill-primary" />
      {/* leher */}
      <rect x="20.5" y="29" width="7" height="6" rx="2" fill="#D9AE85" />
      {/* wajah (warna kulit, bukan warna makna) */}
      <circle cx="24" cy="21" r="10" fill="#E8C29C" />
      {/* rambut */}
      <path d="M13.6 20.5C13.6 13.8 18.2 9.5 24 9.5s10.4 4.3 10.4 11c-1.6-3.6-5.6-5.6-10.4-5.6s-8.8 2-10.4 5.6Z" className="fill-ink" />
      {/* ikat kepala */}
      <path d="M14.2 17.6c2.6-2.2 6-3.3 9.8-3.3s7.2 1.1 9.8 3.3" fill="none" strokeWidth="2.4" strokeLinecap="round" className="stroke-focus" />
      {/* mata */}
      <circle cx="20.3" cy="22" r="1.3" className="fill-ink" />
      <circle cx="27.7" cy="22" r="1.3" className="fill-ink" />
      {/* senyum */}
      <path d="M20.8 26.2c1.9 1.7 4.5 1.7 6.4 0" fill="none" strokeWidth="1.5" strokeLinecap="round" className="stroke-ink" />
    </svg>
  )
}
