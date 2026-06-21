import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Eye, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const IMAGE_BASE_URL = API_BASE_URL.replace('/api', '');

const Surprise = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  // Stages of unlocked flow:
  // 1: Show "Welcome Papa ❤️"
  // 2: Reveal image + message + trigger celebrations
  const [stage, setStage] = useState(0);
  const [secretImageUrl, setSecretImageUrl] = useState('/uploads/secret_surprise.jpg');
  const [loading, setLoading] = useState(false);

  const triggerCelebration = () => {
    // Massive explosion
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#F3A712', '#D4AF37', '#E63946', '#D90429', '#ffffff']
    });

    // Side cannons firing repeatedly
    const end = Date.now() + 4 * 1000;
    const interval = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);

      confetti({
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#F3A712', '#D4AF37', '#E63946', '#D90429']
      });
    }, 250);
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!password.trim()) return;

    setLoading(true);
    setError('');

    const formattedPassword = password.trim();

    try {
      const response = await axios.post(`${API_BASE_URL}/photos/check-password`, {
        password: formattedPassword
      });

      if (response.data.success) {
        if (response.data.photos && response.data.photos.length > 0) {
          const secretPhoto = response.data.photos[0];
          const fullUrl = secretPhoto.url.startsWith('/uploads')
            ? `${IMAGE_BASE_URL}${secretPhoto.url}`
            : secretPhoto.url;
          setSecretImageUrl(fullUrl);
        } else {
          // If database is connected but no secret photo was seeded, use default path
          setSecretImageUrl(`${IMAGE_BASE_URL}/uploads/secret_surprise.jpg`);
        }
        startSurpriseFlow();
      } else {
        setError('Incorrect password, please try again ❤️');
      }
    } catch (err) {
      console.warn('API verification failed, verifying locally...', err);
      // Fallback local password validation
      if (formattedPassword === 'papa@123') {
        // Fallback local url
        setSecretImageUrl('/uploads/secret_surprise.jpg');
        startSurpriseFlow();
      } else {
        setError('Incorrect password, please try again ❤️');
      }
    } finally {
      setLoading(false);
    }
  };

  const startSurpriseFlow = () => {
    setIsUnlocked(true);
    setStage(1);

    // Step 2: Show Welcome Papa ❤️, then wait 2 seconds and switch to Stage 2 (Reveal)
    setTimeout(() => {
      setStage(2);
      // Trigger confetti & sparkles on step 2
      setTimeout(() => {
        triggerCelebration();
      }, 300);
    }, 2000);
  };

  return (
    <section id="surprise" className="py-24 px-6 relative max-w-5xl mx-auto min-h-[600px] flex items-center justify-center">
      {/* Background glow effects */}
      {isUnlocked && stage === 2 && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[rgba(243,167,18,0.06)] filter blur-[150px] animate-pulse"></div>
        </div>
      )}

      <div className="w-full z-10">
        <AnimatePresence mode="wait">
          {/* Password Gate */}
          {!isUnlocked && (
            <motion.div
              key="gate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card max-w-md mx-auto p-8 border border-[rgba(243,167,18,0.2)] bg-[rgba(10,17,40,0.85)] text-center shadow-2xl rounded-3xl"
            >
              <div className="w-16 h-16 rounded-full bg-[rgba(243,167,18,0.08)] border border-[rgba(243,167,18,0.2)] flex items-center justify-center mx-auto mb-6 text-[#F3A712]">
                <Lock size={28} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Secret Surprise 🎁
              </h2>
              <p className="text-sm text-[#94a3b8] mb-6">
                Enter the secret password to reveal Papa's special surprise!
              </p>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter password (papa@123)..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-3.5 rounded-xl border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] text-white text-center focus:border-[#F3A712] focus:outline-none transition-colors"
                    disabled={loading}
                  />
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[#E63946] text-xs font-semibold"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F3A712] to-[#D4AF37] text-[#0a1128] font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md shadow-[rgba(243,167,18,0.2)] border-none cursor-pointer flex items-center justify-center gap-2"
                >
                  {loading ? 'Opening...' : 'Unlock Surprise 💖'}
                </button>
              </form>
            </motion.div>
          )}

          {/* Stage 1: Welcome Screen (Wait 2 seconds) */}
          {isUnlocked && stage === 1 && (
            <motion.div
              key="welcome-papa"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                🎁
              </motion.div>
              <h1 
                className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-[#F3A712] to-[#E63946] bg-clip-text text-transparent filter drop-shadow-[0_0_12px_rgba(243,167,18,0.4)]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Welcome Papa ❤️
              </h1>
              <p className="text-[#94a3b8] text-sm mt-4 tracking-wider animate-pulse">
                Unboxing something special for you...
              </p>
            </motion.div>
          )}

          {/* Stage 2: Reveal Secret Image + Messages */}
          {isUnlocked && stage === 2 && (
            <motion.div
              key="reveal-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-card max-w-3xl mx-auto p-6 sm:p-10 border border-[#F3A712] bg-[rgba(10,17,40,0.85)] rounded-3xl shadow-2xl relative overflow-hidden"
              style={{ boxShadow: '0 0 40px rgba(243, 167, 18, 0.15)' }}
            >
              {/* Gold corners */}
              <div className="absolute top-4 left-4 text-[#F3A712] opacity-40"><Sparkles size={20} /></div>
              <div className="absolute bottom-4 right-4 text-[#F3A712] opacity-40"><Sparkles size={20} /></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Secret Image Frame */}
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-lg shadow-[rgba(0,0,0,0.5)] bg-slate-900 aspect-[4/5] sm:aspect-square relative flex items-center justify-center"
                >
                  <img
                    src={secretImageUrl}
                    alt="Secret surprise"
                    onError={(e) => {
                      // Fallback local image copy in case server uploads are not found
                      e.target.src = '/uploads/secret_surprise.jpg';
                    }}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Emotional Message */}
                <div className="text-left md:pl-4">
                  <div className="flex justify-center md:justify-start mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E63946] text-white tracking-wider uppercase animate-pulse">
                      Special Gift 💝
                    </span>
                  </div>

                  <div className="space-y-6">
                    <p className="text-xl sm:text-2xl font-medium text-white leading-relaxed">
                      "Papa 😊, aap bahut acche ho ❤️"
                    </p>
                    <p className="text-lg sm:text-xl text-[#e2e8f0] font-light leading-relaxed">
                      "Jab-jab mujhe aapki zarurat thi,<br />
                      aap hamesha mere saath the 🤗"
                    </p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#F3A712] glow-text-gold tracking-wide pt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                      I Love You Papa ❤️😊
                    </p>
                  </div>
                  
                  <div className="mt-8 flex justify-center md:justify-start">
                    <button
                      onClick={triggerCelebration}
                      className="px-6 py-2.5 rounded-full border border-[#F3A712] bg-transparent text-[#F3A712] hover:bg-[#F3A712] hover:text-[#0a1128] font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer shadow-sm shadow-[rgba(243,167,18,0.1)]"
                    >
                      Celebrate Again 🎉
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Surprise;
