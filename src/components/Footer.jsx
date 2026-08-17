import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F1EEE7] border-t border-[#17161A]/10 py-10 text-[#3A3835] text-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-14 space-y-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Name & Tagline */}
          <div className="flex items-center gap-3">
            <div
              className="relative w-9 h-9 rounded-full bg-[#17161A] text-[#F7F5F0] flex items-center justify-center font-serif font-bold text-base shadow-sm"
              style={{ flexShrink: 0 }}
            >
              <span>{personal.logoInitials.charAt(0)}</span>
              <span
                className="absolute rounded-full pointer-events-none"
                style={{
                  inset: '-2px',
                  border: '3px solid #2563A8',
                  borderRightColor: 'transparent',
                  borderRadius: '50%',
                }}
              />
            </div>
            <div>
              <p className="font-serif font-bold text-[#17161A] text-base">
                {personal.fullName}
              </p>
              <p className="text-xs text-[#3A3835] font-medium italic">
                "Building intelligent systems, one project at a time."
              </p>
            </div>
          </div>

          {/* Center Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#17161A]/15 flex items-center justify-center text-[#17161A] hover:bg-[#17161A] hover:text-[#F7F5F0] hover:border-[#17161A] transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#17161A]/15 flex items-center justify-center text-[#17161A] hover:bg-[#17161A] hover:text-[#F7F5F0] hover:border-[#17161A] transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="w-9 h-9 rounded-full border border-[#17161A]/15 flex items-center justify-center text-[#17161A] hover:bg-[#17161A] hover:text-[#F7F5F0] hover:border-[#17161A] transition-all duration-300"
              aria-label="Email Contact"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Back to Top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#17161A]/15 text-[#17161A] hover:bg-[#17161A] hover:text-[#F7F5F0] text-xs font-semibold transition-all duration-300"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Divider & Copyright */}
        <div className="pt-4 border-t border-[#17161A]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#3A3835] gap-2">
          <p>© {new Date().getFullYear()} Manish Chandra Raturi. All rights reserved.</p>
          <p>CMR Institute of Technology &bull; Artificial Intelligence &amp; Machine Learning</p>
        </div>

      </div>
    </footer>
  );
}
