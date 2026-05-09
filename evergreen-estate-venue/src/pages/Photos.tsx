import { Hero } from '../components/Hero';
import { siteContent } from '../content';
import { SectionHeader } from '../components/SectionHeader';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const Photos = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = () => setSelectedImage(prev => (prev !== null ? (prev + 1) % siteContent.photos.length : null));
  const prevImage = () => setSelectedImage(prev => (prev !== null ? (prev - 1 + siteContent.photos.length) % siteContent.photos.length : null));

  return (
    <div id="photos-page">
      <Hero title="The Gallery" imageUrl="https://picsum.photos/seed/gallery-hero/1920/1080" />
      
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeader label="Visual Journey" title="Captured at Evergreen" />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {siteContent.photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => openLightbox(index)}
              className="relative aspect-square glass-card rounded-3xl overflow-hidden cursor-pointer group"
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-green-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="text-white text-[10px] uppercase tracking-[0.3em] border border-white/30 rounded-full px-6 py-2.5 bg-white/10">View Image</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 md:p-12"
          >
            <button 
              onClick={closeLightbox}
              className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors p-2"
            >
              <X size={32} />
            </button>

            <button 
                onClick={prevImage}
                className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2"
            >
                <ChevronLeft size={48} />
            </button>

            <button 
                onClick={nextImage}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2"
            >
                <ChevronRight size={48} />
            </button>

            <div className="max-w-5xl w-full h-full flex flex-col items-center justify-center space-y-6">
                <img 
                    src={siteContent.photos[selectedImage].url} 
                    alt="Enlarged"
                    className="max-w-full max-h-[80vh] object-contain"
                    referrerPolicy="no-referrer"
                />
                <p className="text-white font-serif text-xl italic">{siteContent.photos[selectedImage].title}</p>
                <p className="text-white/40 text-[10px] uppercase tracking-widest">{selectedImage + 1} / {siteContent.photos.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
