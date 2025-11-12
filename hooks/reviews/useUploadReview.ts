import { useState } from 'react';
import { ReseñaUpload } from '@/lib/db-types';

interface UseUploadReview {
  uploadReview: (reviewData: ReseñaUpload) => Promise<void>;
  isLoading: boolean;
  isSuccess: boolean;
  error: string | null;
}

const useUploadReview = (): UseUploadReview => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadReview = async (reviewData: ReseñaUpload) => {
    setIsLoading(true);
    setIsSuccess(false);
    setError(null);

    try {
      const response = await fetch('/api/reviews/setReview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al enviar la reseña');
      }

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { uploadReview, isLoading, isSuccess, error };
};

export default useUploadReview;
