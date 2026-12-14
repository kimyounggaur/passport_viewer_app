import React, { useState } from 'react';
import type { PassportData } from '../../types/passport';
import { CoverDotEmblem } from '../PassportArtwork';

interface FrontCoverPageProps {
  data: PassportData;
  onOpenPassport: () => void;
}

export const FrontCoverPage: React.FC<FrontCoverPageProps> = ({
  data,
  onOpenPassport,
}) => {
  const [foilShift, setFoilShift] = useState(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    setFoilShift(nx * 55);
  };

  return (
    <div
      className="cover-shell cover-front-shell"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setFoilShift(0)}
    >
      {/* Physical peeking souvenirs behind the front cover */}
      <div className="peek-top-postcard" aria-hidden="true">
        <span>Greetings from</span>
        <svg viewBox="0 0 24 24" className="peek-moon">
          <path d="M13 4 A7 7 0 1 0 19 15 A5.8 5.8 0 1 1 13 4 Z" fill="#f7e291" />
        </svg>
      </div>
      <div className="peek-right-books" aria-hidden="true">
        <div className="peek-books-chip" />
        <div className="peek-books-tag">S</div>
      </div>
      <div className="peek-right-hello" aria-hidden="true">
        <div className="peek-hello-red" />
        <div className="peek-hello-text">GAT)</div>
      </div>

      {/* Main pebbled navy leather front cover */}
      <div
        className="leather-cover leather-front"
        onClick={onOpenPassport}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenPassport();
          }
        }}
        aria-label="Open Builder Passport"
      >
        <div className="leather-texture" />
        <div className="leather-spine-groove left-groove" />
        <div className="leather-stitch-frame" />

        <div className="cover-top-row">
          <span className="cover-meta-foil">AI STUDIO</span>
          <div className="cover-title-foil">
            <span>BUILDER</span>
            <span>PASSPORT</span>
          </div>
          <span className="cover-meta-foil">{data.year}</span>
        </div>

        <div className="cover-emblem-wrap">
          <CoverDotEmblem foilShift={foilShift} />
        </div>

        <div className="cover-bottom-block">
          <div className="cover-holder-foil">{data.holderName}</div>
          <div className="cover-tap-hint">SWIPE OR TAP TO OPEN →</div>
        </div>
      </div>
    </div>
  );
};
