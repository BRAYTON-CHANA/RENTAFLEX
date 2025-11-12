'use client';

import React from 'react';
import { ReglaDisponibilidad } from '@/lib/db-types';

interface AvailabilityDisplayProps {
  availabilityRules: ReglaDisponibilidad[];
}

const weekDays: { [key: number]: string } = {
  0: 'Domingo',
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
};

const AvailabilityDisplay: React.FC<AvailabilityDisplayProps> = ({ availabilityRules }) => {
  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  
  const availabilityMap = new Map<number, boolean>();
  availabilityRules.forEach(rule => {
    availabilityMap.set(rule.dia_semana, rule.disponible);
  });

  const specialPriceRules = availabilityRules.filter(
    rule => rule.disponible && rule.precio_especial != null
  );

  return (
    <div>
      <h3 className="font-semibold">Disponibilidad</h3>
      <div className="flex space-x-2 mt-2">
        {daysOfWeek.map((day, index) => {
          const isAvailable = availabilityMap.get(index) ?? true;
          return (
            <div key={day} className="text-center">
              <p className={`w-8 h-8 flex items-center justify-center rounded-full ${isAvailable ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                {day}
              </p>
            </div>
          );
        })}
      </div>

      {specialPriceRules.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold text-lg text-gray-700">Precios Especiales</h4>
            <ul className="list-disc list-inside mt-2 text-gray-600">
              {specialPriceRules.map(rule => (
                <li key={rule.dia_semana} className="mb-1">
                  <span className="font-medium">{weekDays[rule.dia_semana]}:</span>
                  <span className="ml-2 text-blue-600 font-semibold">
                    ${Number(rule.precio_especial as number).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
    </div>
  );
};

export default AvailabilityDisplay;
