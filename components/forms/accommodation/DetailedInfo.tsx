'use client';

import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';

export default function DetailedInfo() {
  const {
    alojamiento,
    setAlojamientoField,
    newAmenity,
    setNewAmenity,
    handleAddAmenity,
    handleRemoveAmenity,
  } = useAccommodationForm();

  const { amenidades, huespedes_maximo, num_dormitorios, num_camas, num_baños } = alojamiento;

  const handleAmenityInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddAmenity();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 mb-8">
      <h2 className="text-2xl font-bold text-black mb-6">Información Detallada</h2>
      
      <style jsx>{`
        .placeholder-black::placeholder {
          color: black;
        }
        .text-black {
          color: black;
        }
      `}</style>

      <div className="grid grid-cols-1 gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black">Política de Estancia</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Estancia Mínima</span></label>
                <input
                  type="number"
                  min="1"
                  value={alojamiento.estancia_minima_dias || ''}
                  onChange={(e) => setAlojamientoField('estancia_minima_dias', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                  className="input input-bordered w-full shadow-sm text-black placeholder-black"
                  placeholder="Noches"
                />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Estancia Máxima</span></label>
                <input
                  type="number"
                  min={alojamiento.estancia_minima_dias || 1}
                  value={alojamiento.estancia_maxima_dias || ''}
                  onChange={(e) => setAlojamientoField('estancia_maxima_dias', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                  className="input input-bordered w-full shadow-sm text-black placeholder-black"
                  placeholder="Noches"
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-black">Capacidad</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Huéspedes</span></label>
                <input
                  type="number"
                  min="1"
                  value={huespedes_maximo || ''}
                  onChange={(e) => setAlojamientoField('huespedes_maximo', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                  className="input input-bordered w-full shadow-sm text-black placeholder-black"
                  placeholder="Máx."
                />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Dormitorios</span></label>
                <input
                  type="number"
                  min="0"
                  value={num_dormitorios || ''}
                  onChange={(e) => setAlojamientoField('num_dormitorios', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                  className="input input-bordered w-full shadow-sm text-black placeholder-black"
                  placeholder="Nº"
                />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Camas</span></label>
                <input
                  type="number"
                  min="1"
                  value={num_camas || ''}
                  onChange={(e) => setAlojamientoField('num_camas', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                  className="input input-bordered w-full shadow-sm text-black placeholder-black"
                  placeholder="Nº"
                />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold text-black">Baños</span></label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={num_baños || ''}
                  onChange={(e) => setAlojamientoField('num_baños', e.target.value ? parseFloat(e.target.value) : undefined)}
                  className="input input-bordered w-full shadow-sm text-black placeholder-black"
                  placeholder="Nº"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
  <h3 className="text-lg font-semibold text-black">Precios</h3>
  <div className="flex flex-col space-y-1">
    <label htmlFor="price-per-night" className="font-semibold text-black">
      Precio por Noche (S/.)
    </label>
    <input
      id="price-per-night"
      type="number"
      step="0.01"
      min="0"
      value={alojamiento.precio_por_noche || ''}
      onChange={(e) =>
        setAlojamientoField(
          'precio_por_noche',
          e.target.value ? parseFloat(e.target.value) : undefined
        )
      }
      placeholder="Ej: 99.99"
      className="input input-bordered w-full max-w-xs shadow-sm text-black placeholder-black"
      required
    />
  </div>
</div>


        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-black">Comodidades</h3>
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold text-black">Añadir una comodidad</span>
            </label>
            <div className="flex items-center gap-2 max-w-md">
              <input
                type="text"
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
                onKeyDown={handleAmenityInputKeyDown}
                placeholder="Ej: Wifi, Piscina... y presiona Enter"
                className="input input-bordered w-full shadow-sm text-black placeholder-black"
              />
              <button type="button" onClick={handleAddAmenity} className="btn bg-coral-500 text-white shadow-sm">Añadir</button>
            </div>
          </div>
          {amenidades && amenidades.length > 0 && (
            <div className="p-4 border rounded-lg bg-gray-50 mt-4">
              <p className="font-medium text-sm mb-3 text-black">Comodidades añadidas:</p>
              <div className="flex flex-wrap gap-3">
                {amenidades.map((amenity, index) => (
                  <div key={index} className="bg-coral-100 text-coral-800 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-2">
                    <span className="text-black">{amenity}</span>
                    <button 
                      onClick={() => handleRemoveAmenity(index)} 
                      className="text-coral-600 hover:text-coral-800 font-bold text-lg"
                      aria-label={`Remove ${amenity}`}
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
