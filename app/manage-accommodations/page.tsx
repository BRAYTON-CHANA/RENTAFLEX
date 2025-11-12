'use client';

import React, { useState, useMemo } from 'react';
import { Alojamiento, EstadoAlojamiento } from '@/lib/db-types';
import { useManageAccommodations } from '@/hooks/accommodation/useManageAccommodations';

const ManageAccommodationsPage: React.FC = () => {
  const { alojamientos, loading, error } = useManageAccommodations();

  const [filters, setFilters] = useState({ titulo: '', pais: '', estado: '' });
  const [sortOrder, setSortOrder] = useState(''); // 'asc', 'desc', or ''

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOrder(e.target.value);
  };

  const filteredAndSortedAlojamientos = useMemo(() => {
    let processed = [...alojamientos];

    // Filter
    processed = processed.filter(a => {
      const tituloMatch = filters.titulo ? a.titulo.toLowerCase().includes(filters.titulo.toLowerCase()) : true;
      const paisMatch = filters.pais ? a.pais === filters.pais : true;
      const estadoMatch = filters.estado ? a.estado === filters.estado : true;
      return tituloMatch && paisMatch && estadoMatch;
    });

    // Sort
    if (sortOrder === 'asc') {
      processed.sort((a, b) => a.precio_por_noche - b.precio_por_noche);
    } else if (sortOrder === 'desc') {
      processed.sort((a, b) => b.precio_por_noche - a.precio_por_noche);
    }

    return processed;
  }, [alojamientos, filters, sortOrder]);

  const uniqueCountries = useMemo(() => Array.from(new Set(alojamientos.map(a => a.pais))), [alojamientos]);
  const uniqueStatuses: EstadoAlojamiento[] = ['pendiente', 'aprobado', 'rechazado', 'archivado'];

  if (loading) {
    return <div className="text-center py-12">Cargando...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 text-black pt-24 pb-8">
        <h1 className="text-3xl font-bold mb-6">Gestionar Alojamientos</h1>
        
        {/* Filters and Sort */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
            <input
                type="text"
                name="titulo"
                placeholder="Filtrar por nombre..."
                value={filters.titulo}
                onChange={handleFilterChange}
                className="border p-2 rounded text-black bg-white"
            />
            <select name="pais" value={filters.pais} onChange={handleFilterChange} className="border p-2 rounded text-black bg-white">
                <option value="">Todos los países</option>
                {uniqueCountries.map(country => <option key={country} value={country}>{country}</option>)
                }
            </select>
            <select name="estado" value={filters.estado} onChange={handleFilterChange} className="border p-2 rounded text-black bg-white">
                <option value="">Todos los estados</option>
                {uniqueStatuses.map(status => <option key={status} value={status}>{status}</option>)}
            </select>
             <select value={sortOrder} onChange={handleSortChange} className="border p-2 rounded text-black bg-white">
                <option value="">Ordenar por Precio</option>
                <option value="asc">Precio: de menor a mayor</option>
                <option value="desc">Precio: de mayor a menor</option>
            </select>
        </div>

        {filteredAndSortedAlojamientos.length === 0 ? (
            <div className="text-center py-12">No se encontraron alojamientos.</div>
        ) : (
            <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
                <thead>
                <tr className="bg-gray-100">
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio/Noche</th>
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Huéspedes Máx.</th>
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dormitorios</th>
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                {filteredAndSortedAlojamientos.map((alojamiento) => {
                    const precio = parseFloat(alojamiento.precio_por_noche as any) || 0;
                    return (
                        <tr key={alojamiento.id_alojamiento}>
                            <td className="px-6 py-4 whitespace-nowrap">{alojamiento.titulo}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{alojamiento.ciudad}, {alojamiento.pais}</td>
                            <td className="px-6 py-4 whitespace-nowrap">${precio.toFixed(2)}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{alojamiento.huespedes_maximo}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{alojamiento.num_dormitorios}</td>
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
                            </td>
                        </tr>
                    )
                })}
                </tbody>
            </table>
            </div>
        )}
      </div>
    </div>
  );
};

export default ManageAccommodationsPage;
