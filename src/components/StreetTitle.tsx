import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';

interface StreetTitleProps {
  text: string;
  fontSize?: number;
  color?: string;
  rotate?: number;
  delay?: number;
  stroke?: boolean;
  style?: React.CSSProperties;
}

export const StreetTitle: React.FC<StreetTitleProps> = ({
  text,
  fontSize = 80,
  color = COLORS.white,
  rotate = -1.5,
  delay = 0,
  stroke = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
      mass: 0.8,
    },
  });

  const translateY = interpolate(progress, [0, 1], [60, 0]);
  const scale = interpolate(progress, [0, 1], [0.8, 1]);
  const opacity = interpolate(progress, [0, 0.5], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        fontFamily: FONTS.title,
        fontSize,
        fontWeight: 900,
        color,
        textTransform: 'uppercase',
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
        opacity,
        letterSpacing: '0.05em',
        ...(stroke
          ? {
              WebkitTextStroke: `2px ${color}`,
              color: 'transparent',
            }
          : {}),
        ...style,
      }}
    >
      {text}
    </div>
  );
};
