import React from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {COLORS} from '../styles/theme';

/**
 * Stüssy-inspired signature reveal using evolvePath
 * A flowing, cursive-style path that draws itself in
 */

// Hand-drawn cursive "Stüssy" inspired path
// This is a stylized flowing signature, not the actual trademark
const SIGNATURE_PATH =
  'M 30,60 C 40,20 60,15 75,30 C 85,40 70,55 55,50 C 45,47 50,35 65,30 ' +
  'C 80,25 95,35 90,50 C 85,60 70,65 80,45 ' +
  'L 95,45 C 100,45 105,40 110,45 C 115,50 108,55 115,50 ' +
  'C 120,45 130,40 140,42 C 148,44 142,52 135,50 ' +
  'C 130,48 135,42 145,40 ' +
  'L 155,40 C 158,40 162,38 165,42 C 170,48 160,52 165,46 ' +
  'L 175,42 C 180,38 190,35 200,38 C 208,40 205,48 195,50 ' +
  'C 188,51 192,42 205,38 ' +
  'C 218,34 235,30 248,38 C 260,46 240,58 230,52 ' +
  'C 224,48 232,40 245,36 ' +
  'L 260,34 C 275,30 295,28 310,35 ' +
  'C 320,40 310,52 295,48 C 285,45 295,38 310,35';

// Additional decorative underline flourish
const FLOURISH_PATH =
  'M 50,72 C 80,68 120,75 160,70 C 200,65 240,72 280,68 C 300,66 310,70 320,68';

interface SignatureRevealProps {
  /** Start frame for the animation */
  startFrame?: number;
  /** Duration of the drawing animation in frames */
  drawDuration?: number;
  /** Stroke color */
  color?: string;
  /** Stroke width */
  strokeWidth?: number;
  /** Scale factor */
  scale?: number;
}

export const SignatureReveal: React.FC<SignatureRevealProps> = ({
  startFrame = 0,
  drawDuration = 90,
  color = COLORS.white,
  strokeWidth = 2.5,
  scale = 1.8,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Main signature progress
  const signatureProgress = interpolate(
    localFrame,
    [0, drawDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    },
  );

  // Flourish progress (starts slightly after main signature)
  const flourishProgress = interpolate(
    localFrame,
    [drawDuration * 0.6, drawDuration * 1.1],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    },
  );

  // Glow fade-in on completion
  const glowOpacity = interpolate(
    localFrame,
    [drawDuration * 0.7, drawDuration],
    [0, 0.6],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  const signatureEvolved = evolvePath(signatureProgress, SIGNATURE_PATH);
  const flourishEvolved = evolvePath(flourishProgress, FLOURISH_PATH);

  return (
    <svg
      width={340 * scale}
      height={90 * scale}
      viewBox="0 0 340 90"
      style={{overflow: 'visible'}}
    >
      {/* Glow layer */}
      <path
        d={SIGNATURE_PATH}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth * 3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={signatureEvolved.strokeDasharray}
        strokeDashoffset={signatureEvolved.strokeDashoffset}
        opacity={glowOpacity}
        filter="blur(8px)"
      />
      {/* Main signature stroke */}
      <path
        d={SIGNATURE_PATH}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={signatureEvolved.strokeDasharray}
        strokeDashoffset={signatureEvolved.strokeDashoffset}
      />
      {/* Flourish underline */}
      <path
        d={FLOURISH_PATH}
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
        strokeDasharray={flourishEvolved.strokeDasharray}
        strokeDashoffset={flourishEvolved.strokeDashoffset}
        opacity={0.7}
      />
    </svg>
  );
};
