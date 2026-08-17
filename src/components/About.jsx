import React from 'react';
import { Brain, Smartphone, Cpu, Code, BarChart3, Target, Compass, Sparkles, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about } = portfolioData;

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Brain': return <Brain className="w-6 h-6 text-[#2563A8]" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-[#2563A8]" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#2563A8]" />;
      case 'Code': return <Code className="w-6 h-6 text-[#2563A8]" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-[#2563A8]" />;
      default: return <Sparkles className="w-6 h-6 text-[#2563A8]" />;
    }
  };

  return (
    <section id="about" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Background &amp; Engineering Focus</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* Bio Paragraphs & Side Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Bio Text */}
          <div className="lg:col-span-8 space-y-5 text-[#3A3835] text-base leading-relaxed">
            {about.bio.map((paragraph, index) => (
              <p key={index} className="bg-[#F1EEE7] p-6 rounded-2xl border border-[#17161A]/10 hover:border-[#2563A8]/30 transition-colors shadow-sm">
                {paragraph}
              </p>
            ))}

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 text-center shadow-sm">
                <span className="block text-2xl font-bold text-[#17161A] font-serif">{about.cgpa}</span>
                <span className="text-xs text-[#3A3835] font-medium">Academic CGPA</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 text-center shadow-sm">
                <span className="block text-2xl font-bold text-[#2563A8] font-serif">{about.expectedGraduation}</span>
                <span className="text-xs text-[#3A3835] font-medium">Expected Graduation</span>
              </div>
              <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 text-center shadow-sm">
                <span className="block text-2xl font-bold text-[#17161A] font-serif">CMRIT</span>
                <span className="text-xs text-[#3A3835] font-medium">Bengaluru, India</span>
              </div>
            </div>
          </div>

          {/* Side Focus Cards */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 shadow-md space-y-6">
              
              {/* Current Focus */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#1A3A5C] font-heading font-bold text-xs tracking-wider uppercase">
                  <Target className="w-4 h-4 text-[#2563A8]" />
                  <span>Current Focus</span>
                </div>
                <p className="text-[#3A3835] text-sm leading-relaxed bg-[#F7F5F0] p-4 rounded-2xl border border-[#17161A]/10">
                  {about.currentFocus}
                </p>
              </div>

              {/* Future Direction */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#1A3A5C] font-heading font-bold text-xs tracking-wider uppercase">
                  <Compass className="w-4 h-4 text-[#2563A8]" />
                  <span>Future Direction</span>
                </div>
                <p className="text-[#3A3835] text-sm leading-relaxed bg-[#F7F5F0] p-4 rounded-2xl border border-[#17161A]/10">
                  {about.futureDirection}
                </p>
              </div>

              {/* Defence Aspirant */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#1A3A5C] font-heading font-bold text-xs tracking-wider uppercase">
                  <Shield className="w-4 h-4 text-[#2563A8]" />
                  <span>Defence Aspirant</span>
                </div>
                <p className="text-[#3A3835] text-sm leading-relaxed bg-[#F7F5F0] p-4 rounded-2xl border border-[#17161A]/10">
                  {about.defenceAspirant}
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Focus Areas Visual Grid */}
        <div className="mt-16">
          <h3 className="text-xl font-bold text-[#17161A] font-serif mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2563A8]"></span>
            Focus Areas &amp; Technical Domains
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {about.focusAreas.map((area, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 hover:border-[#2563A8]/50 hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#F7F5F0] border border-[#17161A]/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(area.icon)}
                  </div>
                  <h4 className="text-base font-bold text-[#17161A] font-serif group-hover:text-[#2563A8] transition-colors">
                    {area.title}
                  </h4>
                  <p className="text-xs text-[#3A3835] leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
