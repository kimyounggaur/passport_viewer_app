import React, { useMemo, useState } from 'react';
import type { SkillEntry } from '../types/passport';

/**
 * Exact dot-matrix silver-foil AI Studio "S" ribbon emblem for the front cover.
 * Uses a 24x24 circular dot lattice clipped mathematically into the two opposing
 * rounded-diagonal halves seen on ai-studio-2026-builder-passport-1.png.
 */
export const CoverDotEmblem: React.FC<{ foilShift?: number }> = ({ foilShift = 0 }) => {
  const dots = useMemo(() => {
    const list: { cx: number; cy: number; r: number; shade: number }[] = [];
    const cols = 21;
    const rows = 23;
    const spacing = 8.4;
    const ox = 16;
    const oy = 12;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        // Normalize coordinates to [-1, 1]
        const nx = (col / (cols - 1)) * 2 - 1;
        const ny = (row / (rows - 1)) * 2 - 1;

        // Upper rounded-trapezoid lobe (sweeps down-right diagonally at bottom edge)
        const diagTop = -0.62 * nx + 0.02;
        const inUpperBounds =
          ny >= -0.96 &&
          ny <= diagTop - 0.11 &&
          nx >= -0.96 &&
          nx <= 0.96;

        // Round the outer corners of the upper lobe
        const upperTopLeftOk =
          nx > -0.52 || ny > -0.55 || Math.hypot(nx + 0.52, ny + 0.55) <= 0.45;
        const upperBottomLeftOk =
          nx > -0.45 || ny < 0.08 || Math.hypot(nx + 0.45, ny - 0.08) <= 0.52;
        const upperTopRightOk =
          nx < 0.68 || ny > -0.64 || Math.hypot(nx - 0.68, ny + 0.64) <= 0.34;
        const upperTipRightOk =
          nx < 0.64 || ny < -0.78 || Math.hypot(nx - 0.64, ny + 0.52) <= 0.38;

        const inUpper =
          inUpperBounds &&
          upperTopLeftOk &&
          upperBottomLeftOk &&
          upperTopRightOk &&
          upperTipRightOk;

        // Lower mirrored lobe (sweeps down-right diagonally at top edge)
        const diagBottom = -0.62 * nx - 0.02;
        const inLowerBounds =
          ny <= 0.96 &&
          ny >= diagBottom + 0.11 &&
          nx >= -0.96 &&
          nx <= 0.96;

        const lowerBottomRightOk =
          nx < 0.52 || ny < 0.55 || Math.hypot(nx - 0.52, ny - 0.55) <= 0.45;
        const lowerTopRightOk =
          nx < 0.45 || ny > -0.08 || Math.hypot(nx - 0.45, ny + 0.08) <= 0.52;
        const lowerBottomLeftOk =
          nx > -0.68 || ny < 0.64 || Math.hypot(nx + 0.68, ny - 0.64) <= 0.34;
        const lowerTipLeftOk =
          nx > -0.64 || ny > 0.78 || Math.hypot(nx + 0.64, ny - 0.52) <= 0.38;

        const inLower =
          inLowerBounds &&
          lowerBottomRightOk &&
          lowerTopRightOk &&
          lowerBottomLeftOk &&
          lowerTipLeftOk;

        if (inUpper || inLower) {
          // Slight edge radius softening like real hot-stamped foil halftone
          const shade = 0.72 + 0.28 * Math.sin((col + row) * 0.25);
          list.push({
            cx: ox + col * spacing,
            cy: oy + row * spacing,
            r: 3.15,
            shade,
          });
        }
      }
    }
    return list;
  }, []);

  const gradShift = Math.max(-35, Math.min(35, foilShift));

  return (
    <svg viewBox="0 0 200 210" className="cover-dot-emblem" aria-label="AI Studio Dot Emblem">
      <defs>
        <linearGradient
          id="silver-foil-dots"
          x1={`${10 + gradShift}%`}
          y1="0%"
          x2={`${90 + gradShift}%`}
          y2="100%"
        >
          <stop offset="0%" stopColor="#9aaad6" />
          <stop offset="28%" stopColor="#e8eefc" />
          <stop offset="50%" stopColor="#93a2cd" />
          <stop offset="72%" stopColor="#eef3ff" />
          <stop offset="100%" stopColor="#7f90be" />
        </linearGradient>
      </defs>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          fill="url(#silver-foil-dots)"
          opacity={d.shade}
        />
      ))}
    </svg>
  );
};

export const BackCoverDebossedMark: React.FC = () => (
  <svg viewBox="0 0 120 120" className="back-cover-mark" aria-hidden="true">
    <path
      d="M22 44 C22 25 36 16 55 16 L88 16 C99 16 102 28 93 36 L47 68 C32 78 22 65 22 44 Z"
      fill="rgba(16, 24, 58, 0.72)"
    />
    <path
      d="M98 76 C98 95 84 104 65 104 L32 104 C21 104 18 92 27 84 L73 52 C88 42 98 55 98 76 Z"
      fill="rgba(16, 24, 58, 0.72)"
    />
  </svg>
);

/**
 * Vertical dot-matrix punched "A I S T U D I O" watermark along right margin of every right page.
 */
const DOT_LETTERS: Record<string, string[]> = {
  A: [' 111 ', '1   1', '11111', '1   1', '1   1'],
  I: ['11111', '  1  ', '  1  ', '  1  ', '11111'],
  S: [' 1111', '1    ', ' 111 ', '    1', '1111 '],
  T: ['11111', '  1  ', '  1  ', '  1  ', '  1  '],
  U: ['1   1', '1   1', '1   1', '1   1', ' 111 '],
  D: ['1111 ', '1   1', '1   1', '1   1', '1111 '],
  O: [' 111 ', '1   1', '1   1', '1   1', ' 111 '],
};

export const PerforatedAiStudio: React.FC<{ light?: boolean }> = ({ light = false }) => {
  const letters = ['A', 'I', 'S', 'T', 'U', 'D', 'I', 'O'];
  const dotColor = light ? 'rgba(255,255,255,0.45)' : 'rgba(42,38,34,0.38)';

  return (
    <svg
      viewBox="0 0 28 280"
      className="perforated-ai-studio"
      aria-hidden="true"
    >
      {letters.map((char, idx) => {
        const grid = DOT_LETTERS[char] || DOT_LETTERS.I;
        const yOff = 8 + idx * 33;
        return (
          <g key={`${char}-${idx}`} transform={`translate(3, ${yOff})`}>
            {grid.map((rowStr, r) =>
              rowStr.split('').map((cell, c) =>
                cell === '1' ? (
                  <circle
                    key={`${r}-${c}`}
                    cx={c * 4.4 + 2}
                    cy={r * 4.4 + 2}
                    r={1.15}
                    fill={dotColor}
                  />
                ) : null
              )
            )}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Interactive "HELLO my name is" tilted sticker on Spread 01 Right.
 */
export const HelloNameSticker: React.FC<{
  name: string;
  year: number;
  onTap?: () => void;
}> = ({ name, year, onTap }) => {
  const [peeled, setPeeled] = useState(false);

  return (
    <button
      type="button"
      className={`hello-sticker ${peeled ? 'is-peeled' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        setPeeled((p) => !p);
        onTap?.();
      }}
      title="Tap to lift sticker"
    >
      <div className="hello-sticker-top">
        <span className="hello-word">HELLO</span>
        <span className="hello-sub">my name is</span>
      </div>
      <div className="hello-sticker-body">
        <span className="hello-handwriting">{name}</span>
      </div>
      <div className="hello-sticker-bottom">
        BUILDER · CLASS OF {year}
      </div>
    </button>
  );
};

/**
 * Circular rubber ink stamp: "AI STUDIO · STEADY BUILDER · IN THE FLOW" (Spread 02 Right)
 */
export const SteadyBuilderStamp: React.FC<{
  title: string;
  subtitle: string;
  onStamp?: () => void;
}> = ({ title, subtitle, onStamp }) => {
  const [pulsing, setPulsing] = useState(false);

  return (
    <button
      type="button"
      className={`steady-stamp-btn ${pulsing ? 'is-pulsing' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        setPulsing(true);
        onStamp?.();
        window.setTimeout(() => setPulsing(false), 380);
      }}
      aria-label={`${title} ${subtitle} stamp`}
    >
      <svg viewBox="0 0 140 140" className="steady-stamp-svg">
        <defs>
          <path
            id="stamp-arc-top"
            d="M 26,70 A 44,44 0 1,1 114,70"
          />
          <path
            id="stamp-arc-bottom"
            d="M 21,70 A 49,49 0 0,0 119,70"
          />
        </defs>
        {/* Outer soft white-coral sticker base */}
        <circle cx="70" cy="70" r="65" fill="rgba(255,244,244,0.9)" stroke="rgba(255,255,255,0.95)" strokeWidth="2" />
        <circle cx="70" cy="70" r="59" fill="none" stroke="#e4575e" strokeWidth="2" strokeDasharray="3 1.8" />
        <circle cx="70" cy="70" r="54" fill="none" stroke="#e4575e" strokeWidth="1.1" />
        <circle cx="70" cy="70" r="32" fill="rgba(241, 108, 114, 0.14)" stroke="#e4575e" strokeWidth="1.4" />

        {/* Curved upper text */}
        <text fill="#d94e56" fontSize="9.2" fontWeight="800" fontFamily="Space Grotesk, sans-serif" letterSpacing="1.2">
          <textPath href="#stamp-arc-top" startOffset="50%" textAnchor="middle">
            {title}
          </textPath>
        </text>

        {/* Curved bottom text (upright reading left-to-right!) */}
        <text fill="#d94e56" fontSize="8.6" fontWeight="700" fontFamily="Space Grotesk, sans-serif" letterSpacing="1.4">
          <textPath href="#stamp-arc-bottom" startOffset="50%" textAnchor="middle">
            {subtitle}
          </textPath>
        </text>

        {/* Decorative dots at 9 & 3 o'clock */}
        <circle cx="23" cy="70" r="2" fill="#d94e56" />
        <circle cx="117" cy="70" r="2" fill="#d94e56" />

        {/* Central hand-drawn builder + arch emblem */}
        <g stroke="#d94e56" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M53 84 L53 65 C53 53 87 53 87 65 L87 84" />
          <circle cx="70" cy="62" r="5.5" fill="rgba(228,87,94,0.18)" />
          <path d="M59 80 C61 72 79 72 81 80" />
          <path d="M58 76 L67 74 L73 74 L82 76" />
          <path d="M47 84 L93 84" />
          <path d="M62 50 L65 45 M70 48 L70 43 M78 50 L75 45" strokeWidth="1.4" />
        </g>
      </svg>
    </button>
  );
};

/**
 * Isometric stacks of paper for Spread 04 Left (tokens -> 312 pages).
 */
export const PaperStacksIllustration: React.FC = () => (
  <svg viewBox="0 0 280 120" className="paper-stacks-svg" aria-hidden="true">
    {/* Taller left stack */}
    <g transform="translate(18, 22)">
      {Array.from({ length: 16 }, (_, idx) => {
        const y = 78 - idx * 3.4;
        return (
          <g key={`tall-${idx}`} transform={`translate(0, ${y})`}>
            <polygon
              points="0,12 22,0 106,0 84,12"
              fill={idx === 15 ? '#fdfcf8' : '#f1efe9'}
              stroke="#cdc8bc"
              strokeWidth="0.7"
            />
            <polygon
              points="0,12 84,12 84,16 0,16"
              fill="#e4e0d5"
              stroke="#cbc5b8"
              strokeWidth="0.5"
            />
            <polygon
              points="84,12 106,0 106,4 84,16"
              fill="#d5d0c3"
              stroke="#c1bbad"
              strokeWidth="0.5"
            />
          </g>
        );
      })}
      {/* Floating top sheet gliding onto the stack */}
      <g className="floating-paper-sheet">
        <polygon
          points="32,8 50,-4 86,2 68,14"
          fill="#ffffff"
          stroke="#d1ccc0"
          strokeWidth="0.8"
        />
      </g>
    </g>

    {/* Shorter right stack */}
    <g transform="translate(154, 46)">
      {Array.from({ length: 9 }, (_, idx) => {
        const y = 54 - idx * 3.4;
        return (
          <g key={`short-${idx}`} transform={`translate(0, ${y})`}>
            <polygon
              points="0,12 22,0 104,0 82,12"
              fill={idx === 8 ? '#faf8f2' : '#ece9e1'}
              stroke="#cac4b8"
              strokeWidth="0.7"
            />
            <polygon
              points="0,12 82,12 82,16 0,16"
              fill="#dfdbd0"
              stroke="#c7c1b3"
              strokeWidth="0.5"
            />
            <polygon
              points="82,12 104,0 104,4 82,16"
              fill="#cfc9bc"
              stroke="#bbb5a7"
              strokeWidth="0.5"
            />
          </g>
        );
      })}
    </g>
  </svg>
);

/**
 * Vintage perforated postage stamp for each skill on Spread 04 Right.
 */
export const SkillPostageStamp: React.FC<{
  skill: SkillEntry;
  selected?: boolean;
  onClick?: () => void;
}> = ({ skill, selected, onClick }) => (
  <button
    type="button"
    className={`skill-stamp-card ${selected ? 'is-selected' : ''}`}
    onClick={(e) => {
      e.stopPropagation();
      onClick?.();
    }}
  >
    <div className="skill-stamp-header">
      <span className="skill-stamp-date">{skill.dateLabel}</span>
      <span className="skill-stamp-mark">{skill.icon === 'android' ? '⊞' : '◎'}</span>
    </div>
    <div className="skill-stamp-art">
      {skill.icon === 'android' ? (
        <svg viewBox="0 0 72 40" className="skill-stamp-svg">
          <rect width="72" height="40" rx="3" fill="#e9e3d5" />
          {/* Scenic dusk hills behind phone */}
          <path d="M0 32 Q18 16 36 28 T72 24 L72 40 L0 40 Z" fill="#3b4c47" />
          <path d="M0 36 Q24 26 48 33 T72 30 L72 40 L0 40 Z" fill="#232c2a" />
          <circle cx="56" cy="11" r="4.5" fill="#f3c948" />
          {/* Android phone silhouette */}
          <rect x="27" y="6" width="18" height="29" rx="3" fill="#24292e" stroke="#f7f5f0" strokeWidth="1" />
          <rect x="29.5" y="10" width="13" height="20" rx="1" fill="#79d2ad" />
          <circle cx="36" cy="32.5" r="1.1" fill="#f7f5f0" />
        </svg>
      ) : (
        <svg viewBox="0 0 72 40" className="skill-stamp-svg">
          <rect width="72" height="40" rx="3" fill="#ece6da" />
          {/* Cozy room / house cabin illustration */}
          <path d="M12 34 L12 18 L34 7 L56 18 L56 34 Z" fill="#8b4d38" />
          <polygon points="8,19 34,5 60,19 55,21 34,10 13,21" fill="#3a2a24" />
          <rect x="22" y="21" width="10" height="13" fill="#f2c944" />
          <rect x="38" y="20" width="10" height="8" fill="#fdf6d8" />
          <path d="M0 34 L72 34 L72 40 L0 40 Z" fill="#465c44" />
        </svg>
      )}
    </div>
    <div className="skill-stamp-footer">
      <span className="skill-stamp-name">{skill.name}</span>
      <span className="skill-stamp-dots">
        <i style={{ background: '#e7686c' }} />
        <i style={{ background: '#4a9b6e' }} />
      </span>
    </div>
  </button>
);

/**
 * Overlapping die-cut colorful stacked books sticker ("≈ 312 PAGES", "109.3K TOKENS")
 * on Spread 04 Right, with playful blinking eyes on top book!
 */
export const BooksSticker: React.FC<{
  pagesFilled: number;
  tokensLabel: string;
  onTap?: () => void;
}> = ({ pagesFilled, tokensLabel, onTap }) => {
  const [bounced, setBounced] = useState(false);

  return (
    <button
      type="button"
      className={`books-sticker ${bounced ? 'is-bounced' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        setBounced(true);
        onTap?.();
        window.setTimeout(() => setBounced(false), 480);
      }}
      aria-label={`${pagesFilled} pages, ${tokensLabel} tokens sticker`}
    >
      <svg viewBox="0 0 156 176" className="books-sticker-svg">
        {/* Die-cut white outer sticker outline */}
        <g filter="drop-shadow(0 6px 10px rgba(10, 24, 16, 0.28))">
          {/* Top ribbon pill */}
          <rect x="31" y="6" width="94" height="25" rx="8" fill="#ffffff" />
          <rect x="35" y="10" width="86" height="17" rx="5" fill="#2d4c3e" />
          <text
            x="78"
            y="22"
            textAnchor="middle"
            fill="#f7e38c"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="Space Grotesk, sans-serif"
            letterSpacing="0.5"
          >
            ≈ {pagesFilled} PAGES
          </text>

          {/* White backing silhouette for stacked books */}
          <path
            d="M24 58 Q36 30 78 30 Q124 30 132 62 L138 118 Q138 144 78 146 Q18 144 18 110 Z"
            fill="#ffffff"
          />

          {/* Bottom coral-red book */}
          <g transform="translate(0, 6)">
            <polygon points="24,104 72,88 124,106 78,128" fill="#e55d53" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="24,104 78,128 78,139 24,115" fill="#fdf6e7" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="78,128 124,106 124,117 78,139" fill="#c7433a" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          {/* Middle golden-yellow book */}
          <g transform="translate(-3, -10)">
            <polygon points="26,92 76,74 128,92 80,114" fill="#f4c747" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="26,92 80,114 80,126 26,104" fill="#faf2dc" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="80,114 128,92 128,104 80,126" fill="#d9a527" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
          </g>

          {/* Top teal book with bookmark ribbon & cute googly eyes */}
          <g transform="translate(2, -30)">
            <polygon points="34,76 80,58 126,78 82,98" fill="#518e83" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="34,76 82,98 82,110 34,88" fill="#f7f0df" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="82,98 126,78 126,90 82,110" fill="#3a6e65" stroke="#222" strokeWidth="2.2" strokeLinejoin="round" />
            {/* Red bookmark ribbon */}
            <path d="M98 92 L112 114 L104 112 L101 120 L91 96 Z" fill="#e55d53" stroke="#222" strokeWidth="1.6" strokeLinejoin="round" />
            {/* Cute eyes on the spine */}
            <g className="book-eyes">
              <ellipse cx="56" cy="72" rx="6" ry="7.2" fill="#ffffff" stroke="#222" strokeWidth="1.8" />
              <ellipse cx="70" cy="77" rx="6" ry="7.2" fill="#ffffff" stroke="#222" strokeWidth="1.8" />
              <circle cx="57.5" cy="73" r="2.7" fill="#181818" />
              <circle cx="71.5" cy="78" r="2.7" fill="#181818" />
            </g>
          </g>

          {/* Golden four-point sparkle */}
          <path
            d="M128 84 L131 92 L139 95 L131 98 L128 106 L125 98 L117 95 L125 92 Z"
            fill="#f7d154"
            stroke="#222"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Bottom banner pill */}
          <g transform="rotate(9 78 152)">
            <rect x="14" y="138" width="128" height="28" rx="7" fill="#ffffff" />
            <rect x="18" y="142" width="120" height="20" rx="5" fill="#f3efe6" stroke="#222" strokeWidth="1.8" />
            <text
              x="78"
              y="156"
              textAnchor="middle"
              fill="#1e2226"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="Space Grotesk, sans-serif"
              letterSpacing="0.4"
            >
              {tokensLabel} TOKENS
            </text>
          </g>
        </g>
      </svg>
    </button>
  );
};

/**
 * Vintage nocturnal travel postcard ("Greetings from MONDAY NIGHTS · 10PM · NIGHT OWL")
 * on Spread 05 Right. Tap to inspect / flip postcard!
 */
export const MondayNightsPostcard: React.FC<{
  dayLabel: string;
  timeLabel: string;
  subtitle: string;
  onTap?: () => void;
}> = ({ dayLabel, timeLabel, subtitle, onTap }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`monday-postcard ${flipped ? 'is-flipped' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        setFlipped((f) => !f);
        onTap?.();
      }}
      title="Tap to flip postcard"
    >
      <div className="monday-postcard-inner">
        <div className="monday-postcard-front">
          <svg viewBox="0 0 140 190" className="monday-postcard-svg">
            <defs>
              <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#13253d" />
                <stop offset="52%" stopColor="#204063" />
                <stop offset="76%" stopColor="#3c5e78" />
                <stop offset="100%" stopColor="#141e2c" />
              </linearGradient>
              <linearGradient id="water-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#264059" />
                <stop offset="100%" stopColor="#0f1722" />
              </linearGradient>
            </defs>

            {/* Cream vintage border */}
            <rect width="140" height="190" rx="4" fill="#f4efe5" />
            <rect x="4" y="4" width="132" height="182" rx="2" fill="url(#night-sky)" />

            {/* Stars */}
            <g fill="#f9ecc2" opacity="0.8">
              <circle cx="98" cy="24" r="1.2" />
              <circle cx="118" cy="40" r="1" />
              <circle cx="82" cy="46" r="0.9" />
              <circle cx="24" cy="54" r="1" />
              <circle cx="110" cy="64" r="1.3" />
              <circle cx="62" cy="34" r="0.8" />
            </g>

            {/* Crescent moon */}
            <path
              d="M46 33 A10 10 0 1 0 58 46 A8 8 0 1 1 46 33 Z"
              fill="#f8e396"
            />

            {/* "Greetings from" */}
            <text
              x="12"
              y="22"
              fill="#f7f2e7"
              fontSize="12.5"
              fontFamily="Newsreader, Georgia, serif"
              fontWeight="500"
            >
              Greetings from
            </text>

            {/* Distant city silhouette */}
            <path
              d="M4 114 L18 114 L18 102 L32 102 L32 110 L46 110 L46 116 L76 116 L76 96 L88 89 L100 96 L100 106 L114 98 L128 106 L128 116 L136 116 L136 132 L4 132 Z"
              fill="#111b29"
            />
            {/* Arched river bridge */}
            <path
              d="M4 126 Q42 112 76 126 L76 135 L4 135 Z"
              fill="#1a2a3d"
            />
            {/* River reflection */}
            <rect x="4" y="131" width="132" height="55" fill="url(#water-glow)" />
            {/* Warm glowing house windows */}
            <g fill="#f6c758">
              <rect x="82" y="102" width="4" height="5" />
              <rect x="90" y="102" width="4" height="5" />
              <rect x="112" y="108" width="4" height="5" />
              <rect x="120" y="108" width="4" height="5" />
              <rect x="22" y="108" width="3.5" height="4" />
              <rect x="65" y="120" width="3" height="3" />
              {/* Reflections on water */}
              <rect x="82" y="136" width="5" height="1.8" opacity="0.65" />
              <rect x="90" y="140" width="4" height="1.5" opacity="0.5" />
              <rect x="114" y="138" width="6" height="1.8" opacity="0.6" />
              <rect x="44" y="136" width="10" height="1.6" opacity="0.45" />
            </g>

            {/* Bold retro postcard typography */}
            <rect x="4" y="140" width="132" height="46" fill="rgba(12, 18, 28, 0.72)" />
            <text
              x="70"
              y="164"
              textAnchor="middle"
              fill="#f3b649"
              fontSize="24"
              fontFamily="Anton, sans-serif"
              letterSpacing="1.2"
            >
              {dayLabel.toUpperCase()}
            </text>
            <text
              x="70"
              y="175"
              textAnchor="middle"
              fill="#f7f2e7"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
              letterSpacing="2.4"
            >
              — {timeLabel.replace('.', '').toUpperCase()} —
            </text>
            <text
              x="70"
              y="183.5"
              textAnchor="middle"
              fill="#a8bfd4"
              fontSize="5.8"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.9"
            >
              {subtitle}
            </text>
          </svg>
        </div>

        <div className="monday-postcard-back">
          <div className="postcard-back-stamp">AIR MAIL</div>
          <div className="postcard-back-title">POST CARD</div>
          <div className="postcard-back-lines">
            <span>PEAK BUILD WINDOW</span>
            <span>{subtitle}</span>
            <span>AI STUDIO · 2026</span>
          </div>
          <div className="postcard-back-hint">Tap to flip back</div>
        </div>
      </div>
    </button>
  );
};

/**
 * Bottom card on Spread 06 Left: "INTEGRATIONS YOU USED" with wavy cancel lines & Gemini API stamp.
 */
export const GeminiIntegrationStamp: React.FC<{
  integrationName: string;
  year: number;
}> = ({ integrationName, year }) => (
  <div className="integrations-card">
    <div className="integrations-header">
      <span className="integrations-label">INTEGRATIONS YOU USED</span>
      <span className="integrations-dots" aria-hidden="true">
        <i style={{ background: '#e75a54' }} />
        <i style={{ background: '#f1c232' }} />
        <i style={{ background: '#38a169' }} />
        <i style={{ background: '#3b54e0' }} />
      </span>
    </div>
    <div className="integrations-body">
      {/* Wavy postal cancellation lines + circular date cancel */}
      <svg viewBox="0 0 110 66" className="postmark-cancel-svg" aria-hidden="true">
        <g stroke="#2a2d34" strokeWidth="1.15" fill="none" opacity="0.65">
          <path d="M4 18 Q12 13 20 18 T36 18 T52 18" />
          <path d="M4 25 Q12 20 20 25 T36 25 T52 25" />
          <path d="M4 32 Q12 27 20 32 T36 32 T52 32" />
          <path d="M4 39 Q12 34 20 39 T36 39 T52 39" />
          <path d="M4 46 Q12 41 20 46 T36 46 T52 46" />
        </g>
        <g transform="translate(74, 30)" opacity="0.72">
          <circle cx="0" cy="0" r="22" fill="none" stroke="#222" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="16" fill="none" stroke="#222" strokeWidth="0.8" />
          <text x="0" y="-6" textAnchor="middle" fontSize="5.5" fontFamily="JetBrains Mono, monospace" fill="#222">
            AI STUDIO
          </text>
          <text x="0" y="3" textAnchor="middle" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#222">
            {year}
          </text>
          <text x="0" y="11" textAnchor="middle" fontSize="5" fontFamily="JetBrains Mono, monospace" fill="#222">
            VERIFIED
          </text>
        </g>
      </svg>

      {/* Gemini API blue postage stamp */}
      <div className="gemini-stamp-tile">
        <div className="gemini-stamp-art">
          <svg viewBox="0 0 56 44" className="gemini-stamp-svg">
            <rect width="56" height="44" rx="2" fill="#d9e5f8" />
            {/* Stylized mountain/cloud silhouette + Gemini star */}
            <path d="M8 38 C8 20 18 12 28 12 C38 12 48 20 48 38 Z" fill="#223e88" />
            <path d="M16 38 C16 24 22 18 28 18 C34 18 40 24 40 38 Z" fill="#325bc4" />
            <path
              d="M28 15 C28.8 22 31 24.2 38 25 C31 25.8 28.8 28 28 35 C27.2 28 25 25.8 18 25 C25 24.2 27.2 22 28 15 Z"
              fill="#f8f5ec"
            />
            <circle cx="44" cy="11" r="1.5" fill="#325bc4" />
          </svg>
        </div>
        <div className="gemini-stamp-caption">{integrationName}</div>
        <div className="gemini-stamp-year">{year}</div>
      </div>
    </div>
  </div>
);

/**
 * Rectangular rubber ink exit stamp on Spread 06 Right:
 * "GOOGLE AI STUDIO / EXIT 2026 / CLEARED"
 */
export const ExitClearedStamp: React.FC<{
  year: number;
  stamped: boolean;
  onStamp?: () => void;
}> = ({ year, stamped, onStamp }) => (
  <button
    type="button"
    className={`exit-cleared-stamp ${stamped ? 'is-stamped' : 'is-faint'}`}
    onClick={(e) => {
      e.stopPropagation();
      onStamp?.();
    }}
    title="Tap to press EXIT stamp"
  >
    <div className="exit-stamp-outer">
      <div className="exit-stamp-inner">
        <span className="exit-stamp-top">GOOGLE AI STUDIO</span>
        <span className="exit-stamp-main">EXIT {year}</span>
        <span className="exit-stamp-bottom">CLEARED</span>
      </div>
    </div>
  </button>
);

/**
 * Gleaming embossed serrated gold foil medallion on Spread 06 Right: "RENEWED 2027"
 */
export const RenewedGoldSeal: React.FC<{
  nextYear: number;
  renewed: boolean;
  onRenew?: () => void;
}> = ({ nextYear, renewed, onRenew }) => {
  const points = useMemo(() => {
    const pts: string[] = [];
    const spikes = 44;
    const outerR = 62;
    const innerR = 56;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes;
      const x = 66 + Math.cos(angle) * r;
      const y = 66 + Math.sin(angle) * r;
      pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <button
      type="button"
      className={`gold-seal-btn ${renewed ? 'is-renewed' : 'is-pending'}`}
      onClick={(e) => {
        e.stopPropagation();
        onRenew?.();
      }}
      aria-label={`Renewed ${nextYear} gold seal`}
    >
      <svg viewBox="0 0 132 132" className="gold-seal-svg">
        <defs>
          <linearGradient id="gold-foil-base" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#f5df8c" />
            <stop offset="28%" stopColor="#d4aa3c" />
            <stop offset="50%" stopColor="#fff0b3" />
            <stop offset="72%" stopColor="#b98a22" />
            <stop offset="100%" stopColor="#e8c860" />
          </linearGradient>
          <radialGradient id="gold-foil-center" cx="38%" cy="34%" r="65%">
            <stop offset="0%" stopColor="#fff3bd" />
            <stop offset="45%" stopColor="#dfc05b" />
            <stop offset="85%" stopColor="#b08420" />
            <stop offset="100%" stopColor="#8a6312" />
          </radialGradient>
        </defs>

        <polygon points={points} fill="url(#gold-foil-base)" stroke="#9e7419" strokeWidth="1" />
        <circle cx="66" cy="66" r="47" fill="url(#gold-foil-center)" stroke="#f8e8a4" strokeWidth="1.4" />
        <circle cx="66" cy="66" r="41" fill="none" stroke="rgba(116, 80, 12, 0.45)" strokeWidth="1.2" strokeDasharray="2 2.4" />

        <text
          x="66"
          y="55"
          textAnchor="middle"
          fill="#634206"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="2"
        >
          {renewed ? 'RENEWED' : 'TAP TO RENEW'}
        </text>
        <text
          x="66"
          y="78"
          textAnchor="middle"
          fill="#4a3003"
          fontSize="22"
          fontWeight="900"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="0.5"
        >
          {nextYear}
        </text>
      </svg>
      <span className="gold-seal-sheen" aria-hidden="true" />
    </button>
  );
};
