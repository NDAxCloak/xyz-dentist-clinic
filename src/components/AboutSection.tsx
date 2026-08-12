import React from 'react';
import { Award, GraduationCap, Heart, CheckCircle2, Quote, Sparkles, UserCheck } from 'lucide-react';
import { PRACTICE_INFO } from '../data/dentistData';

interface AboutSectionProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBookingModal }) => {
  const credentials = [
    'DDS, UCSF School of Dentistry',
    '18+ Years Clinical Experience',
    'ADA & CDA Active Member',
    'Fellow, Academy of General Dentistry',
    'Advanced Restorative Certification',
    'Oak & Linden Practice Founder'
  ];

  return (
    <section id="about" className="py-20 lg:py-28 px-4 sm:px-8 bg-[#1D2B39] text-[#F7F3EC] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E0A83E]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7C9A82]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Doctor Portrait Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#E0A83E]/30 shadow-2xl group">
              <img
                src={PRACTICE_INFO.drImage}
                alt="Dr. Elena Vance, DDS"
                className="w-full h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D2B39] via-transparent to-transparent opacity-80" />

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#1D2B39]/90 backdrop-blur-md border border-[#E0A83E]/30 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#E0A83E]" />
                  <span className="text-xs font-mono font-bold text-[#E0A83E] uppercase tracking-wider">
                    YOUR DEDICATED DENTIST
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Dr. Elena Vance, DDS
                </h3>
                <p className="text-xs text-[#F7F3EC]/80 font-medium">
                  General & Cosmetic Dentist • Practice Owner
                </p>
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -top-6 -right-4 bg-[#E0A83E] text-[#1D2B39] p-4 rounded-2xl shadow-xl font-serif text-center hidden sm:block rotate-3">
              <span className="block text-2xl font-bold font-serif leading-none">18+</span>
              <span className="text-[11px] font-bold uppercase tracking-wider block mt-1 font-sans">
                Years Solo Care
              </span>
            </div>
          </div>

          {/* Right Column: Personal Bio & Credentials */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            
            <div className="inline-flex items-center gap-2 bg-[#E0A83E]/15 text-[#E0A83E] border border-[#E0A83E]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider w-fit">
              <UserCheck className="w-4 h-4" />
              <span>MEET YOUR DOCTOR</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              “Why I chose solo practice: because dentistry is about <span className="text-[#E0A83E] italic">relationships</span>.”
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#F7F3EC]/85 leading-relaxed font-normal">
              <p>
                Early in my career, I worked in a large multi-doctor dental facility. I saw firsthand how patients were shuffled between rotating associates, forced to repeat their medical histories, and rushed through 15-minute hygiene checks. It felt like an assembly line, not health care.
              </p>
              <p>
                I founded Oak & Linden Dental to preserve something rare in modern medicine: <strong className="text-white font-semibold">a true doctor-patient relationship</strong>. When you sit in my chair, you get my undivided attention, my 18 years of clinical experience, and a gentle plan crafted specifically for your life.
              </p>
            </div>

            {/* Quote Box */}
            <div className="bg-[#2A3D50] p-6 rounded-2xl border-l-4 border-[#E0A83E] relative my-2">
              <Quote className="w-8 h-8 text-[#E0A83E]/30 absolute top-3 right-4 pointer-events-none" />
              <p className="font-serif italic text-base sm:text-lg text-[#F7F3EC] leading-relaxed">
                “My goal is simple: when you leave my practice, you feel heard, respected, and completely confident in your smile.”
              </p>
            </div>

            {/* Credentials Badges Pill Grid */}
            <div className="pt-2">
              <span className="text-xs font-mono text-[#E0A83E] uppercase tracking-wider block mb-3 font-bold">
                CLINICAL CREDENTIALS & AFFILIATIONS
              </span>
              <div className="flex flex-wrap gap-2.5">
                {credentials.map((badge, idx) => (
                  <span
                    key={idx}
                    className="bg-[#2A3D50] text-[#F7F3EC] text-xs font-medium px-3.5 py-2 rounded-xl border border-[#F7F3EC]/15 flex items-center gap-2 hover:border-[#E0A83E] transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E0A83E]" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-4">
              <button
                onClick={() => onOpenBookingModal('New Patient Consultation')}
                className="bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-base px-7 py-3.5 rounded-xl shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Schedule a Visit with Dr. Vance</span>
                <span>&rarr;</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
