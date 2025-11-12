import React, { useState, useEffect } from 'react';
import { useGetReviewsByAccomodation, ReviewWithUser } from '@/hooks/reviews/useGetReviewsByAccomodation';

interface ReviewsAndRatingsProps {
  accommodationId: string;
}

const ReviewsAndRatings: React.FC<ReviewsAndRatingsProps> = ({ accommodationId }) => {
  const { reviews: initialReviews, loading, error } = useGetReviewsByAccomodation(parseInt(accommodationId, 10));
  const [reviews, setReviews] = useState<ReviewWithUser[]>([]);

  useEffect(() => {
    if (initialReviews) {
      setReviews(initialReviews);
    }
  }, [initialReviews]);

  const renderStars = (currentRating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i} 
            className={`w-5 h-5 ${i < currentRating ? 'text-yellow-500' : 'text-gray-300'}`} 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Reseñas y Calificaciones</h3>
        <p>Cargando reseñas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Reseñas y Calificaciones</h3>
        <p>Error al cargar las reseñas: {error}</p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Reseñas y Calificaciones</h3>
        <p>Todavía no hay reseñas para este alojamiento.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Reseñas y Calificaciones</h3>
      <div className="space-y-4">
        {reviews.map((review: ReviewWithUser) => (
          <div key={review.id_reseña} className="border-b border-gray-200 pb-4">
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                <p className="font-semibold text-gray-800 mr-2">{review.nombre_usuario}</p>
                <div className="flex items-center">
                  {renderStars(review.calificacion)}
                  <span className="ml-2 text-sm text-gray-500">
                    {new Date(review.fecha_creacion).toLocaleDateString('es-ES', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-gray-600">{review.comentario}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsAndRatings;
