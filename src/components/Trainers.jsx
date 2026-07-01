import React from 'react';
import { motion } from 'framer-motion';
import { Award, Dumbbell } from 'lucide-react';

// Custom inline brand SVGs
const InstagramIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwitterIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Trainers() {
  const trainers = [
    {
      name: 'Rahul Sharma',
      role: 'Strength & Hypertrophy Coach',
      certifications: 'ISSA Certified, CSCS Specialist',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop',
      socials: {
        instagram: '#',
        twitter: '#',
        linkedin: '#',
      },
    },
    {
      name: 'Aditi Mehta',
      role: 'Metabolic & Fat Loss Expert',
      certifications: 'NASM-PES, Nutritionist Specialist',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop',
      socials: {
        instagram: '#',
        twitter: '#',
        linkedin: '#',
      },
    },
    {
      name: 'Arjun Singh',
      role: 'CrossFit & Conditioning Coach',
      certifications: 'CrossFit L3 Trainer, Olympic Lifting Coach',
      image: 'https://images.unsplash.com/photo-1605296867424-35fc25c9212a?q=80&w=600&auto=format&fit=crop',
      socials: {
        instagram: '#',
        twitter: '#',
        linkedin: '#',
      },
    },
  ];

  return (
    <section id="trainers" className="relative py-24 bg-gymDark overflow-hidden">
      
      {/* Background neon accent */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-gymRed/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Elite Squad</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Train with the <span className="text-gradient-lime font-bold">Best in the Game</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Our certified specialists have spent years training professional athletes, bodybuilding competitors, and busy executives.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {trainers.map((trainer, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative rounded-3xl overflow-hidden shadow-xl border border-gymGray/30 aspect-[3/4] bg-gymCard"
            >
              {/* Image */}
              <img 
                src={trainer.image} 
                alt={trainer.name}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Black overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gymDark via-gymDark/60 to-transparent transition-opacity duration-300" />
              
              {/* Interactive glowing border on card hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-gymLime/30 transition-all duration-300 rounded-3xl" />

              {/* Content Panel (Bottom glassmorphic overlay) */}
              <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end">
                <span className="text-gymLime text-[9px] uppercase tracking-widest font-bold flex items-center gap-1.5 mb-2">
                  <Dumbbell size={10} />
                  {trainer.role}
                </span>

                <h3 className="text-xl font-bold text-white font-montserrat tracking-wide">
                  {trainer.name}
                </h3>
                
                {/* Certifications details */}
                <span className="text-[10px] text-gray-400 mt-1.5 flex items-center gap-1 font-light">
                  <Award size={12} className="text-gray-500" />
                  {trainer.certifications}
                </span>

                {/* Social icons sliding up on hover */}
                <div className="flex items-center gap-4 mt-5 pt-4 border-t border-gymGray/40 max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-16 group-hover:opacity-100">
                  <a 
                    href={trainer.socials.instagram} 
                    className="p-2 rounded-full bg-gymGray text-gray-400 hover:text-gymLime hover:bg-gymLime/10 border border-gray-800 transition-colors"
                    aria-label={`${trainer.name} Instagram page`}
                  >
                    <InstagramIcon size={14} />
                  </a>
                  <a 
                    href={trainer.socials.twitter} 
                    className="p-2 rounded-full bg-gymGray text-gray-400 hover:text-gymLime hover:bg-gymLime/10 border border-gray-800 transition-colors"
                    aria-label={`${trainer.name} Twitter profile`}
                  >
                    <TwitterIcon size={14} />
                  </a>
                  <a 
                    href={trainer.socials.linkedin} 
                    className="p-2 rounded-full bg-gymGray text-gray-400 hover:text-gymLime hover:bg-gymLime/10 border border-gray-800 transition-colors"
                    aria-label={`${trainer.name} LinkedIn credentials`}
                  >
                    <LinkedinIcon size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
