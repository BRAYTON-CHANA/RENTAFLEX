'use client';

import React from 'react';
import { useFetchProfile } from '@/hooks/profile/useFetchProfile';

export default function ShowProfile() {
  const { profile, loading, error } = useFetchProfile();

  if (loading) {
    return (
      <div className="text-center p-8">
        <p className="text-lg font-semibold text-gray-800">Cargando datos del perfil...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error:</strong>
        <span className="block sm:inline"> {error}</span>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden my-8">
        <div className="p-8">
          <div className="uppercase tracking-wider text-lg text-coral-600 font-bold mb-6 ">Detalles del Perfil</div>
          {profile ? (
            <div className="border-t border-gray-200 pt-6">
                <dl className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                        <dt className="text-base font-medium text-gray-500">Nombre de usuario</dt>
                        <dd className="mt-1 text-base text-black">{profile.nombre_usuario}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-base font-medium text-gray-500">Correo Electrónico</dt>
                        <dd className="mt-1 text-base text-black">{profile.email}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-base font-medium text-gray-500">Nombre</dt>
                        <dd className="mt-1 text-base text-black">{profile.nombre || 'N/A'}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-base font-medium text-gray-500">Apellido</dt>
                        <dd className="mt-1 text-base text-black">{profile.apellido || 'N/A'}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-base font-medium text-gray-500">Teléfono</dt>
                        <dd className="mt-1 text-base text-black">{profile.telefono || 'N/A'}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-base font-medium text-gray-500">Miembro Desde</dt>
                        <dd className="mt-1 text-base text-black">{new Date(profile.fecha_creacion).toLocaleDateString()}</dd>
                    </div>
                </dl>
            </div>
          ) : (
            <p className="mt-4 text-center text-gray-500">No hay datos de perfil disponibles.</p>
          )}
        </div>
    </div>
  );
}
