import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Programs', id: 'programs' },
    { label: 'Membership', id: 'membership' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle navbar background
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect active section on scroll
      const scrollPosition = window.scrollY + 100;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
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
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
      isScrolled 
        ? 'glass-nav py-4 shadow-lg' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, 'home')} 
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="p-2 bg-gymLime text-black rounded-lg transition-transform duration-300 group-hover:rotate-12">
            <Dumbbell size={20} strokeWidth={2.5} />
          </div>
          <span className="font-bebas text-2xl tracking-wider text-white">
            IRON <span className="text-gymLime">TEMPLE</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors duration-300 hover:text-gymLime relative py-1 ${
                    activeSection === link.id ? 'text-gymLime' : 'text-gray-300'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gymLime rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          
          <a
            href="#membership"
            onClick={(e) => handleLinkClick(e, 'membership')}
            className="px-6 py-2.5 rounded-full bg-gymLime text-black text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-white hover:scale-105 hover:shadow-lime-glow"
          >
            Join Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`lg:hidden fixed inset-x-0 top-[72px] bg-gymDark/95 border-b border-gymGray transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}>
        <ul className="flex flex-col items-center py-6 gap-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`text-base font-semibold tracking-widest uppercase transition-colors ${
                  activeSection === link.id ? 'text-gymLime' : 'text-gray-300'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="w-full px-6 mt-2">
            <a
              href="#membership"
              onClick={(e) => handleLinkClick(e, 'membership')}
              className="block w-full py-3 rounded-xl bg-gymLime text-black text-center font-bold uppercase tracking-wider hover:bg-white transition-all shadow-lime-glow"
            >
              Join Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
