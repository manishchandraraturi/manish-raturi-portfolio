import React from 'react';
import { Briefcase, Building2, ShieldCheck, ArrowUpRight, Calendar, Globe, Award, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience } = portfolioData;
  const { internships, virtualExperience } = experience;

  return (
    <section id="experience" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Section Header */}
        <div className="space-y-2 mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Experience
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* ══════════════════════════════════════════════════
            PART 1 — INTERNSHIPS
            ══════════════════════════════════════════════════ */}
        <div className="mb-16">
          {/* Subsection Blue Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20 mb-6">
            <Building2 className="w-3.5 h-3.5" />
            <span>Internships</span>
          </div>

          {/* Internships Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {internships.map((internship, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 shadow-md hover:border-[#2563A8]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Metadata: Company & Status Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#17161A]/10 pb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563A8]">
                        {internship.company}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#17161A] font-serif mt-0.5">
                        {internship.role}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563A8]/15 border border-[#2563A8]/30 text-[#2563A8] text-xs font-bold shadow-sm">
                      <Briefcase className="w-3.5 h-3.5 text-[#2563A8]" />
                      <span>{internship.type}</span>
                    </span>
                  </div>

                  {/* Mode / Platform & Period */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#3A3835]">
                    {internship.mode && (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Globe className="w-3.5 h-3.5 text-[#2563A8]" />
                        <span>Mode: {internship.mode}</span>
                      </span>
                    )}
                    {internship.platform && (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Globe className="w-3.5 h-3.5 text-[#2563A8]" />
                        <span>Platform: {internship.platform}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-[#2563A8]" />
                      <span>{internship.period}</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#17161A]/5 text-[#3A3835] border border-[#17161A]/10 text-[11px] font-semibold">
                      Status: {internship.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[#3A3835] text-sm leading-relaxed">
                    {internship.description}
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-6 mt-4 border-t border-[#17161A]/10">
                  <a
                    href={internship.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#17161A]/15 bg-[#F7F5F0] hover:bg-[#2563A8] hover:text-[#F7F5F0] hover:border-[#2563A8] text-[#17161A] text-xs font-semibold transition-all duration-200 shadow-sm group"
                  >
                    <span>{internship.buttonText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            PART 2 — VIRTUAL EXPERIENCE & INDUSTRY SIMULATIONS
            ══════════════════════════════════════════════════ */}
        <div>
          {/* Subsection Blue Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20 mb-6">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Virtual Experience &amp; Industry Simulations</span>
          </div>

          {/* Virtual Experience Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {virtualExperience.map((item, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 shadow-md hover:border-[#2563A8]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Metadata: Company & Type Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#17161A]/10 pb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563A8]">
                        {item.company}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#17161A] font-serif mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563A8]/15 border border-[#2563A8]/30 text-[#2563A8] text-xs font-bold shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2563A8]" />
                      <span>{item.type}</span>
                    </span>
                  </div>

                  {/* Issuer & Completion Date / Status */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#3A3835]">
                    {item.issuer && (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Award className="w-3.5 h-3.5 text-[#2563A8]" />
                        <span>Issuer: {item.issuer}</span>
                      </span>
                    )}
                    {item.completed && (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#2563A8]" />
                        <span>Completed: {item.completed}</span>
                      </span>
                    )}
                    <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                      item.disabled
                        ? 'bg-amber-500/10 text-amber-800 border-amber-500/20'
                        : 'bg-[#17161A]/5 text-[#3A3835] border-[#17161A]/10'
                    }`}>
                      Status: {item.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[#3A3835] text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* Relevant Areas / Skills */}
                  {item.skills && item.skills.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#3A3835]">
                        Relevant Areas:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 rounded-md bg-[#F7F5F0] text-[#17161A] border border-[#17161A]/10 text-[11px] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Credential Action Button */}
                <div className="pt-6 mt-4 border-t border-[#17161A]/10">
                  {item.disabled ? (
                    <button
                      type="button"
                      disabled
                      aria-label="Credential not available yet"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#17161A]/10 bg-[#F7F5F0]/60 text-[#17161A]/40 text-xs font-semibold cursor-not-allowed opacity-60 shadow-none select-none"
                    >
                      <span>{item.buttonText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href={item.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#17161A]/15 bg-[#F7F5F0] hover:bg-[#2563A8] hover:text-[#F7F5F0] hover:border-[#2563A8] text-[#17161A] text-xs font-semibold transition-all duration-200 shadow-sm group"
                    >
                      <span>{item.buttonText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
