import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/constants';
import AwsIcon from '../assets/aws-icon.png';
import VercelIcon from '../assets/vercel-icon.png';
import ExpressIcon from '../assets/express-icon.png';
import NextjsIcon from '../assets/nextjs-icon.png';

// Updated the skill mapping to include name and localPath properties
const skillIconMap: { [key: string]: { name: string; localIcon?: string } } = {
  "React": { name: "react" },
  "TypeScript": { name: "typescript" },
  "Tailwind CSS": { name: "tailwindcss" },
  "Next.js": { name: "nextdotjs" ,localIcon:NextjsIcon},
  "Framer Motion": { name: "framermotion" },
  "Redux": { name: "redux" },
  "Node.js": { name: "nodedotjs" },
  "Express": { name: "express", localIcon: ExpressIcon },
  "Python": { name: "python" },
  "FastAPI": { name: "fastapi" },
  "GraphQL": { name: "graphql" },
  "PostgreSQL": { name: "postgresql" },
  "MongoDB": { name: "mongodb" },
  "Redis": { name: "redis" },
  "Prisma": { name: "prisma" },
  "Git": { name: "git" },
  "Docker": { name: "docker" },
  "AWS": { name: "amazonaws", localIcon: AwsIcon },
  "Vercel": { name: "vercel" ,localIcon:VercelIcon},
  "Jest": { name: "jest" },
  "CI/CD": { name: "githubactions" },
  "HTML": { name: "html5" },
  "CSS": { name: "css3" },
  "Bootstrap": { name: "bootstrap" }
};



const SkillCard: React.FC<{ name: string }> = ({ name }) => {
  const skillIcon = skillIconMap[name];
  const iconUrl = skillIcon?.localIcon || `https://cdn.simpleicons.org/${skillIcon?.name}`;

  return (
    <div className="group flex items-center gap-4 p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 hover:border-emerald-500/30 hover:bg-neutral-900 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/10">
      {/* Icon Container - Square with border radius as requested */}
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-neutral-950 border border-neutral-800 group-hover:border-emerald-500/20 transition-colors">
        <img 
          src={iconUrl} 
          alt={`${name} icon`}
          className="w-6 h-6 transition-all duration-300"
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
      <div className="max-w-6xl mx-auto px-24">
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