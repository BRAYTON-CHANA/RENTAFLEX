export default function HeroHome() {
  return (
    <section className="relative bg-white pt-16 md:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-20 md:py-32">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="pb-5 font-nacelle text-4xl font-semibold text-black md:text-5xl"
              data-aos="fade-up"
            >
              Encuentra Tu Próxima Escapada
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-black"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                Descubre lugares únicos para alojarte y experiencias inolvidables en todo el mundo. Tu próxima aventura te espera.
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <a
                    className="btn w-full bg-coral-500 text-white hover:bg-coral-600 shadow-lg sm:w-auto"
                    href="/explore-accommodation"
                  >
                    Buscar Estancias
                  </a>
                </div>
                <div data-aos="fade-up" data-aos-delay={600}>
                  <a
                    className="btn w-full border border-coral-500 bg-white text-coral-500 hover:bg-coral-100 shadow-md sm:ml-4 sm:w-auto"
                    href="/add-accommodation"
                  >
                    Anuncia tu propiedad
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* The ModalVideo component has been removed to simplify the hero section */}
        </div>
      </div>
    </section>
  );
}
