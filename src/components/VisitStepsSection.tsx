import React from 'react';
import { VISIT_STEPS_DATA } from '../data/dentistData';
import { TicketCard } from './TicketCard';
import { Calendar, Check, ArrowRight } from 'lucide-react';

interface VisitStepsSectionProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const VisitStepsSection: React.FC<VisitStepsSectionProps> = ({ onOpenBookingModal }) => {
  return (
    <section id="visit-steps" className="py-20 px-4 sm:px-8 bg-[#F7F3EC] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="bg-[#E0A83E]/20 text-[#1D2B39] border border-[#E0A83E]/40 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            TRANSPARENT & UNHURRIED
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2B39] tracking-tight mb-4">
            Your visit, step by step.
          </h2>
          <p className="text-base sm:text-lg text-[#1D2B39]/75 leading-relaxed">
            We’ve eliminated long waiting rooms, rushed clipboards, and hidden costs. Here is exactly what happens when you join our practice.
          </p>
        </div>

        {/* 3 Step Ticket Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {VISIT_STEPS_DATA.map((step) => (
            <TicketCard
              key={step.stepNumber}
              headerBadge={step.ticketBadge}
              subHeader={`STAGE ${step.stepNumber} OF 03`}
              variant="white"
              parentBgColor="bg-[#F7F3EC]"
              className="h-full flex flex-col justify-between"
            >
              <div className="flex flex-col gap-4">
                
                {/* Step Number & Title */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs text-[#7C9A82] font-bold uppercase tracking-wider block mb-1">
                      {step.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#1D2B39]">
                      {step.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#1D2B39] text-[#E0A83E] font-serif font-bold text-lg flex items-center justify-center shrink-0">
                    {step.stepNumber}
                  </div>
                </div>

                <p className="text-sm text-[#1D2B39]/80 leading-relaxed">
                  {step.description}
                </p>

                {/* Dashed divider line */}
                <div className="border-t border-dashed border-[#1D2B39]/15 my-1" />

                {/* Bullet Points */}
                <ul className="space-y-2.5 text-xs text-[#1D2B39]/90 font-medium">
                  {step.bulletPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#7C9A82]/20 text-[#5F7A65] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </TicketCard>
          ))}
        </div>

        {/* Call to action below steps */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onOpenBookingModal('New Patient Exam')}
            className="bg-[#1D2B39] hover:bg-[#2A3D50] text-[#F7F3EC] font-bold text-base px-8 py-4 rounded-xl shadow-md transition-all inline-flex items-center gap-3 active:scale-95"
          >
            <Calendar className="w-5 h-5 text-[#E0A83E]" />
            <span>Start Step 01 — Reserve Your Appointment</span>
            <ArrowRight className="w-4 h-4 text-[#E0A83E]" />
          </button>
        </div>

      </div>
    </section>
  );
};
