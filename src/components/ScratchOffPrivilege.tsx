import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Check, ShieldCheck } from 'lucide-react';
import { calculateScratchRevealState } from '../utils/proposalMath';

interface ScratchOffPrivilegeProps {
  unlocked: boolean;
  onUnlockChange: (unlocked: boolean) => void;
}

const GRID_COLS = 24;
const GRID_ROWS = 10;
const TOTAL_CELLS = GRID_COLS * GRID_ROWS;

export const ScratchOffPrivilege: React.FC<ScratchOffPrivilegeProps> = ({
  unlocked,
  onUnlockChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const clearedCellsRef = useRef<Set<number>>(new Set());
  const [percentage, setPercentage] = useState(0);

  const drawFoilSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(280, Math.round(rect.width));
    const height = Math.max(200, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#D47B79');
    grad.addColorStop(0.32, '#EA8B89');
    grad.addColorStop(0.55, '#F4C3C1');
    grad.addColorStop(0.78, '#D9807E');
    grad.addColorStop(1, '#B55C5A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(251, 248, 246, 0.16)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.45, height);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(28, 21, 20, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    ctx.fillStyle = '#1C1514';
    ctx.textAlign = 'center';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('FEYÁA × REX MEDIA COMMITMENT', width / 2, height / 2 - 20);

    ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Scratch to Reveal Our Direct Partner Promise', width / 2, height / 2 + 10);

    ctx.fillStyle = 'rgba(28, 21, 20, 0.78)';
    ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Drag across the rose foil with your cursor or finger', width / 2, height / 2 + 34);
  }, []);

  useEffect(() => {
    if (!unlocked) {
      clearedCellsRef.current.clear();
      setPercentage(0);
      const raf = requestAnimationFrame(() => drawFoilSurface());
      const onResize = () => {
        if (!unlocked && clearedCellsRef.current.size === 0) {
          drawFoilSurface();
        }
      };
      window.addEventListener('resize', onResize);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
      };
    }
  }, [unlocked, drawFoilSurface]);

  const markBrushCells = (x: number, y: number, width: number, height: number, brushRadius: number) => {
    const minCol = Math.max(0, Math.floor(((x - brushRadius) / width) * GRID_COLS));
    const maxCol = Math.min(GRID_COLS - 1, Math.floor(((x + brushRadius) / width) * GRID_COLS));
    const minRow = Math.max(0, Math.floor(((y - brushRadius) / height) * GRID_ROWS));
    const maxRow = Math.min(GRID_ROWS - 1, Math.floor(((y + brushRadius) / height) * GRID_ROWS));

    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        clearedCellsRef.current.add(r * GRID_COLS + c);
      }
    }

    const state = calculateScratchRevealState(clearedCellsRef.current.size, TOTAL_CELLS, 0.45);
    setPercentage(state.percentage);
    if (state.unlocked && !unlocked) {
      if (typeof window !== 'undefined') {
        window.getSelection()?.removeAllRanges();
      }
      onUnlockChange(true);
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    if (unlocked) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const brushRadius = Math.max(22, Math.min(32, rect.width * 0.045));
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushRadius * 2;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    markBrushCells(x, y, rect.width, rect.height, brushRadius);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (unlocked) return;
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.getSelection()?.removeAllRanges();
    }
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || unlocked) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleReset = () => {
    clearedCellsRef.current.clear();
    setPercentage(0);
    onUnlockChange(false);
  };

  return (
    <div
      data-testid="scratch-off-card"
      data-unlocked={unlocked ? 'true' : 'false'}
      className="mt-14 rounded-xl border border-[#1C1514]/15 bg-[#FBF8F6] p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-medium text-[#B54F4D] mb-1">
            Interactive Partner Note
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514]">
            Direct Working Standard
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {!unlocked ? (
            <>
              <span className="font-mono-tabular text-xs text-[#645654]">
                {percentage}% scratched
              </span>
              <button
                type="button"
                onClick={() => onUnlockChange(true)}
                className="px-3.5 py-2 rounded-lg border border-[#1C1514]/20 hover:border-[#B54F4D] text-xs font-medium text-[#1C1514] transition-colors cursor-pointer whitespace-nowrap"
              >
                Reveal Note
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1C1514]/20 hover:border-[#1C1514] text-xs font-medium text-[#1C1514] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Card</span>
            </button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full min-h-[200px] rounded-xl overflow-hidden border border-[#1C1514]/15 bg-[#1C1514] text-[#FBF8F6] select-none"
      >
        <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 min-h-[200px]">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#EA8B89]">
              <ShieldCheck className="w-4 h-4" />
              <span>Built Into Every Engagement</span>
            </div>
            <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#FBF8F6]">
              100% Asset Ownership & Direct Senior Strategy Access
            </h4>
            <p className="text-sm text-[#FBF8F6]/85 leading-relaxed">
              Every raw clip, finished Reel, static carousel, and ad account stays fully owned by Feyáa. Your leadership team gets a dedicated senior WhatsApp line for approvals and monthly commercial reviews.
            </p>
          </div>

          <div className="shrink-0 bg-[#2A201F] border border-[#EA8B89]/35 rounded-xl p-5 min-w-[220px]">
            <div className="text-xs text-[#FBF8F6]/70 mb-1">All Inclusive Commitment</div>
            <div className="font-mono-tabular text-xl font-semibold text-[#EA8B89] mb-2">
              PKR 350,000 / mo
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBF8F6]">
              <Check className="w-3.5 h-3.5 text-[#EA8B89]" />
              <span>12 Reels & 8 Posts Included</span>
            </div>
          </div>
        </div>

        {!unlocked && (
          <canvas
            ref={canvasRef}
            data-testid="scratch-foil-canvas"
            aria-label="Scratch across the rose foil to reveal our direct partner promise"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none select-none"
          />
        )}
      </div>
    </div>
  );
};
