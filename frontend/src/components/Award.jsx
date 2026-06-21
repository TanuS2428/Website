import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award as AwardIcon, Printer, Download, Image as ImageIcon } from 'lucide-react';

const Award = () => {
  const [recipient, setRecipient] = useState('Mr. Vir Bahadur Singh');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const certRef = useRef(null);

  const handlePrint = () => {
    window.print();
  };

  // Dynamically generate PNG certificate via HTML5 Canvas
  const handleDownloadPNG = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    // 1. Background (Dark Navy Blue Gradient)
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
    gradient.addColorStop(0, '#0a1128');
    gradient.addColorStop(0.5, '#001f54');
    gradient.addColorStop(1, '#0a1128');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 800);

    // 2. Gold Border
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 15;
    ctx.strokeRect(40, 40, 1120, 720);

    ctx.strokeStyle = '#F3A712';
    ctx.lineWidth = 3;
    ctx.strokeRect(60, 60, 1080, 680);

    // Ornamented corner markings
    ctx.fillStyle = '#D4AF37';
    // Top Left
    ctx.fillRect(40, 40, 40, 40);
    // Top Right
    ctx.fillRect(1120, 40, 40, 40);
    // Bottom Left
    ctx.fillRect(40, 720, 40, 40);
    // Bottom Right
    ctx.fillRect(1120, 720, 40, 40);

    // 3. Texts
    // Title Category
    ctx.fillStyle = '#F3A712';
    ctx.font = 'bold 24px Montserrat, Arial';
    ctx.textAlign = 'center';
    ctx.fillText('SPECIAL HONOUR', 600, 150);

    // Main Certificate Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 64px "Playfair Display", Georgia, serif';
    ctx.fillText("WORLD'S BEST FATHER AWARD 🏆", 600, 240);

    // "Presented To"
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'italic 20px "Playfair Display", Georgia, serif';
    ctx.fillText('This certificate is proudly presented to', 600, 320);

    // Recipient Name
    ctx.fillStyle = '#F3A712';
    ctx.font = 'bold 48px "Playfair Display", Georgia, serif';
    ctx.fillText(recipient, 600, 400);

    // Separation line
    ctx.strokeStyle = 'rgba(243, 167, 18, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(400, 440);
    ctx.lineTo(800, 440);
    ctx.stroke();

    // Citation description text
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '18px Montserrat, Arial';
    ctx.fillText('For being the most caring, supportive, hardworking, and inspiring father.', 600, 490);
    ctx.fillText('Your guidance, strength, and endless love shape our world every single day.', 600, 520);

    // 4. Signatures
    // Presenter
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px Montserrat, Arial';
    ctx.fillText('Presented With Love By', 350, 630);
    
    ctx.fillStyle = '#E63946';
    ctx.font = 'italic 26px "Playfair Display", Georgia, serif';
    ctx.fillText('Tanu Singh ❤️', 350, 670);

    // Date
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px Montserrat, Arial';
    ctx.fillText('Date', 850, 630);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px Montserrat, Arial';
    ctx.fillText(new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), 850, 670);

    // Trigger download
    const link = document.createElement('a');
    link.download = `Worlds_Best_Father_Award_${recipient.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section id="award" className="py-24 px-6 max-w-5xl mx-auto text-center relative">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.2em] text-[#F3A712] mb-2"
          style={{ fontFamily: 'var(--font-alt)' }}
        >
          Special Honors
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-bold text-white tracking-wide"
        >
          World's Best Father Award 🏆
        </motion.h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#F3A712] to-[#E63946] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Customize Name Option */}
      <div className="mb-8 flex justify-center items-center gap-4">
        <button
          onClick={() => setCustomizerOpen(!customizerOpen)}
          className="px-4 py-2 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] text-white text-xs font-semibold hover:bg-[rgba(255,255,255,0.1)] transition-colors cursor-pointer"
        >
          {customizerOpen ? 'Hide Controls' : 'Edit Recipient Name'}
        </button>

        {customizerOpen && (
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="px-4 py-1.5 rounded-lg border border-[rgba(243,167,18,0.3)] bg-[#0a1128] text-white text-sm focus:border-[#F3A712] focus:outline-none"
            placeholder="Mr. Vir Bahadur Singh"
          />
        )}
      </div>

      {/* Printable Certificate Frame */}
      <motion.div
        ref={certRef}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="print-certificate-container max-w-4xl mx-auto border-[12px] border-double border-[#D4AF37] p-8 sm:p-14 bg-gradient-to-br from-[#0a1128] via-[#001f54] to-[#0a1128] rounded-2xl shadow-[0_0_35px_rgba(243,167,18,0.15)] relative overflow-hidden"
      >
        {/* Decorative corner pieces */}
        <div className="absolute top-0 left-0 w-8 h-8 bg-[#D4AF37] opacity-60"></div>
        <div className="absolute top-0 right-0 w-8 h-8 bg-[#D4AF37] opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 bg-[#D4AF37] opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#D4AF37] opacity-60"></div>

        <div className="border border-[rgba(243,167,18,0.3)] p-6 sm:p-10 rounded-lg">
          <span 
            className="text-xs font-bold tracking-[0.25em] text-[#F3A712] uppercase mb-4 block"
            style={{ fontFamily: 'var(--font-alt)' }}
          >
            Special Appreciation Certificate
          </span>

          <h1 
            className="text-3xl sm:text-5xl font-black text-white mb-6 uppercase tracking-wider"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            WORLD'S BEST FATHER AWARD 🏆
          </h1>

          <p className="text-[#94a3b8] italic text-base sm:text-lg mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            This digital certificate is proudly presented to
          </p>

          <h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F3A712] glow-text-gold tracking-wide mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {recipient}
          </h2>

          <div className="w-40 h-0.5 bg-[rgba(243,167,18,0.4)] mx-auto mb-6"></div>

          <p className="text-[#e2e8f0] text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-light mb-12">
            For being the most caring, supportive, hardworking, and inspiring father.<br />
            Your sacrifices, warmth, and guidance represent our family's greatest treasure.
          </p>

          <div className="grid grid-cols-2 gap-8 items-end max-w-md mx-auto pt-4 border-t border-[rgba(255,255,255,0.08)]">
            <div className="text-center">
              <span className="text-[#E63946] text-xl sm:text-2xl font-semibold italic block" style={{ fontFamily: 'var(--font-heading)' }}>
                Tanu Singh ❤️
              </span>
              <span className="text-[10px] sm:text-xs text-[#94a3b8] uppercase tracking-wider mt-1 block">
                Presented With Love
              </span>
            </div>
            <div className="text-center">
              <span className="text-white font-medium text-sm sm:text-base block">
                {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="text-[10px] sm:text-xs text-[#94a3b8] uppercase tracking-wider mt-1 block">
                Date Issued
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Certificate Actions */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={handlePrint}
          className="px-6 py-3 rounded-full bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] text-white hover:bg-[rgba(255,255,255,0.15)] transition-colors flex items-center gap-2 text-sm font-semibold cursor-pointer"
        >
          <Printer size={16} /> Print / Save PDF
        </button>

        <button
          onClick={handleDownloadPNG}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-[#F3A712] to-[#D4AF37] text-[#0a1128] hover:scale-105 transition-transform flex items-center gap-2 text-sm font-bold cursor-pointer shadow-md shadow-[rgba(243,167,18,0.2)] border-none"
        >
          <Download size={16} /> Download PNG Certificate
        </button>
      </div>
    </section>
  );
};

export default Award;
export { Award };
