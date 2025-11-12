
'use client';

import { useState, useEffect } from 'react';
import { Alojamiento } from '@/lib/db-types';

export function useMyAccommodations() {
  const [alojamientos, setAlojamientos] = useState<Alojamiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch('/api/my-accommodations', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch accommodations');
        }

        if (Array.isArray(data)) {
            setAlojamientos(data);
        } else {
            setAlojamientos(data.rows || []);
        }

      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlojamientos();
  }, []);

  return { alojamientos, loading, error };
}
