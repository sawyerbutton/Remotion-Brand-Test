import React from 'react';
import {useCurrentFrame, interpolate, Sequence} from 'remotion';
import {COLORS, FONTS} from '../styles/theme';

interface NarrativeTextProps {
  lines: string[];
  startFrame?: number;
  lineDelay?: number;
  fontSize?: number;
  color?: string;
  highlightWords?: string[];
  highlightColor?: string;
  style?: React.CSSProperties;
}

const HighlightedLine: React.FC<{
  text: string;
  highlightWords: string[];
  highlightColor: string;
}> = ({text, highlightWords, highlightColor}) => {
  if (highlightWords.length === 0) return <>{text}</>;

  const regex = new RegExp(`(${highlightWords.join('|')})`, 'g');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) =>
        highlightWords.includes(part) ? (
          <span key={i} style={{color: highlightColor, fontWeight: 700}}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
};

export const NarrativeText: React.FC<NarrativeTextProps> = ({
  lines,
  startFrame = 0,
  lineDelay = 12,
  fontSize = 36,
  color = COLORS.white,
  highlightWords = [],
  highlightColor = COLORS.accent,
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        fontFamily: FONTS.body,
        fontSize,
        lineHeight: 2,
        color,
        ...style,
      }}
    >
      {lines.map((line, index) => {
        const lineStart = startFrame + index * lineDelay;
        const opacity = interpolate(frame, [lineStart, lineStart + 15], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateY = interpolate(
          frame,
          [lineStart, lineStart + 15],
          [20, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          },
        );

        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
            }}
          >
            <HighlightedLine
              text={line}
              highlightWords={highlightWords}
              highlightColor={highlightColor}
            />
          </div>
        );
      })}
    </div>
  );
};
