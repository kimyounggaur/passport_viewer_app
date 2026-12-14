import React, { useState } from 'react';
import type { MonthActivity, PassportData } from '../../types/passport';
import { buildMrzLines } from '../../data/defaultPassport';
import { HelloNameSticker, PerforatedAiStudio } from '../PassportArtwork';

interface PageProps {
  data: PassportData;
  onStampFeedback?: () => void;
}

export const Page01Left: React.FC<PageProps> = ({ data }) => {
  const [mrz1, mrz2] = buildMrzLines(data);

  return (
    <div className="passport-page paper-cream page-left page-01-left">
      <div className="page-badge-row">
        <span className="page-pill pill-dark">No 01</span>
        <span className="page-section-title">YOUR YEAR</span>
      </div>

      <div className="p01-identity-grid">
        <div className="p01-avatar-frame">
          <img
            src={data.avatarUrl}
            alt={data.holderName}
            className="p01-avatar-img"
            draggable={false}
          />
          <span className="p01-coral-bracket" aria-hidden="true" />
        </div>

        <div className="p01-stats-col">
          <div className="p01-stat-item">
            <span className="p01-stat-label">DAYS IN BUILD</span>
            <span className="p01-stat-num blue-ink">{data.daysInBuild}</span>
          </div>
          <div className="p01-stat-divider" />
          <div className="p01-stat-item">
            <span className="p01-stat-label">APPS BUILT</span>
            <span className="p01-stat-num dark-ink">{data.appsBuilt}</span>
          </div>
        </div>
      </div>

      <div className="p01-holder-name" data-text={data.holderName}>
        {data.holderName}
      </div>

      <div className="p01-mrz-box" aria-label="Passport Machine Readable Zone">
        <div className="p01-mrz-line">{mrz1}</div>
        <div className="p01-mrz-line">{mrz2}</div>
      </div>
    </div>
  );
};

export const Page01Right: React.FC<PageProps> = ({ data, onStampFeedback }) => {
  const [activeMonth, setActiveMonth] = useState<MonthActivity | null>(null);

  return (
    <div className="passport-page paper-cream page-right page-01-right">
      <PerforatedAiStudio />

      <div className="p01-right-header">
        <h2 className="p01-display-title">12 MONTHS, STAMPED</h2>
        <p className="p01-serif-subtitle">
          You built on {data.daysInBuild} days this year. {data.busiestMonthName} was
          your busiest month.
        </p>
      </div>

      <div className="p01-stamps-grid">
        {data.months.map((m) => {
          const isSelected = activeMonth?.short === m.short;
          const isFilled = m.status === 'peak' || m.status === 'active';
          const isOutline = m.status === 'outline';
          const subLabel =
            m.days > 0
              ? `${m.days} ${m.days === 1 ? 'DAY' : 'DAYS'}`
              : m.status === 'not_started'
                ? 'NOT STARTED'
                : 'OFF';

          return (
            <button
              key={m.short}
              type="button"
              className={`month-stamp-circle ${
                isFilled
                  ? 'stamp-filled'
                  : isOutline
                    ? 'stamp-outline'
                    : 'stamp-empty'
              } ${m.status === 'peak' ? 'stamp-peak' : ''} ${
                isSelected ? 'is-selected' : ''
              }`}
              onClick={(e) => {
                e.stopPropagation();
                onStampFeedback?.();
                setActiveMonth((cur) => (cur?.short === m.short ? null : m));
              }}
            >
              {m.status === 'peak' && (
                <svg viewBox="0 0 100 100" className="peak-hand-circle" aria-hidden="true">
                  <path
                    d="M52,6 C78,4 96,24 94,52 C92,80 71,95 46,94 C20,93 5,74 7,47 C9,21 29,9 58,9"
                    fill="none"
                    stroke="#eb6267"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              <span className="month-stamp-abbr">{m.short}</span>
              <span className="month-stamp-sub">{subLabel}</span>
            </button>
          );
        })}
      </div>

      {activeMonth && (
        <div
          className="month-detail-toast"
          onClick={(e) => {
            e.stopPropagation();
            setActiveMonth(null);
          }}
        >
          <strong>{activeMonth.name} {data.year}</strong>
          <span>
            {activeMonth.days > 0
              ? `${activeMonth.days} build days (${Object.keys(activeMonth.activeDays)
                  .map((d) => `${activeMonth.short} ${d}`)
                  .join(', ')})`
              : activeMonth.status === 'not_started'
                ? 'Journey had not started yet'
                : 'Rest month — no build sessions'}
          </span>
        </div>
      )}

      <HelloNameSticker
        name={data.holderName}
        year={data.year}
        onTap={onStampFeedback}
      />
    </div>
  );
};
