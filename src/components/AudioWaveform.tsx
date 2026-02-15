import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {COLORS} from '../styles/theme';

interface AudioWaveformProps {
  /** Path to audio file in public/ */
  audioSrc: string;
  /** Number of frequency bars */
  bars?: number;
  /** Bar color */
  color?: string;
  /** Max bar height in px */
  maxHeight?: number;
  /** Overall opacity */
  opacity?: number;
  /** Position: 'bottom' | 'top' */
  position?: 'bottom' | 'top';
  /** Whether to mirror bars */
  mirror?: boolean;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  audioSrc,
  bars = 64,
  color = COLORS.accent,
  maxHeight = 80,
  opacity = 0.4,
  position = 'bottom',
  mirror = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  if (!audioData) return null;

  const frequencies = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: bars,
    optimizeFor: 'speed',
  });

  const barWidth = 1920 / bars;
  const gap = 2;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity,
      }}
    >
      <div
        style={{
          position: 'absolute',
          [position]: 0,
          left: 0,
          width: '100%',
          height: maxHeight,
          display: 'flex',
          alignItems: position === 'bottom' ? 'flex-end' : 'flex-start',
        }}
      >
        {frequencies.map((freq, i) => {
          // Apply logarithmic scaling for visual balance
          const logFreq = Math.pow(freq, 0.8);
          const height = logFreq * maxHeight;

          return (
            <div
              key={i}
              style={{
                width: barWidth - gap,
                height: Math.max(1, height),
                marginRight: gap,
                backgroundColor: color,
                borderRadius: 1,
                transform: mirror ? 'scaleY(-1)' : undefined,
                opacity: interpolate(i, [0, bars], [1, 0.3]),
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Bass-reactive glow component — pulses with low frequencies
 */
export const BassReactiveGlow: React.FC<{
  audioSrc: string;
  color?: string;
}> = ({audioSrc, color = COLORS.accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(audioSrc);

  if (!audioData) return null;

  const frequencies = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: 32,
    optimizeFor: 'speed',
  });

  // Average of low frequencies (bass)
  const bass =
    frequencies.slice(0, 6).reduce((sum, v) => sum + v, 0) / 6;
  const glowSize = 200 + bass * 400;
  const glowOpacity = 0.03 + bass * 0.08;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        background: `radial-gradient(ellipse ${glowSize}px ${glowSize * 0.6}px at 50% 50%, ${color}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
      }}
    />
  );
};
