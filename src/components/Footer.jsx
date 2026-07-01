import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, ArrowRight, CheckCircle } from 'lucide-react';

// Custom inline brand SVGs
const FacebookIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const TwitterIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gymDark border-t border-gymGray/40 pt-16 pb-8 relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gymLime/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-gymGray/40">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, 'home')} 
              className="flex items-center gap-2 group cursor-pointer mb-6"
            >
              <div className="p-2 bg-gymLime text-black rounded-lg transition-transform group-hover:rotate-12">
                <Dumbbell size={18} strokeWidth={2.5} />
              </div>
              <span className="font-bebas text-xl tracking-wider text-white">
                IRON <span className="text-gymLime">TEMPLE</span>
              </span>
            </a>
            
            <p className="text-xs text-gray-400 font-light leading-relaxed max-w-xs mb-6">
              Iron Temple Fitness is a luxury, high-energy athletic sanctuary engineered to crush physical plateaus, design custom metabolics, and forge lasting transformations.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-gymGray hover:bg-gymLime hover:text-black text-gray-400 flex items-center justify-center border border-gray-800 transition-all"
                aria-label="Facebook page link"
              >
                <FacebookIcon size={16} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-gymGray hover:bg-gymLime hover:text-black text-gray-400 flex items-center justify-center border border-gray-800 transition-all"
                aria-label="Instagram page link"
              >
                <InstagramIcon size={16} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-gymGray hover:bg-gymLime hover:text-black text-gray-400 flex items-center justify-center border border-gray-800 transition-all"
                aria-label="Youtube channel link"
              >
                <YoutubeIcon size={16} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-xl bg-gymGray hover:bg-gymLime hover:text-black text-gray-400 flex items-center justify-center border border-gray-800 transition-all"
                aria-label="Twitter handle link"
              >
                <TwitterIcon size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-white font-montserrat font-bold text-xs uppercase tracking-widest mb-6">
              Explore
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleLinkClick(e, 'home')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleLinkClick(e, 'about')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  About Story
                </a>
              </li>
              <li>
                <a 
                  href="#programs" 
                  onClick={(e) => handleLinkClick(e, 'programs')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  Fitness Programs
                </a>
              </li>
              <li>
                <a 
                  href="#membership" 
                  onClick={(e) => handleLinkClick(e, 'membership')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  Memberships
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Gym Hub Links */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-white font-montserrat font-bold text-xs uppercase tracking-widest mb-6">
              Resources
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a 
                  href="#gallery" 
                  onClick={(e) => handleLinkClick(e, 'gallery')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  Gallery Tour
                </a>
              </li>
              <li>
                <a 
                  href="#testimonials" 
                  onClick={(e) => handleLinkClick(e, 'testimonials')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  Client Reviews
                </a>
              </li>
              <li>
                <a 
                  href="#bmi-calculator" 
                  onClick={(e) => handleLinkClick(e, 'bmi-calculator')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  BMI Calculator
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => handleLinkClick(e, 'contact')} 
                  className="text-xs text-gray-400 hover:text-gymLime transition-colors"
                >
                  Contact Form
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Box */}
          <div className="lg:col-span-4 flex flex-col">
            <h4 className="text-white font-montserrat font-bold text-xs uppercase tracking-widest mb-6">
              Get VIP Updates
            </h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed mb-4">
              Subscribe to receive training guides, nutritional updates, and announcement notifications.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-4 pr-12 py-3.5 rounded-xl text-white glass-input text-xs"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-gymLime text-black font-bold uppercase rounded-lg hover:bg-white transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight size={14} />
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 flex items-center gap-1.5 text-gymLime text-[11px] font-semibold"
                >
                  <CheckCircle size={12} />
                  Subscribed successfully! Check inbox soon.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Bottom Bar: Copyright details */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] text-gray-500 font-light">
            © {new Date().getFullYear()} Iron Temple Fitness. All rights reserved. Developed for demo purposes.
          </span>
          <div className="flex items-center gap-6 text-[10px] text-gray-500 font-light">
            <a href="#" className="hover:text-gymLime transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gymLime transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gymLime transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
