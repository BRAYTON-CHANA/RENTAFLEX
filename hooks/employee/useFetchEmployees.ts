'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Empleado, UserProfile } from '@/lib/db-types';

export type EmployeeProfile = Empleado & Omit<UserProfile, 'id_usuario' | 'fecha_creacion'>;

export function useFetchEmployees() {
  const { isAuthenticated } = useAuth();
  const [employees, setEmployees] = useState<EmployeeProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/manage-employees', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch employees');
        }

        const data = await response.json();
        setEmployees(data);
        setLoading(false);
      } catch (err: any) {
        setError(err.message);
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchEmployees();
    } else {
      setEmployees([]);
      setLoading(false);
    }

  }, [isAuthenticated]);

  return { employees, loading, error, setEmployees };
}
