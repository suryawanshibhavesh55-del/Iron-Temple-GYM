import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell } from 'lucide-react';

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gymDark"
        >
          <div className="relative flex flex-col items-center">
            {/* Glowing blur background */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-36 h-36 rounded-full bg-gymLime/15 filter blur-2xl"
            />

            {/* Rotating container */}
            <motion.div
              animate={{ 
                rotate: 360,
                borderColor: ['rgba(197, 248, 42, 0.2)', 'rgba(197, 248, 42, 0.6)', 'rgba(197, 248, 42, 0.2)']
              }}
              transition={{
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                borderColor: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative flex items-center justify-center w-24 h-24 rounded-full border-2 bg-gymCard/80 shadow-lime-glow text-gymLime"
            >
              <Dumbbell size={36} strokeWidth={1.5} className="transform -rotate-45" />
            </motion.div>

            {/* Branding Text */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              className="mt-6 font-bebas text-4xl tracking-[0.2em] text-white text-center"
            >
              IRON <span className="text-gymLime">TEMPLE</span>
            </motion.h1>

            {/* Progress Bar Loader Simulation */}
            <div className="w-40 h-[2px] bg-gymGray rounded-full mt-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
                className="h-full bg-gymLime"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-3 text-[10px] uppercase tracking-[0.3em] text-gray-400 font-montserrat"
            >
              Transform Your Body. Build Your Legacy.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
