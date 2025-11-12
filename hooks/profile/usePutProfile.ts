'use client';

import { useState } from 'react';
import { UserProfile } from '@/lib/db-types';

interface UpdateProfileResponse {
  success: boolean;
  profile?: UserProfile;
  error?: string;
}

export function useUpdateProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = async (profileData: Partial<UserProfile>): Promise<UpdateProfileResponse> => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      const errorMessage = 'No authentication token found.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Error updating profile: ${response.status}`);
      }

      const updatedProfile: UserProfile = await response.json();
      setLoading(false);
      return { success: true, profile: updatedProfile };

    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  return { updateProfile, loading, error };
}
