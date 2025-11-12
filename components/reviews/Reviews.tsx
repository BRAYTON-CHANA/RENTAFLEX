'use client';

import React, { useState } from 'react';
import ReviewForm from './ReviewForm';
import ReviewsList from './ReviewsList';
import { EstadoAlojamiento } from '@/lib/db-types';

interface ReviewsProps {
  accommodationId: number;
  estado: EstadoAlojamiento;
}

const Reviews: React.FC<ReviewsProps> = ({ accommodationId, estado }) => {
  const [reviewsKey, setReviewsKey] = useState(0);

  const handleReviewSubmitted = () => {
    setReviewsKey(prev => prev + 1);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Reseñas y Calificaciones</h3>
      
      <ReviewForm 
        accommodationId={accommodationId} 
        onReviewSubmitted={handleReviewSubmitted}
        estado={estado}
      />

      <div className="mt-6">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Reseñas de Huéspedes</h4>
        <ReviewsList key={reviewsKey} accommodationId={accommodationId} />
      </div>
    </div>
  );
};

export default Reviews;