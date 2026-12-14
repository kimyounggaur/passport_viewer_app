import React, { useRef, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import type { ZipImageItem } from '../types/passport';

interface ZipGalleryViewerProps {
  images: ZipImageItem[];
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
}

export const ZipGalleryViewer: React.FC<ZipGalleryViewerProps> = ({
  images,
  currentIndex,
  onNext,
  onPrev,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const item = images[currentIndex];
  if (!item) return null;

  return (
    <div
      className="zip-viewer-stage"
      onPointerDown={(e) => {
        touchStartX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (touchStartX.current === null || zoomed) return;
        const dx = e.clientX - touchStartX.current;
        if (dx < -45 && currentIndex < images.length - 1) onNext();
        if (dx > 45 && currentIndex > 0) onPrev();
        touchStartX.current = null;
      }}
    >
      <div className={`zip-image-card ${zoomed ? 'is-zoomed' : ''}`}>
        <img
          src={item.url}
          alt={item.name}
          className="zip-spread-img"
          draggable={false}
          onClick={() => setZoomed((z) => !z)}
        />
        <button
          type="button"
          className="zip-zoom-badge"
          onClick={() => setZoomed((z) => !z)}
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
        >
          {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
          <span>{zoomed ? '축소' : '확대'}</span>
        </button>
      </div>
    </div>
  );
};
