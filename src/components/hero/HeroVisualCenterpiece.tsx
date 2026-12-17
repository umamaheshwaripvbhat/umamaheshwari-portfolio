import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Compass, Headphones, Wand2, Zap } from 'lucide-react';
import heroVibeImg from '@/assets/hero-vibe.jpg';
import { Theme } from '@/hooks/useTheme';
import { cn } from '@/utilities/cn';

type VisualMode = 'calibrate' | 'resonate' | 'inspect';

interface HeroVisualCenterpieceProps {
  className?: string;
  theme?: Theme;
}

const MODE_OPTIONS: {
  id: VisualMode;
  label: string;
  tag: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'calibrate',
    label: 'CALIBRATE',
    tag: 'DIM.04 · 4D TESSERACT ORBIT',
    icon: <Compass className="w-3 h-3" />,
  },
  {
    id: 'resonate',
    label: 'RESONATE',
    tag: 'AUDIO.02 · LO-FI SPECTRUM WAVE',
    icon: <Headphones className="w-3 h-3" />,
  },
  {
    id: 'inspect',
    label: 'INSPECT',
    tag: 'SCAN.03 · 4D HOLOGRAM BLUEPRINT',
    icon: <Wand2 className="w-3 h-3" />,
  },
];

interface Vec4 {
  x: number;
  y: number;
  z: number;
  w: number;
}

const TESSERACT_VERTS: Vec4[] = [];
for (let i = 0; i < 16; i++) {
  TESSERACT_VERTS.push({
    x: (i & 1 ? 1 : -1) * 1.45,
    y: (i & 2 ? 1 : -1) * 1.15,
    z: (i & 4 ? 1 : -1) * 1.25,
    w: (i & 8 ? 1 : -1) * 1.25,
  });
}
const TESSERACT_EDGES: [number, number][] = [];
for (let i = 0; i < 16; i++) {
  for (let bit = 0; bit < 4; bit++) {
    const j = i ^ (1 << bit);
    if (i < j) TESSERACT_EDGES.push([i, j]);
  }
}

const ORBIT_SPARKLES: { text: string; vec: Vec4; isSymbol?: boolean }[] = [
  { text: '✦', vec: { x: 1.45, y: -0.75, z: 0.5, w: 0.6 }, isSymbol: true },
  { text: '✦', vec: { x: -1.4, y: -0.7, z: -0.4, w: -0.5 }, isSymbol: true },
  { text: '</>', vec: { x: 1.25, y: 0.7, z: 0.6, w: -0.4 } },
  { text: '✦', vec: { x: 0.3, y: -1.05, z: 0.7, w: -0.3 }, isSymbol: true },
];

export const HeroVisualCenterpiece: React.FC<HeroVisualCenterpieceProps> = ({
  className = '',
  theme = 'dark',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<VisualMode>('calibrate');
  const burstRef = useRef<number>(0);
  const pointerNormRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const particlesRef = useRef<
    { x: number; y: number; vx: number; vy: number; alpha: number; size: number }[]
  >([]);

  const [mode, setMode] = useState<VisualMode>('calibrate');
  const [vibeScore, setVibeScore] = useState(100);
  const [isHovered, setIsHovered] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 50 });

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotX = useSpring(rawRotX, { stiffness: 75, damping: 18 });
  const rotY = useSpring(rawRotY, { stiffness: 75, damping: 18 });

  const imgShiftX = useTransform(rotY, [-24, 24], [12, -12]);
  const imgShiftY = useTransform(rotX, [-16, 16], [-8, 8]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const triggerSparkleBurst = (clientX?: number, clientY?: number) => {
    burstRef.current = 1.0;
    setVibeScore((v) => v + 4);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const cy = clientY !== undefined ? clientY - rect.top : rect.height / 2;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 60 + Math.random() * 90;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 15,
        alpha: 1,
        size: 3.5 + Math.random() * 4,
      });
    }
  };

  const updateSpatialTilt = (clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
    pointerNormRef.current = { x: nx, y: ny };
    rawRotX.set(-ny * 15);
    rawRotY.set(nx * 24);
    setGlare({
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    });
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateSpatialTilt(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      setIsHovered(true);
      updateSpatialTilt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerNormRef.current = { x: 0, y: 0 };
    rawRotX.set(0);
    rawRotY.set(0);
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || 480;
    let height = container.clientHeight || 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      if (!container) return;
      width = container.clientWidth || 480;
      height = container.clientHeight || 360;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let animId = 0;
    let time = 0;
    let angleXW = 0.25;
    let angleYW = 0.15;
    let angleXZ = 0.35;
    let lastTime = performance.now();

    const project4D = (v: Vec4, scaleMul = 1) => {
      const ptr = pointerNormRef.current;
      const c1 = Math.cos(angleXW + ptr.x * 0.55);
      const s1 = Math.sin(angleXW + ptr.x * 0.55);
      const x1 = v.x * c1 - v.w * s1;
      const w1 = v.x * s1 + v.w * c1;

      const c2 = Math.cos(angleYW + ptr.y * 0.45);
      const s2 = Math.sin(angleYW + ptr.y * 0.45);
      const y1 = v.y * c2 - w1 * s2;
      const w2 = v.y * s2 + w1 * c2;

      const wProj = 1 / (3.1 - w2 * 0.5);
      const x3 = x1 * wProj * scaleMul;
      const y3 = y1 * wProj * scaleMul;
      const z3 = v.z * wProj * scaleMul;

      const cY = Math.cos(angleXZ + ptr.x * 0.65);
      const sY = Math.sin(angleXZ + ptr.x * 0.65);
      const x3r = x3 * cY - z3 * sY;
      const z3r = x3 * sY + z3 * cY;

      const persp = 1 / (4.1 - z3r * 0.45);
      const base = Math.min(width, height) * 0.62;

      return {
        px: width / 2 + x3r * persp * base,
        py: height / 2 + y3 * persp * base,
        depth: z3r + w2 * 0.4,
      };
    };

    const drawSparkleStar = (x: number, y: number, r: number, color: string) => {
      ctx.save();
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 1.4);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const activeMode = modeRef.current;
      const motionScale = prefersReducedMotion ? 0.1 : 1.0;

      if (burstRef.current > 0.001) {
        burstRef.current *= 0.93;
      } else {
        burstRef.current = 0;
      }
      const burst = burstRef.current;

      const speed =
        (activeMode === 'resonate' ? 0.55 : activeMode === 'inspect' ? 0.28 : 0.3) *
          motionScale +
        burst * 0.8;

      time += dt * motionScale;
      angleXW += dt * 0.36 * speed;
      angleYW += dt * 0.26 * speed;
      angleXZ += dt * 0.18 * speed;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const goldRGB = isDark ? '200, 169, 106' : '143, 113, 56';
      const brightGoldRGB = isDark ? '232, 215, 183' : '200, 169, 106';
      const roseRGB = '244, 178, 198';

      // =========================================================
      // MODE 1: CALIBRATE — 4D Tesseract Wireframe + Orbiting Stars
      // =========================================================
      if (activeMode === 'calibrate') {
        const projTesseract = TESSERACT_VERTS.map((v) => project4D(v, 1.05));
        TESSERACT_EDGES.forEach(([i, j]) => {
          const p1 = projTesseract[i];
          const p2 = projTesseract[j];
          const avgD = (p1.depth + p2.depth) * 0.5;
          const norm = Math.max(0.16, Math.min(1, (avgD + 1.8) / 3.2));
          ctx.strokeStyle = `rgba(${brightGoldRGB}, ${norm * 0.3})`;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.stroke();
        });

        const projTokens = ORBIT_SPARKLES.map((tk) => ({
          ...tk,
          ...project4D(tk.vec, 1.06),
        }));
        projTokens.forEach((tk) => {
          const norm = Math.max(0.35, Math.min(1, (tk.depth + 1.8) / 3.2));
          if (tk.isSymbol) {
            drawSparkleStar(tk.px, tk.py, 5 + norm * 3.5, `rgba(${brightGoldRGB}, ${norm * 0.92})`);
          } else {
            ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
            ctx.fillStyle = `rgba(${goldRGB}, ${norm * 0.9})`;
            ctx.fillText(tk.text, tk.px, tk.py);
          }
        });
      }

      // =========================================================
      // MODE 2: RESONATE — Lo-Fi Equalizer Bars + Soundwaves + Notes
      // =========================================================
      if (activeMode === 'resonate') {
        // Concentric pulsing soundwaves from headphones
        const hx = width * 0.43;
        const hy = height * 0.31;
        for (let w = 0; w < 4; w++) {
          const ph = (time * 0.42 + w * 0.25) % 1;
          const r = 20 + ph * 115;
          ctx.strokeStyle = `rgba(${w % 2 === 0 ? brightGoldRGB : roseRGB}, ${(1 - ph) * 0.65})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(hx, hy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Floating musical notes rising gently
        const notes = ['♪', '♫', '♬', '♪'];
        notes.forEach((n, idx) => {
          const ph = (time * 0.26 + idx * 0.25) % 1;
          const nx = hx + Math.sin(time * 2 + idx * 1.5) * 28 + (idx - 1.5) * 22;
          const ny = hy - 20 - ph * 85;
          ctx.font = 'bold 14px "Outfit", sans-serif';
          ctx.fillStyle = `rgba(${idx % 2 === 0 ? brightGoldRGB : roseRGB}, ${(1 - ph) * 0.9})`;
          ctx.fillText(n, nx, ny);
        });

        // Bottom 28-bar Lo-Fi Audio Spectrum Equalizer
        const barCount = 28;
        const barAreaW = width * 0.72;
        const startX = (width - barAreaW) / 2;
        const step = barAreaW / barCount;
        for (let b = 0; b < barCount; b++) {
          const amp =
            (Math.sin(time * 4.5 + b * 0.55) * 0.5 + 0.5) * 0.65 +
            (Math.cos(time * 7.2 - b * 0.35) * 0.5 + 0.5) * 0.35;
          const barH = 6 + amp * 26;
          const bx = startX + b * step;
          const by = height - 14 - barH;
          ctx.fillStyle =
            b % 3 === 0
              ? `rgba(${roseRGB}, 0.85)`
              : `rgba(${brightGoldRGB}, 0.82)`;
          ctx.beginPath();
          ctx.roundRect(bx, by, Math.max(3, step * 0.55), barH, 2);
          ctx.fill();
        }
      }

      // =========================================================
      // MODE 3: INSPECT — Laser Blueprint Scan + CAD Corners + Vertices
      // =========================================================
      if (activeMode === 'inspect') {
        // Horizontal sweeping champagne gold scanner beam
        const scanY = ((time * 0.28) % 1) * height;
        const scanGrad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
        scanGrad.addColorStop(0, 'rgba(232, 215, 183, 0)');
        scanGrad.addColorStop(0.5, 'rgba(232, 215, 183, 0.32)');
        scanGrad.addColorStop(1, 'rgba(232, 215, 183, 0)');
        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, scanY - 18, width, 36);

        ctx.strokeStyle = 'rgba(232, 215, 183, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(width, scanY);
        ctx.stroke();

        // Exploded dashed 4D Tesseract with vertex IDs (V00-V15)
        const projTesseract = TESSERACT_VERTS.map((v) => project4D(v, 1.18));
        ctx.setLineDash([4, 4]);
        TESSERACT_EDGES.forEach(([i, j]) => {
          const p1 = projTesseract[i];
          const p2 = projTesseract[j];
          const avgD = (p1.depth + p2.depth) * 0.5;
          const norm = Math.max(0.25, Math.min(1, (avgD + 1.8) / 3.2));
          ctx.strokeStyle = `rgba(${brightGoldRGB}, ${norm * 0.55})`;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        ctx.font = '9px "JetBrains Mono", monospace';
        projTesseract.forEach((p, idx) => {
          ctx.fillStyle = `rgba(${brightGoldRGB}, 0.95)`;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillText(`V${String(idx).padStart(2, '0')}`, p.px + 5, p.py - 4);
        });

        // CAD Targeting Brackets in 4 corners
        const pad = 12;
        const len = 18;
        ctx.strokeStyle = 'rgba(232, 215, 183, 0.8)';
        ctx.lineWidth = 1.6;
        [
          [pad, pad + len, pad, pad, pad + len, pad],
          [width - pad - len, pad, width - pad, pad, width - pad, pad + len],
          [pad, height - pad - len, pad, height - pad, pad + len, height - pad],
          [width - pad - len, height - pad, width - pad, height - pad, width - pad, height - pad - len],
        ].forEach(([x1, y1, x2, y2, x3, y3]) => {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineTo(x3, y3);
          ctx.stroke();
        });
      }

      // Click Golden Sparkle Burst (Active in all modes)
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 65 * dt;
        p.alpha -= dt * 1.0;
        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        drawSparkleStar(p.x, p.y, p.size, `rgba(${brightGoldRGB}, ${p.alpha})`);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      io.disconnect();
    };
  }, [theme]);

  const activeMeta = MODE_OPTIONS.find((m) => m.id === mode) ?? MODE_OPTIONS[0];

  return (
    <div
      ref={containerRef}
      onMouseMove={handlePointerMove}
      onTouchMove={handleTouchMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handlePointerLeave}
      onTouchEnd={handlePointerLeave}
      className={cn(
        'relative w-full h-[360px] sm:h-[420px] lg:h-[470px] flex flex-col items-center justify-center select-none',
        className
      )}
      aria-label="Interactive 4D Vibe Coding Studio Artwork"
    >
      {/* Top Vibe Telemetry */}
      <div className="w-full flex items-center justify-between pointer-events-none font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)] mb-2.5">
        <span>{activeMeta.tag}</span>
        <span className="text-[var(--accent-cyan)]">VIBE:{vibeScore}% · 4D</span>
      </div>

      {/* 4D Tilting Spatial Artwork Frame */}
      <motion.div
        style={{
          transformPerspective: 1000,
          transformStyle: 'preserve-3d',
          rotateX: rotX,
          rotateY: rotY,
        }}
        animate={{ scale: isHovered ? 1.03 : 1 }}
        transition={{ duration: 0.35 }}
        onClick={(e) => triggerSparkleBurst(e.clientX, e.clientY)}
        className="relative w-full flex-1 rounded-2xl overflow-hidden border border-[var(--border-medium)] shadow-2xl cursor-pointer group will-change-transform bg-[#0b0b0e]"
        title="Sweep cursor left-to-right for 4D rotation · Click for golden sparkle burst"
      >
        {/* Parallax Image Layer */}
        <motion.div
          style={{ x: imgShiftX, y: imgShiftY }}
          className="absolute -inset-4 will-change-transform"
        >
          <img
            src={heroVibeImg}
            alt="Girl developer coding at a cozy desk with headphones, cat, and floating holographic code windows"
            className={cn(
              'w-full h-full object-cover object-center transition-all duration-500',
              mode === 'inspect' && 'contrast-115 saturate-75 brightness-90',
              mode === 'resonate' && 'saturate-115 brightness-105'
            )}
          />
        </motion.div>

        {/* Warm Gold & Obsidian Edge Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 55% 45%, transparent 45%, rgba(5, 5, 6, 0.45) 100%)',
            boxShadow: 'inset 0 0 36px rgba(200, 169, 106, 0.2)',
          }}
        />

        {/* Cursor-Tracking Specular Champagne Gold Glare */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(340px circle at ${glare.x}% ${glare.y}%, rgba(232, 215, 183, 0.22), transparent 65%)`,
          }}
        />

        {/* Real-Time 4D Canvas Layer */}
        <canvas
          ref={canvasRef}
          style={{ transform: 'translateZ(35px)' }}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Mode-Specific Floating Hologram Callouts in INSPECT Mode */}
        {mode === 'inspect' && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ transform: 'translateZ(50px)' }}
              className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-[var(--border-active)] font-mono text-[10px] text-[#E8D7B7] shadow-lg"
            >
              HOLO · Build ✓ · Experiment ✓ · Learn
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              style={{ transform: 'translateZ(45px)' }}
              className="absolute bottom-3 left-3 z-20 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-[var(--border-subtle)] font-mono text-[9.5px] text-[#f4b2c6]"
            >
              COMPANION · CAT.IDLE (100%)
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Mode Switcher */}
      <div
        className="mt-3 z-20 flex items-center gap-1 p-1 rounded-full glass-panel border border-[var(--border-medium)] shadow-lg"
        role="group"
        aria-label="4D Visual Interaction Mode"
      >
        {MODE_OPTIONS.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                triggerSparkleBurst();
              }}
              aria-pressed={active}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] tracking-wider transition-all cursor-pointer',
                active
                  ? 'bg-[var(--accent-violet)] text-[#050506] font-semibold shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => triggerSparkleBurst()}
          title="Emit 4D sparkle burst"
          aria-label="Emit 4D sparkle burst"
          className="p-1.5 rounded-full text-[var(--accent-cyan)] hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer"
        >
          <Zap className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
