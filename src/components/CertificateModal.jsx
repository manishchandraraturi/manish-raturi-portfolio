import React from 'react';
import { X, ExternalLink, FileText, Image as ImageIcon } from 'lucide-react';

export default function CertificateModal({ cert, onClose }) {
  if (!cert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#F7F5F0] border border-[#17161A]/15 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col space-y-4 text-[#17161A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#17161A]/10 pb-3 pr-10">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563A8] font-heading">
              {cert.provider} &bull; {cert.category}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-[#17161A] font-serif">
              {cert.title}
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

        {/* Content Area */}
        <div className="flex-1 min-h-[400px] sm:min-h-[500px] max-h-[70vh] bg-[#F1EEE7] rounded-2xl overflow-hidden border border-[#17161A]/10 flex items-center justify-center relative">
          {cert.type === 'image' ? (
            <img
              src={cert.file}
              alt={cert.title}
              className="max-w-full max-h-full object-contain p-2"
            />
          ) : (
            <iframe
              src={`${cert.file}#toolbar=0`}
              title={cert.title}
              className="w-full h-full border-0"
            />
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-[#3A3835] flex items-center gap-1.5 font-medium">
            {cert.type === 'image' ? <ImageIcon className="w-4 h-4 text-[#2563A8]" /> : <FileText className="w-4 h-4 text-[#2563A8]" />}
            <span>Format: {cert.type.toUpperCase()} Certificate</span>
          </span>

          <a
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[#17161A] hover:bg-[#2563A8] text-[#F7F5F0] font-semibold text-xs flex items-center gap-2 shadow-md transition-colors"
          >
            <span>Open Original Document</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
}
