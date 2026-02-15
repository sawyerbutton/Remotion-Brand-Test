import React, {useMemo} from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';

/**
 * 3D particle field that forms around a central point,
 * creating a cosmic/branded atmosphere.
 */

const PARTICLE_COUNT = 600;

const ParticleSystem: React.FC<{
  color1: string;
  color2: string;
  fadeInFrames: number;
}> = ({color1, color2, fadeInFrames}) => {
  const frame = useCurrentFrame();

  // Generate stable particle positions using useMemo
  const particles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const c1 = new THREE.Color(color1);
    const c2 = new THREE.Color(color2);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Distribute in a sphere/disc shape
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 6;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3; // Flatten vertically
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      // Color mix
      const mix = Math.random();
      const c = new THREE.Color().lerpColors(c1, c2, mix);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = 0.02 + Math.random() * 0.06;
    }

    return {positions, colors, sizes};
  }, [color1, color2]);

  // Animate rotation and spread
  const rotationY = frame * 0.004;
  const rotationX = Math.sin(frame * 0.003) * 0.1;

  // Fade in
  const opacity = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // Breathing scale
  const breathe = 1 + Math.sin(frame * 0.02) * 0.03;

  return (
    <group rotation={[rotationX, rotationY, 0]} scale={breathe}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particles.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={opacity}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

interface ThreeParticleFieldProps {
  color1?: string;
  color2?: string;
  fadeInFrames?: number;
}

export const ThreeParticleField: React.FC<ThreeParticleFieldProps> = ({
  color1 = '#E63946',
  color2 = '#F4A261',
  fadeInFrames = 40,
}) => {
  const {width, height} = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{position: 'absolute', top: 0, left: 0}}
      camera={{position: [0, 0, 5], fov: 60}}
    >
      <ambientLight intensity={0.3} />
      <ParticleSystem
        color1={color1}
        color2={color2}
        fadeInFrames={fadeInFrames}
      />
    </ThreeCanvas>
  );
};
