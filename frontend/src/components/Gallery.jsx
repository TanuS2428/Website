import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const IMAGE_BASE_URL = API_BASE_URL.replace('/api', '');

const defaultPhotos = [
  { _id: 'ph-1', url: '/uploads/my_birthday.jpg', caption: 'Selfie with Papa ❤️' },
  { _id: 'ph-3', url: '/uploads/father_birthday.jpg', caption: 'My Hero Papa 💪' },
  { _id: 'ph-4', url: '/uploads/college_admission.jpg', caption: 'Papa & Mummy 🌸' }
];

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/photos`);
        if (response.data && response.data.length > 0) {
          setPhotos(response.data);
        } else {
          setPhotos(defaultPhotos);
        }
      } catch (err) {
        console.error('Error fetching gallery photos, using seed presets', err);
        setPhotos(defaultPhotos);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  const openLightbox = (idx) => {
    setActiveIdx(idx);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActiveIdx(null);
    document.body.style.overflow = 'auto';
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeIdx === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx, photos]);

  return (
    <section id="gallery" className="py-24 px-6 relative max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.2em] text-[#F3A712] mb-2"
          style={{ fontFamily: 'var(--font-alt)' }}
        >
          Capture The Moments
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-bold text-white tracking-wide"
        >
          Our Photo Gallery
        </motion.h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#F3A712] to-[#E63946] mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <div className="text-center py-10">
          <div className="inline-block w-8 h-8 border-4 border-t-[#F3A712] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-[#94a3b8] mt-2">Loading gallery...</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((photo, idx) => {
            const imageUrl = photo.url.startsWith('/uploads')
              ? `${IMAGE_BASE_URL}${photo.url}`
              : photo.url;

            return (
              <motion.div
                key={photo._id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative break-inside-avoid rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(10,17,40,0.5)] cursor-pointer group shadow-md"
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={imageUrl}
                  alt={photo.caption || 'Father-daughter memory'}
                  className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,17,40,0.9)] via-[rgba(10,17,40,0.3)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white tracking-wide">
                      {photo.caption || 'Papa ❤️'}
                    </p>
                    <div className="w-8 h-8 rounded-full bg-[#F3A712] flex items-center justify-center text-[#0a1128]">
                      <ZoomIn size={16} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-[rgba(10,17,40,0.95)] flex flex-col items-center justify-center p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-[#F3A712] transition-colors p-2 z-[1000] border-none bg-transparent cursor-pointer"
            >
              <X size={32} />
            </button>

            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-[#F3A712] bg-[rgba(10,17,40,0.5)] border border-[rgba(255,255,255,0.1)] rounded-full p-3 transition-colors z-[1000] cursor-pointer"
            >
              <ChevronLeft size={30} />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#F3A712] bg-[rgba(10,17,40,0.5)] border border-[rgba(255,255,255,0.1)] rounded-full p-3 transition-colors z-[1000] cursor-pointer"
            >
              <ChevronRight size={30} />
            </button>

            {/* Active Image and Caption */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={
                  photos[activeIdx].url.startsWith('/uploads')
                    ? `${IMAGE_BASE_URL}${photos[activeIdx].url}`
                    : photos[activeIdx].url
                }
                alt={photos[activeIdx].caption || 'Lightbox View'}
                className="max-w-full max-h-[75vh] object-contain rounded-lg border border-[rgba(243,167,18,0.2)] shadow-[0_0_24px_rgba(243,167,18,0.15)]"
              />
              <p className="text-[#e2e8f0] text-sm sm:text-base mt-4 text-center tracking-wide font-light">
                {photos[activeIdx].caption || 'Papa ❤️'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
export { defaultPhotos };
