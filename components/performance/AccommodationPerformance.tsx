'use client';

import React from 'react';
import Dashboard from './Dashboard';
import Payments from './Payments';
import ReviewsAndRatings from './ReviewsAndRatings';
import { useEarnings } from '@/hooks/earnings/useEarnings';

interface AccommodationPerformanceProps {
  accommodationId: string;
  onBack: () => void;
}

const AccommodationPerformance: React.FC<AccommodationPerformanceProps> = ({ accommodationId, onBack }) => {
  const { earnings, loading, error } = useEarnings({ accommodationId });

  return (
    <div className="max-w-4xl mx-auto p-8">
        <button
            onClick={onBack}
            className="mb-6 bg-gray-200 hover:bg-gray-300 text-black font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300"
        >
            &larr; Volver a Mis Alojamientos
        </button>
      <h1 className="text-3xl font-bold text-black mb-6">Rendimiento del Alojamiento</h1>
      <Dashboard earnings={earnings} loading={loading} error={error} />
      <Payments earnings={earnings} loading={loading} error={error} />
      <ReviewsAndRatings accommodationId={accommodationId} />
    </div>
  );
};

export default AccommodationPerformance;