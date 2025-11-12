'use client';

import { useContext } from 'react';
import { AccommodationFormContext } from '@/context/AccommodationFormContext';

/**
 * Custom hook to access the accommodation form state and actions.
 * Must be used within a child component of AccommodationFormProvider.
 *
 * @returns The context value, including form state and action handlers.
 * @throws {Error} If used outside of an AccommodationFormProvider.
 */
export const useAccommodationForm = () => {
  const context = useContext(AccommodationFormContext);

  if (context === undefined) {
    throw new Error('useAccommodationForm must be used within an AccommodationFormProvider');
  }

  return context;
};
