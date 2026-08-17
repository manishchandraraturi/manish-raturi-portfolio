import React from 'react';
import { X, CheckCircle2, Activity, Layers, Tag } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] border border-[#17161A]/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-[#17161A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#F1EEE7] text-[#3A3835] hover:text-[#17161A] hover:bg-[#17161A]/10 border border-[#17161A]/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-[#2563A8] font-heading tracking-wider uppercase">
              PROJECT {project.number}
            </span>
            <span className="text-[#3A3835]">•</span>
            <span className="text-xs text-[#3A3835] font-medium px-3 py-0.5 rounded-full bg-[#F1EEE7] border border-[#17161A]/10">
              {project.type}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#17161A] font-serif">
            {project.title}
          </h2>
        </div>

        {/* Description */}
        <div className="p-5 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563A8] font-heading">
            Overview &amp; Specifications
          </h3>
          <p className="text-[#3A3835] text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Metrics */}
        {project.metrics && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563A8] font-heading flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#2563A8]" />
              Verified Project Metrics
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#F1EEE7] border border-[#2563A8]/20 text-center">
                  <span className="block text-2xl font-bold text-[#2563A8] font-serif">{m.value}</span>
                  <span className="text-[11px] text-[#3A3835] font-medium">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Highlights */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563A8] font-heading flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#2563A8]" />
            Key Technical Implementations
          </h3>
          <div className="space-y-2">
            {project.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F1EEE7] border border-[#17161A]/10 text-xs sm:text-sm text-[#17161A]">
                <CheckCircle2 className="w-4 h-4 text-[#2563A8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Tags */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A3835] font-heading flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-[#3A3835]" />
            Technology Stack &amp; Tools
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-[#2563A8]/10 text-[#2563A8] border border-[#2563A8]/30 text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
