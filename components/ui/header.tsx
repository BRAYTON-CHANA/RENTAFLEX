'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Logo from './logo'
import MobileMenu from './mobile-menu'
import { useAuth } from '@/context/AuthContext'

export default function Header() {
  const [top, setTop] = useState<boolean>(true)
  const { isAuthenticated, user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdown = useRef<HTMLLIElement>(null);


  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!dropdown.current) return;
      if (!dropdownOpen || dropdown.current.contains(target as Node)) return;
      setDropdownOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });


  // detect whether user has scrolled the page down by 10px
  const scrollHandler = () => {
    window.pageYOffset > 10 ? setTop(false) : setTop(true)
  }

  useEffect(() => {
    scrollHandler()
    window.addEventListener('scroll', scrollHandler)
    return () => window.removeEventListener('scroll', scrollHandler)
  }, [top])

  return (
    <header className={`fixed w-full z-40 md:bg-opacity-90 transition duration-300 ease-in-out ${!top ? 'bg-white backdrop-blur-sm shadow-lg' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Site branding */}
          <div className="shrink-0 mr-4">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex md:grow">

            {/* Desktop sign in links */}
            <ul className="flex grow justify-end flex-wrap items-center">
                <li>
                    <Link href="/explore-accommodation" className="font-medium text-black hover:text-coral-500 px-5 py-3 flex items-center transition duration-150 ease-in-out">Explorar</Link>
                </li>
              {isAuthenticated && user ? (
                <>
                  {/* Debugger Display */}
                  
                  <li className="relative" ref={dropdown}>
                    <button onClick={() => setDropdownOpen(!dropdownOpen)} className="font-medium text-black px-5 py-3 flex items-center transition duration-150 ease-in-out">
                        Bienvenido, {user.username} ({user.role})
                        <svg className="w-3 h-3 fill-current text-gray-400 shrink-0 ml-2 -mr-1" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.9 7.4l-4-4L1 4.6l5 5 5-5-1.1-1.2z" />
                        </svg>
                    </button>
                    {dropdownOpen && (
                      <ul className="absolute right-0 mt-2 py-2 w-48 bg-white rounded-lg shadow-xl">
                        <li>
                          <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={()=>setDropdownOpen(false)}>Mi Perfil</Link>
                        </li>
                        <li>
                          <Link href="/add-accommodation" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={()=>setDropdownOpen(false)}>Añadir Alojamiento</Link>
                        </li>
                        {user.isEmployee && (
                          <>
                            <li>
                              <Link href="/manage-accommodations" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={()=>setDropdownOpen(false)}>Gestionar Alojamientos</Link>
                            </li>
                             <li>
                              <Link href="/manage-users" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={()=>setDropdownOpen(false)}>Gestionar Usuarios</Link>
                            </li>
                          </>
                        )}
                      </ul>
                    )}
                  </li>
                  <li>
                    <button onClick={logout} className="btn-sm text-white bg-coral-500 hover:bg-coral-600 ml-3"><span>Cerrar Sesión</span></button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/signin" className="font-medium text-black hover:text-coral-500 px-5 py-3 flex items-center transition duration-150 ease-in-out">Iniciar Sesión</Link>
                  </li>
                  <li>
                    <Link href="/signup" className="btn-sm text-white bg-coral-500 hover:bg-coral-600 ml-3"><span>Registrarse</span></Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
