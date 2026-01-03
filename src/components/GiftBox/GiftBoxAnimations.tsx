import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GIFT_CONFIG } from '../../utils/constants';

interface GiftBoxAnimationsProps {
  isOpen: boolean;
  isHovered: boolean;
  children: React.ReactNode;
}

export const GiftBoxAnimations: React.FC<GiftBoxAnimationsProps> = ({ 
  isOpen, 
  isHovered, 
  children 
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetScale = isHovered && !isOpen ? GIFT_CONFIG.HOVER_SCALE : 1;
  const targetY = isOpen ? 0.3 : 0;
  
  useFrame(() => {
    if (groupRef.current) {
      // Smooth scale animation
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
      
      // Smooth floating animation when open
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.05
      );
      
      // Gentle bobbing animation
      if (!isOpen) {
        const time = Date.now() * 0.001;
        groupRef.current.position.y += Math.sin(time + groupRef.current.position.x) * 0.002;
      }
    }
  });
  
  return <group ref={groupRef}>{children}</group>;
};

