import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Img,
  Easing,
  staticFile,
} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {noise2D} from '@remotion/noise';
import {LightLeak} from '@remotion/light-leaks';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {StreetTitle} from '../components/StreetTitle';
import {NarrativeText} from '../components/NarrativeText';
import {AudioWaveform} from '../components/AudioWaveform';
import {FloatingParticles} from '../components/FloatingParticles';

const IXID =
  'ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

const CITIES = [
  {name: 'TOKYO', x: 75, y: 35},
  {name: 'LONDON', x: 30, y: 28},
  {name: 'NEW YORK', x: 22, y: 38},
  {name: 'LOS ANGELES', x: 12, y: 42},
  {name: 'SYDNEY', x: 82, y: 72},
];

// Verified working Unsplash portrait/street URLs
const PHOTO_CONFIGS = [
  {
    x: 10, y: 5, rotate: -3, w: 280, h: 350,
    src: `https://images.unsplash.com/photo-1547624794-1ba179149bd9?w=600&auto=format&fit=crop&${IXID}`,
  },
  {
    x: 35, y: 8, rotate: 2, w: 260, h: 340,
    src: `https://images.unsplash.com/photo-1587497566271-00d012390b30?w=600&auto=format&fit=crop&${IXID}`,
  },
  {
    x: 60, y: 3, rotate: -1.5, w: 290, h: 360,
    src: `https://images.unsplash.com/photo-1598820728031-93a209579602?w=600&auto=format&fit=crop&${IXID}`,
  },
  {
    x: 15, y: 50, rotate: 1.5, w: 270, h: 340,
    src: `https://images.unsplash.com/photo-1600708488500-d34b7366021b?w=600&auto=format&fit=crop&${IXID}`,
  },
  {
    x: 52, y: 48, rotate: -2.5, w: 280, h: 350,
    src: `https://images.unsplash.com/photo-1615375396220-f7397c52e424?w=600&auto=format&fit=crop&${IXID}`,
  },
];

export const Scene3Tribe: React.FC = () => {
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

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.black, opacity: fadeIn * fadeOut}}
    >
      {/* World map dots background — noise-driven floating */}
      <AbsoluteFill style={{opacity: 0.15}}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {Array.from({length: 80}).map((_, i) => {
            const baseX = 60 + (i % 16) * 120;
            const baseY = 100 + Math.floor(i / 16) * 180;
            const offsetX = noise2D(`dot-x-${i}`, frame * 0.02, i) * 8;
            const offsetY = noise2D(`dot-y-${i}`, i, frame * 0.02) * 8;
            return (
              <circle
                key={i}
                cx={baseX + offsetX}
                cy={baseY + offsetY}
                r={1.5}
                fill={COLORS.muted}
              />
            );
          })}
          {/* Animated connection lines using evolvePath */}
          {[
            {d: 'M 230,410 C 350,350 480,320 580,300', delay: 30},
            {d: 'M 580,300 C 800,280 1200,320 1440,380', delay: 60},
            {d: 'M 1440,380 C 1500,500 1550,650 1570,780', delay: 90},
          ].map((line, i) => {
            const lineProgress = interpolate(
              frame,
              [line.delay, line.delay + 40],
              [0, 1],
              {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)},
            );
            const evolved = evolvePath(lineProgress, line.d);
            return (
              <path
                key={i}
                d={line.d}
                fill="none"
                stroke={COLORS.accent}
                strokeWidth="1"
                opacity="0.4"
                strokeDasharray={evolved.strokeDasharray}
                strokeDashoffset={evolved.strokeDashoffset}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </AbsoluteFill>

      {/* City names appearing one by one */}
      {CITIES.map((city, index) => {
        const cityDelay = 20 + index * 25;
        const cityOpacity = interpolate(
          frame,
          [cityDelay, cityDelay + 15],
          [0, 1],
          {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
        );
        const dotScale = spring({
          frame: frame - cityDelay,
          fps,
          config: {damping: 10, stiffness: 150},
        });

        return (
          <div
            key={city.name}
            style={{
              position: 'absolute',
              left: `${city.x}%`,
              top: `${city.y}%`,
              opacity: cityOpacity,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: COLORS.accent,
                transform: `scale(${dotScale})`,
                boxShadow: `0 0 20px ${COLORS.accent}`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -25,
                left: 20,
                fontFamily: FONTS.english,
                fontSize: 14,
                color: COLORS.white,
                letterSpacing: '0.2em',
                whiteSpace: 'nowrap',
              }}
            >
              {city.name}
            </div>
          </div>
        );
      })}

      {/* Photo collage with real portraits */}
      <Sequence from={100}>
        {PHOTO_CONFIGS.map((cfg, index) => {
          const photoDelay = index * 15;
          const photoProgress = spring({
            frame: frame - 100 - photoDelay,
            fps,
            config: {damping: 12, stiffness: 100},
          });
          const scale = interpolate(photoProgress, [0, 1], [0.5, 1]);
          const opacity = interpolate(photoProgress, [0, 0.5], [0, 1], {
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: `${cfg.x}%`,
                top: `${cfg.y}%`,
                width: cfg.w,
                height: cfg.h,
                transform: `rotate(${cfg.rotate}deg) scale(${scale})`,
                opacity,
                overflow: 'hidden',
                border: '3px solid rgba(245,240,235,0.2)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
              }}
            >
              <Img
                src={cfg.src}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(0.2) sepia(0.1)',
                }}
              />
            </div>
          );
        })}
      </Sequence>

      {/* IST Title */}
      <Sequence from={60}>
        <div
          style={{
            position: 'absolute',
            bottom: 250,
            left: 0,
            width: '100%',
            textAlign: 'center',
          }}
        >
          <StreetTitle
            text="International Stüssy Tribe"
            fontSize={64}
            rotate={0}
            style={{fontFamily: FONTS.english}}
          />
        </div>
      </Sequence>

      {/* Narrative text */}
      <Sequence from={160}>
        <div
          style={{
            position: 'absolute',
            bottom: 120,
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <NarrativeText
            lines={[
              '不是靠广告，而是靠一群人。',
              '东京、伦敦、纽约 —— 一个跨越国界的部落。',
            ]}
            fontSize={36}
            lineDelay={20}
            highlightWords={['部落', '东京', '伦敦', '纽约']}
          />
        </div>
      </Sequence>

      {/* Floating particles — global tribe atmosphere */}
      <FloatingParticles
        count={35}
        color={COLORS.accent}
        maxSize={3}
        opacity={0.15}
        speed={0.7}
        direction="random"
      />

      {/* Light leak at photo collage entrance */}
      <Sequence from={95} durationInFrames={40}>
        <AbsoluteFill style={{opacity: 0.35}}>
          <LightLeak seed={5} hueShift={30} durationInFrames={40} />
        </AbsoluteFill>
      </Sequence>

      {/* Audio waveform at bottom */}
      <AudioWaveform
        audioSrc={staticFile('bgm.mp3')}
        bars={64}
        color={COLORS.secondary}
        maxHeight={50}
        opacity={0.2}
        position="bottom"
      />

      <FilmGrain />
    </AbsoluteFill>
  );
};
