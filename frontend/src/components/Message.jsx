import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Message = () => {
  const fullText = "Papa 😊, aap bahut acche ho ❤️";
  const [typedText, setTypedText] = useState("");
  const [showFullLetter, setShowFullLetter] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
        // After typewriter finishes, wait 1 second and reveal full letter
        setTimeout(() => {
          setShowFullLetter(true);
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [hasStarted]);

  return (
    <section 
      ref={containerRef}
      id="message" 
      className="py-24 px-6 max-w-4xl mx-auto relative"
    >
      <div className="glass-card p-8 sm:p-12 border border-[rgba(243,167,18,0.2)] bg-[rgba(10,17,40,0.7)] backdrop-blur-md rounded-3xl relative overflow-hidden shadow-2xl">
        {/* Soft floating decoration */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[rgba(230,57,70,0.05)] rounded-full filter blur-xl"></div>

        {/* Typewriter Display */}
        <div className="text-center mb-8 min-h-[50px]">
          <h2 
            className="text-2xl sm:text-4xl font-bold text-white tracking-wide leading-snug typewriter-cursor"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {typedText}
          </h2>
        </div>

        {/* Full Letter Reveal */}
        <AnimatePresence>
          {showFullLetter && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="border-t border-[rgba(255,255,255,0.1)] pt-8 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl mb-6 inline-block"
              >
                🤗
              </motion.div>
              
              <div className="max-w-xl mx-auto space-y-6">
                <p className="text-xl sm:text-2xl text-[#e2e8f0] font-light leading-relaxed">
                  "Papa 😊, aap bahut acche ho ❤️"
                </p>
                <p className="text-xl sm:text-2xl text-[#e2e8f0] font-light leading-relaxed">
                  "Jab-jab mujhe aapki zarurat thi,<br />
                  aap hamesha mere saath the 🤗"
                </p>
                
                <motion.p 
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#E63946] to-[#F3A712] bg-clip-text text-transparent filter drop-shadow-[0_0_8px_rgba(230,57,70,0.3)] mt-8"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  I Love You Papa ❤️😊
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Message;
