import { useState } from 'react'

const enlaces = ['Novedades', 'Audio', 'Portátiles', 'Móviles', 'Ofertas']

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">T</span>
          TecnoShop
        </a>
        <nav className="hidden md:block" aria-label="Menú principal">
          <ul className="flex gap-6 text-sm font-medium">
            {enlaces.map((enlace) => (
              <li key={enlace}>
                <a href="#" className="rounded px-1 py-1 transition hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
                  {enlace}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="rounded-md p-2 transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {menuAbierto ? (
              <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {menuAbierto && (
        <nav id="menu-movil" className="border-t border-gray-200 md:hidden" aria-label="Menú móvil">
          <ul className="flex flex-col px-4 py-2">
            {enlaces.map((enlace) => (
              <li key={enlace}>
                <a href="#" className="block rounded px-2 py-3 font-medium transition hover:bg-gray-100 focus:bg-gray-100 focus:outline-none">
                  {enlace}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Header
