import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Github, Copy, Check, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMail = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-14 bg-[#F7F5F0] relative border-t border-[#17161A]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2563A8]/10 text-[#2563A8] text-xs font-semibold uppercase tracking-wider border border-[#2563A8]/20">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#17161A] font-serif">
            Let's Connect
          </h2>
          <p className="text-[#3A3835] text-sm">
            I am always open to discussing AI/ML projects, technical collaborations, software opportunities, or technical inquiries.
          </p>
          <div className="w-16 h-1 bg-[#2563A8] rounded-full mx-auto mt-3"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-5xl mx-auto">
          
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="p-6 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 space-y-4 shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#2563A8]/10 border border-[#2563A8]/20 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-[#2563A8]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#3A3835] uppercase tracking-wider font-heading">Email Address</span>
                  <a 
                    href={`mailto:${personal.email}`}
                    className="block text-sm sm:text-base font-bold text-[#17161A] hover:text-[#2563A8] transition-colors break-all font-serif"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="w-full py-2.5 px-4 rounded-xl bg-[#F7F5F0] hover:bg-[#17161A] text-[#17161A] hover:text-[#F7F5F0] border border-[#17161A]/10 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2563A8]" />
                    <span className="text-[#2563A8]">Email Address Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#2563A8]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 flex items-center gap-4 shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-[#2563A8]/10 border border-[#2563A8]/20 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-[#2563A8]" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#3A3835] uppercase tracking-wider font-heading">Location</span>
                <p className="text-base font-bold text-[#17161A] font-serif">
                  {personal.location}
                </p>
              </div>
            </div>

            {/* Profiles Links */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 hover:border-[#2563A8]/40 text-[#17161A] flex items-center gap-3 transition-all shadow-md group"
              >
                <Github className="w-6 h-6 text-[#3A3835] group-hover:text-[#2563A8] transition-colors" />
                <div>
                  <span className="block text-xs text-[#3A3835] font-semibold uppercase">GitHub</span>
                  <span className="text-xs font-bold text-[#17161A]">@manishchandraraturi</span>
                </div>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#F1EEE7] border border-[#17161A]/10 hover:border-[#2563A8]/40 text-[#17161A] flex items-center gap-3 transition-all shadow-md group"
              >
                <Linkedin className="w-6 h-6 text-[#3A3835] group-hover:text-[#2563A8] transition-colors" />
                <div>
                  <span className="block text-xs text-[#3A3835] font-semibold uppercase">LinkedIn</span>
                  <span className="text-xs font-bold text-[#17161A]">Manish Raturi</span>
                </div>
              </a>
            </div>

          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSendMail}
              className="p-6 sm:p-8 rounded-3xl bg-[#F1EEE7] border border-[#17161A]/10 space-y-5 shadow-lg relative"
            >
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-[#17161A] font-serif flex items-center gap-2">
                  <Send className="w-5 h-5 text-[#2563A8]" />
                  <span>Send an Email Message</span>
                </h3>
                <p className="text-xs text-[#3A3835]">
                  This form uses your device's default email client to safely send a direct email.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-[#17161A] mb-1.5 font-heading">
                    Subject Line
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. AI Project Collaboration / General Inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#17161A]/10 text-[#17161A] placeholder-[#3A3835]/60 text-sm focus:outline-none focus:border-[#2563A8] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#17161A] mb-1.5 font-heading">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#17161A]/10 text-[#17161A] placeholder-[#3A3835]/60 text-sm focus:outline-none focus:border-[#2563A8] transition-colors resize-none"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#17161A] hover:bg-[#2563A8] text-[#F7F5F0] font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all duration-300"
              >
                <span>Launch Email Client</span>
                <Send className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#3A3835] text-center">
                Direct recipient: <span className="text-[#17161A] font-mono">{personal.email}</span>
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
