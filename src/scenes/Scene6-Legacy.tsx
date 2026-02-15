import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  staticFile,
} from 'remotion';
import {Trail} from '@remotion/motion-blur';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {AudioWaveform} from '../components/AudioWaveform';
import {ThreeParticleField} from '../components/ThreeParticleField';

export const Scene6Legacy: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 60, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // Core quote animation (character by character feel via line reveal)
  const quoteLines = [
    '最有生命力的品牌，',
    '不是被设计出来的，',
    '而是从真实的文化土壤里，',
    '长出来的。',
  ];

  // Logo animation
  const logoProgress = spring({
    frame: frame - 240,
    fps,
    config: {damping: 15, stiffness: 60},
  });

  // Grain intensifies at the end
  const grainIntensity = interpolate(
    frame,
    [durationInFrames - 90, durationInFrames],
    [0.06, 0.15],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.black, opacity: fadeIn * fadeOut}}
    >
      {/* 3D particle field background */}
      <AbsoluteFill style={{opacity: 0.4}}>
        <ThreeParticleField
          color1={COLORS.accent}
          color2={COLORS.secondary}
          fadeInFrames={60}
        />
      </AbsoluteFill>

      {/* Subtle background gradient */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, rgba(230,57,70,0.08) 0%, transparent 60%)`,
        }}
      />

      {/* "Before Streetwear" label */}
      <Sequence from={10}>
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: FONTS.english,
            fontSize: 20,
            color: COLORS.muted,
            letterSpacing: '0.5em',
            textTransform: 'uppercase',
            opacity: interpolate(frame - 10, [0, 20], [0, 0.6], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          BEFORE "STREETWEAR"
        </div>
      </Sequence>

      {/* Main quote - large typography */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          width: '75%',
        }}
      >
        {quoteLines.map((line, index) => {
          const lineStart = 40 + index * 30;
          const lineOpacity = interpolate(
            frame,
            [lineStart, lineStart + 25],
            [0, 1],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          );
          const lineY = interpolate(
            frame,
            [lineStart, lineStart + 25],
            [40, 0],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          );

          const isLastLine = index === quoteLines.length - 1;

          return (
            <div
              key={index}
              style={{
                fontFamily: FONTS.body,
                fontSize: isLastLine ? 60 : 48,
                fontWeight: isLastLine ? 900 : 400,
                color: isLastLine ? COLORS.accent : COLORS.white,
                lineHeight: 2,
                opacity: lineOpacity,
                transform: `translateY(${lineY}px)`,
              }}
            >
              {line}
            </div>
          );
        })}
      </div>

      {/* Stüssy Logo at the end — with motion blur trail */}
      <Sequence from={230}>
        <Trail layers={4} lagInFrames={0.15} trailOpacity={0.5}>
          <AbsoluteFill>
            <div
              style={{
                position: 'absolute',
                bottom: 150,
                left: '50%',
                transform: `translateX(-50%) scale(${interpolate(logoProgress, [0, 1], [0.6, 1])})`,
                opacity: logoProgress,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 48,
                  fontWeight: 900,
                  color: COLORS.white,
                  letterSpacing: '0.15em',
                }}
              >
                STÜSSY
              </div>
              <div
                style={{
                  width: '100%',
                  height: 2,
                  backgroundColor: COLORS.accent,
                  marginTop: 10,
                  transform: `scaleX(${logoProgress})`,
                  transformOrigin: 'center',
                }}
              />
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 18,
                  color: COLORS.muted,
                  textAlign: 'center',
                  marginTop: 15,
                  letterSpacing: '0.2em',
                }}
              >
                SINCE 1980
              </div>
            </div>
          </AbsoluteFill>
        </Trail>
      </Sequence>

      {/* Audio waveform — symmetrical at bottom */}
      <AudioWaveform
        audioSrc={staticFile('bgm.mp3')}
        bars={32}
        color={COLORS.accent}
        maxHeight={40}
        opacity={0.2}
        position="bottom"
      />

      <FilmGrain intensity={grainIntensity} />
    </AbsoluteFill>
  );
};
