import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_PASSPORT_DATA } from './data/defaultPassport';
import type { PassportData, ViewMode, ZipImageItem } from './types/passport';
import { CuttingMatBackground, FoliageOverlay } from './components/CuttingMatBackground';
import { PassportBook } from './components/PassportBook';
import { FloatingDock } from './components/FloatingDock';
import { PassportEditorModal } from './components/PassportEditorModal';
import { ZipGalleryViewer } from './components/ZipGalleryViewer';
import { playPageFlipSound, playStampSound, triggerHaptic } from './utils/sound';
import { extractPassportZipImages } from './utils/zipReader';

const STORAGE_KEY = 'ai-studio-builder-passport-2026-v1';

const SINGLE_PAGE_LABELS = [
  '표지',
  '01 · 프로필',
  '01 · 12개월',
  '02 · 빌드 앱',
  '02 · 활동 로그',
  '03 · 프롬프트',
  '03 · 마라톤',
  '04 · 토큰',
  '04 · 새 스킬',
  '05 · 리듬',
  '05 · 스트릭',
  '06 · 연말 요약',
  '06 · 2027 갱신',
  '뒷표지',
];

const SPREAD_LABELS = [
  '표지',
  'No 01 · Your Year',
  'No 02 · What You Built',
  'No 03 · How You Built It',
  'No 04 · What It Took',
  'No 05 · Your Rhythm',
  'No 06 · Exit 2026',
  '뒷표지',
];

function singleToSpread(singleIndex: number): number {
  if (singleIndex <= 0) return 0;
  if (singleIndex >= 13) return 7;
  return Math.ceil(singleIndex / 2);
}

function spreadToSingle(spreadIndex: number): number {
  if (spreadIndex <= 0) return 0;
  if (spreadIndex >= 7) return 13;
  return spreadIndex * 2 - 1;
}

function getInitialViewMode(): ViewMode {
  if (typeof window === 'undefined') return 'single';
  const param = new URLSearchParams(window.location.search).get('mode');
  if (param === 'single' || param === 'spread') return param;
  return window.innerWidth >= 820 && window.innerWidth > window.innerHeight
    ? 'spread'
    : 'single';
}

function getInitialPageIndex(mode: ViewMode): number {
  if (typeof window === 'undefined') return 0;
  const raw = new URLSearchParams(window.location.search).get('page');
  if (!raw) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  const max = mode === 'spread' ? SPREAD_LABELS.length - 1 : SINGLE_PAGE_LABELS.length - 1;
  return Math.max(0, Math.min(max, parsed));
}

function loadSavedPassport(): PassportData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PASSPORT_DATA;
    const parsed = JSON.parse(raw) as Partial<PassportData>;
    return { ...DEFAULT_PASSPORT_DATA, ...parsed };
  } catch {
    return DEFAULT_PASSPORT_DATA;
  }
}

export const App: React.FC = () => {
  const initialMode = useMemo(() => getInitialViewMode(), []);
  const [passportData, setPassportData] = useState<PassportData>(loadSavedPassport);
  const [viewMode, setViewMode] = useState<ViewMode>(initialMode);
  const [currentIndex, setCurrentIndex] = useState<number>(() => getInitialPageIndex(initialMode));
  const [transitionDir, setTransitionDir] = useState<'next' | 'prev' | 'none'>('none');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [shadowsEnabled, setShadowsEnabled] = useState<boolean>(true);
  const [editorOpen, setEditorOpen] = useState<boolean>(false);

  // Optional imported ZIP raw image viewer state
  const [zipImages, setZipImages] = useState<ZipImageItem[]>([]);
  const [zipFileName, setZipFileName] = useState<string | null>(null);
  const [zipIndex, setZipIndex] = useState<number>(0);

  const isZipMode = zipImages.length > 0;
  const totalCount = isZipMode
    ? zipImages.length
    : viewMode === 'spread'
      ? SPREAD_LABELS.length
      : SINGLE_PAGE_LABELS.length;

  const activeIndex = isZipMode ? zipIndex : currentIndex;

  const pageLabels = useMemo(() => {
    if (isZipMode) {
      return zipImages.map((_, i) => `Page ${i + 1}`);
    }
    return viewMode === 'spread' ? SPREAD_LABELS : SINGLE_PAGE_LABELS;
  }, [isZipMode, zipImages, viewMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passportData));
    } catch {
      // ignore storage quota issues
    }
  }, [passportData]);

  // Clean up ZIP blob URLs on unmount or clear
  useEffect(() => {
    return () => {
      zipImages.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [zipImages]);

  const handleGoNext = useCallback(() => {
    if (isZipMode) {
      setZipIndex((i) => {
        if (i >= zipImages.length - 1) return i;
        playPageFlipSound(soundEnabled);
        triggerHaptic(8);
        return i + 1;
      });
      return;
    }

    setCurrentIndex((i) => {
      if (i >= totalCount - 1) return i;
      setTransitionDir('next');
      playPageFlipSound(soundEnabled);
      triggerHaptic(8);
      return i + 1;
    });
  }, [isZipMode, zipImages.length, totalCount, soundEnabled]);

  const handleGoPrev = useCallback(() => {
    if (isZipMode) {
      setZipIndex((i) => {
        if (i <= 0) return i;
        playPageFlipSound(soundEnabled);
        triggerHaptic(8);
        return i - 1;
      });
      return;
    }

    setCurrentIndex((i) => {
      if (i <= 0) return i;
      setTransitionDir('prev');
      playPageFlipSound(soundEnabled);
      triggerHaptic(8);
      return i - 1;
    });
  }, [isZipMode, soundEnabled]);

  const handleJumpTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalCount - 1, target));
      if (isZipMode) {
        if (clamped !== zipIndex) {
          playPageFlipSound(soundEnabled);
          setZipIndex(clamped);
        }
        return;
      }
      if (clamped !== currentIndex) {
        setTransitionDir(clamped > currentIndex ? 'next' : 'prev');
        playPageFlipSound(soundEnabled);
        triggerHaptic(6);
        setCurrentIndex(clamped);
      }
    },
    [isZipMode, zipIndex, currentIndex, totalCount, soundEnabled]
  );

  const handleToggleViewMode = useCallback(() => {
    setTransitionDir('none');
    setViewMode((prev) => {
      const next: ViewMode = prev === 'single' ? 'spread' : 'single';
      setCurrentIndex((cur) =>
        next === 'spread' ? singleToSpread(cur) : spreadToSingle(cur)
      );
      return next;
    });
    triggerHaptic(6);
  }, []);

  const handleStampFeedback = useCallback(() => {
    playStampSound(soundEnabled);
    triggerHaptic(12);
  }, [soundEnabled]);

  const handleToggleRenew = useCallback(() => {
    setPassportData((prev) => ({ ...prev, renewed: !prev.renewed }));
  }, []);

  const handleImportZip = useCallback(async (file: File) => {
    const items = await extractPassportZipImages(file);
    if (items.length === 0) {
      throw new Error('No images found inside zip');
    }
    setZipImages((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.url));
      return items;
    });
    setZipFileName(file.name);
    setZipIndex(0);
  }, []);

  const handleExitZipMode = useCallback(() => {
    setZipImages((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.url));
      return [];
    });
    setZipFileName(null);
    setZipIndex(0);
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (editorOpen) {
        if (e.key === 'Escape') setEditorOpen(false);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleGoNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleGoPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editorOpen, handleGoNext, handleGoPrev]);

  return (
    <div className="app-shell">
      <CuttingMatBackground shadowsEnabled={shadowsEnabled} />

      <main className="app-main">
        {isZipMode ? (
          <ZipGalleryViewer
            images={zipImages}
            currentIndex={zipIndex}
            onNext={handleGoNext}
            onPrev={handleGoPrev}
          />
        ) : (
          <PassportBook
            data={passportData}
            viewMode={viewMode}
            currentIndex={currentIndex}
            totalCount={totalCount}
            transitionDir={transitionDir}
            onGoNext={handleGoNext}
            onGoPrev={handleGoPrev}
            onJumpTo={handleJumpTo}
            onStampFeedback={handleStampFeedback}
            onToggleRenew={handleToggleRenew}
          />
        )}
      </main>

      <FoliageOverlay enabled={shadowsEnabled && !isZipMode} />

      <FloatingDock
        currentIndex={activeIndex}
        totalCount={totalCount}
        pageLabels={pageLabels}
        viewMode={viewMode}
        soundEnabled={soundEnabled}
        isZipMode={isZipMode}
        zipFileName={zipFileName}
        onPrev={handleGoPrev}
        onNext={handleGoNext}
        onJumpTo={handleJumpTo}
        onToggleViewMode={handleToggleViewMode}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        onOpenMenu={() => setEditorOpen(true)}
        onExitZipMode={handleExitZipMode}
      />

      <PassportEditorModal
        open={editorOpen}
        data={passportData}
        shadowsEnabled={shadowsEnabled}
        onClose={() => setEditorOpen(false)}
        onUpdateData={setPassportData}
        onResetData={() => setPassportData(DEFAULT_PASSPORT_DATA)}
        onToggleShadows={() => setShadowsEnabled((s) => !s)}
        onImportZip={handleImportZip}
      />
    </div>
  );
};

export default App;
