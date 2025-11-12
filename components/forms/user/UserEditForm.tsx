'use client';

import React, { useState, useEffect } from 'react';
import { UserWithEmployeeData } from '@/lib/db-types';
import { useEditUsersEmployee } from '@/hooks/employee/useEditUsersEmployee';

interface UserEditFormProps {
  user: UserWithEmployeeData;
  onCancel: () => void;
  onSuccess: () => void;
}

const UserEditForm: React.FC<UserEditFormProps> = ({ user, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState(user);
  const { editEmployee, loading, error, success } = useEditUsersEmployee();

  useEffect(() => {
    setFormData(user);
  }, [user]);

  useEffect(() => {
    if (success) {
      onSuccess();
    }
  }, [success, onSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await editEmployee(user.id_usuario, formData);
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-xl mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Editar Usuario</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">Actualizado correctamente</p>}
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          <div>
            <label htmlFor="nombre_usuario" className="block text-sm font-medium text-gray-700">
              Nombre de usuario
            </label>
            <input
              type="text"
              name="nombre_usuario"
              id="nombre_usuario"
              value={formData.nombre_usuario || ''}
              onChange={handleChange}
              className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Correo Electrónico
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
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
              value={formData.nombre || ''}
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
              value={formData.apellido || ''}
              onChange={handleChange}
              className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
              value={formData.telefono || ''}
              onChange={handleChange}
              className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="rol" className="block text-sm font-medium text-gray-700">
            Rol
          </label>
          <select
            id="rol"
            name="rol"
            value={formData.rol}
            onChange={handleChange}
            className="mt-1 text-black block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="Usuario">Usuario</option>
            <option value="Aprobador">Aprobador</option>
          </select>
        </div>

        <div className="flex justify-end pt-4 space-x-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="bg-gray-200 hover:bg-gray-300 text-black font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-300"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-coral-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-300"
          >
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserEditForm;
