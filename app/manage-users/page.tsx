'use client';

import React, { useState } from 'react';
import UsersTable from '@/components/tables/users/UsersTable';
import UserEditForm from '@/components/forms/user/UserEditForm';
import { useFetchUsers } from '@/hooks/users/useFetchUsers';
import { UserWithEmployeeData } from '@/lib/db-types';

const ManageUsersPage = () => {
  const { users, loading, error, refetch } = useFetchUsers();
  const [selectedUser, setSelectedUser] = useState<UserWithEmployeeData | null>(null);

  const handleSelectUser = (user: UserWithEmployeeData) => {
    setSelectedUser({ ...user });
  };

  const handleCancel = () => {
    setSelectedUser(null);
  };

  const handleSuccess = () => {
    setSelectedUser(null);
    refetch();
  };

  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-40 md:pb-20">

          <div className="max-w-3xl mx-auto text-center pb-12 md:pb-20">
            <h1 className="h1 text-black lg:text-3xl">Gestionar Usuarios</h1>
          </div>

          {/* Mostramos la tabla solo si NO hay un usuario seleccionado */}
          {!selectedUser && (
            <UsersTable 
              users={users} 
              loading={loading} 
              error={error} 
              onEditUser={handleSelectUser} 
              onUserDeleted={handleSuccess} // <-- This is the fix
            />
          )}

          {/* Mostramos el formulario solo SI hay un usuario seleccionado */}
          {selectedUser && (
            <UserEditForm
              user={selectedUser}
              onCancel={handleCancel}
              onSuccess={handleSuccess}
            />
          )}

        </div>
      </div>
    </section>
  );
};

export default ManageUsersPage;
