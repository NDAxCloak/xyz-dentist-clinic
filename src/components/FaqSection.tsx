import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, Calendar } from 'lucide-react';
import { FAQ_DATA, PRACTICE_INFO } from '../data/dentistData';
import { InsuranceChecker } from './InsuranceChecker';

interface FaqSectionProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenBookingModal }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 px-4 sm:px-8 bg-[#F7F3EC] relative border-t border-[#1D2B39]/10">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <span className="bg-[#7C9A82]/15 text-[#5F7A65] border border-[#7C9A82]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2B39] tracking-tight mb-4">
            Everything you need to know before your visit.
          </h2>
          <p className="text-base text-[#1D2B39]/75 leading-relaxed max-w-2xl">
            Have questions about insurance, comfort options, or emergency visits? Here are clear, honest answers.
          </p>
        </div>

        {/* Interactive Insurance Provider Checker Widget */}
        <InsuranceChecker onOpenBookingModal={onOpenBookingModal} />

        {/* FAQ Accordion List */}
        <div className="space-y-4 my-8">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`bg-white rounded-2xl border-2 transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-[#1D2B39]/40 shadow-md' : 'border-[#1D2B39]/10 hover:border-[#1D2B39]/25 shadow-sm'
                }`}
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-serif text-lg sm:text-xl font-bold text-[#1D2B39] hover:text-[#7C9A82] transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#E0A83E] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-[#F7F3EC] flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#1D2B39] text-[#E0A83E]' : 'text-[#1D2B39]'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {/* Accordion Body */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-dashed border-[#1D2B39]/10 text-sm sm:text-base text-[#1D2B39]/80 leading-relaxed font-normal bg-[#F7F3EC]/40 animate-fadeIn">
                    <p>{faq.answer}</p>
                    <div className="mt-4 pt-3 flex items-center justify-between text-xs font-mono text-[#7C9A82] font-bold">
                      <span>Category: {faq.category}</span>
                      <button
                        onClick={() => onOpenBookingModal(`Question about ${faq.category}`)}
                        className="text-[#1D2B39] hover:text-[#E0A83E] underline font-sans font-semibold"
                      >
                        Ask Dr. Vance directly &rarr;
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="text-center pt-8 border-t border-dashed border-[#1D2B39]/15 flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="text-sm text-[#1D2B39]/70 font-medium">
            Still have a question? We’re happy to chat over the phone.
          </span>
          <a
            href={`tel:${PRACTICE_INFO.phoneClean}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1D2B39] hover:text-[#7C9A82] bg-white px-4 py-2 rounded-xl border border-[#1D2B39]/15 shadow-sm"
          >
            <Phone className="w-4 h-4 text-[#7C9A82]" />
            <span>Call {PRACTICE_INFO.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
