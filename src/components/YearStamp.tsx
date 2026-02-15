import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';

interface YearStampProps {
  year: string;
  fontSize?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const YearStamp: React.FC<YearStampProps> = ({
  year,
  fontSize = 160,
  color = COLORS.white,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {
      damping: 8,
      stiffness: 150,
      mass: 0.5,
      overshootClamping: false,
    },
  });

  const scale = interpolate(progress, [0, 1], [2.5, 1]);
  const opacity = interpolate(progress, [0, 0.3], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const rotate = interpolate(progress, [0, 1], [-8, -2]);

  return (
    <div
      style={{
        fontFamily: FONTS.english,
        fontSize,
        fontWeight: 900,
        color,
        opacity,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        letterSpacing: '0.05em',
        textShadow: '0 4px 20px rgba(0,0,0,0.5)',
        ...style,
      }}
    >
      {year}
    </div>
  );
};
