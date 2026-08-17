import React, { useState } from 'react';
import { Trophy, FileImage, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import EvidenceModal from './EvidenceModal';

export default function Achievements() {
  const { achievements } = portfolioData;
  const [selectedEvidence, setSelectedEvidence] = useState(null);

  return (
    <section id="achievements" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <Trophy className="w-3.5 h-3.5" />
            <span>Hackathons &amp; Competition Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Achievements &amp; Recognition
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 hover:border-[#2563A8]/40 transition-all duration-300 shadow-md flex flex-col justify-between space-y-4 group relative overflow-hidden"
            >
              <div className="space-y-3">
                {/* Badge & Org */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#2563A8]/15 text-[#2563A8] text-xs font-bold border border-[#2563A8]/30">
                    {item.badge}
                  </span>
                  <span className="text-xs text-[#3A3835] font-medium">
                    {item.organization}
                  </span>
                </div>

                {/* Title & Status */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-[#17161A] font-serif group-hover:text-[#2563A8] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[#2563A8] text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{item.status}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#3A3835] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Evidence Action Button */}
              {item.evidenceImage && (
                <div className="pt-3 border-t border-[#17161A]/10">
                  <button
                    onClick={() => setSelectedEvidence(item)}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#F7F5F0] hover:bg-[#17161A] text-[#2563A8] hover:text-[#F7F5F0] border border-[#2563A8]/30 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <FileImage className="w-4 h-4 text-[#2563A8]" />
                    <span>View Official Selection Record</span>
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedEvidence && (
        <EvidenceModal
          achievement={selectedEvidence}
          onClose={() => setSelectedEvidence(null)}
        />
      )}
    </section>
  );
}
