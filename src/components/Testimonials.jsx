import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoplayRef = useRef(null);

  const reviews = [
    {
      name: 'Kabir Dev',
      role: 'Software Engineer',
      quote: '“This gym completely transformed my lifestyle. The personalized nutrition guidance and high-energy coaching pushed me past plateaus I was stuck at for three years. Truly world-class.”',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    },
    {
      name: 'Sneha Roy',
      role: 'Marketing Director',
      quote: '“Best trainers and amazing atmosphere. Everyone is focused, the cleanliness is clinical, and the equipment selection is superior to any commercial gym in India. Highly recommended.”',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    },
    {
      name: 'Amit Patel',
      role: 'Entrepreneur',
      quote: '“Worth every rupee. The Elite package gives me my own coach, priority timing, and customized macros tracking. It is like having a premium athletic department at my disposal.”',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    },
  ];

  const startAutoplay = () => {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 6000);
  };

  const stopAutoplay = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, []);

  const handlePrev = () => {
    stopAutoplay();
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    startAutoplay();
  };

  const handleNext = () => {
    stopAutoplay();
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    startAutoplay();
  };

  const handleDotClick = (idx) => {
    stopAutoplay();
    setActiveIndex(idx);
    startAutoplay();
  };

  return (
    <section 
      id="testimonials" 
      className="relative py-24 bg-gymDark overflow-hidden"
      onMouseEnter={stopAutoplay}
      onMouseLeave={startAutoplay}
    >
      
      {/* Background neon glows */}
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-96 h-96 rounded-full bg-gymLime/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Testimonials</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Real Athletes. <span className="text-gradient-lime font-bold">Uncut Reviews.</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Read authentic feedback from gym owners, business professionals, and local clients who built their legacy here.
          </p>
        </div>

        {/* Carousel Frame */}
        <div className="relative max-w-4xl mx-auto min-h-[350px] flex items-center justify-center">
          
          {/* Quote Glow Behind */}
          <div className="absolute top-0 left-6 text-gymLime/5 pointer-events-none">
            <Quote size={160} strokeWidth={1} />
          </div>

          {/* Testimonial Active Display */}
          <div className="w-full relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="glass-card p-8 sm:p-12 rounded-3xl border border-gymGray/40 relative flex flex-col items-center text-center shadow-xl"
              >
                {/* Stars Rating */}
                <div className="flex items-center gap-1.5 text-gymLime mb-6">
                  {[...Array(reviews[activeIndex].stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-lg text-gray-200 leading-relaxed font-light max-w-2xl font-montserrat">
                  {reviews[activeIndex].quote}
                </p>

                {/* Separator */}
                <div className="w-16 h-[2px] bg-gymLime/30 my-6 rounded-full" />

                {/* Client Avatar Details */}
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gymLime shadow-md">
                    <img 
                      src={reviews[activeIndex].avatar} 
                      alt={reviews[activeIndex].name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-montserrat tracking-wide">
                      {reviews[activeIndex].name}
                    </h4>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mt-0.5 block">
                      {reviews[activeIndex].role}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-0 lg:left-[-60px] top-[45%] transform -translate-y-1/2 p-2 bg-gymCard text-white hover:text-gymLime rounded-full border border-gymGray/40 hover:border-gymLime transition-colors z-20 cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Slider Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-0 lg:right-[-60px] top-[45%] transform -translate-y-1/2 p-2 bg-gymCard text-white hover:text-gymLime rounded-full border border-gymGray/40 hover:border-gymLime transition-colors z-20 cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight size={20} />
          </button>

        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx 
                  ? 'w-6 bg-gymLime' 
                  : 'w-2 bg-gymGray hover:bg-gray-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
