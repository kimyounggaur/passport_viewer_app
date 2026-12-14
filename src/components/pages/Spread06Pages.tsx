import React, { useState } from 'react';
import type { PassportData } from '../../types/passport';
import {
  ExitClearedStamp,
  GeminiIntegrationStamp,
  PerforatedAiStudio,
  RenewedGoldSeal,
} from '../PassportArtwork';

interface Page06Props {
  data: PassportData;
  onStampFeedback?: () => void;
  onToggleRenew?: () => void;
}

export const Page06Left: React.FC<{ data: PassportData }> = ({ data }) => {
  return (
    <div className="passport-page paper-cream page-left page-06-left">
      <div className="page-badge-row">
        <span className="page-pill pill-dark">No 06</span>
        <span className="page-section-title">EXIT {data.year}</span>
      </div>

      <h2 className="p06-serif-title">
        Your year,
        <br />
        by the numbers.
      </h2>

      <div className="p06-numbers-list">
        <div className="p06-number-row">
          <span className="p06-big-light">{data.appsBuilt}</span>
          <span className="p06-tag-pill tag-coral">apps built</span>
        </div>
        <div className="p06-number-row">
          <span className="p06-big-light">{data.tokensGeneratedLabel}</span>
          <span className="p06-tag-pill tag-yellow">tokens generated</span>
        </div>
        <div className="p06-number-row">
          <span className="p06-big-light">{data.promptsSent}</span>
          <span className="p06-tag-pill tag-mint">prompts sent</span>
        </div>
      </div>

      <div className="p06-integrations-wrap">
        <GeminiIntegrationStamp
          integrationName={data.integrationName}
          year={data.year}
        />
      </div>
    </div>
  );
};

export const Page06Right: React.FC<Page06Props> = ({
  data,
  onStampFeedback,
  onToggleRenew,
}) => {
  const [sparkling, setSparkling] = useState(false);

  const handleRenewAction = () => {
    onStampFeedback?.();
    onToggleRenew?.();
    setSparkling(true);
    window.setTimeout(() => setSparkling(false), 750);
  };

  return (
    <div className="passport-page paper-cream page-right page-06-right">
      <PerforatedAiStudio />

      <div className="p06-ship-hero">
        <h2 className="p06-ship-headline">
          SHIP
          <br />
          IN {data.nextYear}?
        </h2>
        <div className="p06-ship-rule" />
      </div>

      <div className="p06-stamps-stage">
        <ExitClearedStamp
          year={data.year}
          stamped={data.renewed}
          onStamp={handleRenewAction}
        />
        <div className={`seal-sparkle-wrap ${sparkling ? 'is-sparkling' : ''}`}>
          <RenewedGoldSeal
            nextYear={data.nextYear}
            renewed={data.renewed}
            onRenew={handleRenewAction}
          />
          {sparkling && (
            <div className="seal-confetti" aria-hidden="true">
              {Array.from({ length: 10 }, (_, idx) => (
                <i key={idx} style={{ '--i': idx } as React.CSSProperties} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
