import React from 'react';
import { GraduationCap, Calendar, Award, MapPin, BookOpen, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Education
          </h2>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full"></div>
        </div>

        {/* Education Card */}
        <div className="max-w-4xl mx-auto">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 shadow-lg space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Main Info */}
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563A8]/10 border border-[#2563A8]/30 text-[#2563A8] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#2563A8]"></span>
                  <span>{education.status}</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#17161A] font-serif">
                    {education.degree}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-[#3A3835] text-sm font-medium pt-1">
                    <span className="flex items-center gap-1.5 font-semibold text-[#17161A]">
                      <BookOpen className="w-4 h-4 text-[#2563A8]" />
                      {education.institution}
                    </span>
                    <span className="flex items-center gap-1.5 text-[#3A3835]">
                      <MapPin className="w-3.5 h-3.5 text-[#4A90C4]" />
                      Bengaluru, India
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#3A3835] text-xs font-medium pt-1">
                  <Calendar className="w-4 h-4 text-[#2563A8]" />
                  <span>Expected Graduation: <strong className="text-[#17161A]">{education.expectedGraduation}</strong></span>
                </div>

                {/* Highlights */}
                <div className="pt-3 space-y-2 border-t border-[#17161A]/10">
                  {education.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[#3A3835] text-xs sm:text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#2563A8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prominent CGPA Badge */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F7F5F0] border border-[#17161A]/10 text-center shadow-sm">
                <Award className="w-10 h-10 text-[#2563A8] mb-2" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#3A3835] font-heading">Current CGPA</span>
                <span className="text-4xl font-black text-[#17161A] font-serif my-1">
                  {education.cgpa}
                </span>
                <span className="text-[11px] text-[#3A3835] font-medium">Academic Performance</span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
