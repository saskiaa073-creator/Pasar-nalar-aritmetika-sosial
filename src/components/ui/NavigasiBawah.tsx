import { NavLink, Outlet } from 'react-router'
import { Ikon, type NamaIkon } from './Ikon'

const MENU: { ke: string; ikon: NamaIkon; label: string }[] = [
  { ke: '/beranda', ikon: 'beranda', label: 'Beranda' },
  { ke: '/peta', ikon: 'peta', label: 'Peta' },
  { ke: '/rumusku', ikon: 'rumus', label: 'Rumusku' },
  { ke: '/profil', ikon: 'profil', label: 'Profil' },
]

/** Navigasi bawah 4 menu, hanya di Beranda, Peta, Rumusku, Profil (DESAIN §2). */
export function NavigasiBawah() {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto flex max-w-[480px]">
        {MENU.map((m) => (
          <li key={m.ke} className="flex-1">
            <NavLink
              to={m.ke}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-0.5 border-t-[3px] text-sm ${
                  isActive ? 'border-primary font-bold text-ink' : 'border-transparent text-ink-soft'
                }`
              }
            >
              <Ikon nama={m.ikon} className="size-6" />
              {m.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Kerangka halaman yang memakai navigasi bawah. */
export function DenganNavigasi() {
  return (
    <>
      <div className="flex-1 pb-20">
        <Outlet />
      </div>
      <NavigasiBawah />
    </>
  )
}
