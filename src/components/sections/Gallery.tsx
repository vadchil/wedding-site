import { useState } from 'react';
import { GALLERY_IMAGES } from '../../data/gallery';
import { FaTimes } from 'react-icons/fa';

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [filter, setFilter] = useState('all');

  const filteredImages =
    filter === 'all'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === filter);

  return (
    <section id="gallery" className="py-20 md:py-28 px-4 bg-gradient-to-br from-light to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans font-semibold text-lg tracking-widest mb-2">
            GALERI
          </p>
          <h2 className="font-elegant text-4xl md:text-5xl text-accent mb-4">
            Momen Indah Kami
          </h2>
          <p className="text-gray-600 font-sans max-w-2xl mx-auto">
            Koleksi foto-foto cantik dari perjalanan cinta kami
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['all', 'engagement', 'prewedding', 'lovestory'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`font-sans font-semibold px-6 py-2 rounded-full transition-all duration-300 ${
                filter === category
                  ? 'bg-primary text-white'
                  : 'bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {category === 'all' && 'Semua'}
              {category === 'engagement' && 'Engagement'}
              {category === 'prewedding' && 'Prewedding'}
              {category === 'lovestory' && 'Love Story'}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl h-64 md:h-80"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans font-semibold">
                  Lihat
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-2xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-200 transition-colors"
            >
              <FaTimes className="text-black text-xl" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
