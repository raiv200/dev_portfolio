import React from 'react';
import Navigation from './src/components/Navigation';
import Hero from './src/components/Hero';
import About from './src/components/About';
import Experience from './src/components/Experience';
import Education from './src/components/Education';
import Projects from './src/components/Projects';
import Skills from './src/components/Skills';
import Contact from './src/components/Contact';
import Footer from './src/components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-emerald-500/30 selection:text-emerald-200 font-sans">
      <Navigation />
      <main>
        <Hero />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;