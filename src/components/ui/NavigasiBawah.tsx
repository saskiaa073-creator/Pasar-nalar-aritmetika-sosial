import { NavLink, Outlet } from 'react-router'

const MENU = [
  { ke: '/peta', ikon: '🏪', label: 'Pasar' },
  { ke: '/rumusku', ikon: '📐', label: 'Rumusku' },
]

/** Navigasi bawah, hanya di /peta dan /rumusku (DESAIN §2). */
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
                `flex min-h-14 flex-col items-center justify-center text-sm ${
                  isActive ? 'font-bold text-ink' : 'text-ink-soft'
                }`
              }
            >
              <span aria-hidden="true" className="text-xl leading-none">{m.ikon}</span>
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
