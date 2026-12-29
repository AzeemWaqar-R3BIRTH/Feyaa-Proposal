import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { FeyaaLogo, RexMediaLogo } from './SeamlessLogos';
import { CLIENT_PROFILE } from '../data/feyaaProposalData';

interface EspressoIntroProps {
  onComplete: () => void;
}

function playEspressoPourSound(enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Warm porcelain chime
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.35);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.25);

    // Subtle soft crema pour noise
    const bufferSize = ctx.sampleRate * 1.1;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.22;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.035, now + 0.25);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
  } catch {
    // Ignore audio context restrictions silently
  }
}

export const EspressoIntro: React.FC<EspressoIntroProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const activatingRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isPouring, setIsPouring] = useState(false);

  const handleActivate = () => {
    if (activatingRef.current) return;
    activatingRef.current = true;
    startTimeRef.current = performance.now();
    setIsPouring(true);
    playEspressoPourSound(soundEnabled);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.setTimeout(
      () => {
        onComplete();
      },
      prefersReduced ? 250 : 2100,
    );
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    // Aroma particles rising delicately in rose-coral and warm cream
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (Math.random() - 0.5) * 240,
      y: Math.random() * 200,
      speed: 0.25 + (i % 5) * 0.08,
      radius: 1.2 + (i % 4) * 0.65,
      phase: Math.random() * Math.PI * 2,
      rose: i % 3 === 0,
    }));

    // Roasted coffee beans orbiting gently around the porcelain saucer
    const beans = Array.from({ length: 6 }, (_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      dist: 175 + (i % 2) * 28,
      size: 9 + (i % 3) * 2,
      rot: i * 0.9,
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

    const drawBean = (x: number, y: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = '#3B2622';
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.66, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(234, 139, 137, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, 0);
      ctx.bezierCurveTo(-r * 0.2, -r * 0.28, r * 0.2, r * 0.28, r * 0.72, 0);
      ctx.stroke();
      ctx.restore();
    };

    let lastIdleDraw = 0;
    const render = (now: number) => {
      if (!activatingRef.current && !prefersReduced && now - lastIdleDraw < 32) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastIdleDraw = now;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = now * 0.001;

      const pourProgress =
        activatingRef.current && startTimeRef.current
          ? Math.min(1, (now - startTimeRef.current) / 2000)
          : 0;

      // Background dark roasted espresso field
      const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.44, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      bgGrad.addColorStop(0, '#2B1F1D');
      bgGrad.addColorStop(0.55, '#1C1514');
      bgGrad.addColorStop(1, '#120D0C');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const px = pointerRef.current.x * 16;
      const py = pointerRef.current.y * 12;

      const cx = w * 0.5 + px;
      const cy = h * 0.44 + py;
      const baseScale = Math.min(1, Math.min(w, h) / 760);
      const zoom = 1 + pourProgress * pourProgress * 1.45;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(baseScale * zoom, baseScale * zoom);

      // Subtle rose-coral ambient rim halo behind the porcelain saucer
      const halo = ctx.createRadialGradient(0, 0, 50, 0, 0, 260);
      halo.addColorStop(0, 'rgba(234, 139, 137, 0.22)');
      halo.addColorStop(0.6, 'rgba(234, 139, 137, 0.06)');
      halo.addColorStop(1, 'rgba(234, 139, 137, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, 260, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting roasted coffee beans
      if (!prefersReduced) {
        for (const b of beans) {
          const ang = b.angle + t * 0.14 + pourProgress * 1.1;
          const bx = Math.cos(ang) * (b.dist + pourProgress * 70);
          const by = Math.sin(ang) * (b.dist * 0.62 + pourProgress * 50);
          drawBean(bx, by, b.size, b.rot + t * 0.4);
        }
      }

      // Soft drop shadow beneath saucer (fast gradient, no CPU shadowBlur)
      const shadowGrad = ctx.createRadialGradient(0, 34, 60, 0, 34, 175);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
      shadowGrad.addColorStop(0.75, 'rgba(0, 0, 0, 0.2)');
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(0, 34, 175, 122, 0, 0, Math.PI * 2);
      ctx.fill();

      // Porcelain Saucer
      const saucerGrad = ctx.createLinearGradient(-150, -100, 150, 110);
      saucerGrad.addColorStop(0, '#FBF8F6');
      saucerGrad.addColorStop(0.65, '#EFE5DF');
      saucerGrad.addColorStop(1, '#D7C4BA');
      ctx.fillStyle = saucerGrad;
      ctx.beginPath();
      ctx.ellipse(0, 20, 156, 108, 0, 0, Math.PI * 2);
      ctx.fill();

      // Inner saucer well ring
      ctx.strokeStyle = 'rgba(28, 21, 20, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 20, 118, 78, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Espresso Cup Handle
      ctx.strokeStyle = '#F3ECE8';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(108, 4, 34, -Math.PI * 0.42, Math.PI * 0.48);
      ctx.stroke();

      // Cup Outer Rim
      const cupRimGrad = ctx.createLinearGradient(-105, -80, 105, 80);
      cupRimGrad.addColorStop(0, '#FFFFFF');
      cupRimGrad.addColorStop(0.5, '#F5EDE8');
      cupRimGrad.addColorStop(1, '#DFCFC6');
      ctx.fillStyle = cupRimGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 112, 76, 0, 0, Math.PI * 2);
      ctx.fill();

      // Inner espresso pool
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 2, 96, 62, 0, 0, Math.PI * 2);
      ctx.clip();

      const cremaGrad = ctx.createRadialGradient(-10, -4, 6, 0, 2, 98);
      cremaGrad.addColorStop(0, pourProgress > 0.2 ? '#EA8B89' : '#D29263');
      cremaGrad.addColorStop(0.45, '#9F623E');
      cremaGrad.addColorStop(0.85, '#48291D');
      cremaGrad.addColorStop(1, '#261510');
      ctx.fillStyle = cremaGrad;
      ctx.fillRect(-100, -70, 200, 145);

      // Animated crema rose & latte art swirl
      const swirlAngle = t * 0.35 + pourProgress * Math.PI * 2.2;
      ctx.save();
      ctx.rotate(swirlAngle * 0.12);
      ctx.strokeStyle = `rgba(251, 248, 246, ${0.42 + pourProgress * 0.45})`;
      ctx.lineWidth = 3.2;
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        const r = 18 + ring * 18 + Math.sin(t * 1.4 + ring) * 2;
        ctx.ellipse(0, 2, r * 1.28, r * 0.78, 0, 0, Math.PI * 1.55);
        ctx.stroke();
      }
      // Signature Rose Petal Crema Heart
      ctx.fillStyle = `rgba(234, 139, 137, ${0.35 + pourProgress * 0.55})`;
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.bezierCurveTo(-34, -2, -26, -28, 0, -10);
      ctx.bezierCurveTo(26, -28, 34, -2, 0, 22);
      ctx.fill();
      ctx.restore();

      ctx.restore();

      // Golden-brown espresso extraction stream during activation
      if (pourProgress > 0.02 && pourProgress < 0.85) {
        const streamAlpha = Math.sin((pourProgress / 0.85) * Math.PI);
        const streamGrad = ctx.createLinearGradient(0, -260, 0, 4);
        streamGrad.addColorStop(0, `rgba(218, 152, 95, ${streamAlpha * 0.95})`);
        streamGrad.addColorStop(0.7, `rgba(234, 139, 137, ${streamAlpha * 0.85})`);
        streamGrad.addColorStop(1, `rgba(145, 76, 48, ${streamAlpha})`);
        ctx.fillStyle = streamGrad;
        ctx.beginPath();
        ctx.roundRect(-4.5, -240, 9, 244, 4.5);
        ctx.fill();
      }

      // Rising aroma & steam particles
      if (!prefersReduced) {
        for (const p of particles) {
          p.y -= p.speed + pourProgress * 0.9;
          if (p.y < -150) p.y = 30;
          const sway = Math.sin(t * 1.6 + p.phase) * 14;
          const alpha = Math.max(0, Math.min(0.6, (1 - Math.abs(p.y + 50) / 140) * 0.55));
          ctx.fillStyle = p.rose
            ? `rgba(234, 139, 137, ${alpha})`
            : `rgba(251, 248, 246, ${alpha * 0.65})`;
          ctx.beginPath();
          ctx.arc(p.x * 0.45 + sway, p.y - 24, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      // Final warm alabaster veil dissolving cleanly into Chapter 01
      if (pourProgress > 0.55) {
        const veilAlpha = (pourProgress - 0.55) / 0.45;
        ctx.fillStyle = `rgba(251, 248, 246, ${veilAlpha})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (!prefersReduced || activatingRef.current) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      data-testid="intro-stage"
      aria-label="Feyáa Digital Growth Proposal Entrance"
      onPointerMove={(e) => {
        pointerRef.current = {
          x: e.clientX / window.innerWidth - 0.5,
          y: e.clientY / window.innerHeight - 0.5,
        };
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1C1514] text-[#FBF8F6] overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Top utility row */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-6">
        <div className="inline-flex items-center gap-3.5 shrink-0">
          <FeyaaLogo variant="rose" className="h-9 w-auto" />
          <span aria-hidden="true" className="w-px h-5 bg-[#FBF8F6]/25" />
          <RexMediaLogo variant="ivory" className="h-5 w-auto" />
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable subtle sound'}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#FBF8F6]/80 hover:text-[#FBF8F6] border border-[#FBF8F6]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>
          <button
            type="button"
            onClick={onComplete}
            className="text-xs font-medium text-[#FBF8F6]/75 hover:text-[#EA8B89] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Bottom editorial prompt & activation CTA */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 pb-10 sm:pb-14 text-center">
        <p className="text-xs text-[#EA8B89] tracking-wide mb-3">
          {CLIENT_PROFILE.address}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FBF8F6] leading-tight [text-wrap:balance] mb-4">
          A Bespoke Growth Blueprint for Feyáa
        </h1>
        <p className="text-sm sm:text-base text-[#FBF8F6]/75 max-w-lg mx-auto mb-7 leading-relaxed">
          Crafted around your signature espresso bar, culinary plates, and 45-seat upper deck in DHA Phase 8.
        </p>

        <button
          type="button"
          onClick={handleActivate}
          disabled={isPouring}
          className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-[#EA8B89] hover:bg-[#df7b79] text-[#1C1514] text-sm font-semibold transition-all duration-200 shadow-lg cursor-pointer disabled:opacity-80 whitespace-nowrap"
        >
          <span>{isPouring ? 'Preparing Proposal...' : 'Pour & Enter Proposal'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
