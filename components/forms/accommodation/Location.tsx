'use client';

import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';
import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { countries } from '@/lib/countries';

const DEFAULT_LATITUDE = 40.416775;
const DEFAULT_LONGITUDE = -3.703790;

export default function Location() {
  const { alojamiento, setAlojamientoField } = useAccommodationForm();

  const Map = useMemo(() => dynamic(() => import('@/components/Map'), { 
    ssr: false,
    loading: () => <div className="h-full w-full bg-gray-200 animate-pulse rounded-lg" />
  }), []);

  const handleLocationChange = (lat: number, lng: number) => {
    setAlojamientoField('latitud', lat);
    setAlojamientoField('longitud', lng);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 mb-8">
      <h2 className="text-2xl font-bold text-black mb-6">Ubicación</h2>

      <style jsx>{`
        .placeholder-black::placeholder {
          color: black;
        }
      `}</style>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold text-black">País</span>
            </label>
            <select
              value={alojamiento.pais || ''}
              onChange={(e) => setAlojamientoField('pais', e.target.value)}
              className="select select-bordered w-full shadow-sm text-black"
              required
            >
              <option value="" disabled>Selecciona un país</option>
              {countries.map((country) => (
                <option key={country.code} value={country.name}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text text-black font-semibold text-black">Ciudad</span>
            </label>
            <input
              type="text"
              value={alojamiento.ciudad || ''}
              onChange={(e) => setAlojamientoField('ciudad', e.target.value)}
              placeholder="Ej: Madrid"
              className="input text-black input-bordered w-full shadow-sm placeholder-black"
              required
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-black">Coordenadas</h3>
            <p className="text-sm text-black mb-4">Haz clic en el mapa para establecer la ubicación o introduce las coordenadas manualmente.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Latitud</span></label>
                <input
                  type="number"
                  step="any"
                  value={alojamiento.latitud ?? ''}
                  onChange={(e) => setAlojamientoField('latitud', e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="Ej: 40.416775"
                  className="input input-bordered text-black w-full shadow-sm placeholder-black"
                />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Longitud</span></label>
                <input
                  type="number"
                  step="any"
                  value={alojamiento.longitud ?? ''}
                  onChange={(e) => setAlojamientoField('longitud', e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="Ej: -3.703790"
                  className="input input-bordered w-full text-black shadow-sm placeholder-black"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="h-96 md:h-auto rounded-lg overflow-hidden border border-gray-300">
           <Map 
            latitude={alojamiento.latitud ?? DEFAULT_LATITUDE}
            longitude={alojamiento.longitud ?? DEFAULT_LONGITUDE}
            onLocationChange={handleLocationChange} 
          />
        </div>
      </div>
    </div>
  );
}