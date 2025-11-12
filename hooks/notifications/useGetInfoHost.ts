'use client';

import { useState, useCallback } from 'react';

interface HostInfo {
  email_host: string;
  nombre_completo_host: string;
}

export const useGetInfoHost = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<HostInfo | null>(null);

  const getInfo = useCallback(async (id_alojamiento: number): Promise<HostInfo | null> => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch(`/api/notifications/getInfoHost?id_alojamiento=${id_alojamiento}`);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Failed to fetch host info');
      }

      setData(responseData); // Still update state for reactive use
      return responseData; // Return the data directly

    } catch (err: any) {
      setError(err.message);
      return null; // Return null on error
    } finally {
      setLoading(false);
    }
  }, []);

  return { getInfo, data, loading, error };
};
