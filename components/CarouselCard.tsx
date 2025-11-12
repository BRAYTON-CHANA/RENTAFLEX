'use client';

import React, { useState, useEffect } from 'react';
import { Alojamiento } from '@/lib/db-types';

interface CarouselAlojamiento extends Alojamiento {
  public_id_principal: string;
  secureImageUrl?: string;
}

const Carousel: React.FC = () => {
  const [alojamientos, setAlojamientos] = useState<CarouselAlojamiento[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const visibleRange = 2;

  useEffect(() => {
    const fetchAlojamientos = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/carousel');
        if (!response.ok) {
          throw new Error(`Error al obtener los alojamientos: ${response.statusText}`);
        }
        const data: CarouselAlojamiento[] = await response.json();

        const alojamientosConImagenes = await Promise.all(
          data.map(async (aloj) => {
            let imageUrl = '/images/placeholder.svg';
            if (aloj.public_id_principal) {
              try {
                const imgResponse = await fetch(`/api/upload?public_id=${aloj.public_id_principal}`);
                if (imgResponse.ok) {
                  const imgData = await imgResponse.json();
                  imageUrl = imgData.url; // Corrected from secure_url to url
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
        
        setAlojamientos(alojamientosConImagenes);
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


  const goToPrevious = () => {
    setCurrentIndex(prevIndex => (prevIndex === 0 ? alojamientos.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prevIndex => (prevIndex === alojamientos.length - 1 ? 0 : prevIndex + 1));
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    const total = alojamientos.length;
    let offset = index - currentIndex;

    if (total > 0) {
        if (offset > total / 2) {
          offset -= total;
        } else if (offset < -total / 2) {
          offset += total;
        }
    }

    let scale = 1;
    let xOffset = 0;
    let zIndex = 0;
    let opacity = 0;

    const isVisible = Math.abs(offset) <= visibleRange;

    if (isVisible) {
      switch (offset) {
        case 0:
          scale = 1;
          xOffset = 0;
          zIndex = 5;
          opacity = 1;
          break;
        case -1:
          scale = 0.9;
          xOffset = -95;
          zIndex = 4;
          opacity = 0.7;
          break;
        case 1:
          scale = 0.9;
          xOffset = 95;
          zIndex = 4;
          opacity = 0.7;
          break;
        case 2:
          scale = 0.8;
          xOffset = -170;
          zIndex = 3;
          opacity = 0.5;
          break;
        case 2:
          scale = 0.8;
          xOffset = 170;
          zIndex = 3;
          opacity = 0.5;
          break;
        default:
          scale = 0.7;
          xOffset = offset > 0 ? 220 : -220;
          zIndex = 0;
          opacity = 0;
          break;
      }
    }

    return {
      position: 'absolute',
      width: '33%',
      height: '100%',
      transition: 'transform 0.5s ease, opacity 0.5s ease, z-index 0.5s ease',
      transform: `translateX(${xOffset}%) scale(${scale})`,
      zIndex,
      opacity,
      display: isVisible ? 'block' : 'none',
      left: '50%',
      transformOrigin: 'center center',
      marginLeft: '-16.5%',
    };
  };

  if (loading) {
    return <div className="bg-white text-black text-center py-12">Cargando...</div>;
  }

  if (error) {
    return <div className="bg-white text-black text-center py-12 text-red-500">Error: {error}</div>;
  }
  
  if (alojamientos.length === 0) {
    return <div className="bg-white text-black text-center py-12">No se encontraron alojamientos.</div>;
  }

  return (
    <div className="w-full flex flex-col items-center py-12 bg-white">
      <div className="relative w-full max-w-7xl h-[32rem] flex justify-center items-center mb-6 overflow-hidden">
        {alojamientos.map((alojamiento, index) => {
          const calificacion = parseFloat(alojamiento.calificacion_media as any) || 0;
          const precio = parseFloat(alojamiento.precio_por_noche as any) || 0;

          return (
            <div key={alojamiento.id_alojamiento} style={getCardStyle(index)}>
                <div className="bg-white border border-gray-200 rounded-lg shadow-xl h-full flex flex-col">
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
                    <span className="text-lg font-bold text-gray-900">${precio.toFixed(2)}/noche</span>
                    <a href={`/view-accommodation?id=${alojamiento.id_alojamiento}`} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-coral-500 rounded-lg hover:bg-coral-600 focus:ring-4 focus:outline-none focus:ring-blue-300">
                        Ver más
                    </a>
                    </div>
                </div>
                </div>
            </div>
          );
        })}
        <button
          onClick={goToPrevious}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-coral-500 text-white p-3 rounded-full shadow-lg hover:bg-coral-600 mx-8 focus:outline-none z-20 text-2xl"
        >
          &#10094;
        </button>
        <button
          onClick={goToNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-coral-500 text-white p-3 rounded-full shadow-lg hover:bg-coral-600 mx-8 focus:outline-none z-20 text-2xl"
        >
          &#10095;
        </button>
      </div>

      <div className="flex justify-center mt-4">
        {alojamientos.map((_, idx) => (
          <button
            key={idx}
            className={`h-2 w-2 rounded-full mx-1 ${currentIndex === idx ? 'bg-coral-500' : 'bg-gray-300'}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
