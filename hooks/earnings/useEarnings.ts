'use client';

import { useState, useEffect } from 'react';
import { Earning } from '@/lib/db-types';

interface UseEarningsResponse {
  earnings: Earning[];
  loading: boolean;
  error: string | null;
}

interface UseEarningsParams {
  accommodationId?: string | null;
  reservationId?: string | null;
}

export function useEarnings({ 
  accommodationId, 
  reservationId 
}: UseEarningsParams = {}): UseEarningsResponse {
  const [earnings, setEarnings] = useState<Earning[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEarnings = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Construir los parámetros de la URL dinámicamente
        const params = new URLSearchParams();
        
        if (accommodationId) {
          params.append('accommodationId', accommodationId);
        }
        
        if (reservationId) {
          params.append('reservationId', reservationId);
        }
        
        const queryString = params.toString();
        const url = `/api/earnings${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch earnings data');
        }
        
        const data: Earning[] = await response.json();
        setEarnings(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEarnings();
  }, [accommodationId, reservationId]); // Siempre tiene 2 dependencias

  return { earnings, loading, error };
}