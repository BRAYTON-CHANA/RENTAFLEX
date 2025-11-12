import { useState, useEffect } from 'react';

export function useVerifyReservation(id_alojamiento: number, id_huesped: number) {
  const [hasReservation, setHasReservation] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id_alojamiento || !id_huesped) {
      setLoading(false);
      return;
    }
   
    const verifyReservation = async () => {
      try {
        const response = await fetch(`/api/reviews/verifyReservation?id_alojamiento=${id_alojamiento}&id_usuario=${id_huesped}`);
        if (!response.ok) {
          throw new Error('Error al verificar la reservación');
        }
        const data = await response.json();
        setHasReservation(data.hasReservation);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    verifyReservation();
  }, [id_alojamiento, id_huesped]);

  return { hasReservation, loading, error };
}
