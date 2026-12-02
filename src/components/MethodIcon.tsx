import React from 'react';
import type { ToolEngineType } from '../types/method';

export const MethodIcon: React.FC<{ engine: ToolEngineType; className?: string }> = ({
  engine,
  className = 'w-6 h-6',
}) => {
  switch (engine) {
    case 'board_bbb':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="5" height="16" rx="1.5" />
          <rect x="9.5" y="4" width="5" height="16" rx="1.5" />
          <rect x="16" y="4" width="5" height="16" rx="1.5" />
        </svg>
      );
    case 'board_cluster':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="5" cy="6" r="2" />
          <circle cx="19" cy="6" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="18" r="2" />
          <path d="M9.2 9.8L6.6 7.5M14.8 9.8l2.6-2.3M9.2 14.2l-2.6 2.3M14.8 14.2l2.6 2.3" />
        </svg>
      );
    case 'board_fishbone':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 12h14" />
          <polygon points="18,8 22,12 18,16" fill="currentColor" stroke="none" />
          <path d="M8 7l3 5-3 5M13 7l3 5-3 5M4 9l2 3-2 3" />
        </svg>
      );
    case 'board_tchart':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16M12 6v14" />
          <path d="M5 11h4M5 15h4M15 11h4M15 15h4" />
        </svg>
      );
    case 'board_venn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="9.2" cy="12" r="6" />
          <circle cx="14.8" cy="12" r="6" />
        </svg>
      );
    case 'wheel_spinner':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path d="M12 3v6.8M12 14.2V21M3 12h6.8M14.2 12H21" />
        </svg>
      );
    case 'team_builder':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="8" cy="8" r="2.8" />
          <circle cx="16" cy="8" r="2.8" />
          <path d="M3.5 19c0-2.6 2-4.5 4.5-4.5s4.5 1.9 4.5 4.5M11.5 19c0-2.6 2-4.5 4.5-4.5s4.5 1.9 4.5 4.5" />
        </svg>
      );
    case 'six_hats':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 15c0-4.5 3-8 7-8s7 3.5 7 8" />
          <rect x="2.5" y="15" width="19" height="3.2" rx="1.6" />
        </svg>
      );
    case 'cinquain':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M9 5h6M6 9h12M4 13h16M7 17h10M10 21h4" />
        </svg>
      );
    case 'matching_cards':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="11" height="14" rx="2.5" />
          <rect x="10" y="7" width="11" height="14" rx="2.5" fill="currentColor" fillOpacity="0.15" />
        </svg>
      );
    case 'bingo_game':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'debate_blitz':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="11" height="9" rx="2.5" />
          <rect x="10" y="11" width="11" height="9" rx="2.5" />
        </svg>
      );
  }
};
