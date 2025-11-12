'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useGetReviewsByAccomodation, ReviewWithUser } from '@/hooks/reviews/useGetReviewsByAccomodation';
import { useDeleteReview } from '@/hooks/reviews/useDeleteReview';
import { useEditReview } from '@/hooks/reviews/useEditReview';

interface ReviewsListProps {
  accommodationId: number;
}

const ReviewsList: React.FC<ReviewsListProps> = ({ accommodationId }) => {
  const { user } = useAuth();
  const { reviews: initialReviews, loading, error } = useGetReviewsByAccomodation(accommodationId);
  const { deleteReview, loading: deleting } = useDeleteReview();
  const { editReview, loading: editing } = useEditReview();

  const [reviews, setReviews] = useState<ReviewWithUser[]>([]);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [editingReviewId, setEditingReviewId] = useState<number | null>(null);
  const [editedData, setEditedData] = useState<{ calificacion: number; comentario: string | null; }>({ calificacion: 0, comentario: '' });

  useEffect(() => {
    if (initialReviews) {
      setReviews(initialReviews);
    }
  }, [initialReviews]);

  const userId = user?.id ? parseInt(user.id, 10) : null;

  const toggleMenu = (reviewId: number) => {
    setOpenMenuId(openMenuId === reviewId ? null : reviewId);
  };

  const handleDelete = async (reviewId: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta reseña?')) {
      const result = await deleteReview(reviewId);
      if (result && !result.error) {
        setReviews(reviews.filter(r => r.id_reseña !== reviewId));
      }
      setOpenMenuId(null);
    }
  };
  
  const handleEditClick = (review: ReviewWithUser) => {
    setEditingReviewId(review.id_reseña);
    setEditedData({ calificacion: review.calificacion, comentario: review.comentario });
    setOpenMenuId(null);
  };

  const handleUpdate = async (reviewId: number) => {
    const updatedReview = await editReview({
      id_reseña: reviewId,
      calificacion: editedData.calificacion,
      comentario: editedData.comentario,
    });

    if (updatedReview) {
      setReviews(reviews.map(r => r.id_reseña === reviewId ? { ...r, ...updatedReview } : r));
      setEditingReviewId(null);
    }
  };


  const renderStars = (currentRating: number, interactive = false, onClick = (rating: number) => {}) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i} 
            className={`w-5 h-5 ${interactive ? 'cursor-pointer' : ''} ${i < currentRating ? 'text-yellow-500' : 'text-gray-300'}`} 
            fill="currentColor" 
            viewBox="0 0 20 20"
            onClick={() => interactive && onClick(i + 1)}
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    );
  };

  if (loading) {
    return <p>Cargando reseñas...</p>;
  }

  if (error) {
    return <p>Error al cargar las reseñas: {error}</p>;
  }

  if (reviews.length === 0) {
    return <p>Todavía no hay reseñas para este alojamiento.</p>;
  }

  return (
    <div className="space-y-4">
      {reviews.map((review: ReviewWithUser) => (
        <div key={review.id_reseña} className="border-b border-gray-200 pb-4">
          {editingReviewId === review.id_reseña ? (
            <div>
              <div className="flex items-center mb-2">
                <span className="font-semibold text-gray-800 mr-2">Editando tu reseña:</span>
                {renderStars(editedData.calificacion, true, (rating) => setEditedData({ ...editedData, calificacion: rating }))}
              </div>
              <textarea
                value={editedData.comentario || ''}
                onChange={(e) => setEditedData({ ...editedData, comentario: e.target.value })}
                className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                rows={3}
                placeholder="Edita tu comentario..."
              />
              <div className="flex justify-end space-x-2 mt-2">
                <button
                  onClick={() => setEditingReviewId(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleUpdate(review.id_reseña)}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-400"
                  disabled={editing}
                >
                  {editing ? 'Actualizando...' : 'Actualizar'}
                </button>
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <p className="font-semibold text-gray-800 mr-2">{review.nombre_usuario}</p>
                  <div className="flex items-center">
                    {renderStars(review.calificacion)}
                    <span className="ml-2 text-sm text-gray-500">
                      {new Date(review.fecha_creacion).toLocaleDateString('es-ES', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
                
                {userId && review.id_huesped === userId && (
                  <div className="relative">
                    <button 
                      onClick={() => toggleMenu(review.id_reseña)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      disabled={deleting}
                    >
                      <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                    </button>
                    
                    {openMenuId === review.id_reseña && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                        <div className="py-1">
                          <button 
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                            onClick={() => handleEditClick(review)}
                          >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Editar
                          </button>
                          <button 
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                            onClick={() => handleDelete(review.id_reseña)}
                            disabled={deleting}
                          >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            {deleting ? 'Eliminando...' : 'Eliminar'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <p className="text-gray-600">{review.comentario}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewsList;
