import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronRight } from 'lucide-react';

// Components
import WelcomeLoader from './components/WelcomeLoader';
import MusicPlayer from './components/MusicPlayer';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import Counter from './components/Counter';
import Message from './components/Message';
import Bond from './components/Bond';
import Surprise from './components/Surprise';
import Award from './components/Award';
import AdminPanel from './components/AdminPanel';

// Scroll To Top on page navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Framer Motion transition wrapper for page turn effect
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -80 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

// Shared Book Chapters Navbar
const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const chapters = [
    { name: 'Ch 1: The Foundation', path: '/' },
    { name: 'Ch 2: Memories', path: '/memories' },
    { name: 'Ch 3: Shared Smiles', path: '/gallery' },
    { name: 'Ch 4: A Daughter\'s Word', path: '/letter' },
    { name: 'Ch 5: The Secret Gift', path: '/surprise' }
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[rgba(243,167,18,0.15)] bg-[rgba(10,17,40,0.85)] backdrop-blur-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand/Signature */}
        <Link 
          to="/" 
          className="text-lg font-bold tracking-wider text-white no-underline hover:text-[#F3A712] transition-colors flex items-center gap-2"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          <BookOpen className="text-[#F3A712]" size={20} />
          Papa's Memory Book <span className="text-[#E63946]">❤️</span>
        </Link>

        {/* Chapters Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-6">
          {chapters.map((ch, idx) => {
            const isActive = location.pathname === ch.path;
            return (
              <Link
                key={ch.path}
                to={ch.path}
                className={`text-xs font-semibold tracking-wider no-underline transition-all py-1.5 px-3 rounded-full border ${
                  isActive 
                    ? 'border-[#F3A712] bg-[rgba(243,167,18,0.08)] text-[#F3A712] glow-text-gold' 
                    : 'border-transparent text-[#94a3b8] hover:text-white'
                }`}
                style={{ fontFamily: 'var(--font-alt)' }}
              >
                {ch.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-slate-300 hover:text-white border-none bg-transparent cursor-pointer"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Chapters Links (Mobile menu) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pt-4 border-t border-[rgba(255,255,255,0.08)] flex flex-col gap-2"
          >
            {chapters.map((ch) => {
              const isActive = location.pathname === ch.path;
              return (
                <Link
                  key={ch.path}
                  to={ch.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-xs font-semibold tracking-wider no-underline py-2 px-4 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-[rgba(243,167,18,0.1)] text-[#F3A712]' 
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                  style={{ fontFamily: 'var(--font-alt)' }}
                >
                  {ch.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Transition Layout wrapper
const PageLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
};

// Animated Navigation Button at page bottom
const ContinueButton = ({ to, label }) => {
  return (
    <div className="py-16 text-center">
      <Link to={to} className="no-underline inline-block">
        <motion.button
          whileHover={{ scale: 1.05, x: 5 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-[#F3A712] to-[#D4AF37] text-[#0a1128] font-bold text-base shadow-lg shadow-[rgba(243,167,18,0.2)] border-none cursor-pointer flex items-center justify-center gap-3"
        >
          {label} <ChevronRight size={20} />
        </motion.button>
      </Link>
    </div>
  );
};

// Chapter 1: The Foundation
const Chapter1 = () => (
  <PageWrapper>
    <Hero />
    <About />
    <ContinueButton to="/memories" label="Continue to Chapter 2: Timeline" />
  </PageWrapper>
);

// Chapter 2: Timeline of Memories
const Chapter2 = ({ refreshTrigger }) => (
  <PageWrapper>
    <Timeline key={`timeline-${refreshTrigger}`} />
    <ContinueButton to="/gallery" label="Continue to Chapter 3: Gallery" />
  </PageWrapper>
);

// Chapter 3: Gallery of Smiles
const Chapter3 = ({ refreshTrigger }) => (
  <PageWrapper>
    <Gallery key={`gallery-${refreshTrigger}`} />
    <Counter />
    <ContinueButton to="/letter" label="Continue to Chapter 4: Letters" />
  </PageWrapper>
);

// Chapter 4: A Daughter's Word
const Chapter4 = () => (
  <PageWrapper>
    <Message />
    <Bond />
    <ContinueButton to="/surprise" label="Continue to Chapter 5: Secret Gift" />
  </PageWrapper>
);

// Chapter 5: The Secret Gift
const Chapter5 = ({ refreshTrigger }) => (
  <PageWrapper>
    <Surprise key={`surprise-${refreshTrigger}`} />
    <Award />
    
    {/* Final Goodbye Message */}
    <section className="py-24 px-6 relative max-w-4xl mx-auto text-center border-t border-[rgba(255,255,255,0.05)]">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="space-y-6"
      >
        <h2 
          className="text-3xl sm:text-5xl font-black text-white"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Thank You Papa ❤️
        </h2>
        <div className="w-16 h-0.5 bg-[#E63946] mx-auto rounded-full"></div>
        
        <div className="space-y-4 max-w-lg mx-auto pt-4 text-[#e2e8f0] font-light text-base sm:text-xl leading-relaxed italic">
          <p>"Har muskaan ke liye,"</p>
          <p>"har sacrifice ke liye,"</p>
          <p>"har dua ke liye,"</p>
          <p>"aur har us pal ke liye jab aap mere saath khade rahe."</p>
        </div>

        <p className="text-2xl sm:text-3xl font-extrabold text-[#F3A712] glow-text-gold tracking-wide pt-4" style={{ fontFamily: 'var(--font-heading)' }}>
          I Love You Papa ❤️😊
        </p>
      </motion.div>
    </section>
  </PageWrapper>
);

// Page routes wrapper to allow transition keying
const AnimatedRoutes = ({ refreshTrigger, triggerRefresh }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageLayout><Chapter1 /></PageLayout>} />
        <Route path="/memories" element={<PageLayout><Chapter2 refreshTrigger={refreshTrigger} /></PageLayout>} />
        <Route path="/gallery" element={<PageLayout><Chapter3 refreshTrigger={refreshTrigger} /></PageLayout>} />
        <Route path="/letter" element={<PageLayout><Chapter4 /></PageLayout>} />
        <Route path="/surprise" element={<PageLayout><Chapter5 refreshTrigger={refreshTrigger} /></PageLayout>} />
        <Route path="/award" element={<PageLayout><div className="py-12 bg-[#0a1128] min-h-screen flex items-center justify-center"><Award /></div></PageLayout>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const triggerRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        {showLoader ? (
          <WelcomeLoader onComplete={() => setShowLoader(false)} />
        ) : (
          <motion.div
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen flex flex-col"
          >
            {/* Background Music (Persists across page transitions) */}
            <MusicPlayer />

            {/* Mapped page transition routes */}
            <AnimatedRoutes refreshTrigger={refreshTrigger} triggerRefresh={triggerRefresh} />

            {/* Admin toggle panel */}
            <AdminPanel onRefreshData={triggerRefresh} />

            {/* Footer */}
            <footer className="py-8 text-center border-t border-[rgba(255,255,255,0.05)] bg-[rgba(10,17,40,0.95)] text-[#94a3b8] text-sm tracking-wide">
              <p>Made with ❤️ by Tanu Singh</p>
              <p className="text-[10px] text-slate-600 mt-1">© {new Date().getFullYear()} Vir Bahadur Singh Tribute. All rights reserved.</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
