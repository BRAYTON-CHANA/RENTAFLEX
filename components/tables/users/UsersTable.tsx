'use client';

import React from 'react';
import { UserWithEmployeeData } from '@/lib/db-types';
import { useDeleteUser } from '@/hooks/users/useDeleteUsers';

// La tabla ahora recibe los datos y manejadores como props.
interface UsersTableProps {
  users: UserWithEmployeeData[];
  loading: boolean;
  error: string | null;
  onEditUser: (user: UserWithEmployeeData) => void;
  onUserDeleted: () => void; // Callback to refresh the user list
}

const UsersTable: React.FC<UsersTableProps> = ({ users, loading, error, onEditUser, onUserDeleted }) => {
  const { deleteUser, loading: deleteLoading, error: deleteError } = useDeleteUser();

  const handleDelete = async (userId: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      await deleteUser(userId);
      onUserDeleted(); // Refresh the list after deletion
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-black">Cargando usuarios...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Error: {error}</div>;
  }
  
  if (deleteError) {
    // This is a simple way to show the delete error. You might want to use a more sophisticated notification system.
    alert(`Error al eliminar: ${deleteError}`);
  }

  return (
    <div>
      {users.length === 0 ? (
        <div className="text-center py-12 text-black">No se encontraron usuarios.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Nombre Completo</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Teléfono</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Rol</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user: UserWithEmployeeData) => (
                <tr key={user.id_usuario}>
                  <td className="px-6 py-4 whitespace-nowrap text-black">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-black">{`${user.nombre || ''} ${user.apellido || ''}`}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-black">{user.telefono || 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-black">{user.rol}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => onEditUser(user)} 
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Editar
                    </button>
                    <button 
                      onClick={() => handleDelete(user.id_usuario)} 
                      className="text-red-600 hover:text-red-900 ml-4"
                      disabled={deleteLoading}
                    >
                      {deleteLoading ? 'Eliminando...' : 'Eliminar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UsersTable;
