import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Sequence,
  Img,
  staticFile,
} from 'remotion';
import {Trail} from '@remotion/motion-blur';
import {LightLeak} from '@remotion/light-leaks';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {YearStamp} from '../components/YearStamp';
import {NarrativeText} from '../components/NarrativeText';
import {BassReactiveGlow} from '../components/AudioWaveform';
import {FloatingParticles} from '../components/FloatingParticles';

// Peaceful beach sunset — verified working Unsplash URL
const EXIT_IMAGE =
  'https://images.unsplash.com/photo-1600807062630-e935eb073fbe?w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export const Scene5Exit: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // Photo desaturation over time
  const saturation = interpolate(frame, [60, 180], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ken Burns slow zoom out
  const bgScale = interpolate(frame, [0, durationInFrames], [1.1, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.black, opacity: fadeIn * fadeOut}}
    >
      {/* Background image — desaturating over time */}
      <AbsoluteFill style={{opacity: 0.4}}>
        <Img
          src={EXIT_IMAGE}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            filter: `saturate(${saturation}) sepia(0.2)`,
          }}
        />
      </AbsoluteFill>

      {/* Heavy dark overlay for contemplative mood */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.9) 100%)',
        }}
      />

      {/* Year */}
      <Sequence from={10}>
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <YearStamp year="1996" fontSize={180} color={COLORS.muted} />
        </div>
      </Sequence>

      {/* Core message - big centered text with motion blur trail */}
      <Sequence from={60}>
        <Trail layers={3} lagInFrames={0.12} trailOpacity={0.4}>
          <AbsoluteFill>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                width: '80%',
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.title,
                  fontSize: 56,
                  fontWeight: 900,
                  color: COLORS.white,
                  lineHeight: 1.8,
                  opacity: interpolate(frame - 60, [0, 30], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                  transform: `translateY(${interpolate(
                    frame - 60,
                    [0, 30],
                    [30, 0],
                    {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    },
                  )}px)`,
                }}
              >
                在最巅峰的时候
                <br />
                <span style={{color: COLORS.accent}}>选择走开</span>
              </div>
            </div>
          </AbsoluteFill>
        </Trail>
      </Sequence>

      {/* Sub text */}
      <Sequence from={140}>
        <div
          style={{
            position: 'absolute',
            bottom: 200,
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <NarrativeText
            lines={[
              'Shawn Stussy 退出了自己创立的品牌，',
              '回到海边，回归简单的生活。',
            ]}
            fontSize={32}
            lineDelay={18}
            highlightWords={['Shawn Stussy', '退出']}
          />
        </div>
      </Sequence>

      {/* Contemplative quote */}
      <Sequence from={220}>
        <div
          style={{
            position: 'absolute',
            bottom: 100,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: FONTS.english,
            fontSize: 18,
            color: COLORS.muted,
            letterSpacing: '0.3em',
            opacity: interpolate(frame - 220, [0, 20], [0, 0.6], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          "I JUST WANT TO SURF AND SHAPE BOARDS"
        </div>
      </Sequence>

      {/* Bass-reactive ambient glow */}
      <BassReactiveGlow audioSrc={staticFile('bgm.mp3')} color={COLORS.accent} />

      {/* Subtle floating particles — contemplative atmosphere */}
      <FloatingParticles
        count={20}
        color={COLORS.white}
        maxSize={2}
        opacity={0.12}
        speed={0.4}
        direction="up"
      />

      {/* Light leak at scene opening — warm cinematic feel */}
      <Sequence from={0} durationInFrames={50}>
        <AbsoluteFill style={{opacity: 0.4}}>
          <LightLeak seed={7} hueShift={20} durationInFrames={50} />
        </AbsoluteFill>
      </Sequence>

      <FilmGrain intensity={0.08} />
    </AbsoluteFill>
  );
};
