'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAccommodationView } from '@/hooks/accommodation/useAccommodationView';
import { useAuth } from '@/context/AuthContext'; // Import useAuth
import AccommodationHeader from '@/components/view-accommodation/AccommodationHeader';
import ImageGallery from '@/components/view-accommodation/ImageGallery';
import AccommodationDetails from '@/components/view-accommodation/AccommodationDetails';
import ReservationSection from '@/components/view-accommodation/ReservationSection';
import Reviews from '@/components/reviews/Reviews';

const ViewAccommodationContent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth(); // Get user from auth context
  const accommodationId = searchParams.get('id');
  const { accommodation, loading, error, mainImage, setMainImage } = useAccommodationView(accommodationId);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    if (accommodation) {
      const isHost = user && accommodation.id_host === parseInt(user.id, 10);
      const isEmployee = user?.isEmployee;

      if (
        (accommodation.estado === 'rechazado' && !isHost && !isEmployee) ||
        (accommodation.estado === 'archivado' && !isEmployee)
      ) {
        router.push('/');
      }
    }
  }, [accommodation, user, router]);

  useEffect(() => {
    if (isPaymentModalOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }

    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isPaymentModalOpen]);

  const baseClasses = 'bg-white text-black min-h-screen pt-16';

  if (loading) {
    return <div className={`${baseClasses} text-center py-20`}>Cargando alojamiento...</div>;
  }

  if (error) {
    return <div className={`${baseClasses} text-center py-20`}>Error: {error}</div>;
  }

  if (!accommodation) {
    return <div className={`${baseClasses} text-center py-20`}>No se encontraron datos de alojamiento.</div>;
  }

  return (
    <div className={baseClasses}>
      <div className="container mx-auto px-4 py-12">
        <AccommodationHeader 
          title={accommodation.titulo} 
          city={accommodation.ciudad} 
          country={accommodation.pais} 
        />
        <ImageGallery 
          images={accommodation.imagenes} 
          mainImage={mainImage} 
          setMainImage={setMainImage} 
          title={accommodation.titulo} 
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <AccommodationDetails accommodation={accommodation} isPaymentModalOpen={isPaymentModalOpen} />
          <ReservationSection 
            accommodation={accommodation} 
            isPaymentModalOpen={isPaymentModalOpen} 
            setIsPaymentModalOpen={setIsPaymentModalOpen} 
            accommodationId={Number(accommodationId)} // Pasa el ID aquí
          />
        </div>
        <div id="reviews">
          <Reviews accommodationId={Number(accommodationId)} estado={accommodation.estado} />
        </div>
      </div>
    </div>
  );
};

const ViewAccommodationPage: React.FC = () => {
  return (
    <Suspense fallback={<div className="bg-white text-black min-h-screen text-center py-20">Cargando página...</div>}>
      <ViewAccommodationContent />
    </Suspense>
  );
};

export default ViewAccommodationPage;
