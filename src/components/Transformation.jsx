import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, ArrowRight, User } from 'lucide-react';

export default function Transformation() {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100

  const cases = [
    {
      name: 'Vikram Malhotra',
      type: 'Muscle Gain',
      duration: '16 Weeks',
      stats: [
        { label: 'Muscle Gained', value: '+6.5 kg' },
        { label: 'Body Fat %', value: '18% → 10%' },
        { label: 'Strength Increase', value: '+45%' },
      ],
      beforeImg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop',
      quote: '“The coaches at Iron Temple didn’t just give me a plan—they taught me how to train with high intensity. The environment here pushes you to your absolute limits.”',
    },
    {
      name: 'Sarah Jenkins',
      type: 'Weight Loss',
      duration: '12 Weeks',
      stats: [
        { label: 'Weight Lost', value: '-12.8 kg' },
        { label: 'Waist Size', value: '34" → 28"' },
        { label: 'Energy Score', value: 'Excellent' },
      ],
      beforeImg: 'https://images.unsplash.com/photo-1505250469613-113d28d01da9?q=80&w=600&auto=format&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop',
      quote: '“I was stuck in a rut for years. The structured diet protocols and functional fitness routines completely reshaped my body and gave me my confidence back.”',
    },
    {
      name: 'Priya Sharma',
      type: 'Athletic Conditioning',
      duration: '24 Weeks',
      stats: [
        { label: 'Body Fat %', value: '24% → 14%' },
        { label: 'Pillar Strength', value: '+30%' },
        { label: 'VO2 Max', value: '38 → 49 ml/kg' },
      ],
      beforeImg: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop',
      quote: '“As an amateur track athlete, I needed specificity. Iron Temple tailored weight schemes that boosted my explosion power and significantly cut my sprint times.”',
    },
  ];

  const activeCase = cases[activeTab];

  return (
    <section id="transformations" className="relative py-24 bg-gymDark">
      
      {/* Background neon glows */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gymLime/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Before / After</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Real People. <span className="text-gradient-lime font-bold">Real Results.</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Witness the physical proof of structured fitness blueprints, mental resilience, and custom metabolic tracking.
          </p>

          {/* Switcher Tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {cases.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveTab(idx);
                  setSliderPosition(50); // reset slider
                }}
                className={`px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === idx
                    ? 'bg-gymLime text-black font-bold shadow-lime-glow'
                    : 'bg-gymCard text-gray-400 border border-gymGray/60 hover:text-white'
                }`}
              >
                {item.name} ({item.type})
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Case Details & Interactive Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Left Column: Interactive Slider */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full aspect-[4/5] max-w-md rounded-2xl overflow-hidden shadow-2xl border border-gymGray select-none">
              
              {/* After Image (Background) */}
              <img 
                src={activeCase.afterImg} 
                alt="After" 
                className="absolute inset-0 w-full h-full object-cover"
                draggable="false"
              />
              <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-gymLime text-black font-bebas text-lg tracking-widest uppercase rounded">
                After
              </div>

              {/* Before Image (Foreground overlay) */}
              <div 
                className="absolute inset-0 z-10 w-full h-full overflow-hidden"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img 
                  src={activeCase.beforeImg} 
                  alt="Before" 
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ width: '100%', height: '100%' }}
                  draggable="false"
                />
                <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-gymRed text-white font-bebas text-lg tracking-widest uppercase rounded">
                  Before
                </div>
              </div>

              {/* Central Divider Bar */}
              <div 
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-gymLime cursor-ew-resize pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Drag handle button */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gymLime text-black flex items-center justify-center shadow-lg border-2 border-white">
                  <span className="text-[10px] font-bold">⇄</span>
                </div>
              </div>

              {/* Invisible range slider overlay for drag interaction */}
              <input 
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
                aria-label="Before and after slider handler"
              />
            </div>
          </div>

          {/* Right Column: Narrative Case Details */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-gymLime text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-2">
              <Calendar size={14} />
              Transformation Duration: {activeCase.duration}
            </span>
            
            <h3 className="font-bebas text-3xl sm:text-4xl text-white mt-4 uppercase tracking-wide">
              {activeCase.name}
            </h3>
            
            <span className="text-gray-400 text-xs mt-1 uppercase font-semibold">
              Primary Goal: {activeCase.type}
            </span>

            {/* Quote Block */}
            <blockquote className="mt-6 border-l-2 border-gymLime pl-4 italic text-sm text-gray-300 leading-relaxed font-light">
              {activeCase.quote}
            </blockquote>

            {/* Transformation Metrics */}
            <div className="mt-8 space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-bold text-white font-montserrat">
                Key Metrics Achieved
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 mt-3">
                {activeCase.stats.map((stat, idx) => (
                  <div 
                    key={idx} 
                    className="flex justify-between items-center p-3 rounded-xl bg-gymCard border border-gymGray/35"
                  >
                    <span className="text-[11px] text-gray-400 font-light">{stat.label}</span>
                    <span className="text-sm font-bold text-gymLime font-montserrat">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gymLime/10 border border-gymLime/30 text-gymLime text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-gymLime hover:text-black"
              >
                Begin Your Journey
                <ArrowRight size={14} />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
