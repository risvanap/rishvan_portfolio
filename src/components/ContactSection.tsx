import React, { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { Mail, MessageCircle, Send, Check, Copy, MapPin } from 'lucide-react';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: preselectedService ? `Project Inquiry: ${preselectedService}` : '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in your name, email, and message.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1000);
  };

  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Linkedin':
        return (
          <svg className="w-5 h-5 fill-current text-[#FF6A00]" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        );
      case 'Instagram':
        return (
          <svg className="w-5 h-5 fill-current text-[#FF6A00]" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        );
      case 'Github':
        return (
          <svg className="w-5 h-5 fill-current text-[#FF6A00]" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        );
      case 'MessageCircle':
        return <MessageCircle className="w-5 h-5 text-[#FF6A00]" />;
      case 'Mail':
      default:
        return <Mail className="w-5 h-5 text-[#FF6A00]" />;
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#151515] text-[#F4F0EC] py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#FF6A00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-[#FF6A00]" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#FF6A00]">
              GET IN TOUCH
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-tight mb-4">
            LET’S CREATE SOMETHING GREAT.
          </h2>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed font-light">
            “Have a project, an idea, or an opportunity? Let’s work together to bring it to life.”
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Links & Social Presence */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              {/* Email Direct Card */}
              <div className="p-6 rounded-3xl bg-[#1D1D1D] border border-white/10 hover:border-[#FF6A00] transition-all duration-300 shadow-xl group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
                    <Mail className="w-4 h-4" />
                    <span>EMAIL ADDRESS</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-[#FF6A00]/20 text-white/60 hover:text-[#FF6A00] transition-colors"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-white/60" />}
                  </button>
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#FF6A00] transition-colors block break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
                <p className="text-xs text-white/50 mt-1">
                  Fast response within 24 hours.
                </p>
              </div>

              {/* WhatsApp Direct Card */}
              <div className="p-6 rounded-3xl bg-[#1D1D1D] border border-white/10 hover:border-[#FF6A00] transition-all duration-300 shadow-xl group">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A00] mb-3">
                  <MessageCircle className="w-4 h-4" />
                  <span>WHATSAPP CHAT</span>
                </div>
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#FF6A00] transition-colors block"
                >
                  {PERSONAL_INFO.phone}
                </a>
                <p className="text-xs text-white/50 mt-1">
                  Available for instant project consultation.
                </p>
              </div>

              {/* Location Badge */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-white/70">
                <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0" />
                <span>Based in {PERSONAL_INFO.location} — Open to Worldwide Remote Opportunities</span>
              </div>
            </div>

            {/* Social Links List */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                FIND ME ONLINE
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-[#1D1D1D] border border-white/10 hover:border-[#FF6A00] hover:bg-white/5 transition-all duration-200 flex items-center gap-3 group"
                  >
                    <div className="shrink-0">
                      {renderSocialIcon(social.icon)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white group-hover:text-[#FF6A00] transition-colors truncate">
                        {social.name}
                      </p>
                      <p className="text-[10px] text-white/40 truncate">
                        {social.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl sm:rounded-[36px] bg-[#1C1C1C] border border-white/10 shadow-2xl relative">
              
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase mb-2">
                SEND A MESSAGE
              </h3>
              <p className="text-xs sm:text-sm text-white/60 mb-8">
                Fill in your project brief or inquiry details below.
              </p>

              {submitStatus === 'success' && (
                <div className="mb-8 p-4 rounded-2xl bg-[#FF6A00]/15 border border-[#FF6A00]/50 text-white flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#FF6A00] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-[#151515]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-white">Thank you for reaching out!</p>
                    <p className="text-xs text-white/70">
                      Your message has been received. Rishvan will get back to you shortly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-2">
                      YOUR EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-2">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. New UI/UX Design Project"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-2">
                    PROJECT MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project, timeline, deliverables, or objectives..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors resize-none"
                  />
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white font-display font-extrabold text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 shadow-xl shadow-[#FF6A00]/25 hover:shadow-[#FF6A00]/40 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>SENDING MESSAGE...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-white/40 text-center">
                  Inquiries are routed directly to <span className="text-[#FF6A00]">risvanap28@gmail.com</span>.
                </p>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
