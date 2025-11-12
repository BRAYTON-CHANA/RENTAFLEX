'use client';

import React, { useEffect } from 'react';
import { Earning, EstadoPago } from '@/lib/db-types';
import { format } from 'date-fns';
import { generatePaymentPDF } from '@/lib/printablePayment';
import { useChangeStatus } from '@/hooks/payment/useChangeStatus';

interface PaymentsProps {
  earnings: Earning[];
  loading: boolean;
  error: string | null;
  onStatusChange?: () => void; // Callback to refetch data, now optional
}

const getStatusChip = (status: EstadoPago) => {
  const baseClasses = "px-2.5 py-1 text-xs font-semibold rounded-full";
  switch (status) {
    case 'exitoso':
      return <span className={`${baseClasses} bg-green-200 text-green-800`}>Exitoso</span>;
    case 'pendiente':
      return <span className={`${baseClasses} bg-yellow-200 text-yellow-800`}>Pendiente</span>;
    case 'fallido':
      return <span className={`${baseClasses} bg-red-200 text-red-800`}>Fallido</span>;
    case 'reembolsado':
      return <span className={`${baseClasses} bg-gray-200 text-gray-800`}>Reembolsado</span>;
    default:
      return <span className={`${baseClasses} bg-gray-200 text-gray-800`}>Desconocido</span>;
  }
};

const Payments: React.FC<PaymentsProps> = ({ earnings, loading, error, onStatusChange }) => {
  const { changeStatus, loading: isChangingStatus, error: changeStatusError, success } = useChangeStatus();

  const handlePrint = async (earning: Earning) => {
    try {
      await generatePaymentPDF(earning);
    } catch (error) {
      alert('Error al generar el PDF. Por favor, intente nuevamente.');
    }
  };

  const handleRegisterPayment = (id_pago: number) => {
    if (window.confirm('¿Está seguro de que desea registrar este pago como exitoso?')) {
      changeStatus({ id_pago, estado: 'exitoso' });
    }
  };

  useEffect(() => {
    if (success && onStatusChange) {
      onStatusChange(); // Refetch data only if the function is provided
    }
    if (changeStatusError) {
      alert(`Error al cambiar el estado del pago: ${changeStatusError}`);
    }
  }, [success, changeStatusError, onStatusChange]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-6 animate-pulse">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Historial de Pagos</h3>
        <div className="h-8 bg-gray-300 rounded w-full mb-2"></div>
        <div className="h-12 bg-gray-200 rounded w-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Historial de Pagos</h3>
        <p className="text-red-500">Error al cargar los pagos: {error}</p>
      </div>
    );
  }

  if (earnings.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Historial de Pagos</h3>
        <p>No se encontraron registros de pagos para este alojamiento.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Historial de Pagos y Ganancias</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-600">
            <tr>
              <th className="py-3 px-4 text-left text-sm">Estado</th>
              <th className="py-3 px-4 text-left text-sm">Fecha Pago</th>
              <th className="py-3 px-4 text-left text-sm">Método</th>
              <th className="py-3 px-4 text-left text-sm">Monto Reserva</th>
              <th className="py-3 px-4 text-left text-sm">Comisión Plataforma</th>
              <th className="py-3 px-4 text-left text-sm">Ganancia Bruta Host</th>

              <th className="py-3 px-4 text-left text-sm">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {earnings.map((earning) => (
              <tr key={earning.id_pago} className={`border-b border-gray-200 hover:bg-gray-100 ${earning.estado_pago !== 'exitoso' ? 'bg-orange-50' : ''}`}>
                <td className="py-3 px-4">{getStatusChip(earning.estado_pago)}</td>
                <td className="py-3 px-4">{format(new Date(earning.fecha_pago), 'dd/MM/yyyy')}</td>
                <td className="py-3 px-4">{earning.metodo_pago}</td>
                <td className="py-3 px-4 font-semibold">S/. {parseFloat(earning.monto_total).toFixed(2)}</td>
                <td className="py-3 px-4 font-semibold">S/. {parseFloat(earning.ganancias_brutas_plataforma).toFixed(2)}</td>
                <td className="py-3 px-4 font-semibold">S/. {parseFloat(earning.ganancias_brutas_host).toFixed(2)}</td>
                <td className="py-3 px-4">
                  {earning.estado_pago === 'exitoso' ? (
                    <button 
                      onClick={() => handlePrint(earning)}
                      className="bg-blue-500 hover:bg-blue-600 text-white text-xs py-1 px-3 rounded-md cursor-pointer transition duration-200"
                    >
                      Imprimir
                    </button>
                  ) : earning.estado_pago === 'pendiente' ? (
                    <button 
                      onClick={() => handleRegisterPayment(earning.id_pago)}
                      disabled={isChangingStatus}
                      className="bg-green-500 hover:bg-green-600 text-white text-xs py-1 px-3 rounded-md cursor-pointer transition duration-200 disabled:bg-gray-400"
                    >
                      {isChangingStatus ? 'Registrando...' : 'Registrar Pago'}
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;

