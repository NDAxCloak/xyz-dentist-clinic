import React, { useState } from 'react';
import { Search, ShieldCheck, CheckCircle2, HelpCircle } from 'lucide-react';
import { INSURANCE_PROVIDERS } from '../data/dentistData';

interface InsuranceCheckerProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const InsuranceChecker: React.FC<InsuranceCheckerProps> = ({ onOpenBookingModal }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInsurances = INSURANCE_PROVIDERS.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#1D2B39]/15 shadow-sm my-10 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-[#7C9A82]" />
            <span className="text-xs font-mono font-bold uppercase text-[#7C9A82] tracking-wider">
              INSURANCE LOOKUP TOOL
            </span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#1D2B39]">
            Check your insurance provider coverage
          </h3>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#1D2B39]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Type your plan (e.g. Delta, Cigna)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#F7F3EC] border border-[#1D2B39]/20 rounded-xl text-xs font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
          />
        </div>
      </div>

      {/* Results List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {filteredInsurances.length > 0 ? (
          filteredInsurances.map((plan, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-[#F7F3EC] rounded-xl border border-[#1D2B39]/10 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7C9A82] shrink-0" />
                <div>
                  <span className="font-bold text-[#1D2B39] block">{plan.name}</span>
                  <span className="text-[10px] text-[#1D2B39]/60 font-mono">{plan.estimatedCoverage}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-white text-[#7C9A82] px-2 py-0.5 rounded border border-[#7C9A82]/30">
                {plan.status}
              </span>
            </div>
          ))
        ) : (
          <div className="col-span-2 p-4 text-center text-xs text-[#1D2B39]/70 bg-[#F7F3EC] rounded-xl">
            No exact match for "{searchTerm}". We work with almost all PPO plans! Call our office and we'll check your specific policy details in 2 minutes.
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-dashed border-[#1D2B39]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="text-[#1D2B39]/70 font-medium">
          Don't see your insurance listed? We file all PPO claims directly on your behalf!
        </span>
        <button
          onClick={() => onOpenBookingModal('Insurance Inquiry')}
          className="bg-[#1D2B39] hover:bg-[#2A3D50] text-[#F7F3EC] font-bold px-4 py-2 rounded-lg shrink-0 transition-colors"
        >
          Verify My Benefits &rarr;
        </button>
      </div>
    </div>
  );
};
