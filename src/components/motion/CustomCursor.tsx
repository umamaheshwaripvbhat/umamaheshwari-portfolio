import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Theme } from '@/hooks/useTheme';

interface CustomCursorProps {
  theme?: Theme;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ theme = 'dark' }) => {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const cursorX = useSpring(mouseX, { stiffness: 520, damping: 36, mass: 0.25 });
  const cursorY = useSpring(mouseY, { stiffness: 520, damping: 36, mass: 0.25 });

  const trailCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<SparkleParticle[]>([]);
  const lastSpawnRef = useRef<number>(0);
  const lastScrollSpawnRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const lastPosRef = useRef<{ x: number; y: number }>({
    x: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 400,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.4 : 300,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      const now = performance.now();
      if (now - lastSpawnRef.current > 30) {
        lastSpawnRef.current = now;
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 28,
          vy: (Math.random() - 0.5) * 28 - 10,
          size: 2.5 + Math.random() * 3.4,
          alpha: 0.9,
        });
        if (particlesRef.current.length > 48) {
          particlesRef.current.shift();
        }
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          'a, button, [role="button"], [role="tab"], input, textarea, select, canvas, .cursor-pointer'
        );
        setIsHovering(Boolean(interactive));
      }
    };

    lastScrollYRef.current = window.scrollY;
    const handleScroll = () => {
      const now = performance.now();
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (Math.abs(deltaY) < 1 || now - lastScrollSpawnRef.current < 28) return;
      lastScrollSpawnRef.current = now;

      const dir = deltaY > 0 ? -1 : 1; // Drift opposite to scroll direction
      const { x, y } = lastPosRef.current;

      // Spawn golden sparkles at the cursor + subtle ambient scroll sparkles
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 26,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 34,
          vy: dir * (28 + Math.random() * 45),
          size: 2.4 + Math.random() * 3.4,
          alpha: 0.9,
        });
      }
      if (particlesRef.current.length > 52) {
        particlesRef.current.splice(0, particlesRef.current.length - 52);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        particlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * 55,
          vy: Math.sin(a) * 55,
          size: 3.2 + Math.random() * 2.5,
          alpha: 1,
        });
      }
    };
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = trailCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let animId = 0;
    let last = performance.now();
    const sparkleRGB = theme === 'dark' ? '232, 215, 183' : '143, 113, 56';

    const drawStar = (x: number, y: number, r: number, alpha: number) => {
      ctx.save();
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 1.4);
      grad.addColorStop(0, `rgba(${sparkleRGB}, ${alpha})`);
      grad.addColorStop(0.5, `rgba(${sparkleRGB}, ${alpha * 0.45})`);
      grad.addColorStop(1, `rgba(${sparkleRGB}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= dt * 1.45;
        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        drawStar(p.x, p.y, p.size, p.alpha);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, theme]);

  if (!enabled) return null;

  const isDark = theme === 'dark';

  return (
    <>
      <canvas
        ref={trailCanvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[99]"
        aria-hidden="true"
      />
      {isVisible && (
        <motion.div
          style={{
            x: cursorX,
            y: cursorY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center"
          aria-hidden="true"
        >
          {/* Unified Hollow Gold Ring with Solid Shiny Gold Circle Centered Inside */}
          <motion.div
            animate={{
              scale: isPressed ? 0.8 : isHovering ? 1.5 : 1,
              backgroundColor: isHovering
                ? isDark
                  ? 'rgba(200, 169, 106, 0.16)'
                  : 'rgba(143, 113, 56, 0.15)'
                : isDark
                  ? 'rgba(200, 169, 106, 0.05)'
                  : 'rgba(143, 113, 56, 0.06)',
              borderColor: isHovering
                ? isDark
                  ? 'rgba(232, 215, 183, 0.96)'
                  : 'rgba(110, 84, 36, 0.96)'
                : isDark
                  ? 'rgba(200, 169, 106, 0.85)'
                  : 'rgba(143, 113, 56, 0.85)',
            }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center shadow-[0_0_20px_rgba(200,169,106,0.38)]"
          >
            <motion.div
              animate={{
                scale: isPressed ? 1.3 : isHovering ? 0.85 : 1,
              }}
              transition={{ duration: 0.15 }}
              className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#E8D7B7] via-[#C8A96A] to-[#6E5424] shadow-[0_0_12px_rgba(200,169,106,0.85)]"
            />
          </motion.div>
        </motion.div>
      )}
    </>
  );
};
