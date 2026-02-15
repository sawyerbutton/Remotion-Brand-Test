import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {GlitchText} from '../components/GlitchText';
import {NarrativeText} from '../components/NarrativeText';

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
        {/* Left: Chanel CC reference */}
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
          <div
            style={{
              fontSize: 120,
              fontFamily: FONTS.english,
              fontWeight: 300,
              color: COLORS.muted,
              letterSpacing: '-0.05em',
            }}
          >
            CC
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 16,
              color: COLORS.muted,
              letterSpacing: '0.3em',
              marginTop: 20,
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

        {/* Right: Stüssy SS */}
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
          <div
            style={{
              fontSize: 120,
              fontFamily: FONTS.english,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: '-0.05em',
            }}
          >
            SS
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 16,
              color: COLORS.white,
              letterSpacing: '0.3em',
              marginTop: 20,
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

      <FilmGrain />
    </AbsoluteFill>
  );
};
