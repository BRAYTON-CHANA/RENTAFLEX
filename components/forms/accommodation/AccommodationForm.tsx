'use client';

import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';
import { useHandleSubmit } from '@/hooks/accommodation/useHandleSubmit';
import { useAuth } from '@/context/AuthContext';

// Component Imports
import BasicInfo from '@/components/forms/accommodation/BasicInfo';
import Location from '@/components/forms/accommodation/Location';
import DetailedInfo from '@/components/forms/accommodation/DetailedInfo';
import AvailabilityRulesBlockedDates from '@/components/forms/accommodation/AvailabilityRules&BlockedDates';
import SubmissionModal from '@/components/modals/accommodation/SubmissionModal';

export default function AccommodationForm() {
  const { isEditing, alojamiento, setAlojamientoField } = useAccommodationForm();
  const { user } = useAuth();
  const {
    isModalOpen,
    submissionState,
    handleInitialSubmit,
    setIsModalOpen,
  } = useHandleSubmit();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aprobado':
        return 'bg-green-100 text-green-800';
      case 'rechazado':
        return 'bg-red-100 text-red-800';
      case 'archivado':
        return 'bg-gray-100 text-gray-800';
      case 'pendiente':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <>
      <section className="relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="pt-32 pb-12 md:pt-40 md:pb-20">
            <div className="max-w-4xl mx-auto pb-12">
              <div className="grid grid-cols-3 items-center">
                <div />
                <h2 className="text-3xl font-bold text-black text-center">
                  {isEditing ? 'Editar Alojamiento' : 'Añadir un Nuevo Alojamiento'}
                </h2>
                <div className="text-right">
                  {(isEditing && user?.isEmployee) && (
                    <div className="form-control inline-block">
                      <select
                        value={alojamiento.estado}
                        onChange={(e) => setAlojamientoField('estado', e.target.value)}
                        className={`select select-bordered shadow-sm ${getStatusColor(alojamiento.estado)}`}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="aprobado">Aprobado</option>
                        <option value="rechazado">Rechazado</option>
                        <option value="archivado">Archivado</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleInitialSubmit();
              }}
              className="max-w-7xl mx-auto"
            >
              <BasicInfo />
              <DetailedInfo />
              <Location />
              <AvailabilityRulesBlockedDates />

              <div className="flex flex-wrap -mx-3 mt-6">
                <div className="w-full px-3">
                  <button
                    type="submit"
                    className="btn text-white bg-coral-500 hover:bg-coral-600 w-full"
                  >
                    {isEditing ? 'Actualizar Alojamiento' : 'Enviar Alojamiento'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      <SubmissionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        submissionState={submissionState}
      />
    </>
  );
}
