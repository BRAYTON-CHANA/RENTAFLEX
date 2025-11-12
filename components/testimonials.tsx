'use client'

import { useGetReviews, ReviewWithUser } from "@/hooks/reviews/useGetReviews";
import useMasonry from "@/utils/useMasonry";

export default function Testimonials() {
  const masonryContainer = useMasonry();
  const { reviews, loading, error } = useGetReviews();

  if (loading) return <p>Loading testimonials...</p>;
  if (error) return <p>Error loading testimonials: {error}</p>;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t border-gray-200 py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="font-nacelle text-3xl font-semibold text-black md:text-4xl">
              Amado por los viajeros, apreciado por los anfitriones
            </h2>
            <p className="mt-4 text-lg text-black">
              Escucha lo que nuestra comunidad tiene que decir sobre sus experiencias con Rentaflex. Estamos orgullosos de conectar a las personas con estancias inolvidables.
            </p>
          </div>

          <div>
            {/* Cards */}
            <div
              className="mx-auto grid max-w-sm items-start gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3"
              ref={masonryContainer}
            >
              {reviews.map((review, index) => (
                <div key={index} className="group">
                  <Testimonial review={review}>
                    {review.comentario}
                  </Testimonial>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonial({
  review,
  children,
}: {
  review: ReviewWithUser;
  children: React.ReactNode;
}) {
  return (
    <article
      className="h-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <svg 
              key={i} 
              className={`w-5 h-5 ${i < review.calificacion ? 'text-yellow-500' : 'text-gray-300'}`} 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-black before:content-['“'] after:content-['”']">
          {children}
        </p>
        <div className="flex items-center gap-3">
          <div className="text-sm font-medium text-black">
            <span>{review.nombre_usuario}</span>
            <span className="text-gray-400"> - </span>
            <span className="text-gray-500">
              {review.titulo}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
