'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useMyReservations } from '@/hooks/reservation/useMyReservations';
import { useCancelReservation } from '@/hooks/reservation/useCancelReservation';
import { useEarnings } from '@/hooks/earnings/useEarnings';
import { generatePaymentPDF } from '@/lib/printablePayment';

const MyReservationsTable: React.FC = () => {
  const { reservations, loading, error } = useMyReservations();
  const { cancelReservation, loading: canceling } = useCancelReservation();
  const [selectedReservationId, setSelectedReservationId] = useState<number | null>(null);

  const { earnings, loading: earningsLoading, error: earningsError } = useEarnings({ 
    reservationId: selectedReservationId?.toString(),
  });

  const handlePrint = (reservationId: number) => {
    setSelectedReservationId(reservationId);
  };
  

  const handleGeneratePDF = async (earningsData: any) => {
    try {
      await generatePaymentPDF(earningsData);
    } catch (error) {
      console.error('Error al generar el PDF:', error);
      alert('Error al generar el PDF. Por favor, intente nuevamente.');
    }
  };

  useEffect(() => {
    if (earnings) {
      if (selectedReservationId != null) {
        console.log("ID RESERVA SELECCIONADO:", selectedReservationId);
        console.log("Earnings data received:", earnings);
        generatePaymentPDF(earnings[0]);
        
        setSelectedReservationId(null); // Reset after fetch
      }
    }
  }, [earnings]);
  

  useEffect(() => {
    if (earningsError) {
      console.error('Error fetching earnings:', earningsError);
      alert(`Error al obtener los datos para la boleta: ${earningsError}`);
      setSelectedReservationId(null); // Reset on error
    }
  }, [earningsError]);

  const handleCancel = async (reservationId: number, accommodationTitle: string) => {
    const confirmed = window.confirm(
      `¿Está seguro que desea cancelar la reserva para "${accommodationTitle}"?\n\nEsta acción no se puede deshacer.`
    );
    
    if (confirmed) {
      const result = await cancelReservation(reservationId);
      
      if (result.success) {
        window.location.reload();
      }
    }
  };
  
  if (loading) {
    return <div className="text-center py-12 text-black">Cargando...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Error: {error}</div>;
  }
  
  return (
    <div>
      {reservations.length === 0 ? (
        <div className="text-center py-12 text-black">No se encontraron reservas.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Alojamiento</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Ubicación</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Fechas</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Total Pagado</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Estado de la Reserva</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Estado del Pago</th>
                <th className="px-6 py-3 border-b text-left text-xs font-medium text-black uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reservations.map((reservation) => {
                
                const total = parseFloat(reservation.monto_total as any) || 0;
                const startDate = new Date(reservation.fecha_entrada);
                const endDate = new Date(reservation.fecha_salida);
                const today = new Date();

                const canCancel = today < startDate;
                const canReview = today > startDate;
                const isCompleted = reservation.estado_reserva === 'completada' || reservation.estado_pago === 'exitoso';

                return (
                  <tr key={reservation.id_reserva}>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{reservation.titulo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{reservation.ciudad}, {reservation.pais}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">{startDate.toLocaleDateString('es-ES', { timeZone: 'UTC' })} - {endDate.toLocaleDateString('es-ES', { timeZone: 'UTC' })}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-black">${total.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        reservation.estado_reserva === 'confirmada' || reservation.estado_reserva === 'completada' ? 'bg-green-100 text-green-800' :
                        reservation.estado_reserva === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {reservation.estado_reserva}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        reservation.estado_pago === 'pagado' || reservation.estado_pago === 'exitoso' ? 'bg-green-100 text-green-800' :
                        reservation.estado_pago === 'reembolsado' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {reservation.estado_pago}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      {reservation.estado_reserva !== 'cancelada' && (
                        <>
                          {canCancel && (
                            <button 
                              onClick={() => handleCancel(reservation.id_reserva, reservation.titulo)}
                              disabled={canceling}
                              className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {canceling ? 'Cancelando...' : 'Cancelar'}
                            </button>
                          )}
                          {canReview && isCompleted && (
                             <>
                              <Link href={`/view-accommodation?id=${reservation.id_alojamiento}#reviews`} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                                Dejar reseña
                              </Link>
                              <button 
                                onClick={() => handlePrint(reservation.id_reserva)}
                                disabled={earningsLoading && selectedReservationId === reservation.id_reserva}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
                              >
                                {earningsLoading && selectedReservationId === reservation.id_reserva ? 'Cargando...' : 'Imprimir Boleta'}
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyReservationsTable;
