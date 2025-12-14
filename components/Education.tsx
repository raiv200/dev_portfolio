import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/constants';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white mb-12"
        >
          Education
        </motion.h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 p-4 hover:bg-neutral-900/30 rounded-xl transition-colors"
            >
              <div className="p-3 bg-neutral-900 rounded-full border border-neutral-800 text-emerald-500">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{edu.institution}</h3>
                <p className="text-emerald-400 font-medium">{edu.degree}, {edu.field}</p>
                <div className="flex items-center gap-3 mt-1 text-sm text-neutral-500 font-mono">
                    <span>{edu.duration}</span>
                    <span>•</span>
                    <span>{edu.grade}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;