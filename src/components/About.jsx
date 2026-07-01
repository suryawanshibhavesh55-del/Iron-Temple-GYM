import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Compass, HeartPulse } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Award className="text-gymLime" size={24} />,
      title: 'Certified Trainers',
      desc: 'Learn from industry veterans who design safe, high-yield routines for your goals.',
    },
    {
      icon: <Shield className="text-gymLime" size={24} />,
      title: 'Modern Equipment',
      desc: 'Train with premium, biomechanically optimized weight machines and free weights.',
    },
    {
      icon: <Compass className="text-gymLime" size={24} />,
      title: 'Personalized Plans',
      desc: 'Tailored fitness blueprints constructed strictly around your lifestyle and body type.',
    },
    {
      icon: <HeartPulse className="text-gymLime" size={24} />,
      title: 'Nutrition Guidance',
      desc: 'Customized fuel regimens structured to maximize fat-loss, strength, or recovery.',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-gymDark overflow-hidden">
      
      {/* Decorative gradient glow elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-gymLime/5 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-gymRed/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Overlapping Images */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            
            {/* Background Accent Frame */}
            <div className="absolute w-[80%] h-[100%] border-2 border-gymLime/20 top-6 left-6 rounded-2xl hidden sm:block" />

            {/* Main Image */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] w-[85%] sm:w-[75%] shadow-2xl border border-gymGray"
            >
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop" 
                alt="Gym Training Session"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gymDark/80 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Overlapping Card Inset */}
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="absolute bottom-[-20px] right-[5%] sm:right-[10%] w-[55%] aspect-video rounded-xl overflow-hidden shadow-2xl border-2 border-gymLime bg-gymCard"
            >
              <img 
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop" 
                alt="Free Weights Equipment"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gymDark/20" />
            </motion.div>
          </div>

          {/* Right Column: Rich Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <motion.span 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase mb-4"
            >
              Our Philosophy
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide leading-tight uppercase"
            >
              We help you unlock your <span className="text-gradient-lime">strongest version</span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-gray-300 font-sans leading-relaxed text-sm sm:text-base font-light"
            >
              Iron Temple Fitness is more than a workout facility. We are an upscale athletic sanctuary engineered for those who refuse to settle. We fuse state-of-the-art biomechanical technology with elite coaches and high-energy atmospheres to guide you along your body transformation journey.
            </motion.p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gymGray/40 pt-8">
              <div>
                <h4 className="text-white font-montserrat font-bold text-sm tracking-wide uppercase">Our Mission</h4>
                <p className="mt-2 text-xs text-gray-400 leading-relaxed font-light">
                  To provide a cutting-edge fitness space that inspires mental grit, physical supremacy, and a lifetime of high performance.
                </p>
              </div>
              <div>
                <h4 className="text-white font-montserrat font-bold text-sm tracking-wide uppercase">Why Choose Us</h4>
                <p className="mt-2 text-xs text-gray-400 leading-relaxed font-light">
                  No overcrowding, clinical level cleaning protocols, premium membership limits, and direct individual tracking for every single client.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Feature Cards Grid (Below the split) */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-gymGray/30 flex flex-col items-start"
            >
              <div className="p-3 bg-gymLime/10 rounded-xl mb-5 text-gymLime">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-white font-montserrat tracking-wide">
                {feat.title}
              </h3>
              <p className="mt-3 text-xs text-gray-400 leading-relaxed font-light">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
