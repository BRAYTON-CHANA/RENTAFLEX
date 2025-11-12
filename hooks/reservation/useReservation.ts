'use client';

import { useState } from 'react';

interface ReservationData {
  id_alojamiento: number;
  fecha_entrada: string;
  fecha_salida: string;
  precio_total: number;
  metodo_pago: 'tarjeta' | 'transferencia' | 'efectivo';
  referencia_transaccion?: string;
}

interface UseReservationReturn {
  createReservation: (reservationData: ReservationData) => Promise<void>;
  loading: boolean;
  error: string | null;
  success: boolean;
  reservationId: number | null;
}

// Función segura para obtener el token
const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export function useReservation(): UseReservationReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [reservationId, setReservationId] = useState<number | null>(null);

  const createReservation = async (reservationData: ReservationData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    setReservationId(null);

    const token = getToken(); // ← Usar la función segura
    
    if (!token) {
      setError('No estás autenticado. Por favor, inicia sesión.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(reservationData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al crear la reserva. Intenta de nuevo.');
      }

      setSuccess(true);
      setReservationId(result.id_reserva);

    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  };

  return { createReservation, loading, error, success, reservationId };
}