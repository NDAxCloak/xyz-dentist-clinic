import React, { useState } from 'react';
import { SMILE_CASES_DATA } from '../data/dentistData';
import { SmileCaseItem } from '../types';
import { Sparkles, Calendar, Eye, ArrowLeftRight } from 'lucide-react';

interface SmileGallerySectionProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const SmileGallerySection: React.FC<SmileGallerySectionProps> = ({ onOpenBookingModal }) => {
  // Store active view mode ('after' or 'before') for each case ID or interactive slider position
  const [activeViews, setActiveViews] = useState<Record<string, 'after' | 'before'>>({});
  const [sliderPositions, setSliderPositions] = useState<Record<string, number>>({});

  const toggleView = (id: string) => {
    setActiveViews(prev => ({
      ...prev,
      [id]: prev[id] === 'before' ? 'after' : 'before'
    }));
  };

  const handleSliderChange = (id: string, value: number) => {
    setSliderPositions(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <section id="smiles" className="py-20 px-4 sm:px-8 bg-[#F7F3EC] relative border-t border-[#1D2B39]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="bg-[#7C9A82]/15 text-[#5F7A65] border border-[#7C9A82]/30 text-xs font-mono font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            SMILE GALLERY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2B39] tracking-tight mb-4">
            Real smiles. Natural results.
          </h2>
          <p className="text-base sm:text-lg text-[#1D2B39]/75 leading-relaxed">
            Every smile case is planned and completed personally by Dr. Vance. Slide or toggle below to view before and after transformations.
          </p>
        </div>

        {/* 4 Smile Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SMILE_CASES_DATA.map((item) => {
            const currentView = activeViews[item.id] || 'after';
            const sliderPos = sliderPositions[item.id] !== undefined ? sliderPositions[item.id] : 50;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border-2 border-[#1D2B39]/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Card Header Tag & Category */}
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="bg-[#7C9A82]/20 text-[#5F7A65] px-2.5 py-1 rounded-md font-bold uppercase">
                      {item.category}
                    </span>
                    <span className="text-[#1D2B39]/60">
                      {item.timeframe}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#1D2B39] mb-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#1D2B39]/60 font-mono mb-4">
                    {item.patientAgeGroup}
                  </p>

                  {/* Interactive Split-Screen Image Comparison Box */}
                  <div className="relative rounded-xl overflow-hidden h-64 sm:h-72 w-full bg-[#1D2B39]/5 select-none my-4 group">
                    
                    {/* Background Image: BEFORE */}
                    <img
                      src={item.beforeImgUrl}
                      alt={`${item.title} Before`}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-[#1D2B39]/80 text-[#F7F3EC] text-xs font-mono px-2.5 py-1 rounded-md z-10 backdrop-blur-sm">
                      BEFORE
                    </div>

                    {/* Foreground Clipped Image: AFTER */}
                    <div
                      className="absolute inset-y-0 left-0 overflow-hidden transition-all duration-150"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <img
                        src={item.afterImgUrl}
                        alt={`${item.title} After`}
                        className="absolute inset-0 w-full h-full object-cover max-w-none"
                        style={{ width: '100%', height: '100%' }}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-[#E0A83E] text-[#1D2B39] text-xs font-mono font-bold px-2.5 py-1 rounded-md z-10 shadow-sm">
                        AFTER
                      </div>
                    </div>

                    {/* Interactive Divider Line */}
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-white shadow-lg pointer-events-none z-20"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#1D2B39] border-2 border-[#1D2B39] flex items-center justify-center shadow-md">
                        <ArrowLeftRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Invisible Range Input Slider Overlay */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPos}
                      onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                      aria-label="Drag to compare before and after"
                    />
                  </div>

                  {/* Slider Instruction Prompt */}
                  <div className="flex items-center justify-between text-xs text-[#1D2B39]/60 font-mono mb-4 px-1">
                    <span>← Slide left/right to compare</span>
                    <span className="text-[#7C9A82] font-bold">
                      {sliderPos < 50 ? 'Showing Before' : 'Showing After'}
                    </span>
                  </div>

                  <p className="text-sm text-[#1D2B39]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-6 pt-4 border-t border-dashed border-[#1D2B39]/15 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#7C9A82] font-bold">
                    Dr. Vance Personal Case
                  </span>
                  <button
                    onClick={() => onOpenBookingModal(`Cosmetic Consult - ${item.title}`)}
                    className="text-xs font-bold text-[#1D2B39] hover:text-[#E0A83E] transition-colors underline decoration-[#E0A83E] underline-offset-4"
                  >
                    Discuss Similar Treatment &rarr;
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Gallery CTA */}
        <div className="mt-14 text-center">
          <p className="text-sm text-[#1D2B39]/70 mb-4 font-medium">
            Curious what Dr. Vance can achieve for your smile?
          </p>
          <button
            onClick={() => onOpenBookingModal('Smile Evaluation')}
            className="bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-sm px-7 py-3.5 rounded-xl shadow-sm transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book a Cosmetic Smile Evaluation</span>
          </button>
        </div>

      </div>
    </section>
  );
};
