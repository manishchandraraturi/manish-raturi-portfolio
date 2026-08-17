import React, { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { certifications } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const categories = ['All', 'AI & ML', 'Software & Cloud', 'Data & Analytics', 'Cyber & IoT'];

  const filteredCerts = activeCategory === 'All'
    ? certifications
    : certifications.filter(c => c.category === activeCategory);

  const displayedCerts = showAll ? filteredCerts : filteredCerts.slice(0, 12);

  return (
    <section id="certifications" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials &amp; Learning</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Certifications &amp; Credentials
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-[#17161A]/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false);
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-[#17161A] text-[#F7F5F0] shadow-md border border-[#17161A]'
                  : 'bg-[#F1EEE7] text-[#3A3835] hover:text-[#17161A] hover:bg-[#17161A]/10 border border-[#17161A]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Clean Certificate Cards (No embedded previews) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayedCerts.map((cert, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 hover:border-[#2563A8]/40 transition-all duration-300 shadow-md flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Organization & Category */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#2563A8] font-heading uppercase tracking-wide">
                    {cert.provider}
                  </span>
                  <span className="text-[10px] text-[#3A3835] uppercase font-semibold px-2.5 py-0.5 rounded-full bg-[#F7F5F0] border border-[#17161A]/10">
                    {cert.category}
                  </span>
                </div>

                {/* Certificate Title */}
                <h3 className="text-base font-bold text-[#17161A] font-serif leading-snug group-hover:text-[#2563A8] transition-colors">
                  {cert.title}
                </h3>
              </div>

              {/* View Certificate Button (Direct open in new tab) */}
              <div className="pt-5 border-t border-[#17161A]/10 mt-5 flex items-center justify-end">
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#2563A8]/10 text-[#2563A8] hover:bg-[#2563A8] hover:text-[#F7F5F0] border border-[#2563A8]/30 transition-all flex items-center gap-1.5 shadow-sm group/btn"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {filteredCerts.length > 12 && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 rounded-xl bg-[#17161A] hover:bg-[#2563A8] text-[#F7F5F0] font-semibold text-xs transition-colors shadow-md"
            >
              {showAll ? 'Show Fewer Certifications' : `View All ${filteredCerts.length} Certifications`}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
