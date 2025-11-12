'use client';

import React from 'react';
import { useMyAccommodations } from '@/hooks/accommodation/useMyAccommodations';

// Define the props interface to include the handler
interface MyAccommodationsTableProps {
  onViewPerformance: (accommodationId: string) => void;
}

const MyAccommodationsTable: React.FC<MyAccommodationsTableProps> = ({ onViewPerformance }) => {
  const { alojamientos, loading, error } = useMyAccommodations();

  if (loading) {
    return <div className="text-center py-12 text-black">Cargando...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Error: {error}</div>;
  }

  return (
    <div>
      {alojamientos.length === 0 ? (
        <div className="text-center py-12 text-black">No se encontraron alojamientos.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Título</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Ubicación</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Precio/Noche</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Huéspedes Máximos</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Dormitorios</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {alojamientos.map((alojamiento) => {
                const precio = parseFloat(alojamiento.precio_por_noche as any) || 0;
                return (
                  <tr key={alojamiento.id_alojamiento}>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{alojamiento.titulo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{alojamiento.ciudad}, {alojamiento.pais}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">${precio.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{alojamiento.huespedes_maximo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{alojamiento.num_dormitorios}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        alojamiento.estado === 'aprobado' ? 'bg-green-100 text-green-800' :
                        alojamiento.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {alojamiento.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <a href={`/view-accommodation?id=${alojamiento.id_alojamiento}`} className="text-indigo-600 hover:text-indigo-900">Ver</a>
                      <a href={`/edit-accommodation?id=${alojamiento.id_alojamiento}`} className="ml-4 text-indigo-600 hover:text-indigo-900">Editar</a>
                      <a 
                        href="#" 
                        onClick={(e) => {
                            e.preventDefault();
                            onViewPerformance(String(alojamiento.id_alojamiento));

                        }}
                        className="ml-4 text-indigo-600 hover:text-indigo-900"
                      >
                        Rendimiento
                      </a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyAccommodationsTable;
