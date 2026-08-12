import React from 'react';
import { Star, Quote, Heart, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/dentistData';
import { TicketCard } from './TicketCard';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-8 bg-[#F7F3EC] relative border-t border-[#1D2B39]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="bg-[#E0A83E]/20 text-[#1D2B39] border border-[#E0A83E]/40 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            PATIENT VOICES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2B39] tracking-tight mb-4">
            Loved by patients who used to hate the dentist.
          </h2>
          <p className="text-base sm:text-lg text-[#1D2B39]/75 leading-relaxed">
            Read authentic stories from neighbors who found a permanent, compassionate dental home with Dr. Vance.
          </p>
        </div>

        {/* 3 Testimonial Ticket Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item) => (
            <TicketCard
              key={item.id}
              headerBadge="VERIFIED PATIENT"
              subHeader={item.patientSince}
              variant="porcelain"
              parentBgColor="bg-[#F7F3EC]"
              className="h-full flex flex-col justify-between"
            >
              <div className="flex flex-col gap-4">
                
                {/* Rating Stars & Highlight */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#E0A83E]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E0A83E]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#7C9A82] font-bold">
                    {item.treatmentType}
                  </span>
                </div>

                {/* Highlight Quote Banner */}
                <h4 className="font-serif text-lg font-bold text-[#1D2B39] leading-snug">
                  {item.highlightText}
                </h4>

                {/* Full Quote */}
                <p className="text-sm text-[#1D2B39]/80 leading-relaxed italic">
                  "{item.quote}"
                </p>

                {/* Dashed divider */}
                <div className="border-t border-dashed border-[#1D2B39]/15 my-1" />

                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#1D2B39] text-sm block">
                      {item.authorName}
                    </span>
                    <span className="text-xs text-[#1D2B39]/60 font-medium">
                      Portland Resident
                    </span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-[#7C9A82]" />
                </div>

              </div>
            </TicketCard>
          ))}
        </div>

        {/* Aggregate Stats */}
        <div className="mt-14 bg-[#1D2B39] text-[#F7F3EC] rounded-2xl p-6 sm:p-8 border border-[#E0A83E]/30 flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#E0A83E] text-[#1D2B39] flex items-center justify-center font-serif text-2xl font-bold shrink-0">
              4.9
            </div>
            <div>
              <div className="flex text-[#E0A83E] mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#E0A83E]" />
                ))}
              </div>
              <span className="text-xs text-[#F7F3EC]/80 font-mono">
                348 Verified Patient Reviews on Google & Healthgrades
              </span>
            </div>
          </div>

          <div className="h-8 w-px bg-white/20 hidden sm:block" />

          <p className="text-sm text-[#F7F3EC]/90 max-w-md">
            “100% of our patient reviews confirm seeing Dr. Vance personally for every visit.”
          </p>
        </div>

      </div>
    </section>
  );
};
