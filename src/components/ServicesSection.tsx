import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Sun,
  HeartHandshake,
  Activity,
  Smile,
  Clock,
  ArrowRight
} from 'lucide-react';
import { SERVICES_DATA } from '../data/dentistData';
import { ServiceItem } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBookingModal }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Helper function to render appropriate icon
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#E0A83E]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#7C9A82]" />;
      case 'Sun':
        return <Sun className="w-6 h-6 text-[#E0A83E]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#7C9A82]" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-[#E0A83E]" />;
      case 'Smile':
        return <Smile className="w-6 h-6 text-[#7C9A82]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#E0A83E]" />;
    }
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-8 bg-[#F7F3EC] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="bg-[#7C9A82]/15 text-[#5F7A65] border border-[#7C9A82]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            COMPREHENSIVE BOUTIQUE CARE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2B39] tracking-tight mb-4">
            Meticulous dental services tailored to your life.
          </h2>
          <p className="text-base sm:text-lg text-[#1D2B39]/75 leading-relaxed">
            From routine checkups to full smile makeovers, Dr. Vance handles every treatment personally in a gentle, unhurried atmosphere.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group relative bg-white rounded-2xl p-7 border-2 border-[#1D2B39]/10 shadow-sm hover:shadow-xl hover:border-[#1D2B39]/30 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
            >
              <div>
                {/* Top Header Row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#F7F3EC] flex items-center justify-center border border-[#1D2B39]/10 group-hover:scale-110 transition-transform">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-mono text-[#1D2B39]/60 flex items-center gap-1 bg-[#F7F3EC] px-2.5 py-1 rounded-md">
                    <Clock className="w-3 h-3 text-[#7C9A82]" />
                    {service.durationMinutes} mins
                  </span>
                </div>

                {/* Service Title & Desc */}
                <h3 className="font-serif text-2xl font-bold text-[#1D2B39] mb-3 group-hover:text-[#7C9A82] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-[#1D2B39]/75 leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-4 border-t border-dashed border-[#1D2B39]/15 flex items-center justify-between text-xs font-semibold">
                <span className="text-[#1D2B39]/70 group-hover:text-[#1D2B39] transition-colors">
                  What to expect &rarr;
                </span>
                <span className="text-[#7C9A82] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Learn Details <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Prompt */}
        <div className="mt-14 text-center bg-white rounded-2xl p-6 sm:p-8 border border-[#1D2B39]/10 shadow-sm max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-serif text-xl font-bold text-[#1D2B39]">
              Unsure which treatment is right for your smile?
            </h4>
            <p className="text-sm text-[#1D2B39]/70">
              Schedule an open consultation. Dr. Vance will evaluate your goals with zero pressure.
            </p>
          </div>
          <button
            onClick={() => onOpenBookingModal('Consultation')}
            className="bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-sm px-6 py-3 rounded-xl shrink-0 shadow-sm transition-all"
          >
            Book Free Consult
          </button>
        </div>

      </div>

      {/* Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(title) => onOpenBookingModal(title)}
      />
    </section>
  );
};
