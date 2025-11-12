'use client';

import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';

const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default function AvailabilityRulesAndBlockedDates() {
  const {
    alojamiento,
    availabilityRules,
    handleAvailabilityRuleChange,
    blockedDates,
    newBlockedDate,
    setNewBlockedDate,
    newBlockedReason,
    setNewBlockedReason,
    handleAddBlockedDate,
    handleRemoveBlockedDate
  } = useAccommodationForm();

  const basePrice = alojamiento.precio_por_noche;

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 mb-8">
      <h2 className="text-2xl font-bold text-black mb-2">Reglas de Disponibilidad</h2>
      <p className="text-black mb-6">Establece la disponibilidad y los precios estándar para cada día de la semana. Los días no disponibles no se pueden reservar.</p>
      
      <div className="space-y-3">
        {availabilityRules.map((rule, index) => (
          <div 
            key={index} 
            className={`grid grid-cols-3 md:grid-cols-4 gap-4 items-center p-4 rounded-lg transition-colors duration-200 ${rule.disponible ? 'bg-green-50' : 'bg-gray-100'}`}>
            
            <span className="font-bold text-black col-span-3 md:col-span-1">{daysOfWeek[rule.dia_semana]}</span>
            
            <div className="form-control flex-row items-center justify-start gap-4">
              <label className="cursor-pointer label">
                <span className={`label-text font-semibold ${rule.disponible ? 'text-green-600' : 'text-gray-500'}`}>
                  {rule.disponible ? 'Disponible' : 'No Disponible'}
                </span>
              </label>
              <input
                type="checkbox"
                checked={rule.disponible}
                onChange={(e) => handleAvailabilityRuleChange(index, 'disponible', e.target.checked)}
                className="toggle toggle-success"
              />
            </div>

            <div className="form-control col-span-2 md:col-span-1">
              <input
                type="number"
                placeholder={`Precio (base: €${basePrice || 0})`}
                disabled={!rule.disponible}
                value={rule.precio_especial ?? ''} 
                onChange={(e) => handleAvailabilityRuleChange(index, 'precio_especial', e.target.value ? parseFloat(e.target.value) : undefined)}
                className="input input-bordered w-full shadow-sm disabled:bg-gray-200 disabled:cursor-not-allowed text-black"
                aria-label={`Precio especial para ${daysOfWeek[rule.dia_semana]}`}
              />
            </div>

             <div className="hidden md:flex items-center text-sm text-black">
              <span>{rule.precio_especial ? `€${rule.precio_especial}` : `(base: €${basePrice || 0})`}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-bold text-black mb-4">Fechas Bloqueadas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <input
            type="date"
            value={newBlockedDate}
            onChange={(e) => setNewBlockedDate(e.target.value)}
            className="input input-bordered w-full shadow-sm text-black"
          />
          <input
            type="text"
            placeholder="Motivo (opcional)"
            value={newBlockedReason}
            onChange={(e) => setNewBlockedReason(e.target.value)}
            className="input input-bordered w-full shadow-sm text-black"
          />
          <button type="button" onClick={handleAddBlockedDate} className="btn bg-orange-500 hover:bg-orange-600 text-white border-none">Bloquear Fecha</button>
        </div>
        <div className="mt-6 space-y-3">
          {blockedDates.map((date, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
              <div>
                <p className="font-semibold text-black">{date.fecha}</p>
                {date.motivo && <p className="text-sm text-gray-600">{date.motivo}</p>}
              </div>
              <button onClick={() => handleRemoveBlockedDate(index)} className="btn btn-xs btn-circle btn-outline btn-error">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
