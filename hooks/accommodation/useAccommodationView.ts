import { useState, useEffect } from 'react';
import { Alojamiento, Imagen, ReglaDisponibilidad, FechaBloqueada, Reserva } from '@/lib/db-types';

// This interface combines the base type with navigation properties from the API
export interface AccommodationDetails extends Alojamiento {
  imagenes: Imagen[];
  reglas_disponibilidad: ReglaDisponibilidad[];
  fechas_bloqueadas: FechaBloqueada[];
  reservas: Reserva[];
  host_nombre: string;
  host_apellido: string;
}

export const useAccommodationView = (accommodationId: string | null) => {
  const [accommodation, setAccommodation] = useState<AccommodationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState<Imagen | null>(null);

  useEffect(() => {
    const fetchAccommodationDetails = async () => {
      if (!accommodationId) {
        setError('No accommodation ID provided.');
        setAccommodation(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/view-accommodation/${accommodationId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.statusText}`);
        }
        const data: AccommodationDetails = await response.json();
        setAccommodation(data);

        if (data.imagenes && data.imagenes.length > 0) {
          const principalImage = data.imagenes.find(img => img.es_principal) || data.imagenes[0];
          setMainImage(principalImage);
        }
      } catch (err: any) {
        setError('Failed to load accommodation details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAccommodationDetails();
  }, [accommodationId]);

  return { accommodation, loading, error, mainImage, setMainImage };
};
