'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';
import { useGetInfoHost } from '@/hooks/notifications/useGetInfoHost';
import { useNotification } from '@/hooks/notifications/useNotification';

export const useHandleSubmit = () => {
  const { user } = useAuth();
  const router = useRouter();
  const formData = useAccommodationForm();
  const { getInfo: getInfoHost } = useGetInfoHost();
  const { sendEmail } = useNotification();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [submissionState, setSubmissionState] = useState({
    connectingToDB: false,
    dbConnectionSuccess: false,
    uploading: false,
    uploadSuccess: false,
    error: null as string | null,
  });

  const validateForm = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    const { alojamiento, coverImage } = formData;

    if (!alojamiento.titulo?.trim()) errors.push('Title is required');
    if (!alojamiento.descripcion?.trim()) errors.push('Description is required');
    if (!alojamiento.precio_por_noche || alojamiento.precio_por_noche <= 0) errors.push('Valid price per night is required');
    if (!alojamiento.ciudad?.trim()) errors.push('City is required');
    if (!alojamiento.tipo_alojamiento?.trim()) errors.push('Accommodation type is required');
    if (!alojamiento.huespedes_maximo || alojamiento.huespedes_maximo <= 0) errors.push('Maximum number of guests is required');
    if (!alojamiento.num_dormitorios && alojamiento.num_dormitorios !== 0) errors.push('Number of bedrooms is required');
    if (!alojamiento.num_camas || alojamiento.num_camas <= 0) errors.push('Number of beds is required');
    if (!alojamiento.num_baños || alojamiento.num_baños <= 0) errors.push('Number of bathrooms is required');
    if (!alojamiento.latitud || !alojamiento.longitud) errors.push('Location coordinates are required');
    if (!alojamiento.estancia_minima_dias || alojamiento.estancia_minima_dias <= 0) errors.push('Minimum stay days is required');
    if (!alojamiento.estancia_maxima_dias || alojamiento.estancia_maxima_dias <= 0) errors.push('Maximum stay days is required');
    if (alojamiento.estancia_minima_dias > alojamiento.estancia_maxima_dias) errors.push('Minimum stay cannot be greater than maximum stay');

    if (!formData.availabilityRules || formData.availabilityRules.length === 0) {
      errors.push('At least one availability rule is required');
    }

    if (!coverImage) {
      errors.push('Cover image is required');
    }

    return { isValid: errors.length === 0, errors };
  };

  const handleInitialSubmit = () => {
    const validation = validateForm();
    
    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      setIsModalOpen(true);
      return;
    }

    setValidationErrors([]);
    setIsModalOpen(true);
  };

  const handleFinalSubmit = async () => {
    const validation = validateForm();
    if (!validation.isValid) {
      setSubmissionState(prev => ({ 
        ...prev, 
        error: `Please fix validation errors: ${validation.errors.join(', ')}` 
      }));
      return;
    }

    if (!user) {
      setSubmissionState(prev => ({ ...prev, error: 'User not authenticated' }));
      return;
    }

    const isEditing = formData.isEditing;
    const accommodationId = formData.accommodationId;

    if (isEditing && !accommodationId) {
      setSubmissionState(prev => ({ ...prev, error: 'No accommodation ID provided for editing.' }));
      return;
    }

    setSubmissionState({ 
      connectingToDB: true, 
      dbConnectionSuccess: false, 
      uploading: false, 
      uploadSuccess: false, 
      error: null 
    });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmissionState(prev => ({ 
      ...prev, 
      connectingToDB: false, 
      dbConnectionSuccess: true, 
      uploading: true 
    }));

    const form = new FormData();
    const allImages = [formData.coverImage, ...formData.galleryImages].filter(img => img !== null) as File[];
    
    allImages.forEach((image) => {
      form.append('images', image);
    });

    form.append('principalImageIndex', '0');

    const accommodationData = {
      alojamiento: formData.alojamiento,
      availabilityRules: formData.availabilityRules,
      blockedDates: formData.blockedDates,
    };

    form.append('data', JSON.stringify(accommodationData));

    try {
      const endpoint = isEditing 
        ? `/api/edit-accommodation/${accommodationId}`
        : '/api/add-accommodation';
      
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method: method,
        body: form,
      });

      const result = await response.json();

      if (response.ok) {
        setSubmissionState(prev => ({ 
          ...prev, 
          uploading: false, 
          uploadSuccess: true 
        }));

        try {
          const id_alojamiento_for_notification = isEditing ? accommodationId : result.id_alojamiento;
          const hostInfo = await getInfoHost(id_alojamiento_for_notification);

          if (hostInfo) {
              const subject = isEditing ? 'ALOJAMIENTO EDITADO EXITOSAMENTE' : 'ALOJAMIENTO CREADO EXITOSAMENTE';
              const message = `¡Hola ${hostInfo.nombre_completo_host}! Tu alojamiento "${formData.alojamiento.titulo}" ha sido ${isEditing ? 'editado' : 'creado'} exitosamente.`;

              await sendEmail({
                  to: hostInfo.email_host,
                  subject: subject,
                  message: message,
              });
          }
        } catch (notificationError) {
            console.error("Failed to send notification email:", notificationError);
        }
        
        setTimeout(() => {
          setIsModalOpen(false);
          if (isEditing && accommodationId) {
            router.push(`/view-accommodation?id=${accommodationId}`);
          } else if (!isEditing && result.id_alojamiento) {
            router.push(`/view-accommodation?id=${result.id_alojamiento}`);
          } else {
            router.push('/');
          }
        }, 2000);
      } else {
        setSubmissionState(prev => ({ 
          ...prev, 
          uploading: false, 
          error: result.message || `Failed to ${isEditing ? 'update' : 'create'} accommodation.` 
        }));
      }
    } catch (error: any) {
      console.error('Submission error:', error);
      setSubmissionState(prev => ({ 
        ...prev, 
        uploading: false, 
        error: 'An unexpected error occurred.' 
      }));
    }
  };

  return {
    isModalOpen, 
    submissionState,
    validationErrors,
    handleInitialSubmit, 
    handleFinalSubmit,
    setIsModalOpen
  };
};
