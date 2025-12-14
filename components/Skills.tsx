import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/constants';

// Helper function to get simple icon URLs based on skill name
const getIconSlug = (name: string): string => {
  const map: { [key: string]: string } = {
    "React": "react",
    "TypeScript": "typescript",
    "Tailwind CSS": "tailwindcss",
    "Next.js": "nextdotjs",
    "Framer Motion": "framermotion",
    "Redux": "redux",
    "Node.js": "nodedotjs",
    "Express": "express",
    "Python": "python",
    "FastAPI": "fastapi",
    "GraphQL": "graphql",
    "PostgreSQL": "postgresql",
    "MongoDB": "mongodb",
    "Redis": "redis",
    "Prisma": "prisma",
    "Git": "git",
    "Docker": "docker",
    "AWS": "amazonaws",
    "Vercel": "vercel",
    "Jest": "jest",
    "CI/CD": "githubactions", // Using GitHub Actions as a proxy for CI/CD icon
    "HTML": "html5",
    "CSS": "css3",
    "Bootstrap": "bootstrap"
  };
  
  return map[name] || name.toLowerCase().replace(/[^a-z0-9]/g, '');
};

const SkillCard: React.FC<{ name: string }> = ({ name }) => {
  const iconUrl = `https://cdn.simpleicons.org/${getIconSlug(name)}`;
  
  return (
    <div className="group flex items-center gap-4 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-emerald-500/30 hover:bg-neutral-900 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/10">
      {/* Icon Container - Square with border radius as requested */}
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-neutral-950 border border-neutral-800 group-hover:border-emerald-500/20 transition-colors">
        <img 
          src={iconUrl} 
          alt={`${name} icon`}
          className="w-5 h-5 transition-all duration-300"
          onError={(e) => {
            // Fallback for missing icons
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
      
      <span className="text-sm font-semibold text-neutral-400 group-hover:text-white transition-colors">
        {name}
      </span>
    </div>
  );
};

const Skills: React.FC = () => {
  const categories = [
    { title: "Frontend", data: skills.frontend, color: "emerald" },
    { title: "Backend", data: skills.backend, color: "emerald" },
    { title: "Database", data: skills.databases, color: "emerald" },
    { title: "Tools & DevOps", data: skills.tools, color: "emerald" }
  ];

  return (
    <section id="skills" className="py-24 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Technical Skills</h2>
          <p className="text-neutral-400 max-w-xl">
            A comprehensive list of the technologies, languages, and tools I use to build digital products.
          </p>
        </motion.div>
        
        {/* Changed to 1 column grid as requested */}
        <div className="grid grid-cols-1 gap-12">
          {categories.map((category, idx) => (
            <motion.div 
               key={category.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
            >
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-8 h-[1px] bg-emerald-500"></div>
                   <h3 className="text-xl font-bold text-white tracking-wide">
                      {category.title}
                   </h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {category.data.map(skill => (
                      <SkillCard key={skill} name={skill} />
                    ))}
                </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;