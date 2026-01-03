import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GIFT_CONFIG } from '../../utils/constants';
import { createGiftWrapMaterial } from '../../utils/materialHelpers';

interface GiftBoxBodyProps {
  color: string;
  isOpen: boolean;
}

export const GiftBoxBody: React.FC<GiftBoxBodyProps> = ({ color, isOpen }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const material = createGiftWrapMaterial(color);
  
  useFrame(() => {
    if (meshRef.current && isOpen) {
      // Add subtle glow when open
      const time = Date.now() * 0.003;
      const glowIntensity = (Math.sin(time) + 1) * 0.5;
      material.emissive = new THREE.Color(color);
      material.emissiveIntensity = glowIntensity * 0.2;
    }
  });
  
  return (
    <mesh ref={meshRef} castShadow receiveShadow position={[0, GIFT_CONFIG.BOX_SIZE / 2, 0]}>
      <boxGeometry args={[GIFT_CONFIG.BOX_SIZE, GIFT_CONFIG.BOX_SIZE, GIFT_CONFIG.BOX_SIZE]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
};

