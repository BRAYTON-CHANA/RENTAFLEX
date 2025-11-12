'use client';

import React from 'react';
import { Imagen } from '@/lib/db-types';

interface ImageGalleryProps {
  images: Imagen[];
  mainImage: Imagen | null;
  setMainImage: (image: Imagen) => void;
  title: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, mainImage, setMainImage, title }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <div className="col-span-1">
        {mainImage && (
          <img src={mainImage.url} alt="Main view" className="w-full h-full object-cover rounded-lg shadow-lg"/>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {images.filter(img => img.id_imagen !== mainImage?.id_imagen).slice(0, 4).map(image => (
          <img 
            key={image.id_imagen} 
            src={image.url} 
            alt={`View of ${title}`}
            onClick={() => setMainImage(image)}
            className="w-full h-40 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity" 
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
