import React from 'react';
import { Calendar, ArrowRight, Star, ShieldCheck, Award, CheckCircle2, Sparkles, UserCheck } from 'lucide-react';
import { PRACTICE_INFO } from '../data/dentistData';
import { TicketCard } from './TicketCard';

interface HeroSectionProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBookingModal }) => {
  return (
    <section className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 px-4 sm:px-8 bg-[#F7F3EC] overflow-hidden">
      {/* Delicate background decorative watermarks */}
      <div className="absolute top-10 right-5 w-96 h-96 bg-[#7C9A82]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-5 left-5 w-80 h-80 bg-[#E0A83E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Headlines & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          
          {/* Eyebrow tag */}
          <div className="inline-flex items-center gap-2 bg-[#7C9A82]/15 text-[#5F7A65] border border-[#7C9A82]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider w-fit">
            <UserCheck className="w-4 h-4 text-[#7C9A82]" />
            <span>Dedicated Solo Practice • Portland, OR</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1D2B39] leading-[1.12] tracking-tight">
            One dentist who knows <span className="italic text-[#7C9A82] font-normal">your name</span>, your smile, and your story.
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-[#1D2B39]/80 font-normal leading-relaxed max-w-2xl">
            No assembly-line treatment. No bouncing between rotating associate clinicians. Just warm, meticulous dental care with Dr. Elena Vance in a quiet, unhurried practice.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={() => onOpenBookingModal('New Patient Exam')}
              className="bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-base px-7 py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 group"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#services"
              className="border-2 border-[#1D2B39]/20 hover:border-[#1D2B39] text-[#1D2B39] font-semibold text-base px-7 py-4 rounded-xl hover:bg-white/50 transition-all text-center"
            >
              See Our Services
            </a>
          </div>

          {/* Trust Row */}
          <div className="pt-6 border-t border-[#1D2B39]/15 grid grid-cols-3 gap-4 text-left max-w-xl">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-[#1D2B39]">{PRACTICE_INFO.yearsInPractice}+ Years</span>
              <span className="text-xs text-[#1D2B39]/70 font-medium">In Solo Practice</span>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-[#E0A83E]">
                <span className="font-serif text-2xl font-bold text-[#1D2B39]">{PRACTICE_INFO.ratingScore}</span>
                <div className="flex text-[#E0A83E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#E0A83E]" />
                  ))}
                </div>
              </div>
              <span className="text-xs text-[#1D2B39]/70 font-medium">{PRACTICE_INFO.reviewCount}+ Patient Reviews</span>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-[#1D2B39]">PPO Accepted</span>
              <span className="text-xs text-[#1D2B39]/70 font-medium">Delta, Cigna & More</span>
            </div>
          </div>

        </div>

        {/* Right Column: Featured Signature Appointment Ticket Stub */}
        <div className="lg:col-span-5 relative">
          
          {/* Subtle backdrop glow */}
          <div className="absolute inset-0 bg-[#E0A83E]/10 rounded-3xl blur-2xl transform rotate-2 scale-105 pointer-events-none" />

          {/* Ticket Card Component */}
          <TicketCard
            headerBadge="NEW PATIENT ADMISSION"
            subHeader="TICKET #OL-2026"
            variant="white"
            parentBgColor="bg-[#F7F3EC]"
            className="shadow-xl"
            onClick={() => onOpenBookingModal('New Patient Exam')}
          >
            <div className="flex flex-col gap-4">
              
              {/* Ticket Title Area */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#7C9A82] font-bold font-mono">
                    YOUR FIRST VISIT INCLUDES
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#1D2B39] mt-0.5">
                    Comprehensive 60-Min Welcome Exam
                  </h3>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F7F3EC] text-[#1D2B39] border border-[#1D2B39]/10">
                  <Sparkles className="w-6 h-6 text-[#E0A83E]" />
                </div>
              </div>

              <p className="text-sm text-[#1D2B39]/80 leading-relaxed">
                Experience dental care as it should be — dedicated 1-on-1 time with Dr. Vance in a relaxed, private room.
              </p>

              {/* Perforated Stub Line */}
              <div className="border-t-2 border-dashed border-[#1D2B39]/15 my-1" />

              {/* Ticket Checklist Items */}
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7C9A82] shrink-0" />
                  <span className="text-[#1D2B39] font-medium">Gentle Low-Radiation Digital X-Rays</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7C9A82] shrink-0" />
                  <span className="text-[#1D2B39] font-medium">3D Intraoral HD Camera Smile Walkthrough</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7C9A82] shrink-0" />
                  <span className="text-[#1D2B39] font-medium">Unhurried 1-on-1 Consultation with Dr. Vance</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7C9A82] shrink-0" />
                  <span className="text-[#1D2B39] font-medium">Clear, Prioritized Care Plan (No Pressure)</span>
                </li>
              </ul>

              {/* Ticket Bottom Callout Button */}
              <div className="mt-3 pt-3 bg-[#F7F3EC] p-3.5 rounded-xl flex items-center justify-between border border-[#1D2B39]/10">
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono text-[#1D2B39]/60 uppercase">Special Rate</span>
                  <span className="text-base font-bold font-serif text-[#1D2B39]">$99 or Insurance Covered</span>
                </div>
                <span className="bg-[#E0A83E] text-[#1D2B39] text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
                  Claim Ticket &rarr;
                </span>
              </div>

            </div>
          </TicketCard>

          {/* Floating badge anchor */}
          <div className="absolute -bottom-4 -left-4 bg-[#1D2B39] text-[#F7F3EC] p-3 rounded-2xl shadow-lg border border-[#E0A83E]/40 flex items-center gap-3 hidden sm:flex">
            <div className="w-10 h-10 rounded-xl bg-[#E0A83E] text-[#1D2B39] flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-xs">
              <span className="font-bold text-[#E0A83E]">100% Guaranteed</span>
              <span className="text-[#F7F3EC]/80">Always the same doctor every time</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
