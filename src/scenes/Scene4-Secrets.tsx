import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Easing,
} from 'remotion';
import {noise2D} from '@remotion/noise';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {GlitchText} from '../components/GlitchText';
import {NarrativeText} from '../components/NarrativeText';
import {FloatingParticles} from '../components/FloatingParticles';
import {ParticleBurst} from '../components/ParticleBurst';

export const Scene4Secrets: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // Chanel CC animation
  const chanelProgress = spring({
    frame: frame - 15,
    fps,
    config: {damping: 15, stiffness: 80},
  });
  // Stüssy SS animation
  const stussyProgress = spring({
    frame: frame - 45,
    fps,
    config: {damping: 15, stiffness: 80},
  });

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.black, opacity: fadeIn * fadeOut}}
    >
      {/* Noise-driven organic background grid */}
      <AbsoluteFill style={{opacity: 0.06}}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {Array.from({length: 120}).map((_, i) => {
            const gx = (i % 15) * 130 + 30;
            const gy = Math.floor(i / 15) * 130 + 30;
            const nx = noise2D(`g-${i}`, frame * 0.02, i * 0.5) * 12;
            const ny = noise2D(`g-${i}`, i * 0.5, frame * 0.02) * 12;
            const size = 1 + (noise2D(`gs-${i}`, frame * 0.01, i) + 1) * 1.5;
            return (
              <circle
                key={i}
                cx={gx + nx}
                cy={gy + ny}
                r={size}
                fill={i % 3 === 0 ? COLORS.accent : COLORS.muted}
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* Top half: Double S vs Double C */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '55%',
          display: 'flex',
        }}
      >
        {/* Left: Chanel CC — interlocking circles */}
        <div
          style={{
            width: '50%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: chanelProgress,
            transform: `scale(${interpolate(chanelProgress, [0, 1], [0.8, 1])})`,
          }}
        >
          <div style={{position: 'relative', width: 180, height: 140}}>
            {/* Interlocking C rings */}
            <svg width="180" height="140" viewBox="0 0 180 140">
              <circle
                cx="70" cy="70" r="45"
                fill="none" stroke={COLORS.muted} strokeWidth="2.5"
                strokeDasharray={`${interpolate(chanelProgress, [0, 1], [0, 283])}`}
                transform={`rotate(${interpolate(chanelProgress, [0, 1], [-90, 0])}, 70, 70)`}
              />
              <circle
                cx="110" cy="70" r="45"
                fill="none" stroke={COLORS.muted} strokeWidth="2.5"
                strokeDasharray={`${interpolate(chanelProgress, [0, 1], [0, 283])}`}
                transform={`rotate(${interpolate(chanelProgress, [0, 1], [90, 0])}, 110, 70)`}
              />
            </svg>
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 16,
              color: COLORS.muted,
              letterSpacing: '0.3em',
              marginTop: 10,
            }}
          >
            CHANEL
          </div>
        </div>

        {/* Center divider with "→" */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Sequence from={50}>
            <div
              style={{
                fontSize: 48,
                color: COLORS.accent,
                fontFamily: FONTS.english,
                opacity: interpolate(frame - 50, [0, 15], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              →
            </div>
          </Sequence>
        </div>

        {/* Right: Stüssy SS — interlocking S-curves */}
        <div
          style={{
            width: '50%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: stussyProgress,
            transform: `scale(${interpolate(stussyProgress, [0, 1], [0.8, 1])})`,
          }}
        >
          <div style={{position: 'relative', width: 180, height: 140}}>
            {/* Interlocking S curves */}
            <svg width="180" height="140" viewBox="0 0 180 140">
              {/* First S */}
              <path
                d="M 55,20 C 80,20 90,35 80,50 C 70,65 50,65 50,80 C 50,95 65,110 85,105"
                fill="none" stroke={COLORS.white} strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${interpolate(stussyProgress, [0, 1], [0, 200])}`}
              />
              {/* Second S (mirrored, overlapping) */}
              <path
                d="M 95,35 C 120,35 130,50 120,65 C 110,80 90,80 90,95 C 90,110 105,125 125,120"
                fill="none" stroke={COLORS.accent} strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${interpolate(stussyProgress, [0, 1], [0, 200])}`}
                opacity={0.8}
              />
            </svg>
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 16,
              color: COLORS.white,
              letterSpacing: '0.3em',
              marginTop: 10,
            }}
          >
            STÜSSY
          </div>
        </div>
      </div>

      {/* Easter egg 1: Double S origin */}
      <Sequence from={70}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 100,
            maxWidth: 800,
          }}
        >
          <NarrativeText
            lines={[
              '彩蛋一：双 S logo 的灵感，',
              '来自 Chanel 的双 C 交叉设计。',
            ]}
            fontSize={32}
            lineDelay={15}
            highlightWords={['双 S', 'Chanel', '双 C']}
          />
        </div>
      </Sequence>

      {/* Divider */}
      <div
        style={{
          position: 'absolute',
          top: '68%',
          left: '10%',
          width: interpolate(frame, [130, 160], [0, 80], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }) + '%',
          height: 1,
          backgroundColor: COLORS.muted,
          opacity: 0.3,
        }}
      />

      {/* Easter egg 2: Supreme connection */}
      <Sequence from={160}>
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 100,
            maxWidth: 800,
          }}
        >
          <NarrativeText
            lines={[
              '彩蛋二：Supreme 创始人 James Jebbia，',
              '曾是 Stüssy 纽约门店的员工。',
            ]}
            fontSize={32}
            lineDelay={15}
            highlightWords={['Supreme', 'James Jebbia', 'Stüssy']}
          />
        </div>
      </Sequence>

      {/* Supreme glitch text */}
      <Sequence from={200}>
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            right: 120,
          }}
        >
          <GlitchText
            text="SUPREME"
            fontSize={80}
            glitchStart={5}
            glitchEnd={20}
          />
        </div>
      </Sequence>

      {/* Particle burst when Supreme text appears */}
      <ParticleBurst
        centerX={1680}
        centerY={920}
        count={50}
        colors={[COLORS.accent, '#FFFFFF', COLORS.secondary]}
        spread={200}
        duration={45}
        startFrame={205}
      />

      {/* Floating particles */}
      <FloatingParticles
        count={25}
        color={COLORS.accent}
        maxSize={3}
        opacity={0.15}
        speed={0.6}
        direction="random"
      />

      <FilmGrain />
    </AbsoluteFill>
  );
};
