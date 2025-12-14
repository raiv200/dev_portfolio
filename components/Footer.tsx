import React from 'react';
import { personalInfo } from '../data/constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] py-12 text-center">
        <p className="text-neutral-600 text-sm">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
    </footer>
  );
};

export default Footer;