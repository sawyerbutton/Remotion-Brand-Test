import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';

export const FilmGrain: React.FC<{intensity?: number}> = ({intensity = 0.06}) => {
  const frame = useCurrentFrame();

  const translateX = interpolate(frame % 60, [0, 59], [-10, 10]);
  const translateY = interpolate((frame + 17) % 45, [0, 44], [-10, 10]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
        opacity: intensity,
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
