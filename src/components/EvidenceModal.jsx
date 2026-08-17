import React from 'react';
import { X, ShieldCheck, FileCheck } from 'lucide-react';

export default function EvidenceModal({ achievement, onClose }) {
  if (!achievement || !achievement.evidenceImage) return null;

  const isPdf = achievement.evidenceImage.endsWith('.pdf');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#F7F5F0] border border-[#17161A]/15 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col space-y-4 text-[#17161A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#17161A]/10 pb-3 pr-10">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563A8] font-heading flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Achievement Evidence
            </span>
            <h3 className="text-lg font-bold text-[#17161A] font-serif">
              {achievement.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-[#F1EEE7] text-[#3A3835] hover:text-[#17161A] hover:bg-[#17161A]/10 border border-[#17161A]/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Container */}
        <div className="flex-1 min-h-[350px] max-h-[65vh] bg-[#F1EEE7] rounded-2xl overflow-hidden border border-[#17161A]/10 flex items-center justify-center relative p-2">
          {isPdf ? (
            <iframe
              src={`${achievement.evidenceImage}#toolbar=0`}
              title={achievement.title}
              className="w-full h-full border-0"
            />
          ) : (
            <img
              src={achievement.evidenceImage}
              alt={`${achievement.title} evidence document`}
              className="max-w-full max-h-full object-contain rounded-xl"
            />
          )}
        </div>

        {/* Footer */}
        <div className="pt-1 flex items-center justify-between text-xs text-[#3A3835]">
          <span className="flex items-center gap-1.5">
            <FileCheck className="w-4 h-4 text-[#2563A8]" />
            <span>Official Institution Communication Record</span>
          </span>
          <span className="text-[#3A3835] font-medium">{achievement.organization}</span>
        </div>

      </div>
    </div>
  );
}
