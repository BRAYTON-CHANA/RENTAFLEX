'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { AccommodationFormProvider } from '@/context/AccommodationFormContext';
import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';
import AccommodationForm from '@/components/forms/accommodation/AccommodationForm';

const EditAccommodationContent: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [isClient, setIsClient] = useState(false);
  const searchParams = useSearchParams();
  const accommodationId = searchParams.get('id');
  const { loadInitialData } = useAccommodationForm();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isAuthenticated) {
      router.push('/');
    }
  }, [isClient, isAuthenticated, router]);

  useEffect(() => {
    if (accommodationId && isClient && isAuthenticated) {
      const fetchAccommodationDetails = async () => {
        try {
          setLoading(true);
          const response = await fetch(`/api/view-accommodation/${accommodationId}`);
          if (!response.ok) throw new Error(`Failed to fetch: ${response.statusText}`);
          
          const data = await response.json();
          loadInitialData(data);
          setError(null);
        } catch (err: any) {
          setError('Failed to load accommodation details.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

      fetchAccommodationDetails();
    } else if (!accommodationId) {
      setError('No accommodation ID provided.');
      setLoading(false);
    }
  }, [accommodationId, loadInitialData, isClient, isAuthenticated]);

  if (!isClient || !isAuthenticated) {
    return <div className="w-full min-h-screen bg-white" />;
  }

  if (loading) {
    return <div className="bg-white text-black min-h-screen text-center py-20">Loading accommodation...</div>;
  }

  if (error) {
    return <div className="bg-white text-black min-h-screen text-center py-20">Error: {error}</div>;
  }

  return (
    <div className="w-full min-h-screen bg-white p-4">
      <div className="container mx-auto">
        <AccommodationForm />
      </div>
    </div>
  );
};

const EditAccommodationPage: React.FC = () => {
  return (
    <Suspense fallback={<div className="bg-white text-black min-h-screen text-center py-20">Loading Page...</div>}>
      <AccommodationFormProvider>
        <EditAccommodationContent />
      </AccommodationFormProvider>
    </Suspense>
  );
};

export default EditAccommodationPage;
