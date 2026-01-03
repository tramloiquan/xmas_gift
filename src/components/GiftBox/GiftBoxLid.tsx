import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GIFT_CONFIG } from '../../utils/constants';
import { createGiftWrapMaterial } from '../../utils/materialHelpers';

interface GiftBoxLidProps {
  color: string;
  isOpen: boolean;
}

export const GiftBoxLid: React.FC<GiftBoxLidProps> = ({ color, isOpen }) => {
  const lidRef = useRef<THREE.Group>(null);
  const material = createGiftWrapMaterial(color);
  
  useFrame(() => {
    if (lidRef.current) {
      // Animate lid opening
      const targetRotation = isOpen ? GIFT_CONFIG.LID_OPEN_ANGLE : 0;
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        targetRotation,
        0.1
      );
      
      // Move lid up when opening
      const targetY = isOpen ? GIFT_CONFIG.BOX_SIZE * 1.5 : GIFT_CONFIG.BOX_SIZE;
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        targetY,
        0.08
      );
    }
  });
  
  return (
    <group ref={lidRef} position={[0, GIFT_CONFIG.BOX_SIZE, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[GIFT_CONFIG.BOX_SIZE * 1.05, 0.15, GIFT_CONFIG.BOX_SIZE * 1.05]} />
        <primitive object={material} attach="material" />
      </mesh>
    </group>
  );
};

