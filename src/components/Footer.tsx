import React from 'react';
import { Phone, Mail, MapPin, Clock, Heart, ShieldCheck, Instagram, Facebook, Linkedin } from 'lucide-react';
import { PRACTICE_INFO } from '../data/dentistData';

interface FooterProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBookingModal }) => {
  return (
    <footer id="visit" className="bg-[#1D2B39] text-[#F7F3EC] pt-16 pb-12 px-4 sm:px-8 border-t border-[#E0A83E]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Practice Info & Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E0A83E] text-[#1D2B39] flex items-center justify-center font-serif text-xl font-bold shadow-sm">
                O&L
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-white tracking-tight">
                  Oak & Linden Dental
                </span>
                <span className="text-xs font-mono text-[#E0A83E] tracking-wider uppercase">
                  Dr. Elena Vance, DDS
                </span>
              </div>
            </div>

            <p className="text-sm text-[#F7F3EC]/75 leading-relaxed max-w-sm mt-1">
              Boutique, solo-practice dentistry in Portland's Linden Hill. One doctor, zero assembly lines, and unhurried personal care every single visit.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E0A83E] hover:text-[#1D2B39] text-white flex items-center justify-center transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E0A83E] hover:text-[#1D2B39] text-white flex items-center justify-center transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E0A83E] hover:text-[#1D2B39] text-white flex items-center justify-center transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-base font-bold text-[#E0A83E] uppercase tracking-wider font-mono text-xs">
              Dental Services
            </h4>
            <ul className="space-y-2 text-sm text-[#F7F3EC]/80 font-medium">
              <li><a href="#services" className="hover:text-[#E0A83E] transition-colors">Checkups & Cleanings</a></li>
              <li><a href="#services" className="hover:text-[#E0A83E] transition-colors">Fillings & Root Canals</a></li>
              <li><a href="#services" className="hover:text-[#E0A83E] transition-colors">Whitening & Veneers</a></li>
              <li><a href="#services" className="hover:text-[#E0A83E] transition-colors">Family Dental Care</a></li>
              <li><a href="#services" className="hover:text-[#E0A83E] transition-colors">Same-Day Emergency Care</a></li>
              <li><a href="#services" className="hover:text-[#E0A83E] transition-colors">Invisalign Clear Aligners</a></li>
            </ul>
          </div>

          {/* Col 3: Practice Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-base font-bold text-[#E0A83E] uppercase tracking-wider font-mono text-xs">
              Our Practice
            </h4>
            <ul className="space-y-2 text-sm text-[#F7F3EC]/80 font-medium">
              <li><a href="#about" className="hover:text-[#E0A83E] transition-colors">Meet Dr. Vance</a></li>
              <li><a href="#visit-steps" className="hover:text-[#E0A83E] transition-colors">How Your Visit Works</a></li>
              <li><a href="#smiles" className="hover:text-[#E0A83E] transition-colors">Smile Transformations</a></li>
              <li><a href="#faq" className="hover:text-[#E0A83E] transition-colors">Insurance & FAQ</a></li>
              <li>
                <button
                  onClick={() => onOpenBookingModal()}
                  className="text-[#E0A83E] font-bold hover:underline"
                >
                  Book New Patient Exam &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Location & Hours */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif text-base font-bold text-[#E0A83E] uppercase tracking-wider font-mono text-xs">
              Location & Hours
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#F7F3EC]/85 font-medium">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E0A83E] shrink-0 mt-0.5" />
                <span>{PRACTICE_INFO.address}</span>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#7C9A82] shrink-0 mt-0.5" />
                <span>{PRACTICE_INFO.phone}</span>
              </div>

              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#7C9A82] shrink-0 mt-0.5" />
                <span>{PRACTICE_INFO.email}</span>
              </div>

              <div className="pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 font-bold text-white mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#E0A83E]" />
                  <span>Practice Hours</span>
                </div>
                <div className="space-y-1 font-mono text-[11px] text-[#F7F3EC]/70">
                  <div className="flex justify-between">
                    <span>Mon – Thu:</span>
                    <span className="text-white font-semibold">8:00 AM – 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday:</span>
                    <span className="text-white font-semibold">8:00 AM – 1:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sat – Sun:</span>
                    <span className="text-[#E0A83E]">Emergency On-Call</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F7F3EC]/60">
          <p>© {new Date().getFullYear()} Oak & Linden Dental. All rights reserved. Dr. Elena Vance, DDS.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Accessibility</a>
            <span>•</span>
            <a href="#" className="hover:underline">HIPAA Compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
