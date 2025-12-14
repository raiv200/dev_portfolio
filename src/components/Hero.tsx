import React, { useState, useEffect } from 'react';
import { personalInfo, socialLinks } from '../data/constants';
import { Download, Mail, ArrowRight, Terminal } from 'lucide-react';
import { FaGithub,FaLinkedin } from "react-icons/fa6";

import { motion, AnimatePresence } from 'framer-motion';

const Hero: React.FC = () => {
  const words = ["digital", "scalable", "performant", "secure"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 bg-[#050505] overflow-hidden relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[bottom_1px_center] mask-image-linear-gradient(to_bottom,transparent,black,transparent) pointer-events-none" />
      
      {/* Subtle Glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[4000ms]" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Increased horizontal padding: px-8 md:px-20 lg:px-32 */}
      <div className="max-w-[1600px] mx-auto px-8 md:px-20 lg:px-32 w-full grid lg:grid-cols-2 gap-32 items-center relative z-10">
        
        {/* Left Column: Text Info */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for hire
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-6xl font-bold text-white mb-8 tracking-tight leading-[1.1]">
            <span className="whitespace-nowrap">
              Building{' '}
              {/* Dynamic Text */}
              <span className="relative inline-flex h-[1.1em] w-[11ch] overflow-hidden align-bottom text-emerald-400">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute inset-0 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-500"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            {/* Force 'experiences' to next line always */}
            <span className="block mt-2">experiences.</span>
          </h1>
          
          <p className="text-neutral-400 text-[15px] leading-relaxed max-w-xl mb-10">
            I'm <span className="text-white font-medium">{personalInfo.name}</span>, a {personalInfo.title} based in {personalInfo.location}. 
            {personalInfo.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a 
              href="#projects"
              className="flex items-center gap-2 px-8 py-3.5 bg-white text-black rounded-xl font-medium hover:bg-neutral-200 transition-colors shadow-lg shadow-white/5"
            >
              View Work
              <ArrowRight size={18} />
            </a>
            <a 
              href={personalInfo.resumeLink}
              className="flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white border border-neutral-800 rounded-xl font-medium hover:bg-neutral-800 transition-colors"
            >
              <Download size={18} />
              Resume
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
             <a href={socialLinks.github || "#"} target="_blank" className="text-neutral-500 hover:text-white transition-colors">
                <FaGithub size={24} />
             </a>
             <a href={socialLinks.linkedin || "#"} target="_blank" className="text-neutral-500 hover:text-white transition-colors">
                <FaLinkedin size={24} />
             </a>
             <a href={`mailto:${personalInfo.email}`}  className="text-neutral-500 hover:text-white transition-colors">
                <Mail size={24} />
             </a>
          </div>
        </motion.div>

        {/* Right Column: Code/Concept Visual - Now wider */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-xl border border-neutral-800 bg-[#0A0A0A]/90 backdrop-blur shadow-2xl overflow-hidden group hover:border-emerald-500/20 transition-colors duration-500">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-[#0F0F0F]">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
               </div>
               <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
                  <Terminal size={12} />
                  developer.tsx
               </div>
               <div className="w-10"></div> 
            </div>

            {/* Code Content */}
            <div className="p-6 md:p-8 overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed">
                <code className="block">
                  <span className="text-purple-400">const</span> <span className="text-emerald-400">portfolio</span> <span className="text-neutral-400">=</span> <span className="text-yellow-400">{`{`}</span>{'\n'}
                  
                  <span className="text-neutral-600 select-none">  1</span>   <span className="text-blue-400">name</span>: <span className="text-emerald-300">'{personalInfo.name}'</span>,{'\n'}
                  <span className="text-neutral-600 select-none">  2</span>   <span className="text-blue-400">title</span>: <span className="text-emerald-300">'{personalInfo.title}'</span>,{'\n'}
                  <span className="text-neutral-600 select-none">  3</span>   <span className="text-blue-400">location</span>: <span className="text-emerald-300">'{personalInfo.location}'</span>,{'\n'}
                  <span className="text-neutral-600 select-none">  4</span>   <span className="text-blue-400">traits</span>: <span className="text-yellow-400">[</span>{'\n'}
                  <span className="text-neutral-600 select-none">  5</span>     <span className="text-emerald-300">'Clean Code'</span>,{'\n'}
                  <span className="text-neutral-600 select-none">  6</span>     <span className="text-emerald-300">'User Centric'</span>,{'\n'}
                  <span className="text-neutral-600 select-none">  7</span>     <span className="text-emerald-300">'Scalable'</span>{'\n'}
                  <span className="text-neutral-600 select-none">  8</span>   <span className="text-yellow-400">]</span>,{'\n'}
                  <span className="text-neutral-600 select-none">  9</span>   <span className="text-blue-400">status</span>: <span className="text-purple-400">async</span> () <span className="text-purple-400">=&gt;</span> <span className="text-yellow-400">{`{`}</span>{'\n'}
                  <span className="text-neutral-600 select-none"> 10</span>     <span className="text-purple-400">while</span>(<span className="text-orange-400">true</span>) <span className="text-yellow-400">{`{`}</span>{'\n'}
                  <span className="text-neutral-600 select-none"> 11</span>       <span className="text-purple-400">await</span> <span className="text-blue-300">shipQualitySoftware</span>();{'\n'}
                  <span className="text-neutral-600 select-none"> 12</span>     <span className="text-yellow-400">{`}`}</span>{'\n'}
                  <span className="text-neutral-600 select-none"> 13</span>   <span className="text-yellow-400">{`}`}</span>{'\n'}
                  <span className="text-neutral-400 select-none"> 14</span> <span className="text-yellow-400">{`}`}</span>;
                </code>
              </pre>
            </div>

            {/* Footer Status Bar */}
             <div className="flex items-center justify-between px-4 py-2 bg-[#0F0F0F] border-t border-neutral-800 text-xs text-neutral-500 font-mono">
                <div className="flex items-center gap-3">
                   <span>main*</span>
                   <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Online</span>
                </div>
                <div>TypeScript React</div>
             </div>
          </div>
          
          {/* Floating Element decorations */}
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center shadow-xl animate-bounce delay-700">
             <span className="text-3xl">🚀</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;