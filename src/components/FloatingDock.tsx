import React, { useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileArchive,
  SlidersHorizontal,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ViewMode } from '../types/passport';

interface FloatingDockProps {
  currentIndex: number;
  totalCount: number;
  pageLabels: string[];
  viewMode: ViewMode;
  soundEnabled: boolean;
  isZipMode: boolean;
  zipFileName: string | null;
  onPrev: () => void;
  onNext: () => void;
  onJumpTo: (idx: number) => void;
  onToggleViewMode: () => void;
  onToggleSound: () => void;
  onOpenMenu: () => void;
  onExitZipMode: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  currentIndex,
  totalCount,
  pageLabels,
  viewMode,
  soundEnabled,
  isZipMode,
  zipFileName,
  onPrev,
  onNext,
  onJumpTo,
  onToggleViewMode,
  onToggleSound,
  onOpenMenu,
  onExitZipMode,
}) => {
  const [scrubberOpen, setScrubberOpen] = useState(false);

  return (
    <div className="floating-dock-anchor">
      {scrubberOpen && (
        <div className="page-jump-drawer" role="tablist" aria-label="Jump to page">
          {pageLabels.map((label, idx) => (
            <button
              key={`${label}-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === currentIndex}
              className={`jump-chip ${idx === currentIndex ? 'is-active' : ''}`}
              onClick={() => {
                onJumpTo(idx);
                setScrubberOpen(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <nav className="floating-dock" aria-label="Passport navigation">
        <button
          type="button"
          className="dock-icon-btn"
          onClick={onPrev}
          disabled={currentIndex <= 0}
          aria-label="Previous page"
        >
          <ChevronLeft size={19} />
        </button>

        <button
          type="button"
          className="dock-page-pill"
          onClick={() => setScrubberOpen((v) => !v)}
          title="Jump to page"
        >
          <span className="dock-page-label">
            {isZipMode ? `ZIP · ${currentIndex + 1}/${totalCount}` : pageLabels[currentIndex]}
          </span>
          <span className="dock-page-count">
            {currentIndex + 1} / {totalCount}
          </span>
        </button>

        <button
          type="button"
          className="dock-icon-btn"
          onClick={onNext}
          disabled={currentIndex >= totalCount - 1}
          aria-label="Next page"
        >
          <ChevronRight size={19} />
        </button>

        <div className="dock-divider" aria-hidden="true" />

        {isZipMode ? (
          <button
            type="button"
            className="dock-text-btn is-accent"
            onClick={onExitZipMode}
            title={`Close ${zipFileName || 'ZIP'}`}
          >
            <FileArchive size={16} />
            <span>인터랙티브</span>
          </button>
        ) : (
          <button
            type="button"
            className="dock-text-btn"
            onClick={onToggleViewMode}
            title={viewMode === 'single' ? 'Switch to 2-page spread' : 'Switch to mobile single page'}
          >
            {viewMode === 'single' ? <BookOpen size={16} /> : <Smartphone size={16} />}
            <span>{viewMode === 'single' ? '펼침' : '단면'}</span>
          </button>
        )}

        <button
          type="button"
          className="dock-icon-btn"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute paper sound' : 'Enable paper sound'}
          title={soundEnabled ? '사운드 끄기' : '종이 넘김 사운드 켜기'}
        >
          {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
        </button>

        <button
          type="button"
          className="dock-icon-btn"
          onClick={onOpenMenu}
          aria-label="Passport settings and editor"
          title="편집 / ZIP 불러오기"
        >
          <SlidersHorizontal size={17} />
        </button>
      </nav>
    </div>
  );
};
