import React from 'react';

interface TicketCardProps {
  children: React.ReactNode;
  headerBadge?: string;
  subHeader?: string;
  variant?: 'white' | 'porcelain' | 'navy' | 'amber' | 'sage';
  parentBgColor?: string; // Color to match the circular notch cutouts to the section background
  className?: string;
  showDividers?: boolean;
  onClick?: () => void;
}

export const TicketCard: React.FC<TicketCardProps> = ({
  children,
  headerBadge,
  subHeader,
  variant = 'white',
  parentBgColor = 'bg-[#F7F3EC]',
  className = '',
  showDividers = true,
  onClick
}) => {
  // Theme styles based on variant
  const variantStyles = {
    white: {
      cardBg: 'bg-white text-[#1D2B39]',
      border: 'border-[#1D2B39]/25',
      badgeBg: 'bg-[#7C9A82]/15 text-[#5F7A65]',
      divider: 'border-[#1D2B39]/15',
      subText: 'text-[#1D2B39]/70'
    },
    porcelain: {
      cardBg: 'bg-[#F7F3EC] text-[#1D2B39]',
      border: 'border-[#1D2B39]/25',
      badgeBg: 'bg-[#E0A83E]/20 text-[#1D2B39]',
      divider: 'border-[#1D2B39]/15',
      subText: 'text-[#1D2B39]/70'
    },
    navy: {
      cardBg: 'bg-[#1D2B39] text-[#F7F3EC]',
      border: 'border-[#E0A83E]/40',
      badgeBg: 'bg-[#E0A83E] text-[#1D2B39]',
      divider: 'border-[#F7F3EC]/20',
      subText: 'text-[#F7F3EC]/80'
    },
    amber: {
      cardBg: 'bg-[#E0A83E] text-[#1D2B39]',
      border: 'border-[#1D2B39]/30',
      badgeBg: 'bg-[#1D2B39] text-[#F7F3EC]',
      divider: 'border-[#1D2B39]/20',
      subText: 'text-[#1D2B39]/85'
    },
    sage: {
      cardBg: 'bg-[#7C9A82] text-white',
      border: 'border-white/40',
      badgeBg: 'bg-[#1D2B39] text-white',
      divider: 'border-white/20',
      subText: 'text-white/90'
    }
  }[variant];

  return (
    <div
      onClick={onClick}
      className={`relative rounded-2xl border-2 border-dashed ${variantStyles.border} ${variantStyles.cardBg} ${className} transition-all duration-300 hover:shadow-lg ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
    >
      {/* Left Perforated Ticket Cutout Notch */}
      <div
        className={`absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full ${parentBgColor} border-r-2 border-dashed ${variantStyles.border} z-20 pointer-events-none`}
      />

      {/* Right Perforated Ticket Cutout Notch */}
      <div
        className={`absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full ${parentBgColor} border-l-2 border-dashed ${variantStyles.border} z-20 pointer-events-none`}
      />

      {/* Ticket Header Stub (if provided) */}
      {(headerBadge || subHeader) && (
        <div className={`px-6 pt-5 pb-4 border-b border-dashed ${variantStyles.divider} flex flex-wrap items-center justify-between gap-2`}>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#E0A83E]" />
            <span className={`text-xs font-bold tracking-wider uppercase font-mono px-2.5 py-1 rounded-md ${variantStyles.badgeBg}`}>
              {headerBadge || 'ADMISSION TICKET'}
            </span>
          </div>
          {subHeader && (
            <span className={`text-xs font-mono ${variantStyles.subText}`}>
              {subHeader}
            </span>
          )}
        </div>
      )}

      {/* Ticket Body Content */}
      <div className="p-6 relative z-10">
        {children}
      </div>

      {/* Optional bottom stub serial footer */}
      {showDividers && (
        <div className={`px-6 py-2.5 border-t border-dashed ${variantStyles.divider} flex items-center justify-between text-[10px] font-mono opacity-60 uppercase tracking-widest`}>
          <span>OAK & LINDEN DENTAL • ADMIT ONE</span>
          <span>EST. 2008</span>
        </div>
      )}
    </div>
  );
};
