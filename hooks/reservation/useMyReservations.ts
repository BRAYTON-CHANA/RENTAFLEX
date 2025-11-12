
'use client';

import { useState, useEffect } from 'react';

export interface MyReservation {
  id_reserva: number;
  fecha_entrada: string;
  fecha_salida: string;
  estado_reserva: string;
  titulo: string;
  ciudad: string;
  pais: string;
  monto_total: string;
  estado_pago: string;
  id_alojamiento : number;
}

export function useMyReservations() {
  const [reservations, setReservations] = useState<MyReservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch('/api/my-reservations', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch reservations');
        }

        if (Array.isArray(data)) {
          setReservations(data);
        } else {
          setReservations(data.rows || []);
        }

      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  return { reservations, loading, error };
}
