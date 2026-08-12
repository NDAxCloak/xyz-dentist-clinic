import React from 'react';
import { X, Clock, Check, Sparkles, Calendar, HeartHandshake } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D2B39]/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="bg-[#F7F3EC] text-[#1D2B39] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-[#1D2B39]/20 relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#1D2B39]/60 hover:text-[#1D2B39] bg-white hover:bg-black/5 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-[#7C9A82]/20 text-[#5F7A65] text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Service Breakdown
          </span>
          <span className="text-xs text-[#1D2B39]/60 font-mono flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Approx. {service.durationMinutes} mins
          </span>
        </div>

        <h2 className="font-serif text-3xl font-bold text-[#1D2B39] mb-3">
          {service.title}
        </h2>

        <p className="text-base text-[#1D2B39]/80 leading-relaxed mb-6">
          {service.fullDesc}
        </p>

        {/* Suitable For Banner */}
        <div className="bg-white p-4 rounded-xl border border-[#1D2B39]/10 mb-6 flex items-start gap-3">
          <HeartHandshake className="w-5 h-5 text-[#7C9A82] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-mono uppercase font-bold text-[#7C9A82] block mb-0.5">
              Who This Is For
            </span>
            <p className="text-sm font-medium text-[#1D2B39]">
              {service.suitableFor}
            </p>
          </div>
        </div>

        {/* What to Expect Checklist */}
        <div className="mb-8">
          <h4 className="font-serif text-lg font-bold text-[#1D2B39] mb-3">
            What to Expect During Your Visit
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.whatToExpect.map((item, index) => (
              <div key={index} className="flex items-start gap-2.5 bg-white/70 p-3 rounded-lg border border-[#1D2B39]/5">
                <div className="w-5 h-5 rounded-full bg-[#E0A83E]/20 text-[#1D2B39] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <span className="text-xs sm:text-sm text-[#1D2B39]/90 font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dr. Vance's Note */}
        <div className="bg-[#1D2B39] text-[#F7F3EC] p-4 rounded-xl border border-[#E0A83E]/30 mb-6 text-sm italic">
          <p className="mb-1">
            “Every procedure at Oak & Linden is done at your pace. We explain each step before starting, and you have complete control throughout.”
          </p>
          <span className="text-xs font-mono text-[#E0A83E] not-italic font-bold block text-right">
            — Dr. Elena Vance, DDS
          </span>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#1D2B39]/10">
          <button
            onClick={onClose}
            className="text-sm font-semibold text-[#1D2B39]/70 hover:text-[#1D2B39]"
          >
            ← Back to All Services
          </button>
          
          <button
            onClick={() => {
              onClose();
              onBookService(service.title);
            }}
            className="w-full sm:w-auto bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-sm px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Book {service.title}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
