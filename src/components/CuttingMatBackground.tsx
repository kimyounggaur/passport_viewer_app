import React from 'react';

interface CuttingMatBackgroundProps {
  shadowsEnabled: boolean;
}

export const CuttingMatBackground: React.FC<CuttingMatBackgroundProps> = ({
  shadowsEnabled,
}) => {
  return (
    <div className="cutting-mat-bg" aria-hidden="true">
      {/* Subtle grain texture over the green cutting mat */}
      <div className="cutting-mat-grain" />

      {/* Crisp cutting mat grid + ruler markings */}
      <svg
        className="cutting-mat-grid"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="mat-major-grid"
            width="62"
            height="62"
            patternUnits="userSpaceOnUse"
            x="118"
            y="64"
          >
            <path
              d="M 62 0 L 0 0 0 62"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.9"
            />
            {/* Tiny center crosshair inside each cell */}
            <path
              d="M 28 31 L 34 31 M 31 28 L 31 34"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="0.8"
            />
          </pattern>
          <pattern
            id="mat-ticks-h"
            width="62"
            height="12"
            patternUnits="userSpaceOnUse"
            x="118"
            y="0"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <line
                key={i}
                x1={i * 6.2}
                y1={0}
                x2={i * 6.2}
                y2={i === 0 ? 10 : i === 5 ? 7 : 4}
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="0.85"
              />
            ))}
          </pattern>
          <pattern
            id="mat-ticks-v"
            width="12"
            height="62"
            patternUnits="userSpaceOnUse"
            x="0"
            y="64"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <line
                key={i}
                x1={0}
                y1={i * 6.2}
                x2={i === 0 ? 10 : i === 5 ? 7 : 4}
                y2={i * 6.2}
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="0.85"
              />
            ))}
          </pattern>
        </defs>

        {/* Main cutting mat grid frame */}
        <rect
          x="118"
          y="64"
          width="1364"
          height="744"
          fill="url(#mat-major-grid)"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.2"
        />

        {/* Subtle 45-degree diagonal guide lines at corners */}
        <line
          x1="118"
          y1="808"
          x2="862"
          y2="64"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <line
          x1="1482"
          y1="808"
          x2="738"
          y2="64"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Top & bottom millimeter ruler ticks */}
        <rect x="118" y="54" width="1364" height="10" fill="url(#mat-ticks-h)" />
        <rect x="118" y="808" width="1364" height="10" fill="url(#mat-ticks-h)" />

        {/* Left & right millimeter ruler ticks */}
        <rect x="108" y="64" width="10" height="744" fill="url(#mat-ticks-v)" />
        <rect x="1482" y="64" width="10" height="744" fill="url(#mat-ticks-v)" />

        {/* Horizontal ruler numbers 1..21 */}
        {Array.from({ length: 21 }, (_, idx) => {
          const num = idx + 1;
          const x = 118 + num * 62;
          return (
            <g key={`h-${num}`} fill="rgba(255,255,255,0.48)" fontSize="11" fontFamily="JetBrains Mono, monospace">
              <text x={x} y="46" textAnchor="middle">
                {num}
              </text>
              <text x={x} y="833" textAnchor="middle">
                {num}
              </text>
            </g>
          );
        })}

        {/* Vertical ruler numbers 1..11 */}
        {Array.from({ length: 11 }, (_, idx) => {
          const num = idx + 1;
          const y = 64 + num * 62;
          return (
            <g key={`v-${num}`} fill="rgba(255,255,255,0.48)" fontSize="11" fontFamily="JetBrains Mono, monospace">
              <text x="98" y={y + 4} textAnchor="end">
                {num}
              </text>
              <text x="1502" y={y + 4} textAnchor="start">
                {num}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Soft vignette */}
      <div className="cutting-mat-vignette" />

      {/* Bottom corner branding (AIS colorful mark + ai.studio/wrapped) */}
      <div className="mat-corner-left">
        <svg viewBox="0 0 88 30" className="ais-brand-logo">
          <defs>
            <linearGradient id="ais-grad" x1="0%" y1="15%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#3c9cff" />
              <stop offset="32%" stopColor="#4ad7c9" />
              <stop offset="56%" stopColor="#726bff" />
              <stop offset="78%" stopColor="#ff6b93" />
              <stop offset="100%" stopColor="#f5c946" />
            </linearGradient>
          </defs>
          <text
            x="2"
            y="24"
            fill="url(#ais-grad)"
            fontFamily="Anton, Space Grotesk, sans-serif"
            fontSize="27"
            letterSpacing="1.5"
          >
            AIS
          </text>
        </svg>
      </div>
      <div className="mat-corner-right">ai.studio/wrapped</div>

      {/* Dappled animated foliage shadows */}
      {shadowsEnabled && (
        <div className="foliage-shadow-layer foliage-under-book">
          <FoliageShadowSvg />
        </div>
      )}
    </div>
  );
};

/**
 * Overlaid very gently above the passport pages with multiply blend
 * so sunlight & swaying tree leaves feel truly three-dimensional.
 */
export const FoliageOverlay: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  if (!enabled) return null;
  return (
    <div className="foliage-shadow-layer foliage-over-book" aria-hidden="true">
      <FoliageShadowSvg />
    </div>
  );
};

const FoliageShadowSvg: React.FC = () => (
  <svg
    className="foliage-svg"
    viewBox="0 0 1600 900"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <filter id="leaf-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="24" />
      </filter>
    </defs>
    <g filter="url(#leaf-blur)" fill="#071f12">
      {/* Top-left overhanging branch cluster */}
      <g className="leaf-cluster-a">
        <ellipse cx="140" cy="110" rx="145" ry="62" transform="rotate(-24 140 110)" />
        <ellipse cx="320" cy="80" rx="125" ry="54" transform="rotate(18 320 80)" />
        <ellipse cx="210" cy="260" rx="115" ry="52" transform="rotate(-40 210 260)" />
        <ellipse cx="70" cy="390" rx="140" ry="70" transform="rotate(12 70 390)" />
        <ellipse cx="130" cy="640" rx="150" ry="66" transform="rotate(-18 130 640)" />
        <ellipse cx="260" cy="790" rx="135" ry="58" transform="rotate(26 260 790)" />
      </g>

      {/* Center soft dappled leaves drifting over the passport */}
      <g className="leaf-cluster-b">
        <ellipse cx="640" cy="140" rx="95" ry="44" transform="rotate(28 640 140)" />
        <ellipse cx="760" cy="390" rx="110" ry="55" transform="rotate(-22 760 390)" />
        <ellipse cx="630" cy="590" rx="130" ry="56" transform="rotate(-12 630 590)" />
        <ellipse cx="890" cy="510" rx="105" ry="48" transform="rotate(34 890 510)" />
        <ellipse cx="1010" cy="240" rx="118" ry="52" transform="rotate(-28 1010 240)" />
      </g>

      {/* Right side rich botanical canopy shadow */}
      <g className="leaf-cluster-c">
        <ellipse cx="1310" cy="120" rx="155" ry="66" transform="rotate(-20 1310 120)" />
        <ellipse cx="1470" cy="270" rx="150" ry="70" transform="rotate(22 1470 270)" />
        <ellipse cx="1220" cy="330" rx="110" ry="50" transform="rotate(15 1220 330)" />
        <ellipse cx="1380" cy="590" rx="165" ry="74" transform="rotate(-16 1380 590)" />
        <ellipse cx="1210" cy="760" rx="140" ry="64" transform="rotate(20 1210 760)" />
        <ellipse cx="1510" cy="800" rx="155" ry="68" transform="rotate(-28 1510 800)" />
      </g>
    </g>
  </svg>
);
