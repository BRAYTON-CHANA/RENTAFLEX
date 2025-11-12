'use client';

import React from 'react';
import { Earning } from '@/lib/db-types';

interface DashboardProps {
  earnings: Earning[];
  loading: boolean;
  error: string | null;
}

const Dashboard = ({ earnings, loading, error }: DashboardProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-md">
            <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-10 bg-gray-300 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500 font-semibold">Error al cargar el dashboard: {error}</p>;
  }

  // Filter earnings to only include successful payments
  const successfulEarnings = earnings.filter(e => e.estado_pago === 'exitoso');

  const totalGrossRevenue = successfulEarnings.reduce((acc, earning) => acc + parseFloat(earning.ganancias_brutas_host), 0);
  const totalNetRevenue = successfulEarnings.reduce((acc, earning) => acc + parseFloat(earning.ganancias_netas_host), 0);
  const totalNights = successfulEarnings.reduce((acc, earning) => acc + earning.noches_reservadas, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Ingresos Brutos </h3>
        <p className="text-4xl font-bold text-green-600 mt-2">S/.{totalGrossRevenue.toFixed(2)}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Ingresos Netos </h3>
        <p className="text-4xl font-bold text-emerald-600 mt-2">S/.{totalNetRevenue.toFixed(2)}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800">Noches Reservadas </h3>
        <p className="text-4xl font-bold text-blue-600 mt-2">{totalNights}</p>
      </div>
    </div>
  );
};

export default Dashboard;
