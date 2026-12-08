import React from 'react';
import type { NodeGlyphType } from '../types/shipLog';

export const VenturesBadgeLogo: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    width="96"
    height="77"
    viewBox="0 0 96 77"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Outer Wilds Ventures Badge"
  >
    <polygon
      points="48,3 91,20 82,63 48,74 14,63 5,20"
      fill="#292c54"
      stroke="#ff7d24"
      strokeWidth="3"
    />
    <circle cx="48" cy="36" r="16" fill="#02101b" stroke="#f4eadb" strokeWidth="2" />
    <path
      d="M28 52 L48 24 L68 52 Z"
      fill="none"
      stroke="#ff7d24"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="48" cy="34" r="4" fill="#68ffac" />
    <path d="M18 28 L30 28 M66 28 L78 28" stroke="#5878b6" strokeWidth="2" />
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <line x1="4" y1="4" x2="16" y2="16" />
    <line x1="16" y1="4" x2="4" y2="16" />
  </svg>
);

export const MenuIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <line x1="3" y1="5" x2="17" y2="5" />
    <line x1="3" y1="10" x2="17" y2="10" />
    <line x1="3" y1="15" x2="17" y2="15" />
  </svg>
);

export const DiscordIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
  </svg>
);

export const OuterWildsWordmark: React.FC<{ className?: string }> = ({
  className = 'h-6',
}) => (
  <svg
    width="176"
    height="24"
    viewBox="0 0 220 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Outer Wilds"
  >
    <text
      x="0"
      y="20"
      fill="#292c54"
      fontFamily="ITC Serif Gothic Std, Syne, serif"
      fontWeight="800"
      fontSize="16"
      letterSpacing="1.5"
    >
      OUTER WILDS
    </text>
  </svg>
);

export const ConsentMascotSvg: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    width="84"
    height="84"
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="42" cy="42" r="36" fill="#02101b" stroke="#5878b6" strokeWidth="2" />
    <circle cx="42" cy="34" r="14" fill="#f4eadb" />
    <circle cx="37" cy="31" r="2.2" fill="#02101b" />
    <circle cx="47" cy="31" r="2.2" fill="#02101b" />
    <circle cx="37" cy="37" r="1.8" fill="#02101b" />
    <circle cx="47" cy="37" r="1.8" fill="#02101b" />
    <path d="M26 62 C26 49 58 49 58 62" fill="#ff7d24" />
    <path d="M35 20 L42 11 L49 20" stroke="#5878b6" strokeWidth="2" />
  </svg>
);

export const NodeGlyph: React.FC<{
  type: NodeGlyphType;
  accentColor: string;
}> = ({ type, accentColor }) => {
  switch (type) {
    case 'cannon':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <circle cx="53" cy="53" r="34" stroke={accentColor} strokeWidth="3" fill="none" strokeDasharray="6 4" />
          <line x1="22" y1="78" x2="82" y2="26" stroke={accentColor} strokeWidth="5" />
          <circle cx="82" cy="26" r="7" fill="#ffffff" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <circle cx="53" cy="53" r="10" fill={accentColor} />
          <circle cx="53" cy="53" r="20" stroke={accentColor} strokeWidth="2.5" fill="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="53"
              y1="27"
              x2="53"
              y2="12"
              stroke={accentColor}
              strokeWidth="3"
              transform={`rotate(${deg} 53 53)`}
            />
          ))}
        </svg>
      );
    case 'quantum':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <circle cx="53" cy="53" r="26" fill={accentColor} opacity="0.25" />
          <circle cx="53" cy="53" r="18" stroke={accentColor} strokeWidth="3" fill="none" />
          <circle cx="44" cy="46" r="4" fill="#ffffff" />
          <path d="M36 66 Q53 54 70 66" stroke={accentColor} strokeWidth="3" fill="none" />
        </svg>
      );
    case 'vessel':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <polygon points="53,16 84,78 53,66 22,78" stroke={accentColor} strokeWidth="3" fill="none" />
          <circle cx="53" cy="48" r="8" fill={accentColor} />
        </svg>
      );
    case 'ash-twin':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <circle cx="38" cy="53" r="18" stroke={accentColor} strokeWidth="3" fill="none" />
          <circle cx="68" cy="53" r="18" stroke={accentColor} strokeWidth="3" fill="none" />
          <line x1="48" y1="53" x2="58" y2="53" stroke="#ffffff" strokeWidth="3" />
        </svg>
      );
    case 'stranger':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <ellipse cx="53" cy="53" rx="34" ry="18" stroke={accentColor} strokeWidth="3" fill="none" />
          <circle cx="53" cy="53" r="10" fill={accentColor} />
        </svg>
      );
    case 'observatory':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <path d="M25 78 L25 46 A28 28 0 0 1 81 46 L81 78 Z" stroke={accentColor} strokeWidth="3" fill="none" />
          <line x1="53" y1="42" x2="78" y2="20" stroke="#ffffff" strokeWidth="4" />
        </svg>
      );
    case 'comet':
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <circle cx="34" cy="68" r="14" fill={accentColor} />
          <line x1="44" y1="58" x2="84" y2="22" stroke={accentColor} strokeWidth="4" />
          <line x1="38" y1="50" x2="74" y2="18" stroke={accentColor} strokeWidth="2" opacity="0.6" />
        </svg>
      );
    case 'planet':
    default:
      return (
        <svg viewBox="0 0 106 106" className="w-full h-full card-pixel-art">
          <circle cx="53" cy="53" r="24" stroke={accentColor} strokeWidth="3" fill="none" />
          <ellipse cx="53" cy="53" rx="40" ry="11" stroke={accentColor} strokeWidth="2" fill="none" transform="rotate(-18 53 53)" />
        </svg>
      );
  }
};
