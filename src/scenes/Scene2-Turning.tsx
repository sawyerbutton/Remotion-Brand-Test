import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Img,
} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {YearStamp} from '../components/YearStamp';
import {NarrativeText} from '../components/NarrativeText';
import {FloatingParticles} from '../components/FloatingParticles';

// Verified working Unsplash URLs
const SURFBOARD_IMAGE =
  'https://images.unsplash.com/photo-1531722569936-825d3dd91b15?w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const TSHIRT_IMAGE =
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export const Scene2Turning: React.FC = () => {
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

  // Split screen slide in
  const leftSlide = spring({
    frame: frame - 10,
    fps,
    config: {damping: 15, stiffness: 80},
  });
  const rightSlide = spring({
    frame: frame - 20,
    fps,
    config: {damping: 15, stiffness: 80},
  });

  const leftX = interpolate(leftSlide, [0, 1], [-100, 0]);
  const rightX = interpolate(rightSlide, [0, 1], [100, 0]);

  // Ken Burns for images
  const imgScale = interpolate(frame, [0, durationInFrames], [1, 1.1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.black, opacity: fadeIn * fadeOut}}
    >
      {/* Split screen layout */}
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          position: 'absolute',
        }}
      >
        {/* Left: Surfboard */}
        <div
          style={{
            width: '50%',
            height: '100%',
            overflow: 'hidden',
            opacity: leftSlide,
            transform: `translateX(${leftX}%)`,
            position: 'relative',
          }}
        >
          <Img
            src={SURFBOARD_IMAGE}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imgScale})`,
              filter: 'grayscale(0.3) sepia(0.15)',
            }}
          />
          {/* Gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, transparent 50%, rgba(10,10,10,0.9) 100%)',
            }}
          />
        </div>

        {/* Right: T-shirt */}
        <div
          style={{
            width: '50%',
            height: '100%',
            overflow: 'hidden',
            opacity: rightSlide,
            transform: `translateX(${rightX}%)`,
            position: 'relative',
          }}
        >
          <Img
            src={TSHIRT_IMAGE}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imgScale})`,
              filter: 'grayscale(0.3) sepia(0.15)',
            }}
          />
          {/* Gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(270deg, transparent 50%, rgba(10,10,10,0.9) 100%)',
            }}
          />
        </div>
      </div>

      {/* Dark center overlay for text readability */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.3) 70%)',
        }}
      />

      {/* Left label: SURFBOARD */}
      <Sequence from={25}>
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: '25%',
            transform: 'translateX(-50%)',
            fontFamily: FONTS.english,
            fontSize: 14,
            color: COLORS.muted,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            opacity: interpolate(frame - 25, [0, 20], [0, 0.5], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          SURFBOARD
        </div>
      </Sequence>

      {/* Right label: T-SHIRT */}
      <Sequence from={35}>
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: '75%',
            transform: 'translateX(-50%)',
            fontFamily: FONTS.english,
            fontSize: 14,
            color: COLORS.muted,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            opacity: interpolate(frame - 35, [0, 20], [0, 0.5], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          T-SHIRT
        </div>
      </Sequence>

      {/* Year stamp */}
      <Sequence from={60}>
        <div
          style={{
            position: 'absolute',
            top: 80,
            right: 120,
          }}
        >
          <YearStamp year="1984" fontSize={120} color={COLORS.accent} />
        </div>
      </Sequence>

      {/* Narrative text */}
      <Sequence from={80}>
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
              '他把签名印在 T 恤上，',
              '从后备箱开始，一件一件地卖。',
              '1984 年，Stüssy 正式成立。',
            ]}
            fontSize={38}
            lineDelay={18}
            highlightWords={['T 恤', '1984', 'Stüssy']}
          />
        </div>
      </Sequence>

      {/* Bottom label */}
      <Sequence from={140}>
        <div
          style={{
            position: 'absolute',
            bottom: 100,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: FONTS.english,
            fontSize: 16,
            color: COLORS.muted,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            opacity: interpolate(frame - 140, [0, 20], [0, 0.6], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          FROM SURFBOARDS TO STREETWEAR
        </div>
      </Sequence>

      {/* Atmospheric floating particles */}
      <FloatingParticles
        count={30}
        color={COLORS.secondary}
        maxSize={3}
        opacity={0.2}
        speed={0.8}
        direction="up"
      />

      <FilmGrain />
    </AbsoluteFill>
  );
};
