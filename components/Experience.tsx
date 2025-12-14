import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/constants';
import { Calendar } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#050505]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-white mb-12"
        >
          Work Experience
        </motion.h2>

        <div className="relative ml-3 space-y-12">
          {/* Animated Beam Line */}
          <div className="absolute top-0 bottom-0 left-0 w-px bg-neutral-800 overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent via-emerald-500 to-transparent animate-beam opacity-70"></div>
          </div>

          {experience.map((job, index) => (
            <motion.div 
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-full bg-[#050505] border border-emerald-500 z-10">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping"></div>
              </div>
              
              <div className="group relative p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-emerald-500/30 hover:bg-neutral-900/60 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{job.title}</h3>
                    <div className="text-neutral-400 font-medium">{job.company}</div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 bg-neutral-950 px-3 py-1 rounded-lg border border-neutral-800">
                    <Calendar size={12} />
                    {job.duration}
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {job.description.map((desc, i) => (
                    <li key={i} className="text-neutral-400 text-sm leading-relaxed flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-600 shrink-0"></span>
                      {desc}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800/50">
                  {job.technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-neutral-500 bg-neutral-950 rounded border border-neutral-800 group-hover:border-emerald-500/20 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;