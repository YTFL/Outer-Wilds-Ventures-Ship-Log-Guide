import React, { useRef } from 'react';

interface ZoomControlsProps {
  scale: number;
  minScale: number;
  maxScale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onSetScale: (nextScale: number) => void;
}

export const ZoomControls: React.FC<ZoomControlsProps> = ({
  scale,
  minScale,
  maxScale,
  onZoomIn,
  onZoomOut,
  onSetScale,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const trackHeight = 154;
  const thumbSize = 37;
  const usableHeight = trackHeight - thumbSize;
  const ratio = Math.min(
    1,
    Math.max(0, (scale - minScale) / (maxScale - minScale))
  );
  // Top = maxScale, bottom = minScale
  const thumbTop = (1 - ratio) * usableHeight;

  const updateFromClientY = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const relY = clientY - rect.top - thumbSize / 2;
    const clamped = Math.min(usableHeight, Math.max(0, relY));
    const nextRatio = 1 - clamped / usableHeight;
    onSetScale(minScale + nextRatio * (maxScale - minScale));
  };

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updateFromClientY(e.clientY);
  };

  return (
    <div className="absolute top-4 right-4 z-[999] bg-page-bg p-2 rounded-md border border-lightblue/30 select-none">
      <div
        ref={trackRef}
        className="relative flex flex-col items-center justify-between"
        style={{ width: 25, height: trackHeight }}
      >
        {/* Vertical Track Line */}
        <div className="absolute inset-y-4 w-0.5 bg-card-grey/50 pointer-events-none" />

        {/* + Button */}
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Zoom in"
          className="relative z-10 flex items-center justify-center text-white bg-darkblue hover:bg-lightblue font-space-mono text-xs font-bold cursor-pointer transition-colors"
          style={{ width: 24, height: 17 }}
        >
          +
        </button>

        {/* Draggable Thumb */}
        <div
          role="slider"
          aria-label="Zoom level"
          aria-valuemin={minScale}
          aria-valuemax={maxScale}
          aria-valuenow={Number(scale.toFixed(2))}
          tabIndex={0}
          onPointerDown={handleThumbPointerDown}
          onPointerMove={handleThumbPointerMove}
          className="absolute left-1/2 -translate-x-1/2 z-20 flex items-center justify-center rounded-full bg-orange border-2 border-paper text-page-bg font-space-mono text-[10px] font-bold cursor-grab active:cursor-grabbing shadow-md"
          style={{
            width: thumbSize,
            height: thumbSize,
            top: thumbTop,
          }}
        >
          {Math.round(scale * 100)}%
        </div>

        {/* - Button */}
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Zoom out"
          className="relative z-10 flex items-center justify-center text-white bg-darkblue hover:bg-lightblue font-space-mono text-xs font-bold cursor-pointer transition-colors"
          style={{ width: 24, height: 17 }}
        >
          -
        </button>
      </div>
    </div>
  );
};
