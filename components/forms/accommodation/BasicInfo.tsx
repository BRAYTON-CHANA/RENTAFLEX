'use client';

import { useAccommodationForm } from '@/hooks/accommodation/useAccommodationForm';
import { accommodationTypes } from '@/lib/constants';

const ImageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto h-12 w-12 text-gray-400">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto h-12 w-12 text-gray-400">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default function BasicInfo() {
  const {
    alojamiento,
    setAlojamientoField,
    coverImage,
    setCoverImage,
    galleryImages,
    setGalleryImages,
  } = useAccommodationForm();

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCoverImage(e.target.files[0]);
    }
  };

  const removeCoverImage = () => {
    setCoverImage(null);
  };

  const handleGalleryImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setGalleryImages([...galleryImages, ...newFiles]);
    }
  };

  const removeGalleryImage = (index: number) => {
    setGalleryImages(galleryImages.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 mb-8">
      <h2 className="text-2xl font-bold text-black mb-6">Información Básica</h2>

      <style jsx>{`
        .placeholder-black::placeholder {
          color: black;
        }
      `}</style>

      <div className="space-y-6">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold text-black">Título del Alojamiento</span>
          </label>
          <input
            type="text"
            value={alojamiento.titulo}
            onChange={(e) => setAlojamientoField('titulo', e.target.value)}
            placeholder="Ej: Acogedor apartamento en el centro de la ciudad"
            className="input text-black input-bordered w-full shadow-sm placeholder-black"
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold text-black">Tipo de Alojamiento</span>
          </label>
          <select
            value={alojamiento.tipo_alojamiento}
            onChange={(e) => setAlojamientoField('tipo_alojamiento', e.target.value)}
            className="select text-black select-bordered w-full shadow-sm placeholder-black"
            required
          >
            <option value="" disabled>Selecciona un tipo</option>
            {accommodationTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold text-black">Imagen de Portada</span>
          </label>
          <div className="w-full h-96 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative group overflow-hidden">
            <input
              type="file"
              accept="image/*"
              onChange={handleCoverImageChange}
              className="absolute text-black inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            {coverImage ? (
              <>
                <img src={URL.createObjectURL(coverImage)} alt="Vista previa de la portada" className="w-full h-full object-contain" />
                <button 
                  onClick={removeCoverImage} 
                  className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-label="Eliminar imagen de portada"
                >
                  &times;
                </button>
              </>
            ) : (
              <div className="text-center text-gray-500">
                <ImageIcon />
                <p className="mt-2">Arrastra o selecciona una imagen</p>
              </div>
            )}
          </div>
        </div>

        <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold text-black">Imágenes de la Galería</span>
            </label>
            <div className="p-4 border rounded-lg bg-gray-50">
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {galleryImages.map((file, index) => (
                        <div key={index} className="relative group aspect-square">
                        <img src={URL.createObjectURL(file)} alt={`Imagen de la galería ${index + 1}`} className="w-full h-full object-contain rounded-md shadow-md" />
                        <button 
                            onClick={() => removeGalleryImage(index)} 
                            className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            aria-label="Eliminar imagen"
                        >
                            &times;
                        </button>
                        </div>
                    ))}
                    <div className="w-full aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative">
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleGalleryImagesChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="text-center text-gray-500">
                            <PlusIcon />
                            <p className="mt-2 text-sm">Añadir imágenes</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold text-black">Descripción</span>
          </label>
          <textarea
            value={alojamiento.descripcion || ''}
            onChange={(e) => setAlojamientoField('descripcion', e.target.value)}
            placeholder="Describe las características únicas de tu alojamiento."
            className="textarea text-black textarea-bordered h-40 w-full shadow-sm placeholder-black"
            rows={5}
          ></textarea>
        </div>
      </div>
    </div>
  );
}
