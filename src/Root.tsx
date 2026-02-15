import React from 'react';
import {Composition} from 'remotion';
import {StussyStory} from './StussyStory';
import {VIDEO} from './styles/theme';

export const RemotionRoot: React.FC = () => {
  // Total: 420+360+480+420+360+420 = 2460 frames
  // Minus transitions overlap: 20+30+20+20+20 = 110 frames
  // Effective total: 2350 frames ≈ 78 seconds ≈ 1:18 at 30fps
  const totalDurationInFrames = 2360;

  return (
    <>
      <Composition
        id="StussyStory"
        component={StussyStory}
        durationInFrames={totalDurationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
