import React, { useState } from 'react';
import { FolderGit2, Star, ArrowUpRight, Cpu, Activity, ShieldAlert, LineChart, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  const getProjectIcon = (id) => {
    switch (id) {
      case 'vahakvigil': return <ShieldAlert className="w-6 h-6 text-[#2563A8]" />;
      case 'iot-security': return <Cpu className="w-6 h-6 text-[#2563A8]" />;
      case 'railrakshak': return <Activity className="w-6 h-6 text-[#2563A8]" />;
      case 'stock-sentiment': return <LineChart className="w-6 h-6 text-[#2563A8]" />;
      default: return <Layers className="w-6 h-6 text-[#2563A8]" />;
    }
  };

  return (
    <section id="projects" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Practical Engineering &amp; Prototyping</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {projects.map((project) => {
            const isFeatured = project.featured;

            return (
              <div
                key={project.id}
                className={`group relative rounded-3xl bg-[#F1EEE7] border transition-all duration-300 shadow-md flex flex-col justify-between ${
                  isFeatured
                    ? 'lg:col-span-12 border-[#2563A8]/50 hover:border-[#2563A8] shadow-lg'
                    : 'lg:col-span-6 border-[#17161A]/10 hover:border-[#2563A8]/40 hover:shadow-lg'
                }`}
              >
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Header: Number, Featured Tag */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-extrabold text-[#1A3A5C] font-heading tracking-wider">
                        {project.number}
                      </span>
                      <span className="text-[#3A3835]">•</span>
                      <span className="text-xs text-[#3A3835] font-medium px-3 py-0.5 rounded-full bg-[#F7F5F0] border border-[#17161A]/10">
                        {project.type}
                      </span>
                    </div>

                    {isFeatured && (
                      <span className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#2563A8]/15 text-[#2563A8] text-xs font-bold border border-[#2563A8]/30">
                        <Star className="w-3.5 h-3.5 fill-[#2563A8] text-[#2563A8]" />
                        Featured Project
                      </span>
                    )}
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#F7F5F0] border border-[#17161A]/10 flex items-center justify-center">
                        {getProjectIcon(project.id)}
                      </div>
                      <h3 className="text-2xl font-bold text-[#17161A] font-serif group-hover:text-[#2563A8] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-[#3A3835] text-sm sm:text-base leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Metrics if present */}
                  {project.metrics && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 bg-[#F7F5F0] p-4 rounded-2xl border border-[#17161A]/10">
                      {project.metrics.map((m, idx) => (
                        <div key={idx} className="text-center">
                          <span className="block text-xl font-bold text-[#2563A8] font-serif">{m.value}</span>
                          <span className="text-[11px] text-[#3A3835] font-medium">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Highlights */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#3A3835] font-heading">
                      Technical Highlights:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.highlights.slice(0, 4).map((h, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#17161A]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2563A8] mt-1.5 shrink-0"></span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-md bg-[#F7F5F0] text-[#17161A] border border-[#17161A]/10 text-[11px] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Footer Action */}
                <div className="px-6 py-4 sm:px-8 bg-[#F7F5F0]/60 border-t border-[#17161A]/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#2563A8] hover:text-[#17161A] font-heading tracking-wide uppercase group/btn"
                  >
                    <span>View Architecture Details</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
