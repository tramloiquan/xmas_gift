import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SNOW_CONFIG } from '../utils/constants';

export const useSnowfall = (count: number = SNOW_CONFIG.PARTICLE_COUNT) => {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Create initial positions and velocities
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Random position within area
      positions[i3] = (Math.random() - 0.5) * SNOW_CONFIG.AREA_WIDTH;
      positions[i3 + 1] = Math.random() * SNOW_CONFIG.AREA_HEIGHT;
      positions[i3 + 2] = (Math.random() - 0.5) * SNOW_CONFIG.AREA_DEPTH;
      
      // Falling velocity with slight variation
      velocities[i3] = (Math.random() - 0.5) * SNOW_CONFIG.WIND_STRENGTH;
      velocities[i3 + 1] = -SNOW_CONFIG.FALL_SPEED * (0.5 + Math.random() * 0.5);
      velocities[i3 + 2] = (Math.random() - 0.5) * SNOW_CONFIG.WIND_STRENGTH;
    }
    
    return { positions, velocities };
  }, [count]);
  
  // Animate snowfall
  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Update positions
      positions[i3] += particles.velocities[i3];
      positions[i3 + 1] += particles.velocities[i3 + 1];
      positions[i3 + 2] += particles.velocities[i3 + 2];
      
      // Reset particles that fall below ground
      if (positions[i3 + 1] < -1) {
        positions[i3] = (Math.random() - 0.5) * SNOW_CONFIG.AREA_WIDTH;
        positions[i3 + 1] = SNOW_CONFIG.AREA_HEIGHT;
        positions[i3 + 2] = (Math.random() - 0.5) * SNOW_CONFIG.AREA_DEPTH;
      }
      
      // Keep within bounds (X and Z)
      if (Math.abs(positions[i3]) > SNOW_CONFIG.AREA_WIDTH / 2) {
        positions[i3] = (Math.random() - 0.5) * SNOW_CONFIG.AREA_WIDTH;
      }
      if (Math.abs(positions[i3 + 2]) > SNOW_CONFIG.AREA_DEPTH / 2) {
        positions[i3 + 2] = (Math.random() - 0.5) * SNOW_CONFIG.AREA_DEPTH;
      }
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });
  
  return { pointsRef, initialPositions: particles.positions };
};

