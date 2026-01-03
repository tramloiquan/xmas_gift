import { createRibbonMaterial } from '../../utils/materialHelpers';
import { GIFT_CONFIG } from '../../utils/constants';
import { GiftBoxBody } from './GiftBoxBody';
import { GiftBoxLid } from './GiftBoxLid';

interface GiftBoxModelProps {
  color: string;
  ribbonColor: string;
  isOpen: boolean;
}

export const GiftBoxModel: React.FC<GiftBoxModelProps> = ({ 
  color, 
  ribbonColor, 
  isOpen 
}) => {
  const ribbonMaterial = createRibbonMaterial(ribbonColor);
  const ribbonWidth = 0.15;
  const ribbonHeight = GIFT_CONFIG.BOX_SIZE + 0.2;
  
  return (
    <group>
      {/* Box body */}
      <GiftBoxBody color={color} isOpen={isOpen} />
      
      {/* Box lid */}
      <GiftBoxLid color={color} isOpen={isOpen} />
      
      {/* Vertical ribbon */}
      <mesh 
        castShadow 
        position={[0, GIFT_CONFIG.BOX_SIZE / 2, 0]}
      >
        <boxGeometry args={[ribbonWidth, ribbonHeight, GIFT_CONFIG.BOX_SIZE + 0.01]} />
        <primitive object={ribbonMaterial} attach="material" />
      </mesh>
      
      {/* Horizontal ribbon */}
      <mesh 
        castShadow 
        position={[0, GIFT_CONFIG.BOX_SIZE / 2, 0]}
      >
        <boxGeometry args={[GIFT_CONFIG.BOX_SIZE + 0.01, ribbonHeight, ribbonWidth]} />
        <primitive object={ribbonMaterial} attach="material" />
      </mesh>
      
      {/* Bow on top */}
      <mesh 
        castShadow 
        position={[0, GIFT_CONFIG.BOX_SIZE + 0.2, 0]}
      >
        <sphereGeometry args={[0.2, 16, 16]} />
        <primitive object={ribbonMaterial} attach="material" />
      </mesh>
      
      {/* Bow loops */}
      <mesh 
        castShadow 
        position={[-0.15, GIFT_CONFIG.BOX_SIZE + 0.25, 0]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <torusGeometry args={[0.15, 0.05, 8, 16]} />
        <primitive object={ribbonMaterial} attach="material" />
      </mesh>
      
      <mesh 
        castShadow 
        position={[0.15, GIFT_CONFIG.BOX_SIZE + 0.25, 0]}
        rotation={[0, 0, -Math.PI / 4]}
      >
        <torusGeometry args={[0.15, 0.05, 8, 16]} />
        <primitive object={ribbonMaterial} attach="material" />
      </mesh>
    </group>
  );
};

