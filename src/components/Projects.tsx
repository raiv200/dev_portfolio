import React from "react";
import { motion } from "framer-motion";
import { projects } from "../data/constants";
import { ExternalLink, Github, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4"
        >
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-neutral-400 max-w-lg">
              A selection of projects that demonstrate my ability to solve
              complex problems.
            </p>
          </div>
          <a
            href={projects[0]?.githubLink}
            className="text-emerald-400 text-sm font-medium hover:text-emerald-300 flex items-center gap-2 transition-colors"
          >
            View all on GitHub <ExternalLink size={14} />
          </a>
        </motion.div>

        <div className="grid gap-24">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                {/* Browser Window Frame */}
                <div
                  className={`relative rounded-xl bg-neutral-900 border border-neutral-800 overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-emerald-500/20 group-hover:shadow-emerald-900/20 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-1.5 px-4 py-3 bg-[#0F0F0F] border-b border-neutral-800">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 group-hover:bg-red-500 transition-colors"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 group-hover:bg-yellow-500 transition-colors"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 group-hover:bg-green-500 transition-colors"></div>
                  </div>
                  <div className="aspect-video relative overflow-hidden bg-neutral-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity"></div>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`${
                    index % 2 === 1 ? "lg:order-1 lg:text-right" : ""
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 mb-4 ${
                      index % 2 === 1 ? "lg:justify-end" : ""
                    }`}
                  >
                    <span className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-emerald-500 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                      <Layers size={18} />
                    </span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-neutral-400 leading-relaxed mb-8 text-base">
                    {project.longDescription}
                  </p>

                  <div
                    className={`flex flex-wrap gap-2 mb-8 ${
                      index % 2 === 1 ? "lg:justify-end" : ""
                    }`}
                  >
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-lg text-xs font-medium hover:border-emerald-500/30 hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`flex gap-4 ${
                      index % 2 === 1 ? "lg:justify-end" : ""
                    }`}
                  >
                    {project.liveLink !== "" && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-black rounded-lg hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 text-sm font-semibold"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}

                    <a
                      href={project.githubLink}
                      target="_blank"
                      className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-lg hover:bg-neutral-200 transition-colors text-sm font-semibold"
                    >
                      <FaGithub size={16} />
                      Source
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
