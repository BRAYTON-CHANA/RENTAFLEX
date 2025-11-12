'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'

export default function MobileMenu() {
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false)
  const { isAuthenticated, user, logout } = useAuth();

  const trigger = useRef<HTMLButtonElement>(null)
  const mobileNav = useRef<HTMLDivElement>(null)

  // close the mobile menu on click outside
  useEffect(() => {
    const clickHandler = ({ target }: { target: EventTarget | null }): void => {
      if (!mobileNav.current || !trigger.current) return;
      if (!mobileNavOpen || mobileNav.current.contains(target as Node) || trigger.current.contains(target as Node)) return;
      setMobileNavOpen(false)
    };
    document.addEventListener('click', clickHandler)
    return () => document.removeEventListener('click', clickHandler)
  })

  // close the mobile menu if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }: { keyCode: number }): void => {
      if (!mobileNavOpen || keyCode !== 27) return;
      setMobileNavOpen(false)
    };
    document.addEventListener('keydown', keyHandler)
    return () => document.removeEventListener('keydown', keyHandler)
  })

  const handleLogout = () => {
    logout();
    setMobileNavOpen(false);
  }

  return (
    <div className="md:hidden">
      {/* Hamburger button */}
      <button
        ref={trigger}
        className={`hamburger ${mobileNavOpen && 'active'}`}
        aria-controls="mobile-nav"
        aria-expanded={mobileNavOpen}
        onClick={() => setMobileNavOpen(!mobileNavOpen)}
      >
        <span className="sr-only">Menú</span>
        <svg className="w-6 h-6 fill-current text-gray-900" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <rect y="4" width="24" height="2" />
          <rect y="11" width="24" height="2" />
          <rect y="18" width="24" height="2" />
        </svg>
      </button>

      {/*Mobile navigation */}
      <nav
        id="mobile-nav"
        ref={mobileNav}
        className="absolute top-full h-screen pb-16 z-20 left-0 w-full overflow-scroll bg-white transition-all duration-300 ease-in-out"
        style={mobileNavOpen ? { maxHeight: '100vh', visibility: 'visible' } : { maxHeight: 0, visibility: 'hidden' } }
      >
        <ul className="px-4 py-2">
            <li>
                <Link href="/explore-accommodation" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={() => setMobileNavOpen(false)}>Explorar</Link>
            </li>
          {isAuthenticated && user ? (
            <>
                <li className="py-2 my-2 border-t border-b border-gray-200">
                    <span className="flex text-gray-600 w-full justify-center">Bienvenido, {user.username}</span>
                </li>
                <li>
                  <Link href="/profile" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={()=>setMobileNavOpen(false)}>Mi Perfil</Link>
                </li>
                <li>
                  <Link href="/add-accommodation" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={()=>setMobileNavOpen(false)}>Añadir Alojamiento</Link>
                </li>
                {user.isEmployee && (
                  <>
                    <li>
                      <Link href="/manage-accommodations" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={()=>setMobileNavOpen(false)}>Gestionar Alojamientos</Link>
                    </li>
                      <li>
                      <Link href="/manage-users" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={()=>setMobileNavOpen(false)}>Gestionar Usuarios</Link>
                    </li>
                    <li>
                      <Link href="/manage-employees" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={()=>setMobileNavOpen(false)}>Gestionar Empleados</Link>
                    </li>
                  </>
                )}
                <li>
                    <button onClick={handleLogout} className="btn-sm text-white bg-coral-500 hover:bg-coral-600 w-full my-2"><span>Cerrar Sesión</span></button>
                </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/signin" className="flex font-medium w-full text-gray-600 hover:text-gray-900 py-2 justify-center" onClick={() => setMobileNavOpen(false)}>Iniciar Sesión</Link>
              </li>
              <li>
                <Link href="/signup" className="btn-sm text-white bg-coral-500 hover:bg-coral-600 w-full my-2" onClick={() => setMobileNavOpen(false)}><span>Registrarse</span></Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </div>
  )
}
