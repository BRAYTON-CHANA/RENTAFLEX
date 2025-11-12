import Logo from './logo'

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Top area: Blocks */}
        <div className="grid sm:grid-cols-12 gap-8 py-8 md:py-12 border-t border-gray-200">

          {/* 1st block */}
          <div className="sm:col-span-12 lg:col-span-3">
            <div className="mb-2">
              <Logo />
            </div>
            <div className="text-sm text-black">
              <a href="#0" className="text-black hover:text-indigo-500 hover:underline transition duration-150 ease-in-out">Términos</a> · <a href="#0" className="text-black hover:text-indigo-500 hover:underline transition duration-150 ease-in-out">Política de Privacidad</a>
            </div>
          </div>

          {/* 2nd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-black font-medium mb-2">Productos</h6>
            <ul className="text-sm">
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Estancias</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Experiencias</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Aventuras</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Anuncia tu propiedad</a>
              </li>
            </ul>
          </div>

          {/* 3rd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-black font-medium mb-2">Compañía</h6>
            <ul className="text-sm">
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Inicio</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Sobre nosotros</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Empleo</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Prensa</a>
              </li>
            </ul>
          </div>

          {/* 4th block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-black font-medium mb-2">Soporte</h6>
            <ul className="text-sm">
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Contáctanos</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Centro de ayuda</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Opciones de cancelación</a>
              </li>
              <li className="mb-2">
                <a href="#0" className="text-black hover:text-indigo-500 transition duration-150 ease-in-out">Soporte al vecindario</a>
              </li>
            </ul>
          </div>

          {/* 5th block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-3">
            <h6 className="text-black font-medium mb-2">Suscríbete</h6>
            <p className="text-sm text-black mb-4">Recibe las últimas noticias y artículos en tu bandeja de entrada cada mes.</p>
            <form>
              <div className="flex flex-wrap mb-4">
                <div className="w-full">
                  <label className="block text-sm sr-only" htmlFor="newsletter">Email</label>
                  <div className="relative flex items-center max-w-xs">
                    <input id="newsletter" type="email" className="form-input w-full text-black bg-white px-3 py-2 pr-12 text-sm" placeholder="Tu correo electrónico" required />
                    <button type="submit" className="absolute inset-0 left-auto" aria-label="Suscribir">
                      <span className="absolute inset-0 right-auto w-px -ml-px my-2 bg-gray-300" aria-hidden="true"></span>
                      <svg className="w-3 h-3 fill-current text-indigo-500 mx-3 shrink-0" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.707 5.293L7 .586 5.586 2l3 3H0v2h8.586l-3 3L7 11.414l4.707-4.707a1 1 0 000-1.414z" fillRule="nonzero" />
                      </svg>
                    </button>
                  </div>
                  {/* Success message */}
                  {/* <p className="mt-2 text-green-600 text-sm">Thanks for subscribing!</p> */}
                </div>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom area */}
        <div className="md:flex md:items-center md:justify-between py-4 md:py-8 border-t border-gray-200">

          {/* Social as */}
          <ul className="flex mb-4 md:order-1 md:ml-4 md:mb-0">
            <li>
              <a href="#0" className="flex justify-center items-center text-black hover:text-indigo-500 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out" aria-label="Twitter">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 11.5c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2.1.8-.6-.6-1.5-1-2.4-1-1.7 0-3.2 1.5-3.2 3.3 0 .3 0 .5.1.7-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2.1 1.5 2.7-.5 0-1-.2-1.5-.4 0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.3 3.1 2.3-1.1.9-2.5 1.4-4.1 1.4H8c1.5.9 3.2 1.5 5 1.5 6 0 9.3-5 9.3-9.3v-.4c.7-.5 1.3-1.1 1.7-1.8z" />
                </svg>
              </a>
            </li>
            <li className="ml-4">
              <a href="#0" className="flex justify-center items-center text-black hover:text-indigo-500 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out" aria-label="Facebook">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.023 24L14 17h-3v-3h3v-2c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V14H21l-1 3h-2.72v7h-3.257z" />
                </svg>
              </a>
            </li>
            <li className="ml-4">
              <a href="#0" className="flex justify-center items-center text-black hover:text-indigo-500 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out" aria-label="Instagram">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="4"/>
                    <path d="M16 8a1 1 0 011 1v2a1 1 0 11-2 0V9a1 1 0 011-1z"/>
                    <path d="M21 16a5 5 0 10-10 0 5 5 0 0010 0zm-2 0a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path d="M23 3h-2a2 2 0 00-2 2v2h-2a2 2 0 00-2 2v8a2 2 0 002 2h2v2a2 2 0 002 2h2a2 2 0 002-2v-2h2a2 2 0 002-2V9a2 2 0 00-2-2h-2V5a2 2 0 00-2-2zm0 2v2h2v8h-2v2h-2v-2h-2v-8h2V5h2z"/>
                </svg>
              </a>
            </li>
          </ul>

          {/* Copyrights note */}
          <div className="text-sm text-black mr-4">&copy; Rentaflex.com. Todos los derechos reservados.</div>

        </div>

      </div>
    </footer>
  )
}
