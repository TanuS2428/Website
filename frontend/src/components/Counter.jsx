import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const SingleCounter = ({ icon, target, title, startTrigger }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;

    let start = 0;
    const end = parseInt(target, 10);
    if (start === end) return;

    // Calculate dynamic duration based on target size (higher values speed up)
    const duration = 2000; // 2 seconds total animation
    const incrementTime = Math.max(Math.floor(duration / end), 1);
    
    let timer;
    if (end < 100) {
      // Linear count up for small numbers
      timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) {
          clearInterval(timer);
        }
      }, incrementTime);
    } else {
      // Smooth frame-based acceleration count up for larger numbers
      let startTime = null;
      
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // Ease-out function
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(easeProgress * end);
        setCount(currentCount);
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };
      
      window.requestAnimationFrame(step);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [startTrigger, target]);

  return (
    <div className="glass-card p-6 flex flex-col items-center border border-[rgba(243,167,18,0.15)] bg-[rgba(10,17,40,0.5)] rounded-2xl relative overflow-hidden group">
      <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-2">
        {count.toLocaleString()}+
      </h3>
      <p 
        className="text-[#94a3b8] text-xs font-semibold uppercase tracking-wider text-center" 
        style={{ fontFamily: 'var(--font-alt)' }}
      >
        {title}
      </p>
    </div>
  );
};

const Counter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stats = [
    { icon: '❤️', target: '19', title: 'Years Together' },
    { icon: '📸', target: '500', title: 'Memories Created' },
    { icon: '📚', target: '100', title: 'Lessons Learned' },
    { icon: '😊', target: '10000', title: 'Smiles Shared' }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-20 px-6 max-w-5xl mx-auto relative"
    >
      <div className="text-center mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.2em] text-[#F3A712] mb-2"
          style={{ fontFamily: 'var(--font-alt)' }}
        >
          By The Numbers
        </motion.p>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-white tracking-wide"
        >
          Reasons Why I Love My Papa ❤️
        </motion.h2>
        <div className="w-16 h-0.5 bg-[#F3A712] mx-auto mt-3 rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <SingleCounter 
            key={idx} 
            icon={stat.icon} 
            target={stat.target} 
            title={stat.title} 
            startTrigger={isVisible} 
          />
        ))}
      </div>
    </section>
  );
};

export default Counter;
