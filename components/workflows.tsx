export default function Workflows() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="font-nacelle text-3xl font-semibold text-gray-800 md:text-4xl">
              Cómo funciona Rentaflex
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Encuentra y reserva tu estancia perfecta en tres sencillos pasos.
            </p>
          </div>

          {/* Items */}
          <div className="mx-auto grid max-w-sm items-start gap-12 text-center sm:max-w-none sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8">
            {/* 1st item */}
            <div className="relative flex flex-col items-center">
         
              
              {/* Icon */}
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg">
                <svg className="h-8 w-8 text-[#F95A4F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h4 className="mb-2 text-xl font-bold leading-snug tracking-tight text-gray-800">
                1. Descubre tu estancia
              </h4>
              <p className="text-gray-600">
                Busca entre miles de propiedades seleccionadas. Usa nuestros filtros para encontrar la que más te convenga.
              </p>
            </div>

            {/* 2nd item */}
            <div className="relative flex flex-col items-center">
            
              {/* Icon */}
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg">
                <svg className="h-8 w-8 text-[#F95A4F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="mb-2 text-xl font-bold leading-snug tracking-tight text-gray-800">
                2. Reserva con confianza
              </h4>
              <p className="text-gray-600">
                Nuestro sistema de pago seguro y nuestras políticas de cancelación claras significan que puedes reservar tu viaje sin preocupaciones.
              </p>
            </div>

            {/* 3rd item */}
            <div className="relative flex flex-col items-center">
              {/* Icon */}
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg">
                <svg className="h-8 w-8 text-[#F95A4F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h4 className="mb-2 text-xl font-bold leading-snug tracking-tight text-gray-800">
                3. Disfruta de tu viaje
              </h4>
              <p className="text-gray-600">
                ¡Eso es todo! Todo lo que queda es hacer las maletas, dirigirte a tu destino y disfrutar de tu merecido descanso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
