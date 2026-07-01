import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Flame, Zap, Activity, Users, Heart, Shield, Sparkles, ArrowRight } from 'lucide-react';

export default function Programs() {
  const programs = [
    {
      icon: <Dumbbell size={24} />,
      title: 'Strength Training',
      desc: 'Heavy compound lifts, powerlifting and hypertrophy training to build raw muscle density.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    },
    {
      icon: <Flame size={24} />,
      title: 'Weight Loss',
      desc: 'High-intensity metabolic conditioning coupled with structured fat-burning protocols.',
      image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600&auto=format&fit=crop',
    },
    {
      icon: <Zap size={24} />,
      title: 'CrossFit',
      desc: 'Constantly varied, functional movements executed at high intensity for physical stamina.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    },
    {
      icon: <Activity size={24} />,
      title: 'Cardio Elite',
      desc: 'VO2 max optimization, interval drills, and endurance conditioning on advanced systems.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
    },
    {
      icon: <Users size={24} />,
      title: 'Personal Training',
      desc: 'One-on-one custom guidance tracking your biomechanics, nutrition, and accountability.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop',
    },
    {
      icon: <Heart size={24} />,
      title: 'Yoga & Zumba',
      desc: 'Restore mobility, core alignment, flexibility, or dance away calories in group sessions.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
    },
    {
      icon: <Shield size={24} />,
      title: 'Functional Training',
      desc: 'Athletic movement training, coordination drills, and stabilizer strengthening.',
      image: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <section id="programs" className="relative py-24 bg-gymDark">
      
      {/* Background accents */}
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-gymLime/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase"
          >
            Elite Programs
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3"
          >
            Choose Your <span className="text-gradient-lime">Battleground</span>
          </motion.h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto leading-relaxed">
            From powerlifting to mobility, select a professional training discipline designed to crush plateaus and redefine your limits.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((prog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative h-96 rounded-2xl overflow-hidden shadow-xl border border-gymGray/30 cursor-pointer"
            >
              {/* Card Image */}
              <img 
                src={prog.image} 
                alt={prog.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Black Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-gymDark via-gymDark/60 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
              <div className="absolute inset-0 border border-transparent group-hover:border-gymLime/30 transition-all duration-300 rounded-2xl" />

              {/* Card Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {/* Floating Icon (glowing) */}
                <div className="w-12 h-12 rounded-xl bg-gymLime/10 border border-gymLime/30 text-gymLime flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110">
                  {prog.icon}
                </div>

                <h3 className="text-xl font-bold text-white font-montserrat tracking-wide">
                  {prog.title}
                </h3>
                
                <p className="text-xs text-gray-400 mt-2 font-light leading-relaxed max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-20 group-hover:opacity-100">
                  {prog.desc}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-gymLime group-hover:underline">
                  <span>Explore Class</span>
                  <ArrowRight size={14} className="transform transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}

          {/* 8th CTA Card - Custom Blueprint */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="group relative h-96 rounded-2xl overflow-hidden shadow-xl border border-dashed border-gymLime/40 bg-gymCard/40 flex flex-col justify-between p-8 hover:border-gymLime transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-gymLime text-black flex items-center justify-center shadow-lime-glow">
              <Sparkles size={24} />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gymLime font-semibold">Custom Blueprint</span>
              <h3 className="text-xl font-bold text-white font-montserrat tracking-wide mt-2">
                Hybrid Routine
              </h3>
              <p className="text-xs text-gray-400 mt-3 font-light leading-relaxed">
                Combine strength, nutrition, and cardiovascular targets into a unique personal regimen.
              </p>
            </div>

            <a 
              href="#contact"
              className="w-full py-3 bg-gymLime/10 border border-gymLime/30 text-gymLime text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 group-hover:bg-gymLime group-hover:text-black transition-all duration-300"
            >
              Consult Trainer
              <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
