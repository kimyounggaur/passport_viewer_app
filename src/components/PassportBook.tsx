import React, { useRef, useState } from 'react';
import type { PassportData, ViewMode } from '../types/passport';
import { FrontCoverPage } from './pages/FrontCoverPage';
import { BackCoverPage } from './pages/BackCoverPage';
import { Page01Left, Page01Right } from './pages/Spread01Pages';
import { ActivityGatefoldCard, Page02Left, Page02Right } from './pages/Spread02Pages';
import { FootstepTrack, Page03Left, Page03Right } from './pages/Spread03Pages';
import { Page04Left, Page04Right } from './pages/Spread04Pages';
import { Page05Left, Page05Right } from './pages/Spread05Pages';
import { Page06Left, Page06Right } from './pages/Spread06Pages';

interface PassportBookProps {
  data: PassportData;
  viewMode: ViewMode;
  currentIndex: number;
  totalCount: number;
  transitionDir: 'next' | 'prev' | 'none';
  onGoNext: () => void;
  onGoPrev: () => void;
  onJumpTo: (index: number) => void;
  onStampFeedback: () => void;
  onToggleRenew: () => void;
}

export const PassportBook: React.FC<PassportBookProps> = ({
  data,
  viewMode,
  currentIndex,
  totalCount,
  transitionDir,
  onGoNext,
  onGoPrev,
  onJumpTo,
  onStampFeedback,
  onToggleRenew,
}) => {
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [mobileGatefoldOpen, setMobileGatefoldOpen] = useState(false);
  const [spreadGatefoldOpen, setSpreadGatefoldOpen] = useState(true);

  const startRef = useRef<{ x: number; y: number; time: number; pointerId: number } | null>(null);
  const lockedAxisRef = useRef<'x' | 'y' | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
      pointerId: e.pointerId,
    };
    lockedAxisRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = startRef.current;
    if (!start || start.pointerId !== e.pointerId) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (!lockedAxisRef.current) {
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
        lockedAxisRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      } else {
        return;
      }
    }

    if (lockedAxisRef.current === 'x') {
      setIsDragging(true);
      // Apply rubber-band resistance at boundaries
      const atStart = currentIndex === 0 && dx > 0;
      const atEnd = currentIndex === totalCount - 1 && dx < 0;
      const damped = atStart || atEnd ? dx * 0.25 : dx;
      setDragX(Math.max(-220, Math.min(220, damped)));
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = startRef.current;
    if (!start || start.pointerId !== e.pointerId) return;

    const dx = e.clientX - start.x;
    const dt = Math.max(1, Date.now() - start.time);
    const velocity = Math.abs(dx) / dt;

    if (lockedAxisRef.current === 'x') {
      if ((dx < -46 || (dx < -22 && velocity > 0.35)) && currentIndex < totalCount - 1) {
        setMobileGatefoldOpen(false);
        onGoNext();
      } else if ((dx > 46 || (dx > 22 && velocity > 0.35)) && currentIndex > 0) {
        setMobileGatefoldOpen(false);
        onGoPrev();
      }
    }

    startRef.current = null;
    lockedAxisRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const dragTilt = isDragging ? Math.max(-14, Math.min(14, dragX * 0.065)) : 0;
  const bookStyle: React.CSSProperties = {
    transform: isDragging
      ? `translate3d(${dragX * 0.38}px, 0, 0) rotateY(${dragTilt}deg)`
      : undefined,
    transition: isDragging ? 'none' : undefined,
  };

  const flipAnimClass =
    transitionDir === 'next'
      ? 'flip-enter-next'
      : transitionDir === 'prev'
        ? 'flip-enter-prev'
        : '';

  const renderSinglePage = () => {
    switch (currentIndex) {
      case 0:
        return <FrontCoverPage data={data} onOpenPassport={onGoNext} />;
      case 1:
        return (
          <div className="single-book-frame frame-left-page">
            <Page01Left data={data} onStampFeedback={onStampFeedback} />
          </div>
        );
      case 2:
        return (
          <div className="single-book-frame frame-right-page">
            <Page01Right data={data} onStampFeedback={onStampFeedback} />
          </div>
        );
      case 3:
        return (
          <div className="single-book-frame frame-left-page">
            <Page02Left data={data} />
          </div>
        );
      case 4:
        return (
          <div className="single-book-frame frame-right-page has-gatefold">
            <Page02Right
              data={data}
              onStampFeedback={onStampFeedback}
              showMobileTab
              onOpenGatefold={() => {
                onStampFeedback();
                setMobileGatefoldOpen(true);
              }}
            />
            {mobileGatefoldOpen && (
              <div
                className="mobile-gatefold-overlay"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileGatefoldOpen(false);
                }}
              >
                <div
                  className="mobile-gatefold-sheet"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ActivityGatefoldCard
                    data={data}
                    onClose={() => setMobileGatefoldOpen(false)}
                  />
                </div>
              </div>
            )}
          </div>
        );
      case 5:
        return (
          <div className="single-book-frame frame-left-page">
            <Page03Left data={data} isSpreadMode={false} />
          </div>
        );
      case 6:
        return (
          <div className="single-book-frame frame-right-page">
            <Page03Right
              data={data}
              isSpreadMode={false}
              onStepTap={onStampFeedback}
            />
          </div>
        );
      case 7:
        return (
          <div className="single-book-frame frame-left-page">
            <Page04Left data={data} />
          </div>
        );
      case 8:
        return (
          <div className="single-book-frame frame-right-page">
            <Page04Right data={data} onStampFeedback={onStampFeedback} />
          </div>
        );
      case 9:
        return (
          <div className="single-book-frame frame-left-page">
            <Page05Left data={data} onStampFeedback={onStampFeedback} />
          </div>
        );
      case 10:
        return (
          <div className="single-book-frame frame-right-page">
            <Page05Right data={data} onStampFeedback={onStampFeedback} />
          </div>
        );
      case 11:
        return (
          <div className="single-book-frame frame-left-page">
            <Page06Left data={data} />
          </div>
        );
      case 12:
        return (
          <div className="single-book-frame frame-right-page">
            <Page06Right
              data={data}
              onStampFeedback={onStampFeedback}
              onToggleRenew={onToggleRenew}
            />
          </div>
        );
      case 13:
      default:
        return (
          <BackCoverPage
            data={data}
            onFlipToFront={() => onJumpTo(0)}
          />
        );
    }
  };

  const renderSpread = () => {
    if (currentIndex === 0) {
      return <FrontCoverPage data={data} onOpenPassport={onGoNext} />;
    }
    if (currentIndex === 7) {
      return <BackCoverPage data={data} onFlipToFront={() => onJumpTo(0)} />;
    }

    const showPostcardPeekTop = currentIndex >= 1 && currentIndex <= 4;
    const showPostcardBackTop = currentIndex === 6;
    const showLeftHelloBack = currentIndex >= 2 && currentIndex <= 6;
    const showStitchedSpine = currentIndex === 2;

    return (
      <div
        className={`spread-wrapper ${
          currentIndex === 2 && spreadGatefoldOpen ? 'has-open-gatefold' : ''
        }`}
      >
        {/* Physical continuity peeking souvenirs behind open spreads */}
        {showPostcardPeekTop && (
          <div className="spread-peek-top-postcard" aria-hidden="true">
            <span>Greetings from</span>
          </div>
        )}
        {showPostcardBackTop && (
          <div className="spread-peek-top-white" aria-hidden="true" />
        )}
        {showLeftHelloBack && (
          <div className="spread-peek-left-tab" aria-hidden="true" />
        )}

        <div className="open-passport-spread">
          {/* Center bookbinding spine shadow & optional thread stitches */}
          <div className="spread-spine-gutter" aria-hidden="true">
            {showStitchedSpine && (
              <div className="spine-stitches">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            )}
          </div>

          {currentIndex === 1 && (
            <>
              <Page01Left data={data} onStampFeedback={onStampFeedback} />
              <Page01Right data={data} onStampFeedback={onStampFeedback} />
            </>
          )}

          {currentIndex === 2 && (
            <>
              <Page02Left data={data} />
              <Page02Right data={data} onStampFeedback={onStampFeedback} />
            </>
          )}

          {currentIndex === 3 && (
            <>
              <Page03Left data={data} isSpreadMode />
              <Page03Right data={data} isSpreadMode onStepTap={onStampFeedback} />
              <div className="spread-03-continuous-track">
                <FootstepTrack data={data} onTap={onStampFeedback} />
              </div>
            </>
          )}

          {currentIndex === 4 && (
            <>
              <Page04Left data={data} />
              <Page04Right data={data} onStampFeedback={onStampFeedback} />
            </>
          )}

          {currentIndex === 5 && (
            <>
              <Page05Left data={data} onStampFeedback={onStampFeedback} />
              <Page05Right data={data} onStampFeedback={onStampFeedback} />
            </>
          )}

          {currentIndex === 6 && (
            <>
              <Page06Left data={data} />
              <Page06Right
                data={data}
                onStampFeedback={onStampFeedback}
                onToggleRenew={onToggleRenew}
              />
            </>
          )}
        </div>

        {/* Spread 02 Pull-out Gatefold Card on the far right */}
        {currentIndex === 2 && (
          <div
            className={`spread-gatefold-wing ${
              spreadGatefoldOpen ? 'is-open' : 'is-folded'
            }`}
          >
            <ActivityGatefoldCard data={data} compact />
            <button
              type="button"
              className="gatefold-toggle-handle"
              onClick={(e) => {
                e.stopPropagation();
                onStampFeedback();
                setSpreadGatefoldOpen((v) => !v);
              }}
              title={spreadGatefoldOpen ? 'Fold activity flap' : 'Unfold activity flap'}
            >
              {spreadGatefoldOpen ? '‹' : '›'}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="passport-stage"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
    >
      {/* Subtle tap zones on outer edges for effortless one-hand mobile flipping */}
      {currentIndex > 0 && (
        <button
          type="button"
          className="stage-edge-tap edge-left"
          onClick={onGoPrev}
          aria-label="Previous page"
        />
      )}
      {currentIndex < totalCount - 1 && (
        <button
          type="button"
          className="stage-edge-tap edge-right"
          onClick={onGoNext}
          aria-label="Next page"
        />
      )}

      <div
        key={`${viewMode}-${currentIndex}`}
        className={`passport-book-motion ${flipAnimClass} ${
          viewMode === 'spread' ? 'mode-spread' : 'mode-single'
        }`}
        style={bookStyle}
      >
        {viewMode === 'spread' ? renderSpread() : renderSinglePage()}
      </div>
    </div>
  );
};
