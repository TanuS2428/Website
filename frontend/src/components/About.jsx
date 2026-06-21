import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Handshake, Star } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Shield className="text-[#F3A712]" size={36} />,
      title: 'Hardworking 💪',
      subtitle: 'Tireless Sacrifices',
      desc: 'Papa, aapne din-raat mehnat karke hamare har sapne ko poora kiya. Aapki is hard work aur dedication se maine seekha hai ki mushkilon se kaise lada jata hai.'
    },
    {
      icon: <Heart className="text-[#E63946]" size={36} />,
      title: 'Caring ❤️',
      subtitle: 'Unconditional Warmth',
      desc: 'Aapka gussa toh sirf ek bahana hota hai, andar se aapka dil hamare liye beinteha pyaar aur care se bhara hua hai. Aapki godi duniya ki sabse safe jagah hai.'
    },
    {
      icon: <Handshake className="text-[#3a86c8]" size={36} />,
      title: 'Supportive 🤝',
      subtitle: 'My Strongest Pillar',
      desc: 'Jab bhi main raste mein thak gayi ya mujhe koi doubt hua, aap hamesha peeche se bole—"Beta, aage badho main tumhare saath hoon." Aap mere sabse bade supporter hain.'
    },
    {
      icon: <Star className="text-[#F3A712]" size={36} />,
      title: 'Inspirational ⭐',
      subtitle: 'My Ultimate Guide',
      desc: 'Aapki sikhayi hui baatein, aapka patience aur aapki jeene ki seekh mujhe har roz ek behtar insaan banne ki inspiration deti hain. Aap hi mere asli superhero hain.'
    }
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto relative">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.2em] text-[#F3A712] mb-2"
          style={{ fontFamily: 'var(--font-alt)' }}
        >
          My Pillar of Strength
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-bold text-white tracking-wide"
        >
          Why You Mean The World To Me
        </motion.h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#F3A712] to-[#E63946] mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass-card p-8 flex flex-col justify-between border border-[rgba(243,167,18,0.15)] bg-[rgba(10,17,40,0.65)] backdrop-blur-md rounded-2xl hover:border-[rgba(243,167,18,0.4)] hover:shadow-[0_12px_32px_rgba(243,167,18,0.1)] transition-all duration-300"
          >
            <div>
              <div className="mb-6 w-16 h-16 rounded-xl flex items-center justify-center bg-[rgba(243,167,18,0.08)] border border-[rgba(243,167,18,0.12)]">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                {card.title}
              </h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8] mb-4" style={{ fontFamily: 'var(--font-alt)' }}>
                {card.subtitle}
              </p>
              <p className="text-[#e2e8f0] text-sm font-light leading-relaxed">
                {card.desc}
              </p>
            </div>
            
            <div className="mt-8 flex justify-end">
              <span className="text-[#F3A712] text-xs font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                I Love You
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
