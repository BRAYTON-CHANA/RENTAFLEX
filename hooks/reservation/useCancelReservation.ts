'use client';

import { useState } from 'react';

export const useCancelReservation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cancelReservation = async (reservationId: number) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/reservations/cancelReservation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reservationId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error al cancelar la reserva.');
      }
      
      setLoading(false);
      // Show success message to the user
      alert(data.message || 'Reserva cancelada con éxito');
      return { success: true, message: data.message };

    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      // Show error message to the user
      alert(err.message || 'Ocurrió un error al cancelar la reserva');
      return { success: false, error: err.message };
    }
  };

  return { cancelReservation, loading, error };
};
