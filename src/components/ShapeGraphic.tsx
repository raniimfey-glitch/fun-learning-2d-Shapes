import React from 'react';

interface ShapeGraphicProps {
  shapeId: string;
  className?: string;
  size?: number;
  withFace?: boolean;
  isHappy?: boolean;
  isDancing?: boolean;
  strokeWidth?: number;
  interactive?: boolean;
  onClick?: () => void;
}

export const ShapeGraphic: React.FC<ShapeGraphicProps> = ({
  shapeId,
  className = '',
  size = 120,
  withFace = true,
  isHappy = true,
  isDancing = false,
  interactive = false,
  onClick,
}) => {
  // Common cute face render
  const renderFace = (cx: number, cy: number, scale = 1) => {
    if (!withFace) return null;
    return (
      <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
        {/* Left Eye */}
        <circle cx="-16" cy="-6" r="4.5" fill="#1E293B" />
        <circle cx="-17.5" cy="-8" r="1.5" fill="#FFFFFF" />
        {/* Right Eye */}
        <circle cx="16" cy="-6" r="4.5" fill="#1E293B" />
        <circle cx="14.5" cy="-8" r="1.5" fill="#FFFFFF" />

        {/* Rosy Cheeks */}
        <circle cx="-22" cy="2" r="3.5" fill="#FDA4AF" opacity="0.75" />
        <circle cx="22" cy="2" r="3.5" fill="#FDA4AF" opacity="0.75" />

        {/* Smile or Cheerful Open Mouth */}
        {isHappy ? (
          <path
            d="M -12 4 Q 0 16 12 4"
            fill="none"
            stroke="#1E293B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ) : (
          <ellipse cx="0" cy="6" rx="5" ry="4" fill="#1E293B" />
        )}
      </g>
    );
  };

  const getShapePath = () => {
    switch (shapeId) {
      case 'circle':
        return (
          <>
            <defs>
              <linearGradient id="grad-circle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B6B" />
                <stop offset="100%" stopColor="#EE5253" />
              </linearGradient>
              <filter id="shadow-circle" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#EE5253" floodOpacity="0.3" />
              </filter>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="url(#grad-circle)"
              stroke="#B91C1C"
              strokeWidth="4"
              filter="url(#shadow-circle)"
            />
            {renderFace(60, 60, 1.1)}
          </>
        );

      case 'square':
        return (
          <>
            <defs>
              <linearGradient id="grad-square" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <filter id="shadow-square" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2563EB" floodOpacity="0.3" />
              </filter>
            </defs>
            <rect
              x="16"
              y="16"
              width="88"
              height="88"
              rx="12"
              fill="url(#grad-square)"
              stroke="#1E40AF"
              strokeWidth="4"
              filter="url(#shadow-square)"
            />
            {renderFace(60, 60, 1.1)}
          </>
        );

      case 'triangle':
        return (
          <>
            <defs>
              <linearGradient id="grad-triangle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <filter id="shadow-triangle" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#059669" floodOpacity="0.3" />
              </filter>
            </defs>
            <polygon
              points="60,14 106,98 14,98"
              fill="url(#grad-triangle)"
              stroke="#065F46"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-triangle)"
            />
            {renderFace(60, 68, 0.95)}
          </>
        );

      case 'rectangle':
        return (
          <>
            <defs>
              <linearGradient id="grad-rectangle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <filter id="shadow-rectangle" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#D97706" floodOpacity="0.3" />
              </filter>
            </defs>
            <rect
              x="12"
              y="26"
              width="96"
              height="68"
              rx="12"
              fill="url(#grad-rectangle)"
              stroke="#92400E"
              strokeWidth="4"
              filter="url(#shadow-rectangle)"
            />
            {renderFace(60, 60, 1.05)}
          </>
        );

      case 'star':
        return (
          <>
            <defs>
              <linearGradient id="grad-star" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#EAB308" />
              </linearGradient>
              <filter id="shadow-star" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#EAB308" floodOpacity="0.3" />
              </filter>
            </defs>
            <polygon
              points="60,10 74,40 108,44 82,68 90,102 60,84 30,102 38,68 12,44 46,40"
              fill="url(#grad-star)"
              stroke="#A16207"
              strokeWidth="3.5"
              strokeLinejoin="round"
              filter="url(#shadow-star)"
            />
            {renderFace(60, 58, 0.85)}
          </>
        );

      case 'oval':
        return (
          <>
            <defs>
              <linearGradient id="grad-oval" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#DB2777" />
              </linearGradient>
              <filter id="shadow-oval" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#DB2777" floodOpacity="0.3" />
              </filter>
            </defs>
            <ellipse
              cx="60"
              cy="60"
              rx="40"
              ry="50"
              fill="url(#grad-oval)"
              stroke="#9D174D"
              strokeWidth="4"
              filter="url(#shadow-oval)"
            />
            {renderFace(60, 60, 1.0)}
          </>
        );

      case 'rhombus':
        return (
          <>
            <defs>
              <linearGradient id="grad-rhombus" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
              <filter id="shadow-rhombus" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#7C3AED" floodOpacity="0.3" />
              </filter>
            </defs>
            <polygon
              points="60,12 102,60 60,108 18,60"
              fill="url(#grad-rhombus)"
              stroke="#5B21B6"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-rhombus)"
            />
            {renderFace(60, 60, 0.95)}
          </>
        );

      case 'crescent':
        return (
          <>
            <defs>
              <linearGradient id="grad-crescent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <filter id="shadow-crescent" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0284C7" floodOpacity="0.3" />
              </filter>
            </defs>
            <path
              d="M 65 14 C 95 30 95 90 65 106 C 85 90 85 30 65 14 Z"
              fill="url(#grad-crescent)"
              stroke="#0369A1"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-crescent)"
            />
            {renderFace(74, 58, 0.75)}
          </>
        );

      case 'heart':
        return (
          <>
            <defs>
              <linearGradient id="grad-heart" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FB7185" />
                <stop offset="100%" stopColor="#E11D48" />
              </linearGradient>
              <filter id="shadow-heart" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#E11D48" floodOpacity="0.3" />
              </filter>
            </defs>
            <path
              d="M 60 38 C 45 10 12 25 22 55 C 30 78 60 102 60 102 C 60 102 90 78 98 55 C 108 25 75 10 60 38 Z"
              fill="url(#grad-heart)"
              stroke="#9F1239"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-heart)"
            />
            {renderFace(60, 56, 0.95)}
          </>
        );

      case 'pentagon':
        return (
          <>
            <defs>
              <linearGradient id="grad-pentagon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2DD4BF" />
                <stop offset="100%" stopColor="#0D9488" />
              </linearGradient>
              <filter id="shadow-pentagon" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0D9488" floodOpacity="0.3" />
              </filter>
            </defs>
            <polygon
              points="60,14 104,46 87,98 33,98 16,46"
              fill="url(#grad-pentagon)"
              stroke="#115E59"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-pentagon)"
            />
            {renderFace(60, 62, 0.95)}
          </>
        );

      case 'hexagon':
        return (
          <>
            <defs>
              <linearGradient id="grad-hexagon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818CF8" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
              <filter id="shadow-hexagon" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#4F46E5" floodOpacity="0.3" />
              </filter>
            </defs>
            <polygon
              points="60,12 102,36 102,84 60,108 18,84 18,36"
              fill="url(#grad-hexagon)"
              stroke="#3730A3"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-hexagon)"
            />
            {renderFace(60, 60, 1.0)}
          </>
        );

      case 'trapezoid':
        return (
          <>
            <defs>
              <linearGradient id="grad-trapezoid" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#C2410C" />
              </linearGradient>
              <filter id="shadow-trapezoid" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#C2410C" floodOpacity="0.3" />
              </filter>
            </defs>
            <polygon
              points="35,26 85,26 105,94 15,94"
              fill="url(#grad-trapezoid)"
              stroke="#9A3412"
              strokeWidth="4"
              strokeLinejoin="round"
              filter="url(#shadow-trapezoid)"
            />
            {renderFace(60, 64, 0.95)}
          </>
        );

      default:
        return (
          <circle cx="60" cy="60" r="45" fill="#3B82F6" stroke="#1E40AF" strokeWidth="4" />
        );
    }
  };

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer transition-transform hover:scale-110 active:scale-95' : ''
      } ${isDancing ? 'animate-wiggle' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="overflow-visible drop-shadow-sm"
      >
        {getShapePath()}
      </svg>
    </div>
  );
};
