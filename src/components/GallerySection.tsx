import React, { useState } from 'react';
import { 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Award,
  Camera
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_IMAGES } from '../data/restaurantData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | 'interior' | 'atmosphere' | 'food' | 'exterior'>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredImages = GALLERY_IMAGES.filter((img) => 
    activeCategory === 'all' ? true : img.category === activeCategory
  );

  const handlePrev = () => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  return (
    <section id="gallery" className="py-20 bg-charcoal-950 relative border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
            <Camera className="w-4 h-4 text-copper-400" />
            <span>{language === 'te' ? 'ప్రత్యక్ష ఫోటో గ్యాలరీ' : 'Visual Ambiance'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-cream-50 leading-tight mb-3">
            {t('galleryTitle')}
          </h2>

          <p className="text-sm sm:text-base text-cream-300 max-w-xl mx-auto">
            {t('gallerySubtitle')}
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-4 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-gold-500 text-charcoal-950 shadow-gold-glow'
                : 'bg-charcoal-850 text-cream-300 hover:text-gold-400 border border-charcoal-750'
            }`}
          >
            {t('allPhotos')}
          </button>
          <button
            onClick={() => setActiveCategory('interior')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'interior'
                ? 'bg-gold-500 text-charcoal-950 shadow-gold-glow'
                : 'bg-charcoal-850 text-cream-300 hover:text-gold-400 border border-charcoal-750'
            }`}
          >
            {t('catInterior')}
          </button>
          <button
            onClick={() => setActiveCategory('atmosphere')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'atmosphere'
                ? 'bg-gold-500 text-charcoal-950 shadow-gold-glow'
                : 'bg-charcoal-850 text-cream-300 hover:text-gold-400 border border-charcoal-750'
            }`}
          >
            {t('catAtmosphere')}
          </button>
          <button
            onClick={() => setActiveCategory('food')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'food'
                ? 'bg-gold-500 text-charcoal-950 shadow-gold-glow'
                : 'bg-charcoal-850 text-cream-300 hover:text-gold-400 border border-charcoal-750'
            }`}
          >
            {t('catFood')}
          </button>
          <button
            onClick={() => setActiveCategory('exterior')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'exterior'
                ? 'bg-gold-500 text-charcoal-950 shadow-gold-glow'
                : 'bg-charcoal-850 text-cream-300 hover:text-gold-400 border border-charcoal-750'
            }`}
          >
            {t('catExterior')}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="relative group rounded-2xl overflow-hidden cursor-pointer bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 transition-all duration-300 shadow-md hover:-translate-y-1"
            >
              <div className="h-72 w-full overflow-hidden">
                <img
                  src={image.imageUrl}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Real Asset Badge */}
              {image.isRealAsset && (
                <div className="absolute top-3 left-3 bg-charcoal-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-gold-500/50 flex items-center space-x-1.5 shadow-md">
                  <Award className="w-3.5 h-3.5 text-gold-400" />
                  <span className="text-[11px] font-bold text-cream-100">
                    {t('realPhotoBadge')}
                  </span>
                </div>
              )}

              {/* Zoom Icon */}
              <div className="absolute top-3 right-3 p-2 rounded-full bg-charcoal-950/80 text-cream-200 group-hover:text-gold-400 group-hover:scale-110 transition-all">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <p className="font-telugu text-gold-400 text-xs font-semibold mb-0.5">
                  {image.teluguTitle}
                </p>
                <h4 className="text-base font-bold text-cream-50 group-hover:text-gold-300 transition-colors">
                  {image.title}
                </h4>
                <p className="text-xs text-cream-300 mt-1 line-clamp-2">
                  {language === 'te' ? image.teluguDescription : image.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-5xl w-full bg-charcoal-900 border border-gold-500/30 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-charcoal-950/80 text-cream-200 hover:text-gold-400 transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-charcoal-950/80 text-cream-200 hover:text-gold-400 transition-colors"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-charcoal-950/80 text-cream-200 hover:text-gold-400 transition-colors"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Preview */}
            <div className="relative max-h-[70vh] flex items-center justify-center bg-charcoal-950">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Lightbox Information Bar */}
            <div className="p-6 bg-charcoal-900 border-t border-charcoal-800 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <p className="font-telugu text-gold-400 text-sm font-bold">
                    {selectedImage.teluguTitle}
                  </p>
                  <h3 className="text-xl font-display font-bold text-cream-50">
                    {selectedImage.title}
                  </h3>
                </div>

                {selectedImage.isRealAsset && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center space-x-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{t('realPhotoBadge')}</span>
                  </span>
                )}
              </div>

              <p className="text-sm text-cream-300">
                {language === 'te' ? selectedImage.teluguDescription : selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
