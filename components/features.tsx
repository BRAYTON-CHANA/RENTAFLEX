import Image from "next/image";

export default function Features() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="font-nacelle text-3xl font-semibold text-black md:text-4xl">
              Tu aventura, a tu manera
            </h2>
            <p className="mt-4 text-lg text-black">
              Rentaflex está diseñado para darte el control total sobre tus planes de viaje. Encuentra la estancia perfecta que se adapte a tu estilo y presupuesto únicos.
            </p>
          </div>

          {/* Section image - Temporarily commented out to resolve build error */}
          {/*
          <div className="pb-12 md:pb-20" data-aos="fade-up">
            <Image
              className="mx-auto rounded-lg shadow-lg"
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1171&q=80"
              width={1104}
              height={621}
              alt="A beautiful and modern living room interior, representing a Rentaflex stay"
            />
          </div>
          */}

          {/* Items */}
          <div className="mx-auto grid max-w-sm gap-12 sm:max-w-none sm:grid-cols-2 md:gap-x-14 md:gap-y-16 lg:grid-cols-3">
            <article className="flex flex-col">
              <div className="mb-3">
                <svg className="h-6 w-6 fill-current text-coral-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.707 2.293a1 1 0 0 0-1.414 0L2.293 10.293a1 1 0 0 0 0 1.414l8 8a1 1 0 0 0 1.414-1.414L5.414 12l6.293-6.293a1 1 0 0 0 0-1.414Z" />
                  <path d="M18.707 2.293a1 1 0 0 0-1.414 0L9.293 10.293a1 1 0 0 0 0 1.414l8 8a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 0 0 0-1.414Z" />
                </svg>
              </div>
              <h3 className="mb-1 font-nacelle text-xl font-semibold text-black">
                Búsqueda Avanzada
              </h3>
              <p className="text-black">
                Encuentra fácilmente la estancia perfecta con nuestras opciones de filtrado avanzadas. Busca por ubicación, precio, servicios y más.
              </p>
            </article>

            <article className="flex flex-col">
              <div className="mb-3">
                <svg className="h-6 w-6 fill-current text-coral-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 10H8a2 2 0 0 0-2 2v4h12v-4a2 2 0 0 0-2-2Zm-1.5 4.5h-5a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1Z"/>
                    <path d="M20 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm0 12H4V8h16v10Z"/>
                </svg>
              </div>
              <h3 className="mb-1 font-nacelle text-xl font-semibold text-black">
                Reservas Flexibles
              </h3>
              <p className="text-black">
                ¿Cambio de planes? No hay problema. Ofrecemos políticas de cancelación flexibles para tu tranquilidad.
              </p>
            </article>

            <article className="flex flex-col">
              <div className="mb-3">
                <svg className="h-6 w-6 fill-current text-coral-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Z"/>
                    <path d="M12 6a1 1 0 0 0-1 1v5a1 1 0 0 0 2 0V7a1 1 0 0 0-1-1Z"/>
                    <path d="M12 15a1 1 0 1 0 1 1 1 1 0 0 0-1-1Z"/>
                </svg>
              </div>
              <h3 className="mb-1 font-nacelle text-xl font-semibold text-black">
                Soporte 24/7
              </h3>
              <p className="text-black">
                Nuestro equipo de soporte dedicado está disponible las 24 horas del día para ayudarte con cualquier pregunta o problema.
              </p>
            </article>

            <article className="flex flex-col">
              <div className="mb-3">
                <svg className="h-6 w-6 fill-current text-coral-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 8.586l-7-7-1.414 1.414L18.172 8.5H5a2 2 0 0 0-2 2v10h2V10.5h11.172l-5.586 5.586L14 17.5l7-7-1.414-1.414L21 8.586z"/>
                </svg>
              </div>
              <h3 className="mb-1 font-nacelle text-xl font-semibold text-black">
                Confirmación Instantánea
              </h3>
              <p className="text-black">
                Reserva con confianza. Recibe confirmación instantánea de tu estancia tan pronto como completes tu reserva.
              </p>
            </article>

            <article className="flex flex-col">
              <div className="mb-3">
                <svg className="h-6 w-6 fill-current text-coral-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 9.5a5.5 5.5 0 1 0-11 0 5.5 5.5 0 0 0 11 0Zm-2 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"/>
                    <path d="M11.5 2C6.813 2 3 5.813 3 10.5S6.813 19 11.5 19h.548l8.663 3.465a1 1 0 0 0 1.289-1.289L20.535 13H21a1 1 0 0 0 1-1V6.5a4.5 4.5 0 0 0-4.5-4.5h-6Z"/>
                </svg>
              </div>
              <h3 className="mb-1 font-nacelle text-xl font-semibold text-black">
                Comunicación Directa con el Anfitrión
              </h3>
              <p className="text-black">
                Chatea directamente con tu anfitrión para coordinar el check-in, hacer preguntas y obtener recomendaciones locales.
              </p>
            </article>

            <article className="flex flex-col">
              <div className="mb-3">
                <svg className="h-6 w-6 fill-current text-coral-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.5 2a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 11.5 2Zm0 17a7.5 7.5 0 1 1 7.5-7.5 7.509 7.509 0 0 1-7.5 7.5Z"/>
                    <path d="M15.293 8.293l-4.5 4.5-2.293-2.293a1 1 0 0 0-1.414 1.414l3 3a1 1 0 0 0 1.414 0l5-5a1 1 0 0 0-1.414-1.414Z"/>
                </svg>
              </div>
              <h3 className="mb-1 font-nacelle text-xl font-semibold text-black">
                Estancias Verificadas
              </h3>
              <p className="text-black">
                Cada propiedad es verificada por nuestro equipo para garantizar la calidad y el confort, para que puedas reservar con confianza.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
