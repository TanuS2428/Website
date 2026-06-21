import React from 'react';
import { motion } from 'framer-motion';

const Bond = () => {
  return (
    <section id="bond" className="py-24 px-6 relative max-w-5xl mx-auto text-center">
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[rgba(230,57,70,0.02)] rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="glass-card p-10 sm:p-16 border border-[rgba(255,255,255,0.06)] bg-[rgba(10,17,40,0.4)] backdrop-blur-md rounded-3xl relative overflow-hidden shadow-xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.25em] text-[#F3A712] mb-3"
          style={{ fontFamily: 'var(--font-alt)' }}
        >
          An Unbreakable Connection
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-bold text-white tracking-wide mb-8"
        >
          Our Special Bond ❤️
        </motion.h2>

        <div className="w-16 h-0.5 bg-[#F3A712] mx-auto mb-10 rounded-full"></div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-8 max-w-2xl mx-auto"
        >
          <p className="text-xl sm:text-2xl text-[#e2e8f0] font-light leading-relaxed italic">
            "Papa, aap sirf mere father nahi ho,<br />
            aap mere first teacher, first hero,<br />
            aur meri sabse badi strength ho."
          </p>

          <p className="text-xl sm:text-2xl text-[#e2e8f0] font-light leading-relaxed italic">
            "Aapne mujhe chalna sikhaya,<br />
            girkar uthna sikhaya,<br />
            aur sapne dekhna bhi sikhaya."
          </p>

          <p className="text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-[#F3A712] to-[#D4AF37] bg-clip-text text-transparent filter drop-shadow-[0_0_8px_rgba(243,167,18,0.2)]">
            "Aaj jo bhi hoon,<br />
            usmein aapka sabse bada yogdaan hai. ❤️"
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Bond;
