'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext'; // Correct: Import the custom hook
import { UserProfile } from '@/lib/db-types';

export function useFetchProfile() {
  const { isAuthenticated } = useAuth(); // Correct: Use the hook to get context values
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      // No need to check for auth here, the token check is enough
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return; // Simply exit if no token is found
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/profile', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            // The token is invalid or expired. The useAuth hook will eventually handle the logout.
            localStorage.removeItem('token'); 
            throw new Error('Session expired. Please log in again.');
          }
          const errorData = await response.json();
          throw new Error(errorData.message || `Error fetching profile: ${response.status}`);
        }

        const data: UserProfile = await response.json();
        setProfile(data);
      } catch (err: any) {
        setError(err.message);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    // We run the fetch only when the component mounts and isAuthenticated changes.
    // If a user logs in, isAuthenticated becomes true, and this effect will run.
    if (isAuthenticated) {
      fetchProfile();
    } else {
      // If the user logs out, clear the profile and stop loading.
      setProfile(null);
      setLoading(false);
    }

  }, [isAuthenticated]); // Rerun the effect when authentication status changes

  return { profile, loading, error, setProfile };
}
