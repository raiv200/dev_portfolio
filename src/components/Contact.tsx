import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo, socialLinks } from '../data/constants';
import { Mail, MapPin, Phone, Linkedin, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#050505] border-t border-neutral-900">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
             <h2 className="text-3xl font-bold text-white mb-2">Contact Me</h2>
             <p className="text-neutral-400 mb-12">Let's build something great together.</p>

             <div className="grid sm:grid-cols-2 gap-6">
                 {/* Email Card */}
                 <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:border-emerald-500/50 hover:bg-neutral-900 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.2)] transition-all duration-300 group">
                     <div className="mb-4 p-3 bg-neutral-950 rounded-lg w-fit text-emerald-500 border border-neutral-800 group-hover:border-emerald-500/30 transition-colors">
                         <Mail size={24} />
                     </div>
                     <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                     <a href={`mailto:${personalInfo.email}`} className="text-neutral-400 text-sm group-hover:text-emerald-400 transition-colors">
                         {personalInfo.email}
                     </a>
                 </div>

                 {/* Phone Card */}
                 <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:border-emerald-500/50 hover:bg-neutral-900 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.2)] transition-all duration-300 group">
                     <div className="mb-4 p-3 bg-neutral-950 rounded-lg w-fit text-emerald-500 border border-neutral-800 group-hover:border-emerald-500/30 transition-colors">
                         <Phone size={24} />
                     </div>
                     <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
                     <p className="text-neutral-400 text-sm">
                         {personalInfo.phone}
                     </p>
                 </div>

                  {/* Location Card */}
                 <div className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:border-emerald-500/50 hover:bg-neutral-900 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.2)] transition-all duration-300 group">
                     <div className="mb-4 p-3 bg-neutral-950 rounded-lg w-fit text-emerald-500 border border-neutral-800 group-hover:border-emerald-500/30 transition-colors">
                         <MapPin size={24} />
                     </div>
                     <h3 className="text-lg font-bold text-white mb-1">Location</h3>
                     <p className="text-neutral-400 text-sm">
                         {personalInfo.location}
                     </p>
                 </div>

                  {/* LinkedIn Card */}
                 <a href={socialLinks.linkedin} className="p-6 bg-neutral-900/50 border border-neutral-800 rounded-xl hover:border-emerald-500/50 hover:bg-neutral-900 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.2)] transition-all duration-300 group block cursor-pointer">
                     <div className="mb-4 p-3 bg-neutral-950 rounded-lg w-fit text-emerald-500 border border-neutral-800 group-hover:border-emerald-500/30 transition-colors">
                         <Linkedin size={24} />
                     </div>
                     <div className="flex items-center justify-between">
                         <h3 className="text-lg font-bold text-white mb-1">LinkedIn</h3>
                         <ExternalLink size={16} className="text-neutral-600 group-hover:text-emerald-400" />
                     </div>
                     <p className="text-neutral-400 text-sm group-hover:text-emerald-400">
                         Connect professionally
                     </p>
                 </a>
             </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;