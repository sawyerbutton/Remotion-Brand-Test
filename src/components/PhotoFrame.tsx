import React from 'react';
import {Img, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';

interface PhotoFrameProps {
  src: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  rotate?: number;
  duotone?: boolean;
  kenBurnsDirection?: 'in' | 'out';
  style?: React.CSSProperties;
}

export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  src,
  alt = '',
  width = '100%',
  height = '100%',
  rotate = 0,
  duotone = true,
  kenBurnsDirection = 'in',
  style,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const scaleFrom = kenBurnsDirection === 'in' ? 1 : 1.15;
  const scaleTo = kenBurnsDirection === 'in' ? 1.15 : 1;

  const scale = interpolate(frame, [0, durationInFrames], [scaleFrom, scaleTo], {
    extrapolateRight: 'clamp',
  });

  const filter = duotone ? 'grayscale(0.3) sepia(0.2)' : 'none';

  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        borderRadius: 4,
        border: '3px solid rgba(245, 240, 235, 0.3)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      <Img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          filter,
        }}
      />
    </div>
  );
};
