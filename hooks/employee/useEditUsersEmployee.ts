'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { UserWithEmployeeData } from '@/lib/db-types';

export function useEditUsersEmployee() {
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const editEmployee = async (id: number, employeeData: UserWithEmployeeData) => {
    const token = localStorage.getItem('token');
    if (!token || !isAuthenticated) {
      setError('No estás autenticado.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch(`/api/users/editUsersEmployee/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(employeeData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al editar el empleado.');
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  };

  return { editEmployee, loading, error, success };
}
