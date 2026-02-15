import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise2D} from '@remotion/noise';

export const FilmGrain: React.FC<{intensity?: number}> = ({intensity = 0.06}) => {
  const frame = useCurrentFrame();

  // Organic noise-driven movement instead of linear interpolate
  const translateX = noise2D('grain-x', frame * 0.08, 0) * 15;
  const translateY = noise2D('grain-y', 0, frame * 0.08) * 15;

  // Flicker effect — subtle random opacity variation
  const flicker = 1 + noise2D('flicker', frame * 0.15, 0) * 0.3;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
        opacity: intensity * flicker,
      }}
    >
      <div
        style={{
          width: '120%',
          height: '120%',
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          transform: `translate(${translateX}px, ${translateY}px)`,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '256px 256px',
          backgroundRepeat: 'repeat',
        }}
      />
      {/* Scan lines */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
        }}
      />
    </AbsoluteFill>
  );
};
