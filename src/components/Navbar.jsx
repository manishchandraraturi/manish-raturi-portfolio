import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="relative z-20 flex items-center justify-between px-6 md:px-14 pt-8 pb-4">

      {/* Logo */}
      <a
        href="#home"
        className="flex items-center gap-3 group"
        style={{ textDecoration: 'none' }}
      >
        <div className="relative w-10 h-10 rounded-full bg-[#17161A] text-[#F7F5F0] flex items-center justify-center font-serif font-bold text-base shadow-sm flex-shrink-0">
          {/* M */}
          <span>{portfolioData.personal.logoInitials.charAt(0)}</span>

          {/* Rotating blue partial ring — thicker, connected */}
          <span
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: '-3px',
              border: '4.5px solid #2563A8',
              borderRightColor: 'transparent',
              borderBottomColor: 'transparent',
              borderRadius: '50%',
              animation: 'logoRingRotate 7s linear infinite',
            }}
          />
        </div>

        <span className="font-serif font-bold text-xl text-[#17161A] tracking-tight group-hover:text-[#2563A8] transition-colors">
          manish
        </span>
      </a>

      {/* Desktop Navigation Links */}
      <ul className="hidden md:flex items-center gap-8 lg:gap-11 list-none">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.substring(1);

          return (
            <li key={link.name}>
              <a
                href={link.href}
                className={`text-sm lg:text-base font-medium tracking-wide transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#17161A] font-semibold'
                    : 'text-[#3A3835] hover:text-[#17161A]'
                }`}
              >
                {link.name}

                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#2563A8] rounded-full"></span>
                )}
              </a>
            </li>
          );
        })}
      </ul>

      {/* CTA Button Desktop — Download Resume */}
      <div className="hidden md:block">
        <a
          href="/Resume/Manish Raturi.pdf"
          download="Manish_Raturi_Resume.pdf"
          className="inline-flex items-center gap-2 bg-[#17161A] hover:bg-[#2563A8] text-[#F7F5F0] px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 transform hover:-translate-y-0.5 shadow-md"
        >
          <span>Download Resume</span>
          <Download className="w-4 h-4" />
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 rounded-xl text-[#17161A] hover:bg-[#17161A]/5 transition-colors"
        aria-label="Toggle Menu"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute top-full left-4 right-4 mt-2 bg-[#F7F5F0] border border-[#17161A]/10 rounded-2xl p-4 shadow-xl z-50 md:hidden space-y-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#17161A] text-[#F7F5F0] font-semibold'
                    : 'text-[#3A3835] hover:bg-[#17161A]/5 hover:text-[#17161A]'
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <div className="pt-2">
            <a
              href="/Resume/Manish Raturi.pdf"
              download="Manish_Raturi_Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#2563A8] text-[#F7F5F0] py-3 rounded-xl text-sm font-semibold shadow-md"
            >
              <span>Download Resume</span>
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}