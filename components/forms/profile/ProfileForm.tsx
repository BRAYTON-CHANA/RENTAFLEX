'use client';

import React, { useState, useEffect } from 'react';
import { useFetchProfile } from '@/hooks/profile/useFetchProfile';
import { useUpdateProfile } from '@/hooks/profile/usePutProfile'; // Import the new hook

// Define the interface for the form data
interface ProfileFormData {
  nombre_usuario: string;
  nombre: string;
  apellido: string;
  telefono: string;
}

export default function ProfileForm() {
  const { profile, loading: loadingProfile, error: fetchError, setProfile } = useFetchProfile();
  const { updateProfile, loading: updatingProfile, error: updateError } = useUpdateProfile();

  // State to manage form data
  const [formData, setFormData] = useState<ProfileFormData>({
    nombre_usuario: '',
    nombre: '',
    apellido: '',
    telefono: '',
  });
  const [submissionStatus, setSubmissionStatus] = useState<{ success: boolean; message: string } | null>(null);


  // When the profile is loaded, update the form state
  useEffect(() => {
    if (profile) {
      setFormData({
        nombre_usuario: profile.nombre_usuario || '',
        nombre: profile.nombre || '',
        apellido: profile.apellido || '',
        telefono: profile.telefono || '',
      });
    }
  }, [profile]);

  // Handler for input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handler for form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus(null);

    const result = await updateProfile(formData);

    if (result.success && result.profile) {
        setProfile(result.profile); // Update the local profile state with the returned data
        setSubmissionStatus({ success: true, message: '¡Perfil actualizado con éxito!' });
      } else {
        setSubmissionStatus({ success: false, message: result.error || 'Error al actualizar el perfil.' });
      }
  };

  if (loadingProfile) {
    return (
      <div className="text-center p-8">
        <p className="text-lg font-semibold text-black">Cargando datos del perfil...</p>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error:</strong>
        <span className="block sm:inline"> {fetchError}</span>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Editar Perfil</h2>
      {profile && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Non-editable fields */}
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-500">ID de Usuario</label>
              <p className="mt-1 text-sm text-gray-900">{profile.id_usuario}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Miembro Desde</label>
              <p className="mt-1 text-sm text-gray-900">{new Date(profile.fecha_creacion).toLocaleDateString()}</p>
            </div>
            <div>
            <label className="block text-sm font-medium text-gray-500">Correo Electrónico</label>
            <p className="mt-1 text-sm text-gray-900">{profile.email}</p>
          </div>
          </div>

          {/* Editable fields */}
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <label htmlFor="nombre_usuario" className="block text-sm font-medium text-gray-700">
                Nombre de usuario
              </label>
              <input
                type="text"
                name="nombre_usuario"
                id="nombre_usuario"
                value={formData.nombre_usuario}
                onChange={handleChange}
                className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
                Nombre
              </label>
              <input
                type="text"
                name="nombre"
                id="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="apellido" className="block text-sm font-medium text-gray-700">
                Apellido
              </label>
              <input
                type="text"
                name="apellido"
                id="apellido"
                value={formData.apellido}
                onChange={handleChange}
                className="mt-1 text-black  block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="telefono" className="block text-sm font-medium text-gray-700">
                Teléfono
              </label>
              <input
                type="text"
                name="telefono"
                id="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Submission Status */}
          {submissionStatus && (
            <div className={`rounded-md p-4 ${submissionStatus.success ? 'bg-green-100' : 'bg-red-100'}`}>
              <p className={`text-sm font-medium ${submissionStatus.success ? 'text-green-800' : 'text-red-800'}`}>
                {submissionStatus.message}
              </p>
            </div>
          )}
          {updateError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Error:</strong>
                <span className="block sm:inline"> {updateError}</span>
            </div>
            )}


          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="bg-coral-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-300"
              disabled={updatingProfile} // Disable button while updating
            >
              {updatingProfile ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
