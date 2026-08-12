import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Sparkles, Clock } from 'lucide-react';
import { PRACTICE_INFO } from '../data/dentistData';

interface NavbarProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Step-by-Step', href: '#visit-steps' },
    { label: 'Smiles', href: '#smiles' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Visit', href: '#visit' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-200">
      {/* 1. Thin Announcement Bar */}
      <div className="bg-[#1D2B39] text-[#F7F3EC] py-2 px-4 text-xs font-medium text-center border-b border-[#E0A83E]/20 flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 bg-[#E0A83E] text-[#1D2B39] font-bold px-2 py-0.5 rounded-full text-[11px] uppercase tracking-wide">
          <Clock className="w-3 h-3" /> Priority Openings
        </span>
        <span>New patient exams & cleanings available this week — Reserved 1 patient at a time.</span>
        <button
          onClick={() => onOpenBookingModal('New Patient Exam')}
          className="underline decoration-[#E0A83E] underline-offset-2 hover:text-[#E0A83E] transition-colors ml-1 font-semibold"
        >
          Reserve Your Slot &rarr;
        </button>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav
        className={`w-full px-4 sm:px-8 py-3.5 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F7F3EC]/95 backdrop-blur-md shadow-sm border-b border-[#1D2B39]/10'
            : 'bg-[#F7F3EC]'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#1D2B39] text-[#E0A83E] flex items-center justify-center font-serif text-xl font-bold shadow-sm group-hover:scale-105 transition-transform">
              O&L
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold text-[#1D2B39] leading-tight tracking-tight">
                Oak & Linden
              </span>
              <span className="text-[11px] font-medium text-[#7C9A82] tracking-wider uppercase">
                Dr. Elena Vance, DDS
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#1D2B39]/80 hover:text-[#1D2B39] hover:underline decoration-[#E0A83E] decoration-2 underline-offset-8 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Items */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${PRACTICE_INFO.phoneClean}`}
              className="flex items-center gap-2 text-sm font-semibold text-[#1D2B39] hover:text-[#7C9A82] transition-colors px-3 py-2 rounded-lg hover:bg-white/50"
            >
              <div className="w-8 h-8 rounded-full bg-[#7C9A82]/15 text-[#5F7A65] flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase font-mono text-[#1D2B39]/60">Call Direct</span>
                <span>{PRACTICE_INFO.phone}</span>
              </div>
            </a>

            <button
              onClick={() => onOpenBookingModal()}
              className="bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-sm px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-2 active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => onOpenBookingModal()}
              className="bg-[#E0A83E] text-[#1D2B39] font-bold text-xs px-3.5 py-2 rounded-lg"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1D2B39] hover:bg-black/5 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 border-t border-[#1D2B39]/10 bg-[#F7F3EC] px-2 rounded-b-xl shadow-lg">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 text-base font-medium text-[#1D2B39] hover:bg-white/60 rounded-lg"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-[#1D2B39]/10 flex flex-col gap-2.5 px-2">
                <a
                  href={`tel:${PRACTICE_INFO.phoneClean}`}
                  className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-[#1D2B39] bg-white rounded-xl border border-[#1D2B39]/10"
                >
                  <Phone className="w-4 h-4 text-[#7C9A82]" />
                  <span>Call {PRACTICE_INFO.phone}</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBookingModal();
                  }}
                  className="w-full bg-[#E0A83E] text-[#1D2B39] font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Your Appointment</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
