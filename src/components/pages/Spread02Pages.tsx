import React, { useState } from 'react';
import type { PassportData } from '../../types/passport';
import { PerforatedAiStudio, SteadyBuilderStamp } from '../PassportArtwork';

interface Page02Props {
  data: PassportData;
  onStampFeedback?: () => void;
  onOpenGatefold?: () => void;
  showMobileTab?: boolean;
}

export const Page02Left: React.FC<{ data: PassportData }> = ({ data }) => {
  return (
    <div className="passport-page paper-coral page-left page-02-left">
      <div className="page-badge-row">
        <span className="page-pill pill-dark-coral">No 02</span>
        <span className="page-section-title dark-on-coral">WHAT YOU BUILT</span>
      </div>

      <div className="p02-hero-wrap">
        <div className="p02-giant-num">{data.appsBuilt}</div>
        <div className="p02-hero-serif">apps built.</div>
      </div>
    </div>
  );
};

export const Page02Right: React.FC<Page02Props> = ({
  data,
  onStampFeedback,
  onOpenGatefold,
  showMobileTab = false,
}) => {
  return (
    <div className="passport-page paper-coral page-right page-02-right">
      <PerforatedAiStudio />

      <div className="p02-android-block">
        <div className="p02-thin-rule" />
        <div className="p02-android-row">
          <span className="p02-thin-num">{data.androidApps}</span>
          <span className="p02-android-label">for Android</span>
        </div>
      </div>

      <div className="p02-stamp-corner">
        <SteadyBuilderStamp
          title={data.badgeTitle}
          subtitle={data.badgeSubtitle}
          onStamp={onStampFeedback}
        />
      </div>

      {showMobileTab && onOpenGatefold && (
        <button
          type="button"
          className="mobile-gatefold-pull-tab"
          onClick={(e) => {
            e.stopPropagation();
            onOpenGatefold();
          }}
        >
          <span>{data.year} LOG</span>
          <span className="pull-arrow">→</span>
        </button>
      )}
    </div>
  );
};

/**
 * The iconic pull-out 2026 vertical activity heatmap gatefold card from Spread 02.
 */
export const ActivityGatefoldCard: React.FC<{
  data: PassportData;
  compact?: boolean;
  onClose?: () => void;
}> = ({ data, compact = false, onClose }) => {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className={`activity-gatefold ${compact ? 'is-compact' : ''}`}>
      <div className="gatefold-header">
        <span className="gatefold-year">{data.year}</span>
        {onClose && (
          <button
            type="button"
            className="gatefold-close-btn"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close activity log"
          >
            ✕
          </button>
        )}
      </div>

      <div className="gatefold-rows">
        {data.months.map((m) => {
          const hasActivity = Object.keys(m.activeDays).length > 0;
          const isSelected = selectedMonth === m.short;
          return (
            <button
              key={m.short}
              type="button"
              className={`gatefold-row ${hasActivity ? 'has-activity' : ''} ${
                isSelected ? 'is-selected' : ''
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMonth((cur) => (cur === m.short ? null : m.short));
              }}
            >
              <span className="gatefold-month">{m.short}</span>
              <span className="gatefold-bars" aria-hidden="true">
                {days.map((day) => {
                  const level = m.activeDays[day] || 0;
                  return (
                    <i
                      key={day}
                      className={`gatefold-bar level-${level}`}
                    />
                  );
                })}
              </span>
            </button>
          );
        })}
      </div>

      {selectedMonth && (
        <div className="gatefold-selection-note">
          {(() => {
            const m = data.months.find((x) => x.short === selectedMonth);
            if (!m) return null;
            const list = Object.keys(m.activeDays);
            return list.length > 0
              ? `${m.name}: ${list.map((d) => `${m.short} ${d}`).join(', ')}`
              : `${m.name}: No build days`;
          })()}
        </div>
      )}

      <div className="gatefold-footer">
        <div className="gatefold-legend">
          <span>LESS</span>
          <span className="legend-swatches" aria-hidden="true">
            <i className="level-0" />
            <i className="level-1" />
            <i className="level-2" />
            <i className="level-3" />
            <i className="level-4" />
          </span>
          <span>MORE</span>
        </div>
        <span className="gatefold-total">{data.daysInBuild} DAYS BUILT</span>
      </div>
    </div>
  );
};
