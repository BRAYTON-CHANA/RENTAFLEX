'use client';

import React, { useState, useMemo } from 'react';
import { DayPicker, type DateRange, type Matcher } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { es } from 'date-fns/locale';
import { differenceInCalendarDays, parseISO, eachDayOfInterval } from 'date-fns';
import { ReglaDisponibilidad, FechaBloqueada, Reserva, EstadoAlojamiento } from '@/lib/db-types';
import PaymentModal from '@/components/modals/payment/PaymentModal'

interface ReservationCalendarProps {
  pricePerNight: number;
  availabilityRules: ReglaDisponibilidad[];
  blockedDates: FechaBloqueada[];
  reservas: Reserva[];
  min_stay_day: number;
  max_stay_day: number;
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (isOpen: boolean) => void;
  accommodationId: number; 
  estado: EstadoAlojamiento;
}

const ReservationCalendar: React.FC<ReservationCalendarProps> = ({ 
  pricePerNight,
  availabilityRules,
  blockedDates,
  reservas,
  min_stay_day,
  max_stay_day,
  isPaymentModalOpen,
  setIsPaymentModalOpen,
  accommodationId,
  estado
}) => {
  const [range, setRange] = useState<DateRange | undefined>();
  const [hoveredBlockedDate, setHoveredBlockedDate] = useState<string | null>(null);

  const isBookable = estado === 'aprobado';

  const reservedDays = useMemo(() => {
    return reservas.flatMap(reserva => {
      const start = parseISO(reserva.fecha_entrada);
      const end = parseISO(reserva.fecha_salida);
      const intervalStart = new Date(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
      const intervalEnd = new Date(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate() );

      if (intervalStart > intervalEnd) {
        return [];
      }

      return eachDayOfInterval({ start: intervalStart, end: intervalEnd });
    });
  }, [reservas]);

  const blockedDays = useMemo(() => {
    return blockedDates.map(blocked => {
      const date = parseISO(blocked.fecha);
      return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    });
  }, [blockedDates]);


  const blockedDatesMap = useMemo(() => {
    const map = new Map<string, string>();
    blockedDates.forEach(blocked => {
      const dateStr = parseISO(blocked.fecha).toDateString();
      map.set(dateStr, blocked.motivo || 'Bloqueado');
    });
    return map;
  }, [blockedDates]);

  const isDayDisabled = (date: Date): boolean => {
    const dayOfWeek = date.getDay();
    const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
    
    const isBlocked = blockedDays.some(blockedDate => 
      date.toDateString() === blockedDate.toDateString()
    );
    
    const isUnavailable = availabilityRules.some(rule => 
      !rule.disponible && rule.dia_semana === dayOfWeek
    );

    const isReserved = reservedDays.some(reservedDate => 
      date.toDateString() === reservedDate.toDateString()
    );
    
    return isPast || isBlocked || isUnavailable || isReserved;
  };

  const disabledDays: Matcher[] = useMemo(() => {
    return [isDayDisabled];
  }, [availabilityRules, blockedDays, reservedDays]);

  const handleSelect = (newRange: DateRange | undefined) => {
    if (!isBookable || !newRange?.from || !newRange?.to) {
      setRange(newRange);
      return;
    }

    const daysInRange = eachDayOfInterval({
      start: newRange.from,
      end: newRange.to
    });

    const hasBlockedDays = daysInRange.some(day => isDayDisabled(day));
    
    if (hasBlockedDays) {
      return;
    }

    setRange(newRange);
  };

  const getBlockedReason = (date: Date): string | null => {
    const dateStr = date.toDateString();
    return blockedDatesMap.get(dateStr) || null;
  };

  const renderDay = (date: Date) => {
    const isBlocked = getBlockedReason(date);
    const day = date.getDate();
    
    if (isBlocked) {
      return (
        <div 
          className="relative"
          onMouseEnter={() => setHoveredBlockedDate(isBlocked)}
          onMouseLeave={() => setHoveredBlockedDate(null)}
        >
          <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto">
            {day}
          </div>
        </div>
      );
    }
    
    return <div>{day}</div>;
  };

  const priceRulesMap = useMemo(() => {
    const map = new Map<number, number>();
    availabilityRules.forEach(rule => {
      if (rule.precio_especial !== null) {
        map.set(rule.dia_semana, Number(rule.precio_especial));
      }
    });
    return map;
  }, [availabilityRules]);

  const totalPrice = useMemo(() => {
    if (!range?.from || !range?.to) {
      return 0;
    }
    const nightsInterval = eachDayOfInterval({
      start: range.from,
      end: range.to
    });
    return nightsInterval.reduce((total, day) => {
      const dayOfWeek = day.getDay();
      const specialPrice = priceRulesMap.get(dayOfWeek);
      const nightlyPrice = specialPrice !== undefined ? specialPrice : Number(pricePerNight);
      return total + nightlyPrice;
    }, 0);
  }, [range, pricePerNight, priceRulesMap]);

  const nights = range?.from && range.to ? differenceInCalendarDays(range.to, range.from) + 1 : 0;
  const isStayValid = nights >= min_stay_day && nights <= max_stay_day;

  let footer = <p className="text-center text-black">Por favor selecciona tu estadía.</p>;
  if (range?.from) {
    let message = `Total: $${totalPrice.toFixed(2)}`;
    if (nights < min_stay_day) {
      message = `Estadía mínima es de ${min_stay_day} noches.`
    } else if (nights > max_stay_day) {
      message = `Estadía máxima es de ${max_stay_day} noches.`
    }

    footer = (
      <div className="text-center font-semibold text-black">
        <p>{nights} noche{nights > 1 ? 's' : ''}</p>
        <p className="mt-2 text-lg">{message}</p>
      </div>
    );
  }

  if (!isBookable) {
    footer = <p className="text-center text-red-500 font-semibold">Este alojamiento no acepta reservas actualmente.</p>;
  }

  const handleReserveClick = () => {
    if (range?.from && range?.to && isStayValid && isBookable) {
      setIsPaymentModalOpen(true);
    }
  };

  const handlePaymentSuccess = () => {
    setIsPaymentModalOpen(false);
    setRange(undefined);
    alert('¡Reserva confirmada! Te hemos enviado un email con los detalles.');
  };

  return (
    <div className="sticky top-24 p-6 border rounded-xl shadow-lg bg-white text-black">
      <h2 className="text-2xl font-bold mb-4">
        ${pricePerNight} <span className="text-base font-normal">/ noche</span>
      </h2>
      
      {hoveredBlockedDate && (
        <div className="absolute bg-gray-800 text-white p-2 rounded text-sm z-50 transform -translate-y-full">
          {hoveredBlockedDate}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
        </div>
      )}
      
      <DayPicker
        mode="range"
        selected={range}
        onSelect={handleSelect}
        footer={footer}
        disabled={!isBookable || disabledDays}
        locale={es}
        numberOfMonths={1}
        className="w-full relative"
        classNames={{
          table: 'w-full border-collapse',
          caption_label: 'font-bold',
          head_cell: 'font-semibold',
          day_disabled: 'text-gray-300 opacity-70',
          day_range_middle: 'bg-coral-500 text-white',
          day_range_start: 'bg-coral-500 text-white',
          day_range_end: 'bg-coral-500 text-white',
        }}
        modifiers={{
          reserved: reservedDays,
          blocked: blockedDays
        }}
        modifiersClassNames={{
          reserved: 'bg-blue-500 text-white',
          blocked: 'bg-red-500 text-white'
        }}
      />
      
      <button 
        className="w-full bg-coral-500 text-white font-bold py-3 rounded-lg hover:bg-coral-600 transition-colors mt-4 disabled:bg-gray-400 disabled:cursor-not-allowed"
        disabled={!isBookable || !range?.from || !range?.to || !isStayValid}
        onClick={handleReserveClick}
      >
        Reservar
      </button>

      {!isBookable && (
        <p className="text-center text-red-500 font-semibold mt-4">Las reservas no están disponibles para este alojamiento.</p>
      )}

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
        totalAmount={totalPrice}
        reservationDetails={{
          checkIn: range?.from || new Date(),
          checkOut: range?.to || new Date(),
          nights: nights
        }}
        accommodationId={accommodationId} // Pasa la prop aquí
      />
    </div>
  );
};

export default ReservationCalendar;
