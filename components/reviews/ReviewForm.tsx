'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useVerifyReservation } from '@/hooks/reviews/useVerifyReservation';
import useUploadReview from '@/hooks/reviews/useUploadReview';
import { EstadoAlojamiento } from '@/lib/db-types';

interface ReviewFormProps {
  accommodationId: number;
  onReviewSubmitted: () => void;
  estado: EstadoAlojamiento;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ accommodationId, onReviewSubmitted, estado }) => {
  const { user, isAuthenticated } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const { uploadReview, isLoading: isUploading, isSuccess, error: uploadError } = useUploadReview();

  const userId = user?.id ? parseInt(user.id, 10) : null;
  const { hasReservation, loading: loadingReservation, error: errorReservation } = useVerifyReservation(accommodationId, userId!);

  if (estado !== 'aprobado') {
    return (
      <div className="mb-8 p-4 bg-gray-100 rounded-lg text-center">
        <p>No se pueden dejar reseñas en este alojamiento hasta que sea aprobado.</p>
      </div>
    );
  }

  const handleRating = (rate: number) => {
    setRating(rate);
  };

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setComment(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    await uploadReview({
      id_alojamiento: accommodationId,
      id_huesped: userId,
      calificacion: rating,
      comentario: comment,
      fecha_creacion: new Date().toISOString(),
    });
    
    if (!uploadError) {
      setRating(0);
      setComment('');
      onReviewSubmitted(); // Notificar que se subió la reseña
    }
  };

  const renderStars = (currentRating: number, isInteractive: boolean = false) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i} 
            className={`w-5 h-5 ${i < currentRating ? 'text-yellow-500' : 'text-gray-300'} ${isInteractive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`} 
            fill="currentColor" 
            viewBox="0 0 20 20"
            onClick={() => isInteractive && handleRating(i + 1)}
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="mb-8 p-4 bg-gray-100 rounded-lg text-center">
        <p>Debes <Link href="/signin" className="text-blue-500 hover:underline">iniciar sesión</Link> para dejar una reseña.</p>
      </div>
    );
  }

  if (loadingReservation) {
    return <p>Verificando reserva...</p>;
  }

  if (errorReservation) {
    return <p>Error al verificar la reserva: {errorReservation}</p>;
  }

  if (!hasReservation) {
    return (
      <div className="mb-8 p-4 bg-gray-100 rounded-lg text-center">
        <p>Debes tener una reserva en este alojamiento para poder dejar una reseña.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-6 border rounded-lg">
      <h3 className="text-xl font-bold mb-4">Deja tu Reseña</h3>
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Calificación:</h4>
        {renderStars(rating, true)}
      </div>
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Comentario:</h4>
        <textarea
          value={comment}
          onChange={handleCommentChange}
          className="w-full p-2 border rounded"
          rows={4}
          placeholder="Escribe tu comentario aquí..."
          disabled={isUploading}
        ></textarea>
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" disabled={isUploading}>
        {isUploading ? 'Enviando...' : 'Enviar Reseña'}
      </button>
      {isSuccess && <p className="text-green-500 mt-2">¡Reseña enviada con éxito!</p>}
      {uploadError && <p className="text-red-500 mt-2">Error: {uploadError}</p>}
    </form>
  );
};

export default ReviewForm;