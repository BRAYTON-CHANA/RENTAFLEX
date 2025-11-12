'use client';

import { useState, useEffect } from 'react';
import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';
import { useHandleSubmit } from '@/hooks/accommodation/useHandleSubmit';

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  submissionState: {
    connectingToDB: boolean;
    dbConnectionSuccess: boolean;
    uploading: boolean;
    uploadSuccess: boolean;
    error: string | null;
  };
}

export default function SubmissionModal({
  isOpen,
  onClose,
  submissionState,
}: SubmissionModalProps) {
  const [step, setStep] = useState(1);
  const [showModal, setShowModal] = useState(false);
  
  const {
    coverImage,
    isEditing,
  } = useAccommodationForm();

  const { handleFinalSubmit } = useHandleSubmit();

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setShowModal(true);
    } else {
      setShowModal(false);
    }
  }, [isOpen]);

  // DEBUG: Agregar console.log para verificar props
  useEffect(() => {
    console.log('Modal Debug:', {
      isOpen,
      showModal,
      coverImage,
      isEditing,
      submissionState
    });
  }, [isOpen, showModal, coverImage, isEditing, submissionState]);

  // Mover la validación de coverImage DENTRO del modal, no fuera
  const hasValidationError = !coverImage && !isEditing;

  if (!showModal) return null;

  // Mostrar error de validación como parte del modal, no reemplazándolo
  if (hasValidationError) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error de Validación</h2>
          <p className="text-lg text-gray-700 mb-6">Debe tener una imagen de portada.</p>
          <button 
            onClick={() => {
              setShowModal(false);
              onClose();
            }} 
            className="btn bg-red-500 hover:bg-red-600 text-white border-none w-full"
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  const isSubmitting = submissionState.uploading;

  const renderSubmissionProgress = () => {
    const { uploadSuccess, error } = submissionState;

    if (error) {
      return (
        <div className="text-red-600 text-center p-4 border border-red-300 rounded-lg bg-red-50">
          <h3 className="text-xl font-bold mb-3">Submission Failed</h3>
          <p className="font-semibold">Reason:</p>
          <p className="mt-1 text-base">{error}</p>
        </div>
      );
    }

    if (uploadSuccess) {
      return (
        <div className="text-green-600 text-center">
          <p className="text-2xl font-bold">🎉 Submission Successful! 🎉</p>
          <p className="mt-2">Your accommodation has been submitted and is now live.</p>
        </div>
      );
    }

    return (
      <div className="space-y-4 text-black">
        <div className="flex items-center justify-center p-3 bg-gray-50 rounded-lg">
          <p className="animate-pulse font-semibold text-lg">Uploading and processing... Please wait.</p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
          <div className="bg-blue-600 h-2.5 rounded-full w-full animate-pulse"></div>
        </div>
      </div>
    );
  };

  const handleConfirmSubmit = () => {
    handleFinalSubmit();
    setStep(2);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 max-w-md w-full flex flex-col text-center">
        <h2 className="text-2xl font-bold mb-5 text-gray-800">
          {step === 1 ? (isEditing ? '¿Editar este alojamiento?' : '¿Crear este alojamiento?') : 'Submission Progress'}
        </h2>
        
        <div className="overflow-y-auto flex-grow p-1">
          {step === 2 && renderSubmissionProgress()}
        </div>

        <div className="flex justify-center gap-4 mt-6 pt-5 border-t border-gray-200">
          {step === 1 && (
            <>
              <button 
                onClick={() => {
                  setShowModal(false);
                  onClose();
                }} 
                className="btn text-black btn-ghost" 
                disabled={isSubmitting}
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="btn bg-orange-500 hover:bg-orange-600 text-white border-none"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Confirmando...' : 'Confirmar'}
              </button>
            </>
          )}

          {(step === 2 && (submissionState.uploadSuccess || submissionState.error)) && (
            <button 
              onClick={() => {
                setShowModal(false);
                onClose();
              }} 
              className="btn bg-orange-500 hover:bg-orange-600 text-white border-none"
            >
              Cerrar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}