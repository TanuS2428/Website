import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate 35 floating hearts with randomized speeds, sizes, and delays
    const newHearts = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${6 + Math.random() * 8}s`,
      size: `${10 + Math.random() * 25}px`,
      opacity: 0.15 + Math.random() * 0.45
    }));
    setHearts(newHearts);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden py-20 px-6">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              fontSize: heart.size,
              opacity: heart.opacity
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="max-w-4xl text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6 inline-block"
        >
          <span 
            className="px-4 py-1.5 rounded-full border border-[rgba(243,167,18,0.3)] bg-[rgba(243,167,18,0.1)] text-[#F3A712] text-xs font-semibold tracking-[0.15em] uppercase"
            style={{ fontFamily: 'var(--font-alt)' }}
          >
            A Daughter's Heartfelt Tribute
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Happy Father's Day <br />
          <span className="text-gold glow-text-gold">Papa ❤️</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-[#e2e8f0] font-light max-w-2xl mx-auto leading-relaxed border-l-2 sm:border-l-0 border-[#F3A712] pl-4 sm:pl-0"
        >
          "Aap mere liye sirf papa nahi, meri sabse badi taakat aur inspiration hain."
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#timeline"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#F3A712] to-[#D4AF37] text-[#0a1128] font-semibold hover:scale-105 transition-transform shadow-lg shadow-[rgba(243,167,18,0.25)] no-underline"
          >
            Explore Our Memories 📖
          </a>
          <a
            href="#surprise"
            className="px-8 py-3.5 rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] text-white hover:bg-[rgba(255,255,255,0.15)] transition-colors no-underline"
          >
            Secret Surprise 🎁
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer pointer-events-none"
        >
          <span className="text-xs tracking-[0.2em] text-[#94a3b8] uppercase mb-1">Scroll Down</span>
          <div className="w-5 h-8 border border-[#94a3b8] rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-[#F3A712] rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
