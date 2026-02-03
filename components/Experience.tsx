import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Work Experience</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">My professional journey and the companies I've had the pleasure to work with.</p>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0 md:border-none space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className="md:flex items-start justify-between group">
              {/* Timeline dot for desktop (hidden on mobile, handled by border-l above) */}
              
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="md:w-5/12 md:text-right md:pr-12 mb-2 md:mb-0 pl-8 md:pl-0 relative"
              >
                {/* Dot for mobile */}
                <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary md:hidden ring-4 ring-dark"></span>
                
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                <h4 className="text-lg text-primary font-medium">{exp.company}</h4>
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-white/5 text-sm text-gray-400 border border-white/10">
                  {exp.period}
                </span>
              </motion.div>

              {/* Center Line Graphics for Desktop */}
              <div className="hidden md:flex flex-col items-center justify-center w-2/12 relative">
                <div className="w-px h-full bg-white/10 absolute top-0 bottom-0"></div>
                <div className="w-10 h-10 rounded-full bg-card border border-white/10 z-10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                  <Briefcase size={18} />
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="md:w-5/12 md:pl-12 pl-8"
              >
                <ul className="list-disc list-outside space-y-2 text-gray-400 marker:text-primary/50">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
