import React, { useState } from 'react';
import type { PassportData } from '../../types/passport';
import { PerforatedAiStudio } from '../PassportArtwork';

interface Page03Props {
  data: PassportData;
  isSpreadMode?: boolean;
  onStepTap?: () => void;
}

export const Page03Left: React.FC<Page03Props> = ({ data, isSpreadMode = false }) => {
  return (
    <div className="passport-page paper-cream page-left page-03-left">
      <div className="page-badge-row">
        <span className="page-pill pill-dark">No 03</span>
        <span className="page-section-title">HOW YOU BUILT IT</span>
      </div>

      <div className="p03-metrics-stack">
        <div className="p03-big-metric">
          <div className="p03-light-blue-num">{data.promptsSent}</div>
          <div className="p03-serif-label">prompts sent.</div>
        </div>

        <div className="p03-avg-row">
          <span className="p03-bold-blue-num">{data.avgStepsPerPrompt}</span>
          <span className="p03-avg-serif">
            steps per prompt,
            <br />
            on average.
          </span>
        </div>
      </div>

      {!isSpreadMode && (
        <div className="p03-mobile-footnote-hint">
          <span>Next page → Marathon Bib &amp; {data.footstepMeters} m lap</span>
        </div>
      )}
    </div>
  );
};

export const Page03Right: React.FC<Page03Props> = ({
  data,
  isSpreadMode = false,
  onStepTap,
}) => {
  const [bibBoost, setBibBoost] = useState(false);

  return (
    <div className="passport-page paper-cream page-right page-03-right">
      <PerforatedAiStudio />

      <div className="p03-bib-stage">
        <button
          type="button"
          className={`marathon-bib-card ${bibBoost ? 'is-boosted' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setBibBoost(true);
            onStepTap?.();
            window.setTimeout(() => setBibBoost(false), 380);
          }}
        >
          <span className="bib-pin pin-tl" aria-hidden="true" />
          <span className="bib-pin pin-tr" aria-hidden="true" />
          <div className="bib-mint-header">
            AIS BUILD MARATHON · {data.year}
          </div>
          <div className="bib-body">
            <div className="bib-giant-num">{data.totalAgentSteps}</div>
            <div className="bib-sub-label">AGENT STEPS TOTAL</div>
          </div>
          <div className="bib-perforation" />
          <div className="bib-turns">{data.turnsCount} TURNS</div>
        </button>
      </div>

      {!isSpreadMode && (
        <div className="p03-single-track-wrap">
          <FootstepTrack data={data} compact onTap={onStepTap} />
        </div>
      )}
    </div>
  );
};

/**
 * Interactive 0M -> 250M lap footstep meter.
 * Spans continuously across both pages in Spread Mode, or sits cleanly on Page 03R in Mobile Mode.
 */
export const FootstepTrack: React.FC<{
  data: PassportData;
  compact?: boolean;
  onTap?: () => void;
}> = ({ data, compact = false, onTap }) => {
  const [replaying, setReplaying] = useState(false);
  const pct = Math.max(
    18,
    Math.min(88, (data.footstepMeters / data.lapTargetMeters) * 100)
  );

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setReplaying(false);
    onTap?.();
    requestAnimationFrame(() => setReplaying(true));
  };

  return (
    <div
      className={`footstep-track-container ${compact ? 'is-compact' : ''} ${
        replaying ? 'is-replaying' : ''
      }`}
      onClick={handleReplay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onTap?.();
        }
      }}
      title="Tap to replay footsteps"
    >
      <div className="footstep-top-markers">
        <div className="footstep-marker-pill" style={{ left: `${pct}%` }}>
          <span>{data.footstepMeters} M</span>
          <i className="footstep-marker-caret" />
        </div>
        <div className="footstep-flag" aria-hidden="true">
          <svg viewBox="0 0 26 28">
            <line x1="22" y1="2" x2="22" y2="27" stroke="#1e2226" strokeWidth="1.6" />
            <rect x="4" y="3" width="6" height="5" fill="#1e2226" />
            <rect x="10" y="3" width="6" height="5" fill="#ffffff" />
            <rect x="16" y="3" width="6" height="5" fill="#1e2226" />
            <rect x="4" y="8" width="6" height="5" fill="#ffffff" />
            <rect x="10" y="8" width="6" height="5" fill="#1e2226" />
            <rect x="16" y="8" width="6" height="5" fill="#ffffff" />
            <rect x="4" y="13" width="6" height="5" fill="#1e2226" />
            <rect x="10" y="13" width="6" height="5" fill="#ffffff" />
            <rect x="16" y="13" width="6" height="5" fill="#1e2226" />
            <rect x="4" y="3" width="18" height="15" fill="none" stroke="#1e2226" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div className="footstep-capsule">
        <div className="footstep-filled" style={{ width: `${pct}%` }}>
          <span className="footstep-copy-left">
            If each agent step is a footstep...
          </span>
        </div>
        <div className="footstep-remaining">
          <span className="footstep-copy-right">
            That&apos;s {data.footstepMeters} m, almost halfway to {data.lapTargetMeters} m.
          </span>
        </div>
      </div>

      <div className="footstep-ruler">
        <span>0 M</span>
        <span>50</span>
        <span>100</span>
        <span>150</span>
        <span>200</span>
        <span>{data.lapTargetMeters} M LAP</span>
      </div>
    </div>
  );
};
