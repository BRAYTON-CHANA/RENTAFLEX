
'use client';

import React from 'react';
import { Alojamiento, ReglaDisponibilidad, FechaBloqueada, Reserva } from '@/lib/db-types';
import AvailabilityDisplay from '@/components/view-accommodation/AvailabilityDisplay';
import ReservationCalendar from '@/components/view-accommodation/ReservationCalendar';

interface ReservationSectionProps {
  accommodation: Alojamiento & {
    reglas_disponibilidad: ReglaDisponibilidad[];
    fechas_bloqueadas: FechaBloqueada[];
    reservas: Reserva[];
  };
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (isOpen: boolean) => void;
  accommodationId: number; // Añade la prop aquí
}

const ReservationSection: React.FC<ReservationSectionProps> = ({ accommodation, isPaymentModalOpen, setIsPaymentModalOpen, accommodationId }) => {
  return (
    <div className="lg:col-span-1">
      <div className="text-black mb-4 p-4 border rounded-lg">
          <h3 className="font-semibold">Política de Estancia</h3>
          <p>Estancia mínima: {accommodation.estancia_minima_dias} noches</p>
          <p>Estancia máxima: {accommodation.estancia_maxima_dias} noches</p>
          <div className="mt-4">
            <AvailabilityDisplay availabilityRules={accommodation.reglas_disponibilidad} />
          </div>
      </div>
      
      <ReservationCalendar 
        pricePerNight={accommodation.precio_por_noche}
        availabilityRules={accommodation.reglas_disponibilidad}
        blockedDates={accommodation.fechas_bloqueadas}
        min_stay_day={accommodation.estancia_minima_dias}
        max_stay_day={accommodation.estancia_maxima_dias}
        isPaymentModalOpen={isPaymentModalOpen}
        setIsPaymentModalOpen={setIsPaymentModalOpen}
        accommodationId={accommodationId} // Pasa la prop aquí
        reservas={accommodation.reservas}
        estado={accommodation.estado}
      />
    </div>
  );
};

export default ReservationSection;
