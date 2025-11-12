import { useState } from 'react';
import { Reseña } from '@/lib/db-types';

interface EditReviewData {
  id_reseña: number;
  calificacion: number;
  comentario: string | null;
}

export const useEditReview = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editReview = async (data: EditReviewData) => {
    setLoading(true);
    setError(null);
    try {
      if (!data.id_reseña || !data.calificacion) {
        throw new Error('ID de reseña y calificación son requeridos');
      }

      const response = await fetch('/api/reviews/editReview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al editar la reseña');
      }

      const result: { review: Reseña } = await response.json();
      return result.review;

    } catch (err: any) {
      setError(err.message);
      return null; // Devuelve null en caso de error para que el llamador sepa que falló
    } finally {
      setLoading(false);
    }
  };

  return { editReview, loading, error };
};
