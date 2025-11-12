'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  AlojamientoUpload,
  ReglaDisponibilidadUpload,
  FechaBloqueadaUpload,
  Alojamiento,
  Imagen,
  ReglaDisponibilidad,
  FechaBloqueada,
} from '@/lib/db-types';

const initialAlojamientoState: AlojamientoUpload = {
  id_host: 0,
  titulo: '',
  descripcion: '',
  precio_por_noche: 0,
  ciudad: '',
  pais: '',
  estado: 'pendiente',
  aprobado_por_empleado_id: null,
  fecha_aprobacion: null,
  fecha_creacion: new Date().toISOString(),
  tipo_alojamiento: '',
  amenidades: [],
  huespedes_maximo: 2,
  num_dormitorios: 1,
  num_camas: 1,
  num_baños: 1,
  latitud: null,
  longitud: null,
  estancia_minima_dias: 1,
  estancia_maxima_dias: 365,
  comision_plataforma_porcentaje: 0.1,
  contador_vistas: 0,
  calificacion_media: 0,
};

const initialAvailabilityRules: ReglaDisponibilidadUpload[] = Array.from({ length: 7 }, (_, i) => ({
  id_alojamiento: 0,
  dia_semana: i,
  disponible: true,
  precio_especial: null,
}));

// --- INTERFACES ---

interface AccommodationDetails extends Alojamiento {
  imagenes: Imagen[];
  reglas_disponibilidad: ReglaDisponibilidad[];
  fechas_bloqueadas: FechaBloqueada[];
  host_nombre: string;
  host_apellido: string;
}

interface AccommodationFormState {
  alojamiento: AlojamientoUpload;
  availabilityRules: ReglaDisponibilidadUpload[];
  blockedDates: FechaBloqueadaUpload[];
  coverImage: File | null;
  galleryImages: File[];
  newAmenity: string;
  newBlockedDate: string;
  newBlockedReason: string;
  isEditing: boolean;
  accommodationId: number | null;
}

interface AccommodationFormActions {
  setAlojamientoField: (field: keyof AlojamientoUpload, value: any) => void;
  setAvailabilityRules: (rules: ReglaDisponibilidadUpload[]) => void;
  setBlockedDates: (dates: FechaBloqueadaUpload[]) => void;
  setCoverImage: (file: File | null) => void;
  setGalleryImages: (files: File[]) => void;
  setNewAmenity: (amenity: string) => void;
  setNewBlockedDate: (date: string) => void;
  setNewBlockedReason: (reason: string) => void;
  handleAddAmenity: () => void;
  handleRemoveAmenity: (index: number) => void;
  handleAvailabilityRuleChange: (index: number, field: keyof ReglaDisponibilidadUpload, value: any) => void;
  handleAddBlockedDate: () => void;
  handleRemoveBlockedDate: (index: number) => void;
  loadInitialData: (data: AccommodationDetails) => void;
  resetForm: () => void;
}

type AccommodationFormContextType = AccommodationFormState & AccommodationFormActions;

// --- CONTEXT & PROVIDER ---

export const AccommodationFormContext = createContext<AccommodationFormContextType | undefined>(undefined);

const fullInitialState: AccommodationFormState = {
    alojamiento: initialAlojamientoState,
    availabilityRules: initialAvailabilityRules,
    blockedDates: [],
    coverImage: null,
    galleryImages: [],
    newAmenity: '',
    newBlockedDate: '',
    newBlockedReason: '',
    isEditing: false,
    accommodationId: null,
};

export const AccommodationFormProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AccommodationFormState>(fullInitialState);

  const { user } = useAuth();

  const setAlojamientoField = useCallback((field: keyof AlojamientoUpload, value: any) => {
    if (field === 'estado' && state.isEditing && user?.isEmployee) {
      if (value === 'aprobado') {
        setState(prev => ({
          ...prev,
          alojamiento: {
            ...prev.alojamiento,
            estado: 'aprobado',
            aprobado_por_empleado_id: parseInt(user.id_employee!, 10),
            fecha_aprobacion: new Date().toISOString(),
          }
        }));
      } else {
        setState(prev => ({
          ...prev,
          alojamiento: {
            ...prev.alojamiento,
            estado: value,
            aprobado_por_empleado_id: null,
            fecha_aprobacion: null,
          }
        }));
      }
    } else {
      setState(prev => ({ ...prev, alojamiento: { ...prev.alojamiento, [field]: value } }));
    }
  }, [user, state.isEditing]);


  useEffect(() => {
    if (user && state.isEditing && !user.isEmployee) {
      setState(prev => ({
        ...prev,
        alojamiento: {
          ...prev.alojamiento,
          estado: 'pendiente',
          aprobado_por_empleado_id: null,
          fecha_aprobacion: null,
        },
      }));
    }
  }, [user, state.isEditing]);




  useEffect(() => {
    // This effect should only run for NEW forms, not when editing.
    if (user && !state.isEditing) {
      // Set host ID from logged-in user
      const userId = parseInt(user.id, 10);
      if (!isNaN(userId) && state.alojamiento.id_host !== userId) {
        // Use the callback version of setState to avoid stale state in useEffect
        setState(prev => ({ ...prev, alojamiento: { ...prev.alojamiento, id_host: userId }}));
      }

      // Auto-approve if the user is an employee creating a new accommodation
      if (user.isEmployee && user.id_employee) {
        setState(prev => ({
          ...prev,
          alojamiento: {
            ...prev.alojamiento,
            estado: 'aprobado',
            aprobado_por_empleado_id: parseInt(user.id_employee!, 10),
            fecha_aprobacion: new Date().toISOString(),
          },
        }));
      } else {
        // Ensure it's set to pending for regular users
        setState(prev => ({
          ...prev,
          alojamiento: {
            ...prev.alojamiento,
            estado: 'pendiente',
            aprobado_por_empleado_id: null,
            fecha_aprobacion: null,
          },
        }));
      }
    }
  }, [user, state.isEditing]); // Simplified dependency array


  const setAvailabilityRules = useCallback((rules: ReglaDisponibilidadUpload[]) => {
    setState(prev => ({ ...prev, availabilityRules: rules }));
  }, []);

  const setBlockedDates = useCallback((dates: FechaBloqueadaUpload[]) => {
    setState(prev => ({ ...prev, blockedDates: dates }));
  }, []);

  const setCoverImage = useCallback((file: File | null) => setState(prev => ({ ...prev, coverImage: file })), []);
  const setGalleryImages = useCallback((files: File[]) => setState(prev => ({ ...prev, galleryImages: files })), []);
  const setNewAmenity = useCallback((amenity: string) => setState(prev => ({ ...prev, newAmenity: amenity })), []);
  const setNewBlockedDate = useCallback((date: string) => setState(prev => ({ ...prev, newBlockedDate: date })), []);
  const setNewBlockedReason = useCallback((reason: string) => setState(prev => ({ ...prev, newBlockedReason: reason })), []);

  const handleAddAmenity = useCallback(() => {
    setState(prev => {
      if (prev.newAmenity && !prev.alojamiento.amenidades?.includes(prev.newAmenity)) {
        const updatedAmenities = [...(prev.alojamiento.amenidades || []), prev.newAmenity];
        return { ...prev, alojamiento: { ...prev.alojamiento, amenidades: updatedAmenities }, newAmenity: '' };
      }
      return prev;
    });
  }, []);

  const handleRemoveAmenity = useCallback((index: number) => {
    setState(prev => {
      const updatedAmenities = prev.alojamiento.amenidades?.filter((_, i) => i !== index) || [];
      return { ...prev, alojamiento: { ...prev.alojamiento, amenidades: updatedAmenities } };
    });
  }, []);

  const handleAvailabilityRuleChange = useCallback((index: number, field: keyof ReglaDisponibilidadUpload, value: any) => {
    setState(prev => {
      const updatedRules = prev.availabilityRules.map((rule, i) => (i === index ? { ...rule, [field]: value } : rule));
      return { ...prev, availabilityRules: updatedRules };
    });
  }, []);

  const handleAddBlockedDate = useCallback(() => {
    setState(prev => {
      if (prev.newBlockedDate) {
        if (prev.blockedDates.some(date => date.fecha === prev.newBlockedDate)) {
          alert('This date is already blocked.');
          return prev;
        }
        const newBlocked: FechaBloqueadaUpload = {
          id_alojamiento: prev.accommodationId || 0,
          fecha: prev.newBlockedDate,
          motivo: prev.newBlockedReason || null,
        };
        return { ...prev, blockedDates: [...prev.blockedDates, newBlocked], newBlockedDate: '', newBlockedReason: '' };
      }
      return prev;
    });
  }, []);

  const handleRemoveBlockedDate = useCallback((index: number) => {
    setState(prev => ({ ...prev, blockedDates: prev.blockedDates.filter((_, i) => i !== index) }));
  }, []);

  const resetForm = useCallback(() => {
    const userId = state.alojamiento.id_host;
    setState({
        ...fullInitialState,
        alojamiento: {
            ...initialAlojamientoState,
            id_host: user ? parseInt(user.id, 10) : 0,
        }
    });
  }, [user, state.alojamiento.id_host]);

  const loadInitialData = useCallback(async (data: AccommodationDetails) => {
    const alojamientoForUpload: AlojamientoUpload = {
        id_host: data.id_host,
        titulo: data.titulo,
        descripcion: data.descripcion,
        precio_por_noche: data.precio_por_noche,
        ciudad: data.ciudad,
        pais: data.pais,
        estado: data.estado,
        aprobado_por_empleado_id: data.aprobado_por_empleado_id,
        fecha_aprobacion: data.fecha_aprobacion ? new Date(data.fecha_aprobacion).toISOString() : null,
        fecha_creacion: new Date(data.fecha_creacion).toISOString(),
        tipo_alojamiento: data.tipo_alojamiento,
        amenidades: data.amenidades || [],
        huespedes_maximo: data.huespedes_maximo,
        num_dormitorios: data.num_dormitorios,
        num_camas: data.num_camas,
        num_baños: data.num_baños,
        latitud: data.latitud,
        longitud: data.longitud,
        estancia_minima_dias: data.estancia_minima_dias,
        estancia_maxima_dias: data.estancia_maxima_dias,
        comision_plataforma_porcentaje: data.comision_plataforma_porcentaje,
        contador_vistas: data.contador_vistas,
        calificacion_media: data.calificacion_media,
    };

    const availabilityRulesForUpload: ReglaDisponibilidadUpload[] = data.reglas_disponibilidad.map(rule => ({
        id_alojamiento: rule.id_alojamiento,
        dia_semana: rule.dia_semana,
        disponible: rule.disponible,
        precio_especial: rule.precio_especial,
    }));

    const blockedDatesForUpload: FechaBloqueadaUpload[] = data.fechas_bloqueadas.map(date => ({
        id_alojamiento: date.id_alojamiento,
        fecha: new Date(date.fecha).toISOString().split('T')[0],
        motivo: date.motivo,
    }));

    const urlToFile = async (url: string, publicId: string): Promise<File> => {
        const response = await fetch(url);
        const blob = await response.blob();
        return new File([blob], publicId, { type: blob.type });
    };

    let coverImageFile: File | null = null;
    let galleryImageFiles: File[] = [];

    const principalImage = data.imagenes.find(img => img.es_principal);
    const otherImages = data.imagenes.filter(img => !img.es_principal);

    if (principalImage) {
        try {
            coverImageFile = await urlToFile(principalImage.url, principalImage.public_id);
        } catch (error) {
            console.error(`Failed to load cover image from ${principalImage.url}:`, error);
        }
    }

    if (otherImages.length > 0) {
        try {
            const settledPromises = await Promise.allSettled(
                otherImages.map(image => urlToFile(image.url, image.public_id))
            );
            galleryImageFiles = settledPromises
                .filter(result => {
                    if (result.status === 'rejected') {
                        console.error('Failed to load a gallery image:', result.reason);
                    }
                    return result.status === 'fulfilled';
                })
                .map(result => (result as PromiseFulfilledResult<File>).value);
        } catch (error) {
            console.error("Error loading gallery images:", error);
        }
    }

    setState(prevState => ({
      ...prevState,
      alojamiento: alojamientoForUpload,
      availabilityRules: availabilityRulesForUpload,
      blockedDates: blockedDatesForUpload,
      coverImage: coverImageFile,
      galleryImages: galleryImageFiles,
      isEditing: true,
      accommodationId: data.id_alojamiento,
    }));
  }, []);

  const value = {
    ...state,
    setAlojamientoField,
    setAvailabilityRules,
    setBlockedDates,
    setCoverImage,
    setGalleryImages,
    setNewAmenity,
    setNewBlockedDate,
    setNewBlockedReason,
    handleAddAmenity,
    handleRemoveAmenity,
    handleAvailabilityRuleChange,
    handleAddBlockedDate,
    handleRemoveBlockedDate,
    loadInitialData,
    resetForm,
  };

  return <AccommodationFormContext.Provider value={value}>{children}</AccommodationFormContext.Provider>;
};

export function useAccommodationForm() {
  const context = useContext(AccommodationFormContext);
  if (context === undefined) {
    throw new Error('useAccommodationForm must be used within an AccommodationFormProvider');
  }
  return context;
}
