import React from 'react';
import { Wrench, Code2, Brain, Smartphone, Globe, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5 text-[#2563A8]" />;
      case 'Brain': return <Brain className="w-5 h-5 text-[#2563A8]" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-[#2563A8]" />;
      case 'Globe': return <Globe className="w-5 h-5 text-[#2563A8]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#2563A8]" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-[#2563A8]" />;
      default: return <Code2 className="w-5 h-5 text-[#2563A8]" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Skills &amp; Stack
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 hover:border-[#2563A8]/40 transition-all duration-300 shadow-md space-y-4 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-[#17161A]/10 pb-3">
                <div className="w-10 h-10 rounded-xl bg-[#F7F5F0] border border-[#17161A]/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {getCategoryIcon(group.icon)}
                </div>
                <h3 className="text-base font-bold text-[#17161A] font-serif group-hover:text-[#2563A8] transition-colors">
                  {group.category}
                </h3>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {group.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 rounded-lg bg-[#F7F5F0] text-[#17161A] border border-[#17161A]/10 text-xs font-medium hover:border-[#2563A8]/40 hover:text-[#2563A8] transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
