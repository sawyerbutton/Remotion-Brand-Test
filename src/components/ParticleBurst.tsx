import React, {useEffect, useRef, useMemo} from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number; // 0-1, how long this particle lives
  delay: number; // frames before appearing
}

interface ParticleBurstProps {
  /** Center X position (0-1920) */
  centerX?: number;
  /** Center Y position (0-1080) */
  centerY?: number;
  /** Number of particles */
  count?: number;
  /** Colors to pick from */
  colors?: string[];
  /** Spread radius */
  spread?: number;
  /** Animation duration in frames */
  duration?: number;
  /** Start frame */
  startFrame?: number;
  /** Canvas width */
  width?: number;
  /** Canvas height */
  height?: number;
}

/**
 * Canvas-based particle burst effect.
 * Particles explode from a center point and fade out.
 * All animation is driven by useCurrentFrame() for scrubbing support.
 */
export const ParticleBurst: React.FC<ParticleBurstProps> = ({
  centerX = 960,
  centerY = 540,
  count = 80,
  colors = ['#E63946', '#F4A261', '#F5F0EB', '#6B705C'],
  spread = 300,
  duration = 60,
  startFrame = 0,
  width = 1920,
  height = 1080,
}) => {
  const frame = useCurrentFrame();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Generate stable particles
  const particles = useMemo<Particle[]>(() => {
    return Array.from({length: count}).map((_, i) => {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const speed = 0.3 + Math.random() * 1.2;
      return {
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed * spread / duration,
        vy: Math.sin(angle) * speed * spread / duration - 0.5, // slight upward bias
        size: 1.5 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0.5 + Math.random() * 0.5,
        delay: Math.random() * 8,
      };
    });
  }, [centerX, centerY, count, colors, spread, duration]);

  const localFrame = frame - startFrame;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    if (localFrame < 0 || localFrame > duration * 1.5) return;

    for (const p of particles) {
      const t = localFrame - p.delay;
      if (t < 0) continue;

      const progress = t / duration;
      if (progress > p.life) continue;

      // Position
      const px = p.x + p.vx * t;
      const py = p.y + p.vy * t + 0.02 * t * t; // gravity

      // Fade out near end of life
      const alpha = interpolate(
        progress,
        [0, 0.1, p.life * 0.7, p.life],
        [0, 1, 0.8, 0],
        {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
      );

      // Size shrinks over time
      const size = p.size * interpolate(progress, [0, p.life], [1, 0.3], {
        extrapolateRight: 'clamp',
      });

      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fill();

      // Glow for larger particles
      if (p.size > 3) {
        ctx.globalAlpha = alpha * 0.3;
        ctx.beginPath();
        ctx.arc(px, py, size * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }, [localFrame, particles, width, height, duration]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
};
