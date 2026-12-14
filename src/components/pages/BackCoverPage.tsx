import React from 'react';
import type { PassportData } from '../../types/passport';
import { BackCoverDebossedMark } from '../PassportArtwork';

interface BackCoverPageProps {
  data: PassportData;
  onFlipToFront: () => void;
}

export const BackCoverPage: React.FC<BackCoverPageProps> = ({
  data,
  onFlipToFront,
}) => {
  return (
    <div className="cover-shell cover-back-shell">
      {/* Peeking white backs of souvenirs on top & left */}
      <div className="peek-back-top" aria-hidden="true" />
      <div className="peek-back-left-mid" aria-hidden="true" />
      <div className="peek-back-left-low" aria-hidden="true" />

      <div className="leather-cover leather-back">
        <div className="leather-texture" />
        <div className="leather-spine-groove right-groove" />
        <div className="leather-stitch-frame" />

        <div className="back-cover-center">
          <BackCoverDebossedMark />
        </div>

        <div className="back-cover-footer">
          <div className="back-cover-label">AI STUDIO BUILDER PASSPORT</div>
          <button
            type="button"
            className="back-cover-restart-btn"
            onClick={(e) => {
              e.stopPropagation();
              onFlipToFront();
            }}
          >
            ↺ {data.year} 표지로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
};
