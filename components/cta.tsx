export default function Cta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 font-nacelle text-3xl font-semibold text-gray-800 md:text-4xl">
              Anuncia tu propiedad en Rentaflex
            </h2>
            <p className="mb-8 text-lg text-gray-600">
              Únete a nuestra comunidad de anfitriones y comienza a ganar hoy. Es fácil de configurar y tienes el control total.
            </p>
            <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
              <div data-aos="fade-up" data-aos-delay={200}>
                <a
                  className="btn w-full bg-[#F95A4F] text-white hover:bg-red-700 sm:w-auto"
                  href="#0"
                >
                  Conviértete en anfitrión
                </a>
              </div>
              <div data-aos="fade-up" data-aos-delay={400}>
                <a
                  className="btn w-full border border-[#F95A4F] text-[#F95A4F] hover:bg-red-100 sm:ml-4 sm:w-auto"
                  href="#0"
                >
                  Saber más
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
