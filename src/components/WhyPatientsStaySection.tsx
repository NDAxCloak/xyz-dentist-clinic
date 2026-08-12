import React from 'react';
import { DIFFERENTIATORS_DATA } from '../data/dentistData';
import { UserCheck, CreditCard, Clock, Coffee, ShieldCheck } from 'lucide-react';

export const WhyPatientsStaySection: React.FC = () => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-[#1D2B39]" />;
      case 'CreditCard':
        return <CreditCard className="w-6 h-6 text-[#1D2B39]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#1D2B39]" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-[#1D2B39]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#1D2B39]" />;
    }
  };

  return (
    <section className="py-20 px-4 sm:px-8 bg-[#F7F3EC] relative border-t border-[#1D2B39]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="bg-[#7C9A82]/15 text-[#5F7A65] border border-[#7C9A82]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            THE OAK & LINDEN DIFFERENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2B39] tracking-tight mb-4">
            Why patients stay for decades.
          </h2>
          <p className="text-base sm:text-lg text-[#1D2B39]/75 leading-relaxed">
            In an era of corporate dental chains, we remain intentionally small so we can deliver exceptional, unhurried care.
          </p>
        </div>

        {/* 4 Differentiator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIFFERENTIATORS_DATA.map((diff) => (
            <div
              key={diff.id}
              className="bg-white rounded-2xl p-6 border-2 border-[#1D2B39]/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Icon & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#E0A83E] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    {renderIcon(diff.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#F7F3EC] text-[#7C9A82] px-2.5 py-1 rounded-md">
                    {diff.highlightTag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-[#1D2B39] mb-2 group-hover:text-[#7C9A82] transition-colors">
                  {diff.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#1D2B39]/75 leading-relaxed">
                  {diff.description}
                </p>
              </div>

              {/* Bottom accent bar */}
              <div className="mt-6 pt-3 border-t border-dashed border-[#1D2B39]/15 flex items-center gap-1 text-[11px] font-mono text-[#7C9A82] font-semibold">
                <span>✓ Guaranteed Standard</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
