
'use client';

import { useState } from 'react';

interface ChangeStatusData {
  id_pago: number;
  estado: string;
}

interface UseChangeStatusReturn {
  changeStatus: (statusData: ChangeStatusData) => Promise<void>;
  loading: boolean;
  error: string | null;
  success: boolean;
}

const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export function useChangeStatus(): UseChangeStatusReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const changeStatus = async (statusData: ChangeStatusData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const token = getToken();
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch('/api/payment/change-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(statusData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update payment status');
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { changeStatus, loading, error, success };
}
