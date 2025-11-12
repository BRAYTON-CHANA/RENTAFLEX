'use client';

import React, { useState } from 'react';
import ProfileForm from '@/components/forms/profile/ProfileForm';
import ShowProfile from '@/components/profile/ShowProfile';
import { useAuth } from '@/context/AuthContext';
import MyAccommodationsTable from '@/components/tables/accommodations/my-accommodations/MyAccommodationsTable';
import MyReservationsTable from '@/components/tables/reservations/my-reservations/MyReservationsTable';
import AccommodationPerformance from '@/components/performance/AccommodationPerformance';

export default function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [viewingPerformanceFor, setViewingPerformanceFor] = useState<string | null>(null);

  if (!user) {
    return (
      <section className="relative bg-white">
        <div className="bg-white max-w-7xl mx-auto px-4 sm:px-6">
          <div className="pt-32 pb-12 md:pt-40 md:pb-20">
            <div className="max-w-4xl mx-auto text-center pb-12">
              <h2 className="text-3xl font-bold text-black">Cargando...</h2>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleViewPerformance = (accommodationId: string) => {
    setViewingPerformanceFor(accommodationId);
  };

  const handleBackToAccommodations = () => {
    setViewingPerformanceFor(null);
  };

  return (
    <section className="bg-gray-100 w-full min-h-screen flex justify-center pt-20">
      <div className="w-full p-4">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="flex border-b">
            <button
              className={`py-2 px-4 text-black ${activeTab === 'profile' ? 'border-b-2 border-coral-500' : ''}`}
              onClick={() => {
                setActiveTab('profile');
                setViewingPerformanceFor(null);
              }}
            >
              Perfil
            </button>
            <button
              className={`py-2 px-4 text-black ${activeTab === 'reservations' ? 'border-b-2 border-coral-500' : ''}`}
              onClick={() => {
                setActiveTab('reservations');
                setViewingPerformanceFor(null);
              }}
            >
              Mis Reservas
            </button>
            <button
              className={`py-2 px-4 text-black ${activeTab === 'accommodations' ? 'border-b-2 border-coral-500' : ''}`}
              onClick={() => {
                setActiveTab('accommodations');
                setViewingPerformanceFor(null);
              }}
            >
              Mis Alojamientos
            </button>
          </div>
          <div className="pt-4">
            {activeTab === 'profile' && (
              <div>
                {isEditing ? (
                  <>
                    <ProfileForm />
                    <div className="flex justify-start mt-4">
                        <button
                        onClick={() => setIsEditing(false)}
                        className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                        Cancelar
                        </button>
                    </div>
                  </>
                ) : (
                  <>
                    <ShowProfile />
                    <div className="flex justify-start mt-6">
                        <button
                        onClick={() => setIsEditing(true)}
                        className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-coral-500 hover:bg-coral-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-coral-500"
                        >
                        Editar Perfil
                        </button>
                    </div>
                  </>
                )}
              </div>
            )}
            {activeTab === 'reservations' && (
              <div>
                <h2 className="text-2xl font-bold text-black">Mis Reservas</h2>
                <MyReservationsTable />
              </div>
            )}
            {activeTab === 'accommodations' && (
              <div>
                {viewingPerformanceFor ? (
                  <AccommodationPerformance
                    accommodationId={viewingPerformanceFor}
                    onBack={handleBackToAccommodations}
                  />
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-black">Mis Alojamientos</h2>
                    <MyAccommodationsTable onViewPerformance={handleViewPerformance} />
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
