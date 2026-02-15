import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {noise2D} from '@remotion/noise';
import {COLORS} from '../styles/theme';

interface FloatingParticlesProps {
  /** Number of particles */
  count?: number;
  /** Particle color */
  color?: string;
  /** Max particle size in px */
  maxSize?: number;
  /** Overall opacity */
  opacity?: number;
  /** Speed multiplier for noise animation */
  speed?: number;
  /** Direction: 'up' particles drift upward, 'random' is fully noise-driven */
  direction?: 'up' | 'random';
}

/**
 * Noise-driven floating particles overlay.
 * Creates an atmospheric, dusty/ethereal effect.
 */
export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 40,
  color = COLORS.white,
  maxSize = 4,
  opacity = 0.3,
  speed = 1,
  direction = 'up',
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      {Array.from({length: count}).map((_, i) => {
        // Each particle has a unique seed-based starting position
        const seed = i * 7.31;
        const baseX = ((seed * 137.5) % 100);
        const baseY = ((seed * 241.3) % 100);

        // Noise-driven organic movement
        const noiseX = noise2D(`px-${i}`, frame * 0.015 * speed, seed) * 60;
        const noiseY = noise2D(`py-${i}`, seed, frame * 0.015 * speed) * 40;

        // Upward drift
        const drift = direction === 'up'
          ? (frame * 0.3 * speed + seed * 10) % 120 - 10
          : 0;

        const x = baseX + noiseX * 0.05;
        const y = direction === 'up'
          ? (baseY - drift + 110) % 110 - 5
          : baseY + noiseY * 0.05;

        // Size varies with noise
        const sizeFactor = 0.4 + (noise2D(`ps-${i}`, frame * 0.03, seed) + 1) * 0.3;
        const size = maxSize * sizeFactor;

        // Per-particle opacity variation
        const particleOpacity = interpolate(
          noise2D(`po-${i}`, frame * 0.02, seed),
          [-1, 1],
          [0.2, 1],
        );

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: particleOpacity,
              boxShadow: size > 3 ? `0 0 ${size * 2}px ${color}` : undefined,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
