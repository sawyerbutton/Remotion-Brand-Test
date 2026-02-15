import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';

interface GlitchTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  glitchStart?: number;
  glitchEnd?: number;
  style?: React.CSSProperties;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize = 72,
  color = COLORS.white,
  glitchStart = 10,
  glitchEnd = 25,
  style,
}) => {
  const frame = useCurrentFrame();

  const isGlitching = frame >= glitchStart && frame <= glitchEnd;

  const glitchOffset = isGlitching
    ? Math.sin(frame * 13.7) * 8
    : 0;
  const glitchOffsetY = isGlitching
    ? Math.cos(frame * 7.3) * 4
    : 0;

  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const glitchColor1 = isGlitching ? COLORS.accent : 'transparent';
  const glitchColor2 = isGlitching ? '#00FFFF' : 'transparent';

  return (
    <div
      style={{
        position: 'relative',
        fontFamily: FONTS.english,
        fontSize,
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        opacity,
        ...style,
      }}
    >
      {/* Red offset layer */}
      <div
        style={{
          position: 'absolute',
          color: glitchColor1,
          transform: `translate(${glitchOffset}px, ${glitchOffsetY}px)`,
          opacity: 0.7,
          mixBlendMode: 'screen',
        }}
      >
        {text}
      </div>
      {/* Cyan offset layer */}
      <div
        style={{
          position: 'absolute',
          color: glitchColor2,
          transform: `translate(${-glitchOffset * 0.7}px, ${-glitchOffsetY * 0.5}px)`,
          opacity: 0.7,
          mixBlendMode: 'screen',
        }}
      >
        {text}
      </div>
      {/* Main text */}
      <div
        style={{
          position: 'relative',
          color,
          transform: `translate(${glitchOffset * 0.2}px, ${glitchOffsetY * 0.2}px)`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
