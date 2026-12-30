import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { FeyaaLogo, RexMediaLogo } from './SeamlessLogos';
import { CLIENT_PROFILE } from '../data/feyaaProposalData';

interface FeyaaAtelierIntroProps {
  onComplete: () => void;
}

function playSalonChime(enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [293.66, 440.0, 587.33];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.08 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + 1.55);
    });
  } catch {
    // Ignore audio context restrictions silently
  }
}

export const FeyaaAtelierIntro: React.FC<FeyaaAtelierIntroProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const activatingRef = useRef(false);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'opening' | 'dissolving'>('idle');

  const handleActivate = () => {
    if (activatingRef.current) return;
    activatingRef.current = true;
    playSalonChime(soundEnabled);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('dissolving');
      window.setTimeout(onComplete, 220);
      return;
    }

    setPhase('opening');
    window.setTimeout(() => setPhase('dissolving'), 1300);
    window.setTimeout(() => onComplete(), 1950);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        handleActivate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Subtle ambient architectural lighting & dust motes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const motes = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + (i % 3) * 0.55,
      speedY: 0.00014 + (i % 4) * 0.00005,
      phase: i * 0.9,
      rose: i % 3 === 0,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let lastTick = 0;
    const render = (now: number) => {
      if (!prefersReduced && now - lastTick < 36) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastTick = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = now * 0.001;
      const px = pointerRef.current.x * 20;
      const py = pointerRef.current.y * 12;

      const bg = ctx.createRadialGradient(
        w * 0.5 + px,
        h * 0.36 + py,
        30,
        w * 0.5,
        h * 0.42,
        Math.max(w, h) * 0.78,
      );
      bg.addColorStop(0, '#2B201F');
      bg.addColorStop(0.5, '#191312');
      bg.addColorStop(1, '#0F0B0A');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      if (!prefersReduced) {
        for (const m of motes) {
          m.y -= m.speedY;
          if (m.y < -0.05) m.y = 1.05;
          const mx = m.x * w + Math.sin(t * 0.7 + m.phase) * 10 + px * 0.2;
          const my = m.y * h + py * 0.15;
          const alpha = 0.08 + 0.11 * (0.5 + 0.5 * Math.sin(t * 1.1 + m.phase));
          ctx.fillStyle = m.rose
            ? `rgba(234, 139, 137, ${alpha})`
            : `rgba(251, 248, 246, ${alpha * 0.65})`;
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const isOpening = phase === 'opening' || phase === 'dissolving';

  return (
    <section
      data-testid="intro-stage"
      data-intro-phase={phase}
      aria-label="Feyáa Digital Growth Proposal Entrance"
      onPointerMove={(e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        pointerRef.current = { x: nx, y: ny };
        setPointerTilt({ x: nx, y: ny });
      }}
      className="no-print fixed inset-0 z-50 h-[100dvh] flex flex-col justify-between gap-3 sm:gap-5 bg-[#120D0C] text-white overflow-hidden select-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Subtle dark bottom scrim so intro copy is always crisp and high contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(12,9,8,0.96) 0%, rgba(12,9,8,0.82) 52%, rgba(12,9,8,0) 100%)',
        }}
      />

      {/* Top Co Branded Utility Header */}
      <div className="relative z-10 flex items-center justify-between px-5 sm:px-10 pt-4 pb-2 shrink-0">
        <div className="inline-flex items-center gap-3 shrink-0">
          <FeyaaLogo variant="rose" className="h-7 sm:h-9 w-auto" />
          <span aria-hidden="true" className="w-px h-5 bg-white/30" />
          <RexMediaLogo variant="ivory" className="h-4 sm:h-5 w-auto" />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'Mute ambient chime' : 'Enable ambient chime'}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>
          <button
            type="button"
            onClick={onComplete}
            className="text-xs font-semibold text-white hover:text-[#F5B4B2] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Centerpiece: Viewport Safe Responsive Arch Portal */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-6 py-2">
        <button
          type="button"
          onClick={handleActivate}
          aria-label="Open Feyáa salon portal to enter proposal"
          className="group relative h-full max-h-[370px] sm:max-h-[410px] aspect-[360/440] flex items-center justify-center focus:outline-none cursor-pointer"
          style={{
            perspective: '1400px',
            transform: isOpening
              ? 'scale(1.14)'
              : `perspective(1400px) rotateY(${pointerTilt.x * 6}deg) rotateX(${-pointerTilt.y * 4}deg)`,
            transition: isOpening
              ? 'transform 1350ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 180ms ease-out',
          }}
        >
          <div className="relative w-full h-full">
            <svg
              viewBox="0 0 360 440"
              aria-hidden="true"
              className="absolute inset-0 z-0 w-full h-full pointer-events-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
            >
              <defs>
                <linearGradient id="travertineStone" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#EFE5DE" />
                  <stop offset="52%" stopColor="#D7C4BA" />
                  <stop offset="100%" stopColor="#B8A195" />
                </linearGradient>
                <linearGradient id="pilasterShade" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#BFA89C" />
                  <stop offset="38%" stopColor="#F2E7E0" />
                  <stop offset="100%" stopColor="#A99286" />
                </linearGradient>
                <linearGradient id="roseBrass" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F8D6D5" />
                  <stop offset="48%" stopColor="#EA8B89" />
                  <stop offset="100%" stopColor="#B25B59" />
                </linearGradient>
                <radialGradient id="transomWarmth" cx="50%" cy="85%" r="72%">
                  <stop offset="0%" stopColor="rgba(251,248,246,0.34)" />
                  <stop offset="45%" stopColor="rgba(234,139,137,0.22)" />
                  <stop offset="100%" stopColor="rgba(28,21,20,0.92)" />
                </radialGradient>
              </defs>

              <ellipse cx="180" cy="422" rx="158" ry="12" fill="rgba(0,0,0,0.55)" />

              <path
                d="M 22 414 L 22 182 A 158 164 0 0 1 338 182 L 338 414 Z"
                fill="url(#travertineStone)"
              />

              <path
                d="M 46 414 L 46 184 A 134 140 0 0 1 314 184 L 314 414 Z"
                fill="#1D1514"
                stroke="#8F796E"
                strokeWidth="1"
              />

              <rect x="26" y="182" width="18" height="232" fill="url(#pilasterShade)" />
              <rect x="316" y="182" width="18" height="232" fill="url(#pilasterShade)" />
              <rect x="23" y="176" width="24" height="8" rx="1" fill="#F4EAE4" />
              <rect x="313" y="176" width="24" height="8" rx="1" fill="#F4EAE4" />

              <path
                d="M 52 162 L 52 180 A 128 134 0 0 1 308 180 L 308 162 Z"
                fill="url(#transomWarmth)"
              />
              <path
                d="M 52 162 A 128 122 0 0 1 308 162 Z"
                fill="url(#transomWarmth)"
              />

              <line x1="52" y1="162" x2="308" y2="162" stroke="url(#roseBrass)" strokeWidth="2.2" />
              <path
                d="M 180 42 L 180 162 M 180 162 L 106 68 M 180 162 L 254 68 M 180 162 L 66 112 M 180 162 L 294 112"
                stroke="url(#roseBrass)"
                strokeWidth="1.35"
                opacity="0.88"
              />
              <path
                d="M 142 162 A 38 36 0 0 1 218 162"
                fill="#1D1514"
                stroke="url(#roseBrass)"
                strokeWidth="1.6"
              />
              <polygon points="180,14 188,36 180,44 172,36" fill="url(#roseBrass)" />

              <rect x="14" y="408" width="332" height="9" rx="1.5" fill="#DFCEC5" />
              <rect x="8" y="417" width="344" height="10" rx="2" fill="#B59F94" />
              <rect x="46" y="405" width="268" height="3" fill="url(#roseBrass)" />
            </svg>

            {/* Layer 1: Interior Two Story Reveal */}
            <div
              className="absolute left-[14.2%] right-[14.2%] top-[36.8%] bottom-[7.3%] z-0 overflow-hidden bg-[#181110]"
              style={{
                opacity: isOpening ? 1 : 0,
                transition: 'opacity 320ms ease',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 44%, rgba(251,248,246,0.96) 0%, rgba(234,139,137,0.68) 42%, rgba(36,24,22,0.96) 90%)',
                }}
              />
              <svg viewBox="0 0 240 240" aria-hidden="true" className="relative w-full h-full">
                <rect x="0" y="72" width="240" height="7" fill="#1C1514" />
                <line x1="0" y1="50" x2="240" y2="50" stroke="#1C1514" strokeWidth="2.5" />
                {[22, 46, 70, 94, 118, 142, 166, 190, 214].map((bx) => (
                  <line
                    key={bx}
                    x1={bx}
                    y1="50"
                    x2={bx}
                    y2="72"
                    stroke="#1C1514"
                    strokeWidth="1.6"
                    opacity="0.72"
                  />
                ))}
                <line x1="72" y1="0" x2="72" y2="33" stroke="#1C1514" strokeWidth="1.4" />
                <ellipse cx="72" cy="35" rx="10" ry="4.5" fill="#1C1514" />
                <circle cx="72" cy="39" r="4.5" fill="#FBF8F6" />

                <line x1="120" y1="0" x2="120" y2="25" stroke="#1C1514" strokeWidth="1.4" />
                <ellipse cx="120" cy="27" rx="12" ry="5.5" fill="#1C1514" />
                <circle cx="120" cy="32" r="5.5" fill="#FBF8F6" />

                <line x1="168" y1="0" x2="168" y2="33" stroke="#1C1514" strokeWidth="1.4" />
                <ellipse cx="168" cy="35" rx="10" ry="4.5" fill="#1C1514" />
                <circle cx="168" cy="39" r="4.5" fill="#FBF8F6" />

                <path
                  d="M 48 240 L 48 134 A 72 62 0 0 1 192 134 L 192 240 Z"
                  fill="rgba(28, 21, 20, 0.14)"
                  stroke="#1C1514"
                  strokeWidth="1.5"
                />
                <rect x="86" y="188" width="68" height="4" rx="2" fill="#1C1514" />
                <rect x="118" y="192" width="4" height="48" fill="#1C1514" />
                <rect x="104" y="236" width="32" height="4" rx="1.5" fill="#1C1514" />
                <rect x="117" y="177" width="6" height="11" rx="1" fill="#1C1514" />
                <ellipse cx="120" cy="171" rx="3" ry="5" fill="#FBF8F6" />
              </svg>
            </div>

            {/* Layer 2: Fluted Walnut & Rose Brass Double Doors */}
            <div
              className="absolute left-[14.2%] right-[14.2%] top-[36.8%] bottom-[7.3%] z-10 flex"
              style={{ perspective: '1150px' }}
            >
              <div
                className="w-1/2 h-full relative"
                style={{
                  transformOrigin: 'left center',
                  transform: isOpening ? 'rotateY(-84deg)' : 'rotateY(0deg)',
                  transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <svg viewBox="0 0 120 240" className="w-full h-full">
                  <defs>
                    <linearGradient id="walnutLeft" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3B2A28" />
                      <stop offset="55%" stopColor="#271B1A" />
                      <stop offset="100%" stopColor="#1B1312" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="120" height="240" fill="url(#walnutLeft)" />
                  <rect x="1.5" y="1.5" width="117" height="237" fill="none" stroke="#EA8B89" strokeWidth="1.4" />
                  <rect x="12" y="14" width="94" height="122" fill="#201615" stroke="rgba(234,139,137,0.65)" strokeWidth="1.1" />
                  {[24, 38, 52, 66, 80, 94].map((lx) => (
                    <g key={lx}>
                      <line x1={lx} y1="20" x2={lx} y2="130" stroke="rgba(251,248,246,0.09)" strokeWidth="1.4" />
                      <line x1={lx + 1.5} y1="20" x2={lx + 1.5} y2="130" stroke="rgba(0,0,0,0.45)" strokeWidth="1" />
                    </g>
                  ))}
                  <rect x="12" y="148" width="94" height="76" fill="#201615" stroke="rgba(234,139,137,0.55)" strokeWidth="1.1" />
                  <rect x="22" y="158" width="74" height="56" fill="#2A1D1C" stroke="rgba(234,139,137,0.28)" strokeWidth="0.9" />
                  <rect x="97" y="102" width="7" height="36" rx="3.5" fill="#F4C7C5" />
                  <rect x="99" y="104" width="3" height="32" rx="1.5" fill="#EA8B89" />
                </svg>
              </div>

              <div
                className="w-1/2 h-full relative"
                style={{
                  transformOrigin: 'right center',
                  transform: isOpening ? 'rotateY(84deg)' : 'rotateY(0deg)',
                  transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <svg viewBox="0 0 120 240" className="w-full h-full">
                  <defs>
                    <linearGradient id="walnutRight" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B2A28" />
                      <stop offset="55%" stopColor="#271B1A" />
                      <stop offset="100%" stopColor="#1B1312" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="120" height="240" fill="url(#walnutRight)" />
                  <rect x="1.5" y="1.5" width="117" height="237" fill="none" stroke="#EA8B89" strokeWidth="1.4" />
                  <rect x="14" y="14" width="94" height="122" fill="#201615" stroke="rgba(234,139,137,0.65)" strokeWidth="1.1" />
                  {[26, 40, 54, 68, 82, 96].map((lx) => (
                    <g key={lx}>
                      <line x1={lx} y1="20" x2={lx} y2="130" stroke="rgba(251,248,246,0.09)" strokeWidth="1.4" />
                      <line x1={lx + 1.5} y1="20" x2={lx + 1.5} y2="130" stroke="rgba(0,0,0,0.45)" strokeWidth="1" />
                    </g>
                  ))}
                  <rect x="14" y="148" width="94" height="76" fill="#201615" stroke="rgba(234,139,137,0.55)" strokeWidth="1.1" />
                  <rect x="24" y="158" width="74" height="56" fill="#2A1D1C" stroke="rgba(234,139,137,0.28)" strokeWidth="0.9" />
                  <rect x="16" y="102" width="7" height="36" rx="3.5" fill="#F4C7C5" />
                  <rect x="18" y="104" width="3" height="32" rx="1.5" fill="#EA8B89" />
                </svg>
              </div>
            </div>

            {/* Layer 3: Feyáa Crest Medallion */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
              style={{
                opacity: isOpening ? 0 : 1,
                transform: isOpening ? 'scale(0.85) rotate(90deg)' : 'scale(1) rotate(0deg)',
                transition: 'opacity 420ms ease, transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                className="w-[24%] min-w-[70px] max-w-[104px] aspect-square rounded-full p-[3px] shadow-[0_14px_34px_rgba(0,0,0,0.72)] group-hover:scale-105 transition-transform duration-300"
                style={{
                  background: 'linear-gradient(135deg, #F5C9C8 0%, #EA8B89 50%, #A95856 100%)',
                }}
              >
                <div className="w-full h-full rounded-full bg-[#1C1514] p-2 flex items-center justify-center">
                  <div className="w-full h-full rounded-full border border-[#EA8B89]/45 flex items-center justify-center">
                    <FeyaaLogo variant="rose" className="h-7 sm:h-9 w-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* High Contrast Bottom Editorial Copy Block */}
      <div className="relative z-20 max-w-2xl mx-auto px-6 pt-2 pb-7 sm:pb-10 text-center shrink-0">
        <p className="text-xs sm:text-sm font-medium text-[#F7CBC9] tracking-wide mb-2">
          {CLIENT_PROFILE.address}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08] [text-wrap:balance] mb-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          Commercial Growth Proposal for Feyáa
        </h1>
        <p className="text-sm sm:text-base text-[#F4ECE7] max-w-md mx-auto mb-5 leading-relaxed">
          Social content, local discovery, and direct dining demand for DHA Phase 8.
        </p>

        <button
          type="button"
          onClick={handleActivate}
          disabled={isOpening}
          className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-[#F09A98] hover:bg-[#e78381] text-[#140E0D] text-sm font-semibold transition-all duration-200 shadow-[0_10px_28px_rgba(0,0,0,0.4)] cursor-pointer disabled:opacity-80 whitespace-nowrap"
        >
          <span>{isOpening ? 'Opening Proposal...' : 'Enter Proposal'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Transition Veil */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-30 bg-[#FBF8F6] pointer-events-none transition-opacity duration-500"
        style={{ opacity: phase === 'dissolving' ? 1 : 0 }}
      />
    </section>
  );
};
