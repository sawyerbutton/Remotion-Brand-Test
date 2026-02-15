import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Img,
  staticFile,
} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';
import {FilmGrain} from '../components/FilmGrain';
import {YearStamp} from '../components/YearStamp';
import {NarrativeText} from '../components/NarrativeText';
import {SignatureReveal} from '../components/SignatureReveal';
import {AudioWaveform, BassReactiveGlow} from '../components/AudioWaveform';
import {ParticleBurst} from '../components/ParticleBurst';

// California surfing — verified working Unsplash URL
const SURF_IMAGE =
  'https://images.unsplash.com/photo-1438930335053-d9d40eb97362?w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export const Scene1Origin: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  // Ken Burns on background image
  const bgScale = interpolate(frame, [0, durationInFrames], [1, 1.15], {
    extrapolateRight: 'clamp',
  });

  // (Signature animation handled by SignatureReveal component)

  // Fade in whole scene
  const sceneOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Fade out at end
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.black, opacity: sceneOpacity * fadeOut}}
    >
      {/* Background surf image with Ken Burns */}
      <AbsoluteFill style={{opacity: 0.35}}>
        <Img
          src={SURF_IMAGE}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            filter: 'grayscale(0.4) sepia(0.2)',
          }}
        />
      </AbsoluteFill>

      {/* Dark gradient overlay */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.85) 100%)',
        }}
      />

      {/* Year stamp - top section */}
      <Sequence from={5}>
        <div
          style={{
            position: 'absolute',
            top: 100,
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <YearStamp year="1980" fontSize={200} delay={0} />
        </div>
      </Sequence>

      {/* Location text */}
      <Sequence from={25}>
        <div
          style={{
            position: 'absolute',
            top: 340,
            width: '100%',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 28,
              color: COLORS.secondary,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              opacity: interpolate(frame - 25, [0, 15], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            Laguna Beach, California
          </div>
        </div>
      </Sequence>

      {/* Stüssy signature — evolvePath drawing animation */}
      <Sequence from={50}>
        <div
          style={{
            position: 'absolute',
            top: 400,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <SignatureReveal
            startFrame={0}
            drawDuration={80}
            color={COLORS.white}
            fontSize={90}
          />
        </div>
      </Sequence>

      {/* Narrative text */}
      <Sequence from={90}>
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <NarrativeText
            lines={[
              '一个在冲浪板上写名字的人，',
              '改变了整个街头文化的走向。',
            ]}
            fontSize={40}
            lineDelay={20}
            highlightWords={['冲浪板', '街头文化']}
          />
        </div>
      </Sequence>

      {/* Decorative line */}
      <div
        style={{
          position: 'absolute',
          bottom: 140,
          left: '50%',
          transform: 'translateX(-50%)',
          width: interpolate(frame, [100, 140], [0, 200], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          height: 2,
          backgroundColor: COLORS.accent,
        }}
      />

      {/* Particle burst when signature finishes drawing (frame 50 + 80 drawDuration = 130) */}
      <ParticleBurst
        centerX={960}
        centerY={480}
        count={60}
        colors={[COLORS.accent, COLORS.secondary, COLORS.white]}
        spread={250}
        duration={50}
        startFrame={125}
      />

      {/* Audio-reactive bass glow */}
      <BassReactiveGlow audioSrc={staticFile('bgm.mp3')} />

      {/* Audio waveform visualization at bottom */}
      <AudioWaveform
        audioSrc={staticFile('bgm.mp3')}
        bars={64}
        color={COLORS.accent}
        maxHeight={60}
        opacity={0.25}
        position="bottom"
      />

      <FilmGrain />
    </AbsoluteFill>
  );
};
