import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, School, Gift, Heart, GraduationCap } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const IMAGE_BASE_URL = API_BASE_URL.replace('/api', '');

const defaultMemories = [
  {
    _id: 'default-1',
    year: 'March 2009',
    title: 'School Admission',
    description: 'Papa ne mera haath pakad kar mujhe school mein admission dilaya. Yeh meri zindagi ke sabse important safaron mein se ek tha.',
    imageUrl: '',
    icon: <School size={20} />
  },
  {
    _id: 'default-2',
    year: '7 March',
    title: "Father's Birthday",
    description: 'Ek khaas din jis din mere superhero is duniya mein aaye.',
    imageUrl: '/uploads/father_birthday.jpg',
    icon: <Gift size={20} />
  },
  {
    _id: 'default-3',
    year: '13 March',
    title: 'My Birthday',
    description: 'Hum dono ka birthday ek hi month mein aata hai, jo March ko mere liye aur bhi special bana deta hai.',
    imageUrl: '/uploads/my_birthday.jpg',
    icon: <Heart size={20} />
  },
  {
    _id: 'default-4',
    year: '4 September 2024',
    title: 'College Admission',
    description: 'Papa ne mujhe college mein admission dilaya aur mere sapno ko ek nayi udaan di.',
    imageUrl: '/uploads/college_admission.jpg',
    icon: <GraduationCap size={20} />
  }
];

const getIconForTitle = (title) => {
  const lowercaseTitle = title.toLowerCase();
  if (lowercaseTitle.includes('school')) return <School size={20} />;
  if (lowercaseTitle.includes('college')) return <GraduationCap size={20} />;
  if (lowercaseTitle.includes('birthday') && lowercaseTitle.includes('father')) return <Gift size={20} />;
  if (lowercaseTitle.includes('birthday')) return <Heart size={20} />;
  return <Calendar size={20} />;
};

const Timeline = () => {
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/memories`);
        if (response.data && response.data.length > 0) {
          const formatted = response.data.map(item => ({
            ...item,
            icon: getIconForTitle(item.title)
          }));
          setMemories(formatted);
        } else {
          setMemories(defaultMemories);
        }
      } catch (error) {
        console.error('Error fetching memories, using default seed info', error);
        setMemories(defaultMemories);
      } finally {
        setLoading(false);
      }
    };

    fetchMemories();
  }, []);

  return (
    <section id="timeline" className="py-24 px-6 relative bg-gradient-to-b from-[#0a1128] via-[#001f54] to-[#0a1128]">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[rgba(243,167,18,0.03)] filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.2em] text-[#F3A712] mb-2"
            style={{ fontFamily: 'var(--font-alt)' }}
          >
            Chronicle of Love
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-bold text-white tracking-wide"
          >
            Memories Timeline 
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F3A712] to-[#E63946] mx-auto mt-4 rounded-full"></div>
        </div>

        {loading ? (
          <div className="text-center py-10">
            <div className="inline-block w-8 h-8 border-4 border-t-[#F3A712] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-[#94a3b8] mt-2">Loading memories...</p>
          </div>
        ) : (
          <div className="relative border-l-2 border-[rgba(243,167,18,0.25)] ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 max-w-4xl">
            {memories.map((memory, index) => {
              const isEven = index % 2 === 0;
              // Build absolute image path
              const imageUrl = memory.imageUrl && memory.imageUrl.startsWith('/uploads')
                ? `${IMAGE_BASE_URL}${memory.imageUrl}`
                : memory.imageUrl;

              return (
                <div key={memory._id || index} className="relative mb-16 md:mb-24 pl-8 md:pl-0">
                  {/* Timeline bullet node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="absolute left-[-17px] md:left-1/2 md:-translate-x-1/2 top-2 z-10 w-8 h-8 rounded-full border-2 border-[#F3A712] bg-[#0a1128] text-[#F3A712] flex items-center justify-center shadow-[0_0_12px_rgba(243,167,18,0.4)]"
                  >
                    {memory.icon || <Calendar size={16} />}
                  </motion.div>

                  {/* Card Container */}
                  <div className={`w-full md:w-[calc(50%-2rem)] ${isEven ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8 text-left md:text-right'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="glass-card p-6 border border-[rgba(243,167,18,0.12)] hover:border-[rgba(243,167,18,0.35)] shadow-md transition-all duration-300 group"
                    >
                      {/* Year badge */}
                      <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-[#0a1128] bg-gradient-to-r from-[#F3A712] to-[#D4AF37] rounded-full shadow-[0_0_8px_rgba(243,167,18,0.2)]">
                        {memory.year}
                      </span>
                      
                      <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                        {memory.title}
                      </h3>

                      {memory.imageUrl && (
                        <div className="overflow-hidden rounded-xl mb-4 max-h-56 relative border border-[rgba(255,255,255,0.05)] shadow-sm">
                          <img
                            src={imageUrl}
                            alt={memory.title}
                            onError={(e) => {
                              // If image load fails, hide or use simple color box
                              e.target.style.display = 'none';
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}

                      <p className="text-[#e2e8f0] text-sm font-light leading-relaxed">
                        {memory.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Timeline;
export { defaultMemories };
