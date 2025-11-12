'use client';

import React from 'react';
import { Alojamiento } from '@/lib/db-types';
import dynamic from 'next/dynamic';

const ViewOnlyMap = dynamic(() => import('@/components/ViewOnlyMap'), { 
  ssr: false,
  loading: () => <p>Cargando mapa...</p>
});

// Extend the Alojamiento type to include host details
interface AccommodationDetailsProps {
  accommodation: Alojamiento & {
    host_nombre: string;
    host_apellido: string;
  };
  isPaymentModalOpen: boolean;
}

const AccommodationDetails: React.FC<AccommodationDetailsProps> = ({ accommodation, isPaymentModalOpen }) => {
  return (
    <div className="lg:col-span-2 text-black">
      <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Anfitrión: {accommodation.host_nombre} {accommodation.host_apellido}</h2>
      <p className="mb-6">{accommodation.descripcion}</p>
      
      <h3 className="text-xl font-semibold mb-3">Detalles</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <span><span className="font-semibold">Huéspedes:</span> {accommodation.huespedes_maximo}</span>
          <span><span className="font-semibold">Dormitorios:</span> {accommodation.num_dormitorios}</span>
          <span><span className="font-semibold">Camas:</span> {accommodation.num_camas}</span>
          <span><span className="font-semibold">Baños:</span> {accommodation.num_baños}</span>
      </div>

      {accommodation.amenidades && accommodation.amenidades.length > 0 && (
        <>
          <h3 className="text-xl font-semibold mb-3">Lo que este lugar ofrece</h3>
          <ul className="list-disc list-inside grid grid-cols-2 gap-2">
            {accommodation.amenidades.map((amenity, index) => <li key={index}>{amenity}</li>)}
          </ul>
        </>
      )}
       {accommodation.latitud && accommodation.longitud && (
        <div className={`mt-8 ${isPaymentModalOpen ? 'hidden' : ''}`}>
          <h3 className="text-xl font-semibold mb-3">Ubicación</h3>
          <ViewOnlyMap latitude={accommodation.latitud} longitude={accommodation.longitud} />
        </div>
      )}
    </div>
  );
};

export default AccommodationDetails;
