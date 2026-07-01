import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = [
    { label: 'All Arena', value: 'all' },
    { label: 'Interior', value: 'interior' },
    { label: 'Workouts', value: 'workout' },
    { label: 'Equipment', value: 'equipment' },
    { label: 'Group Classes', value: 'group' },
  ];

  const items = [
    {
      title: 'Power Racks & Platform',
      category: 'interior',
      img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Deadlift Conditioning',
      category: 'workout',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Dumbbell Alignment Rack',
      category: 'equipment',
      img: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Spinning Class Sanctuary',
      category: 'group',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Battle Rope Endurance',
      category: 'workout',
      img: 'https://images.unsplash.com/photo-1594911774802-8822a707c975?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'MMA Mitt & Box Drills',
      category: 'group',
      img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Biomechanics Squat Racks',
      category: 'equipment',
      img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Core Stability Zone',
      category: 'interior',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    },
  ];

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.category === filter);

  const openLightbox = (index) => {
    // Find index of the item within the *filtered* items list
    const actualIndex = items.findIndex(item => item.img === filteredItems[index].img);
    setLightboxIndex(actualIndex);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="relative py-24 bg-gymDark">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Visual Tour</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Explore the <span className="text-gradient-lime">Temple Grounds</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Take a visual tour of our custom biomechanical training zones, high-energy class studios, and recovery spaces.
          </p>

          {/* Filter switches */}
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setFilter(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
                  filter === cat.value
                    ? 'bg-gymLime text-black font-bold'
                    : 'bg-gymCard/85 text-gray-400 border border-gymGray/60 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.img}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-gymGray/30 cursor-pointer"
              >
                {/* Image */}
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Dark Hover overlay */}
                <div className="absolute inset-0 bg-gymDark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between items-end pointer-events-none">
                  {/* Floating Action Button */}
                  <div className="w-8 h-8 rounded-lg bg-gymLime text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-10px] group-hover:translate-y-0">
                    <Maximize2 size={14} strokeWidth={2.5} />
                  </div>

                  <div className="w-full text-left translate-y-[20px] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[9px] uppercase tracking-widest text-gymLime font-bold">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-white font-montserrat tracking-wide mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button 
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 bg-gymCard text-white rounded-full hover:bg-gymLime hover:text-black transition-colors z-50 cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            {/* Slider frame */}
            <div className="relative w-full max-w-4xl max-h-[80vh] flex items-center justify-center">
              
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-[-20px] sm:left-[-60px] p-3 bg-gymCard/80 text-white rounded-full hover:bg-gymLime hover:text-black transition-colors z-50 cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Central Image Card */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative rounded-2xl overflow-hidden border border-gymGray shadow-2xl max-w-full"
              >
                <img 
                  src={items[lightboxIndex].img} 
                  alt={items[lightboxIndex].title}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
                
                {/* Meta details footer inside lightbox */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black via-black/75 to-transparent text-left">
                  <span className="text-[10px] uppercase tracking-widest text-gymLime font-bold">
                    {items[lightboxIndex].category}
                  </span>
                  <h3 className="text-lg font-bold text-white font-montserrat tracking-wide mt-1">
                    {items[lightboxIndex].title}
                  </h3>
                </div>
              </motion.div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-[-20px] sm:right-[-60px] p-3 bg-gymCard/80 text-white rounded-full hover:bg-gymLime hover:text-black transition-colors z-50 cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight size={24} />
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
