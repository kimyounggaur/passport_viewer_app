import React, { useState } from 'react';
import type { PassportData } from '../../types/passport';
import { MondayNightsPostcard, PerforatedAiStudio } from '../PassportArtwork';

interface Page05Props {
  data: PassportData;
  onStampFeedback?: () => void;
}

function formatHour(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  if (h === 0) return '12 AM';
  if (h < 12) return `${h} AM`;
  if (h === 12) return '12 PM';
  return `${h - 12} PM`;
}

export const Page05Left: React.FC<Page05Props> = ({ data, onStampFeedback }) => {
  const [selectedHour, setSelectedHour] = useState<number | null>(null);

  return (
    <div className="passport-page paper-cobalt page-left page-05-left">
      <div className="page-badge-row">
        <span className="page-pill pill-light">No 05</span>
        <span className="page-section-title light-on-blue">YOUR RHYTHM</span>
      </div>

      <div className="p05-left-heading">
        <div className="p05-kicker">You build best on</div>
        <div className="p05-hero-day">{data.peakDayOfWeek}</div>
        <div className="p05-hero-time">{data.peakTimeOfDay}</div>
      </div>

      {/* Interactive 24-Hour Radial Sunburst Clock */}
      <div className="p05-radial-stage">
        <svg viewBox="0 0 260 260" className="radial-clock-svg">
          {/* 12AM Moon icon floating cleanly above peak bars */}
          <path
            d="M128 11 A7.2 7.2 0 1 0 137 22 A6 6 0 1 1 128 11 Z"
            fill="#f7f8ff"
          />

          {/* 6PM Sunset icon at left */}
          <g transform="translate(26, 130)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.4" fill="none" strokeLinecap="round">
            <line x1="-10" y1="3" x2="10" y2="3" />
            <path d="M-5 3 A5 5 0 0 1 5 3" />
            <line x1="0" y1="-6" x2="0" y2="-4" />
            <line x1="-6" y1="-3" x2="-4.5" y2="-1.5" />
            <line x1="6" y1="-3" x2="4.5" y2="-1.5" />
            <path d="M0 6 L0 10 M-2.5 8 L0 10.5 L2.5 8" />
          </g>

          {/* 6AM Sunrise icon at right */}
          <g transform="translate(234, 130)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.4" fill="none" strokeLinecap="round">
            <line x1="-10" y1="3" x2="10" y2="3" />
            <path d="M-5 3 A5 5 0 0 1 5 3" />
            <line x1="0" y1="-6" x2="0" y2="-4" />
            <line x1="-6" y1="-3" x2="-4.5" y2="-1.5" />
            <line x1="6" y1="-3" x2="4.5" y2="-1.5" />
            <path d="M0 10 L0 6 M-2.5 8 L0 5.5 L2.5 8" />
          </g>

          {/* 12PM Sun icon at bottom */}
          <g transform="translate(130, 232)" stroke="rgba(255,255,255,0.78)" strokeWidth="1.4" fill="none" strokeLinecap="round">
            <circle cx="0" cy="0" r="4" fill="rgba(255,255,255,0.22)" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-7"
                x2="0"
                y2="-9.5"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          {/* Radial bars for each of the 24 hours */}
          {data.hourlyActivity.map((val, hour) => {
            // 0 = top (12AM) -> -90 deg
            const angleDeg = hour * 15 - 90;
            const angleRad = (angleDeg * Math.PI) / 180;
            const innerR = 45;
            const len = Math.max(4, (val / 100) * 50);
            const outerR = innerR + len;
            const isPeakWindow = hour >= 22 || hour <= 2;
            const isSelected = selectedHour === hour;
            const halfSpread = 0.095;

            const x1 = 130 + Math.cos(angleRad - halfSpread) * innerR;
            const y1 = 130 + Math.sin(angleRad - halfSpread) * innerR;
            const x2 = 130 + Math.cos(angleRad - halfSpread) * outerR;
            const y2 = 130 + Math.sin(angleRad - halfSpread) * outerR;
            const x3 = 130 + Math.cos(angleRad + halfSpread) * outerR;
            const y3 = 130 + Math.sin(angleRad + halfSpread) * outerR;
            const x4 = 130 + Math.cos(angleRad + halfSpread) * innerR;
            const y4 = 130 + Math.sin(angleRad + halfSpread) * innerR;

            const fill = isSelected
              ? '#ffffff'
              : isPeakWindow && val >= 20
                ? '#f4cf47'
                : val >= 30
                  ? 'rgba(180, 198, 255, 0.42)'
                  : 'rgba(180, 198, 255, 0.16)';

            return (
              <polygon
                key={hour}
                points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
                fill={fill}
                className="radial-bar-wedge"
                onClick={(e) => {
                  e.stopPropagation();
                  onStampFeedback?.();
                  setSelectedHour((cur) => (cur === hour ? null : hour));
                }}
              />
            );
          })}

          {/* Inner dashed ring & peak label */}
          <circle
            cx="130"
            cy="130"
            r="42"
            fill="#3a53df"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          <text
            x="130"
            y="122"
            textAnchor="middle"
            fill="rgba(255,255,255,0.88)"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1.2"
          >
            {selectedHour !== null ? formatHour(selectedHour) : 'YOUR PEAK'}
          </text>
          <text
            x="130"
            y="142"
            textAnchor="middle"
            fill="#f4cf47"
            fontSize="16"
            fontFamily="Anton, sans-serif"
            letterSpacing="0.8"
          >
            {selectedHour !== null
              ? `${data.hourlyActivity[selectedHour]}% ACT`
              : data.peakHoursLabel}
          </text>
        </svg>
      </div>
    </div>
  );
};

export const Page05Right: React.FC<Page05Props> = ({ data, onStampFeedback }) => {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  return (
    <div className="passport-page paper-cream page-right page-05-right">
      <PerforatedAiStudio />

      <div className="p05-streak-block">
        <div className="p05-streak-kicker">Your longest streak</div>
        <div className="p05-streak-num">{data.longestStreakDays}</div>
        <div className="p05-streak-sub">days in a row.</div>

        <div className="p05-streak-range">{data.streakRangeLabel}</div>
        <div className="p05-streak-boxes">
          {data.streakDates.map((d) => (
            <div key={d} className="streak-date-box">
              <span className="streak-date-num">{d}</span>
              <svg viewBox="0 0 36 36" className="streak-x-svg" aria-hidden="true">
                <path
                  d="M9 10 L27 28 M27 10 L9 28"
                  stroke="#364be0"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div className="p05-week-section">
        <div className="p05-week-title">WHAT YOUR TYPICAL WEEK LOOKS LIKE</div>
        <div className="p05-week-chart">
          {data.weeklyActivity.map((bar) => {
            const active = selectedDay === bar.label;
            return (
              <button
                key={bar.label}
                type="button"
                className={`week-bar-col ${bar.isPeak ? 'is-peak' : ''} ${
                  active ? 'is-selected' : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  onStampFeedback?.();
                  setSelectedDay((cur) => (cur === bar.label ? null : bar.label));
                }}
              >
                <div className="week-bar-track">
                  <div
                    className="week-bar-fill"
                    style={{ height: `${Math.max(3, bar.value)}%` }}
                  />
                </div>
                <span className="week-bar-label">{bar.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <MondayNightsPostcard
        dayLabel={data.peakDayOfWeek}
        timeLabel={data.peakTimeOfDay}
        subtitle={data.peakCardSubtitle}
        onTap={onStampFeedback}
      />
    </div>
  );
};
