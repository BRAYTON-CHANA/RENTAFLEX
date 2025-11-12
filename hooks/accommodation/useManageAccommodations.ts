'use client';

import { useState, useEffect } from 'react';
import { Alojamiento } from '@/lib/db-types';

export function useManageAccommodations() {
  const [alojamientos, setAlojamientos] = useState<Alojamiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        // Corregido: Apunta al endpoint de administraciÃ³n que devuelve todos los alojamientos.
        const response = await fetch('/api/manage-accommodations', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch accommodations: ${response.statusText}`);
        }
        const data: Alojamiento[] = await response.json();
        setAlojamientos(data);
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
