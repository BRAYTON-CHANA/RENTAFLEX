'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { AccommodationFormProvider } from '@/context/AccommodationFormContext';
import AccommodationForm from '@/components/forms/accommodation/AccommodationForm';

const AddAccommodationContent = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth(); 
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isAuthenticated) {
      router.push('/signin');
    }
  }, [isClient, isAuthenticated, router]);

  if (!isClient || !isAuthenticated) {
    return <div className="w-full min-h-screen bg-white" />;
  }

  return (
    <div className="w-full min-h-screen bg-white p-4">
      <div className="container mx-auto">
        <AccommodationForm />
      </div>
    </div>
  );
};

const AddAccommodationPage = () => (
  <AccommodationFormProvider>
    <AddAccommodationContent />
  </AccommodationFormProvider>
);

export default AddAccommodationPage;