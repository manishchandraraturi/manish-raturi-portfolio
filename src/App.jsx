import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Ambient pastel background blobs - fixed behind everything */}
      <div className="ambient" aria-hidden="true">
        <div className="blob"></div>
      </div>

      {/* SVG fractal grain overlay */}
      <div className="grain" aria-hidden="true"></div>

      {/* Decorative corner arch */}
      <div className="corner-arch bl" aria-hidden="true"></div>

      {/* Main paper container */}
      <div className="site-container mx-4 md:mx-6 xl:mx-auto">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Education />
          <Projects />
          <Skills />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
