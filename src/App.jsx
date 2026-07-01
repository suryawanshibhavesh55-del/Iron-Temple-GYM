import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Component Imports
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Membership from './components/Membership';
import Transformation from './components/Transformation';
import Gallery from './components/Gallery';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import BmiCalculator from './components/BmiCalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Scroll Progress Bar configuration
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Simulate loading page assets
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gymLime z-[99] origin-[0%] shadow-lime-glow" 
        style={{ scaleX }} 
      />

      {/* Preloader Animation */}
      <Loader isLoading={isLoading} />

      {/* Main Layout */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="min-h-screen bg-gymDark flex flex-col justify-between overflow-x-hidden"
        >
          {/* Header Navigation */}
          <Navbar />

          {/* Page Sections */}
          <main className="flex-grow">
            <Hero />
            <About />
            <Programs />
            <Membership />
            <Transformation />
            <Gallery />
            <Trainers />
            <Testimonials />
            <BmiCalculator />
            <Contact />
          </main>

          {/* Footer Navigation */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
