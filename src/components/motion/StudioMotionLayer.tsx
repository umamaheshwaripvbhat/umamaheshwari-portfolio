import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion';
import { Theme } from '@/hooks/useTheme';

interface StudioMotionLayerProps {
  theme?: Theme;
}

interface Vec4 {
  x: number;
  y: number;
  z: number;
  w: number;
}

const BG_TESSERACT_VERTS: Vec4[] = [];
for (let i = 0; i < 16; i++) {
  BG_TESSERACT_VERTS.push({
    x: i & 1 ? 1 : -1,
    y: i & 2 ? 1 : -1,
    z: i & 4 ? 1 : -1,
    w: i & 8 ? 1 : -1,
  });
}

const BG_TESSERACT_EDGES: [number, number][] = [];
for (let i = 0; i < 16; i++) {
  for (let bit = 0; bit < 4; bit++) {
    const j = i ^ (1 << bit);
    if (i < j) BG_TESSERACT_EDGES.push([i, j]);
  }
}

export const StudioMotionLayer: React.FC<StudioMotionLayerProps> = ({ theme = 'dark' }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 32,
    restDelta: 0.001,
  });

  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const smoothX = useSpring(cursorX, { stiffness: 90, damping: 26 });
  const smoothY = useSpring(cursorY, { stiffness: 90, damping: 26 });

  const [hasFinePointer, setHasFinePointer] = useState(false);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    setHasFinePointer(media.matches && !reduced.matches);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    if (media.matches && !reduced.matches) {
      window.addEventListener('mousemove', handleMove, { passive: true });
    }
    return () => window.removeEventListener('mousemove', handleMove);
  }, [cursorX, cursorY]);

  // Ambient 4D Wireframe Tesseracts adapting cleanly to Dark & Light themes
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const isDark = theme === 'dark';
    const edgeRGB = isDark ? '200, 169, 106' : '143, 113, 56';
    const vertexRGB = isDark ? '232, 215, 183' : '110, 84, 36';

    const drawTesseract = (
      cx: number,
      cy: number,
      size: number,
      aXW: number,
      aYW: number,
      aXZ: number,
      alpha: number
    ) => {
      const proj = BG_TESSERACT_VERTS.map((v) => {
        const c1 = Math.cos(aXW);
        const s1 = Math.sin(aXW);
        const x1 = v.x * c1 - v.w * s1;
        const w1 = v.x * s1 + v.w * c1;

        const c2 = Math.cos(aYW);
        const s2 = Math.sin(aYW);
        const y1 = v.y * c2 - w1 * s2;
        const w2 = v.y * s2 + w1 * c2;

        const wProj = 1 / (2.8 - w2 * 0.65);
        const x3 = x1 * wProj;
        const y3 = y1 * wProj;
        const z3 = v.z * wProj;

        const c3 = Math.cos(aXZ);
        const s3 = Math.sin(aXZ);
        const x3r = x3 * c3 - z3 * s3;
        const z3r = x3 * s3 + z3 * c3;

        const persp = 1 / (3.8 - z3r * 0.5);
        return {
          px: cx + x3r * persp * size * 2.2,
          py: cy + y3 * persp * size * 2.2,
        };
      });

      ctx.strokeStyle = `rgba(${edgeRGB}, ${alpha})`;
      ctx.lineWidth = isDark ? 1 : 1.25;
      BG_TESSERACT_EDGES.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(proj[i].px, proj[i].py);
        ctx.lineTo(proj[j].px, proj[j].py);
        ctx.stroke();
      });

      ctx.fillStyle = `rgba(${vertexRGB}, ${Math.min(0.85, alpha * 2.1)})`;
      proj.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.px, p.py, isDark ? 1.8 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    let animId = 0;
    let last = performance.now();
    let t = 0;

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt * 0.11;

      const scrollAngle = window.scrollY * 0.00055;
      ctx.clearRect(0, 0, w, h);

      // 1. Upper-Right 4D Tesseract
      drawTesseract(
        w * 0.85,
        h * 0.3,
        Math.min(w, h) * 0.22,
        t + scrollAngle,
        t * 0.7 + scrollAngle * 0.6,
        t * 0.5 + scrollAngle * 0.4,
        isDark ? 0.08 : 0.2
      );

      // 2. Lower-Left Counter-Rotating 4D Tesseract
      drawTesseract(
        w * 0.14,
        h * 0.74,
        Math.min(w, h) * 0.17,
        -t * 0.8 + scrollAngle * 0.5,
        t * 0.6 - scrollAngle * 0.4,
        -t * 0.4 + scrollAngle * 0.3,
        isDark ? 0.065 : 0.17
      );

      // 3. Mid-Page Subtle 4D Tesseract Accent
      drawTesseract(
        w * 0.52,
        h * 0.52,
        Math.min(w, h) * 0.13,
        t * 0.5 - scrollAngle * 0.35,
        -t * 0.5 + scrollAngle * 0.5,
        t * 0.35,
        isDark ? 0.04 : 0.11
      );
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <>
      {/* Ambient 4D Scroll-Reactive Wireframe Backdrops */}
      <canvas
        ref={bgCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Top Precision Champagne Gold Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[#8F7138] via-[#E8D7B7] to-[#C8A96A] shadow-[0_0_10px_rgba(200,169,106,0.5)]"
        aria-hidden="true"
      />

      {/* Ambient Interactive Cursor Champagne Gold Spotlight */}
      {hasFinePointer && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, rgba(232, 215, 183, 0.18) 0%, rgba(200, 169, 106, 0.08) 36%, transparent 70%)'
                : 'radial-gradient(circle, rgba(143, 113, 56, 0.22) 0%, rgba(110, 84, 36, 0.1) 40%, transparent 72%)',
          }}
          className="fixed top-0 left-0 w-[740px] h-[740px] rounded-full pointer-events-none z-[1]"
        />
      )}
    </>
  );
};
