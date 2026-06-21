import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WelcomeLoader = ({ onComplete }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    // Step 1: "Tanu Singh Presents ❤️" (1.8 seconds)
    const timer1 = setTimeout(() => {
      setStep(2);
    }, 1800);

    // Step 2: "A Tribute To Vir Bahadur Singh" (2.2 seconds)
    const timer2 = setTimeout(() => {
      onComplete();
    }, 4200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a1128] overflow-hidden">
      {/* Soft background glow circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[rgba(0,31,84,0.3)] filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[rgba(0,53,84,0.3)] filter blur-[120px] pointer-events-none"></div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center px-4"
          >
            <motion.p
              initial={{ letterSpacing: "1px" }}
              animate={{ letterSpacing: "3px" }}
              transition={{ duration: 1.5 }}
              className="text-sm font-semibold tracking-[0.2em] text-[#F3A712] uppercase mb-2"
              style={{ fontFamily: 'var(--font-alt)' }}
            >
              Tanu Singh Presents
            </motion.p>
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-5xl font-light text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              With All My Love ❤️
            </motion.h2>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-center px-4"
          >
            <p 
              className="text-sm uppercase tracking-[0.25em] text-[#94a3b8] mb-3"
              style={{ fontFamily: 'var(--font-alt)' }}
            >
              A Heartfelt Tribute To
            </p>
            <h1 
              className="text-4xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#F3A712] via-white to-[#D4AF37] bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(243,167,18,0.3)] py-2"
              style={{ fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}
            >
              Vir Bahadur Singh
            </h1>
            <p className="text-sm text-[#F3A712] mt-4 tracking-wider animate-pulse">
              Clicking open the book of memories... 📖
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WelcomeLoader;
