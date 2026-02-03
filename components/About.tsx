import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Hello! I'm Vishwas, a developer with a passion for building beautiful and functional web applications. 
                My journey in web development began 5 years ago when I decided to turn my curiosity for how the internet works into a career.
              </p>
              <p>
                Fast-forward to today, and I've had the privilege of working at a fast-paced start-up, a design-focused agency, and a large corporation. 
                My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
              </p>
              <p>
                I thrive in environments where engineering meets design. Whether it's tweaking a UI animation to feel "just right" 
                or optimizing a database query to shave off milliseconds, I enjoy the entire process.
              </p>
            </div>
          </div>

          <div className="bg-card p-8 rounded-2xl border border-white/5 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-6">Technical Skills</h3>
            <div className="space-y-6">
              {SKILLS.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2 text-gray-300">
                      <span className="text-primary">{skill.icon}</span>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-dark rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
