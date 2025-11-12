'use client';

import { useState, useCallback } from 'react';

interface HostGuestInfo {
  email_host: string;
  nombre_completo_host: string;
  email_huesped: string;
  nombre_completo_huesped: string;
}

export const useGetInfoHostGuest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<HostGuestInfo | null>(null);

  const getInfo = useCallback(async (id_reserva: number): Promise<HostGuestInfo | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/notifications/getInfoHostGuest?id_reserva=${id_reserva}`);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Failed to fetch host and guest info');
      }
      
      setData(responseData);
      return responseData;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { getInfo, data, loading, error };
};
