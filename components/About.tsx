import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
             className="relative max-w-sm mx-auto md:max-w-none"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-2xl transform rotate-6 scale-105 opacity-50 blur-lg"></div>
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
               <img 
                 src="https://picsum.photos/600/600?grayscale" 
                 alt={personalInfo.name} 
                 className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
               />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
             <h3 className="text-2xl font-bold text-white mb-6">
                A journey of <span className="text-violet-400">curiosity</span> and <span className="text-fuchsia-400">code</span>.
             </h3>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                My interest in web development started back in 2012 when I decided to try editing custom themes — turns out hacking together HTML & CSS was pretty fun!
              </p>
              <p>
                {personalInfo.bio}
              </p>
              
              <div className="pt-4">
                  <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4">Tech Highlights</h4>
                  <ul className="grid grid-cols-2 gap-3">
                     {['Responsive Design', 'Cloud Native', 'Modern UI/UX', 'Performance'].map((item, idx) => (
                       <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                         <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500"></div>
                         {item}
                       </li>
                     ))}
                  </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;