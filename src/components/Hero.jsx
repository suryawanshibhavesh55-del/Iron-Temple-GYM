import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const stats = [
    { value: '5000+', label: 'Members' },
    { value: '25+', label: 'Coaches' },
    { value: '10+', label: 'Years Exp' },
    { value: '24/7', label: 'Access' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const bgVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 0.45,
      transition: { duration: 2.2, ease: "easeOut" },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gymDark">
      {/* Background Image with Zoom animation and overlay */}
      <motion.div 
        variants={bgVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"
      />
      
      {/* Dark Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-gymDark via-gymDark/70 to-gymDark/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-gymDark via-transparent to-gymDark" />
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 flex flex-col items-center text-center">
        
        {/* Subtitle Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gymLime/30 bg-gymLime/10 text-gymLime text-xs font-bold tracking-[0.2em] uppercase mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gymLime animate-pulse" />
          The Ultimate Fitness Sanctuary
        </motion.div>

        {/* Huge Gym Name */}
        <motion.h1 
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="font-bebas text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-wider text-white uppercase"
        >
          IRON <span className="text-gymLime text-glow-lime">TEMPLE</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-lg md:text-2xl text-gray-300 font-montserrat font-light tracking-wide max-w-2xl"
        >
          Transform Your Body. <span className="font-bold text-white border-b-2 border-gymLime">Build Your Legacy.</span>
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#membership"
            className="group w-full sm:w-auto px-8 py-4 rounded-full bg-gymLime text-black font-bold uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-300 hover:bg-white hover:scale-105 hover:shadow-lime-glow"
          >
            Join Now
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-gray-600 bg-gymDark/40 backdrop-blur-sm text-white font-bold uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-300 hover:border-gymLime hover:text-gymLime hover:bg-gymLime/5"
          >
            Book Free Trial
          </a>
        </motion.div>

        {/* Animated Stats Card Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl border-t border-gymGray/50 pt-10"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex flex-col items-center p-4 rounded-2xl bg-gymCard/40 border border-gymGray/30 backdrop-blur-sm hover:border-gymLime/30 transition-colors duration-300 group"
            >
              <span className="font-bebas text-4xl lg:text-5xl text-gymLime group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mt-2 font-montserrat">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Decorative gradient glow on the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gymDark to-transparent pointer-events-none" />
    </section>
  );
}
