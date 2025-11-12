'use client';

import { useState, useEffect } from 'react';
import { Reseña } from '@/lib/db-types';

export type ReviewWithUser = Reseña & { nombre_usuario: string};

export function useGetReviewsByAccomodation(accommodationId: number | null) {
  const [reviews, setReviews] = useState<ReviewWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accommodationId) {
      setLoading(false);
      return;
    }

    const fetchReviews = async () => {
      try {
        const response = await fetch(`/api/reviews/getReviewsByAccomodation?id_alojamiento=${accommodationId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch reviews');
        }
        const data = await response.json();
   
        setReviews(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [accommodationId]);

  return { reviews, loading, error };
}
