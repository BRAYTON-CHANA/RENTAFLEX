'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Alojamiento } from '@/lib/db-types';

interface ExploreAlojamiento extends Alojamiento {
  public_id_principal: string;
  secureImageUrl?: string;
}

const ExploreAccommodations: React.FC = () => {
  const [allAlojamientos, setAllAlojamientos] = useState<ExploreAlojamiento[]>([]);
  const [filteredAlojamientos, setFilteredAlojamientos] = useState<ExploreAlojamiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/carousel');
        if (!response.ok) {
          throw new Error(`Failed to fetch accommodations: ${response.statusText}`);
        }
        const data: ExploreAlojamiento[] = await response.json();

        const alojamientosConImagenes = await Promise.all(
          data.map(async (aloj) => {
            let imageUrl = '/images/placeholder.svg';
            if (aloj.public_id_principal) {
              try {
                const imgResponse = await fetch(`/api/upload?public_id=${aloj.public_id_principal}`);
                if (imgResponse.ok) {
                  const imgData = await imgResponse.json();
                  imageUrl = imgData.url;
                } else {
                  console.error(`Error fetching image for ${aloj.public_id_principal}. Status: ${imgResponse.status}`);
                }
              } catch (e) {
                console.error(`Exception while fetching image for ${aloj.public_id_principal}:`, e);
              }
            }
            return { ...aloj, secureImageUrl: imageUrl };
          })
        );
        
        setAllAlojamientos(alojamientosConImagenes);
        setFilteredAlojamientos(alojamientosConImagenes);
        setError(null);
      } catch (err: any) {
        console.error('Error in fetchAlojamientos:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAlojamientos();
  }, []);

  const countries = useMemo(() => 
    Array.from(new Set(allAlojamientos.map(a => a.pais))).sort()
  , [allAlojamientos]);

  const types = useMemo(() => 
    Array.from(new Set(allAlojamientos.map(a => a.tipo_alojamiento))).sort()
  , [allAlojamientos]);

  const priceInfo = useMemo(() => {
    if (allAlojamientos.length === 0) {
        return { min: 0, max: 1000 };
    }
    const prices = allAlojamientos.map(a => parseFloat(a.precio_por_noche as any));
    const max = Math.ceil(Math.max(...prices));
    return { min: 0, max: max > 0 ? max : 1000 };
  }, [allAlojamientos]);

  const [currentMaxPrice, setCurrentMaxPrice] = useState(priceInfo.max);

  useEffect(() => {
    setCurrentMaxPrice(priceInfo.max);
  }, [priceInfo.max]);

  useEffect(() => {
    let filtered = allAlojamientos;

    if (searchTerm) {
      filtered = filtered.filter(alojamiento =>
        alojamiento.titulo.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (countryFilter) {
      filtered = filtered.filter(alojamiento => alojamiento.pais === countryFilter);
    }

    if (typeFilter) {
      filtered = filtered.filter(alojamiento => alojamiento.tipo_alojamiento === typeFilter);
    }

    if (currentMaxPrice < priceInfo.max) {
        filtered = filtered.filter(alojamiento => 
            (parseFloat(alojamiento.precio_por_noche as any) || 0) <= currentMaxPrice
        );
    }

    setFilteredAlojamientos(filtered);
  }, [searchTerm, countryFilter, typeFilter, currentMaxPrice, allAlojamientos, priceInfo.max]);


  if (loading) {
    return <div className="bg-white text-black text-center py-12">Loading...</div>;
  }

  if (error) {
    return <div className="bg-white text-black text-center py-12 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8 py-24">
      <div className="mb-8 p-4 bg-gray-50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-black">Nombre Alojamiento</label>
            <input
              type="text"
              id="search"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-coral-500 focus:border-coral-500 text-black"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-black">País</label>
            <select
              id="country"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-coral-500 focus:border-coral-500 text-black"
              value={countryFilter}
              onChange={e => setCountryFilter(e.target.value)}
            >
              <option value="">Todos</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-black">Tipo de Alojamiento</label>
            <select
              id="type"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-coral-500 focus:border-coral-500 text-black"
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
            >
              <option value="">Todos</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-black">
                Precio Máximo: S/.{currentMaxPrice}
            </label>
            <input
                type="range"
                id="price"
                min={priceInfo.min}
                max={priceInfo.max}
                value={currentMaxPrice}
                onChange={e => setCurrentMaxPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2 accent-coral-500"
            />
          </div>
        </div>
      </div>

      {filteredAlojamientos.length === 0 ? (
        <div className="text-center py-12">
            <p className="text-lg text-gray-600">No se encontraron alojamientos con los filtros seleccionados.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredAlojamientos.map((alojamiento) => {
            const calificacion = parseFloat(alojamiento.calificacion_media as any) || 0;
            const precio = parseFloat(alojamiento.precio_por_noche as any) || 0;

            return (
              <div key={alojamiento.id_alojamiento} className="bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col">
                  <div className="rounded-t-lg bg-gray-200 h-48 flex items-center justify-center flex-shrink-0">
                      <img src={alojamiento.secureImageUrl || '/images/placeholder.svg'} alt={alojamiento.titulo} className="w-full h-full object-cover rounded-t-lg" />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                      <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 truncate">{alojamiento.titulo}</h5>
                      <p className="text-sm text-gray-500 mb-2">{alojamiento.ciudad}, {alojamiento.pais}</p>
                      <p className="mb-3 font-normal text-sm text-gray-700 flex-grow overflow-hidden">{alojamiento.descripcion}</p>
                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                          <span>Huéspedes: {alojamiento.huespedes_maximo}</span>
                          <span>Dormitorios: {alojamiento.num_dormitorios}</span>
                          <span>Camas: {alojamiento.num_camas}</span>
                          <span>Baños: {alojamiento.num_baños}</span>
                      </div>
                      <div className="flex items-center mb-3">
                          <span className="text-yellow-500">{'★'.repeat(Math.round(calificacion))}</span>
                          <span className="text-gray-600 ml-2 text-sm">({calificacion.toFixed(1)})</span>
                      </div>
                      <div className="flex justify-between items-center mt-auto pt-4">
                      <span className="text-lg font-bold text-gray-900">S/.{precio.toFixed(2)}/noche</span>
                      <a href={`/view-accommodation?id=${alojamiento.id_alojamiento}`} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-coral-500 rounded-lg hover:bg-coral-600 focus:ring-4 focus:outline-none focus:ring-blue-300">
                          Ver más
                      </a>
                      </div>
                  </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExploreAccommodations;
