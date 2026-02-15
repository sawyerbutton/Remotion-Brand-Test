import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  TransitionSeries,
  springTiming,
  linearTiming,
} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {LightLeak} from '@remotion/light-leaks';
import {Scene1Origin} from './scenes/Scene1-Origin';
import {Scene2Turning} from './scenes/Scene2-Turning';
import {Scene3Tribe} from './scenes/Scene3-Tribe';
import {Scene4Secrets} from './scenes/Scene4-Secrets';
import {Scene5Exit} from './scenes/Scene5-Exit';
import {Scene6Legacy} from './scenes/Scene6-Legacy';
import {COLORS} from './styles/theme';

/**
 * 各场景的起始帧（考虑转场重叠）
 * Scene1: 0        (420f, 14s)
 * Trans1: 400      (20f overlap)
 * Scene2: 400      (360f, 12s)
 * Trans2: 730      (30f overlap)
 * Scene3: 730      (480f, 16s)
 * Trans3: 1190     (20f overlap)
 * Scene4: 1190     (420f, 14s)
 * Trans4: 1590     (20f overlap)
 * Scene5: 1590     (360f, 12s)
 * Trans5: 1930     (20f overlap)
 * Scene6: 1930     (420f, 14s)
 * Total: 2350 - 110 = 2240f ≈ 75s
 */
const VO_TIMELINE = [
  {file: 'vo/scene1.mp3', startFrame: 15, durationFrames: 331, label: 'Scene1 VO'},
  {file: 'vo/scene2.mp3', startFrame: 400 + 15, durationFrames: 270, label: 'Scene2 VO'},
  {file: 'vo/scene3.mp3', startFrame: 730 + 15, durationFrames: 372, label: 'Scene3 VO'},
  {file: 'vo/scene4.mp3', startFrame: 1190 + 15, durationFrames: 346, label: 'Scene4 VO'},
  {file: 'vo/scene5.mp3', startFrame: 1590 + 15, durationFrames: 289, label: 'Scene5 VO'},
  {file: 'vo/scene6.mp3', startFrame: 1930 + 15, durationFrames: 335, label: 'Scene6 VO'},
];

// Check if voiceover files exist (graceful degradation)
const voExists = (file: string): boolean => {
  try {
    staticFile(file);
    return true;
  } catch {
    return false;
  }
};

export const StussyStory: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // BGM volume: lower when VO is playing (ducking)
  // Base volume envelope
  const baseVolume = interpolate(
    frame,
    [0, 30, durationInFrames - 60, durationInFrames],
    [0, 0.35, 0.35, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // Duck BGM during voiceover sections (reduce to ~40% of base)
  const hasVO = VO_TIMELINE.some((vo) => voExists(vo.file));
  const isInVO = VO_TIMELINE.some(
    (vo) => frame >= vo.startFrame && frame <= vo.startFrame + vo.durationFrames,
  );
  const bgmVolume = hasVO && isInVO ? baseVolume * 0.4 : baseVolume;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black}}>
      {/* Background music */}
      <Audio src={staticFile('bgm.mp3')} volume={bgmVolume} loop />

      {/* Voiceover tracks — each scene's narration */}
      {VO_TIMELINE.map((vo) => (
        <Sequence key={vo.label} from={vo.startFrame} name={vo.label}>
          <Audio src={staticFile(vo.file)} volume={0.9} />
        </Sequence>
      ))}

      <TransitionSeries>
        {/* Scene 1: Origin — 1980, Laguna Beach (14s) */}
        <TransitionSeries.Sequence durationInFrames={420}>
          <Scene1Origin />
        </TransitionSeries.Sequence>

        {/* Transition 1: Slide from right */}
        <TransitionSeries.Transition
          presentation={slide({direction: 'from-right'})}
          timing={springTiming({
            config: {damping: 200},
            durationInFrames: 20,
          })}
        />

        {/* Scene 2: Turning point — T-shirts (12s) */}
        <TransitionSeries.Sequence durationInFrames={360}>
          <Scene2Turning />
        </TransitionSeries.Sequence>

        {/* Transition 2: Fade + Light Leak */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 30})}
        />

        {/* Scene 3: Tribe — IST Global (16s) */}
        <TransitionSeries.Sequence durationInFrames={480}>
          <Scene3Tribe />
        </TransitionSeries.Sequence>

        {/* Transition 3: Wipe */}
        <TransitionSeries.Transition
          presentation={wipe()}
          timing={springTiming({
            config: {damping: 200},
            durationInFrames: 20,
          })}
        />

        {/* Scene 4: Secrets — Double S & Supreme (14s) */}
        <TransitionSeries.Sequence durationInFrames={420}>
          <Scene4Secrets />
        </TransitionSeries.Sequence>

        {/* Transition 4: Fade */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({durationInFrames: 20})}
        />

        {/* Scene 5: Exit — Peak departure (12s) */}
        <TransitionSeries.Sequence durationInFrames={360}>
          <Scene5Exit />
        </TransitionSeries.Sequence>

        {/* Transition 5: Slide from bottom */}
        <TransitionSeries.Transition
          presentation={slide({direction: 'from-bottom'})}
          timing={springTiming({
            config: {damping: 200},
            durationInFrames: 20,
          })}
        />

        {/* Scene 6: Legacy — Brand meaning (14s) */}
        <TransitionSeries.Sequence durationInFrames={420}>
          <Scene6Legacy />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
