import React from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Pacifico';
import {COLORS} from '../styles/theme';

/**
 * Stüssy-style signature reveal animation
 *
 * Uses Pacifico (a surf-culture brush script font) rendered as SVG text.
 * Animation phases:
 *   1. Stroke drawing — strokeDashoffset animates from full to 0
 *   2. Fill fade-in — text fill opacity transitions from 0 to 1
 *   3. Glow bloom — soft glow appears behind the text
 */

const pacifico = loadFont();

// Estimated total stroke length for "Stüssy" at fontSize 90
// Oversized value is safe — only means the dash starts fully hidden
const STROKE_LENGTH = 1800;

interface SignatureRevealProps {
  /** Text to render (default: "Stüssy") */
  text?: string;
  /** Start frame for the animation */
  startFrame?: number;
  /** Duration of stroke-draw phase in frames */
  drawDuration?: number;
  /** Stroke / fill color */
  color?: string;
  /** Font size */
  fontSize?: number;
}

export const SignatureReveal: React.FC<SignatureRevealProps> = ({
  text = 'Stüssy',
  startFrame = 0,
  drawDuration = 80,
  color = COLORS.white,
  fontSize = 90,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  // Phase 1: stroke drawing (0 → drawDuration)
  const strokeProgress = interpolate(
    localFrame,
    [0, drawDuration],
    [STROKE_LENGTH, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Phase 2: fill fade-in (starts at 60% of draw, finishes at 110%)
  const fillOpacity = interpolate(
    localFrame,
    [drawDuration * 0.6, drawDuration * 1.1],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // Phase 3: glow bloom
  const glowOpacity = interpolate(
    localFrame,
    [drawDuration * 0.7, drawDuration * 1.05],
    [0, 0.5],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // Decorative underline progress
  const underlineWidth = interpolate(
    localFrame,
    [drawDuration * 0.5, drawDuration],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    },
  );

  const svgWidth = fontSize * text.length * 0.65;
  const svgHeight = fontSize * 1.6;
  const textY = fontSize * 1.1;

  return (
    <div style={{position: 'relative', display: 'inline-block'}}>
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        style={{overflow: 'visible'}}
      >
        <defs>
          <filter id="sig-glow">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glow layer */}
        <text
          x={svgWidth / 2}
          y={textY}
          textAnchor="middle"
          fontFamily={pacifico.fontFamily}
          fontSize={fontSize}
          fill="none"
          stroke={color}
          strokeWidth={4}
          strokeDasharray={STROKE_LENGTH}
          strokeDashoffset={strokeProgress}
          opacity={glowOpacity}
          filter="url(#sig-glow)"
        >
          {text}
        </text>

        {/* Stroke drawing layer */}
        <text
          x={svgWidth / 2}
          y={textY}
          textAnchor="middle"
          fontFamily={pacifico.fontFamily}
          fontSize={fontSize}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={STROKE_LENGTH}
          strokeDashoffset={strokeProgress}
        >
          {text}
        </text>

        {/* Fill layer — fades in after stroke completes */}
        <text
          x={svgWidth / 2}
          y={textY}
          textAnchor="middle"
          fontFamily={pacifico.fontFamily}
          fontSize={fontSize}
          fill={color}
          opacity={fillOpacity}
        >
          {text}
        </text>

        {/* Decorative underline */}
        <line
          x1={(svgWidth - underlineWidth * (svgWidth * 0.006)) / 2}
          y1={textY + 15}
          x2={(svgWidth + underlineWidth * (svgWidth * 0.006)) / 2}
          y2={textY + 15}
          stroke={COLORS.accent}
          strokeWidth={2}
          strokeLinecap="round"
          opacity={underlineWidth > 0 ? 0.7 : 0}
        />
      </svg>
    </div>
  );
};
