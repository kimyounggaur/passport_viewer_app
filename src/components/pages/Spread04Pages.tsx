import React, { useState } from 'react';
import type { PassportData, SkillEntry } from '../../types/passport';
import {
  BooksSticker,
  PaperStacksIllustration,
  PerforatedAiStudio,
  SkillPostageStamp,
} from '../PassportArtwork';

interface Page04Props {
  data: PassportData;
  onStampFeedback?: () => void;
}

const MONTH_LETTERS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export const Page04Left: React.FC<{ data: PassportData }> = ({ data }) => {
  return (
    <div className="passport-page paper-yellow page-left page-04-left">
      <div className="page-badge-row">
        <span className="page-pill pill-dark-yellow">No 04</span>
        <span className="page-section-title dark-on-yellow">WHAT IT TOOK</span>
      </div>

      <div className="p04-hero-block">
        <div className="p04-giant-tokens">{data.tokensGeneratedLabel}</div>
        <p className="p04-serif-copy">
          tokens generated, enough to fill {data.pagesFilled} pages.
        </p>
      </div>

      <div className="p04-paper-stage">
        <PaperStacksIllustration />
      </div>

      <div className="p04-thinking-row">
        <span className="p04-thinking-num">{data.thinkingTokensLabel}</span>
        <span className="p04-thinking-copy">
          tokens of thinking before
          <br />
          it answered you.
        </span>
      </div>
    </div>
  );
};

export const Page04Right: React.FC<Page04Props> = ({ data, onStampFeedback }) => {
  const [selectedSkill, setSelectedSkill] = useState<SkillEntry | null>(null);

  return (
    <div className="passport-page paper-cream page-right page-04-right">
      <PerforatedAiStudio />

      <div className="p04-right-header">
        <h2 className="p04-right-serif">New skills you picked up.</h2>
        <div className="p04-right-mono">AND WHEN YOU FIRST TRIED EACH ONE</div>
      </div>

      <div className="p04-month-ruler">
        {MONTH_LETTERS.map((letter, idx) => (
          <span key={`${letter}-${idx}`}>{letter}</span>
        ))}
      </div>

      <div className="p04-skills-timeline">
        {data.skills.map((skill) => {
          // Position stamp at startMonthIndex (0..11)
          const leftPct = Math.min(54, Math.max(4, (skill.startMonthIndex / 12) * 100 - 11));
          const barLeftPct = Math.min(62, leftPct + 24);

          return (
            <div key={skill.id} className="p04-skill-track-row">
              <div
                className="p04-skill-yellow-bar"
                style={{ left: `${barLeftPct}%`, right: '3%' }}
              />
              <div className="p04-skill-stamp-pos" style={{ left: `${leftPct}%` }}>
                <SkillPostageStamp
                  skill={skill}
                  selected={selectedSkill?.id === skill.id}
                  onClick={() => {
                    onStampFeedback?.();
                    setSelectedSkill((cur) => (cur?.id === skill.id ? null : skill));
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {selectedSkill && (
        <div
          className="skill-detail-card"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedSkill(null);
          }}
        >
          <div className="skill-detail-top">
            <strong>{selectedSkill.name}</strong>
            <span>First tried {selectedSkill.dateLabel}</span>
          </div>
          <p>{selectedSkill.description}</p>
        </div>
      )}

      <BooksSticker
        pagesFilled={data.pagesFilled}
        tokensLabel={data.tokensGeneratedLabel}
        onTap={onStampFeedback}
      />
    </div>
  );
};
