import { use3DInteraction } from '../../hooks';
import { GiftBox as GiftBoxType } from '../../types/gift.types';
import { GiftBoxModel } from './GiftBoxModel';
import { GiftBoxAnimations } from './GiftBoxAnimations';

interface GiftBoxProps {
  gift: GiftBoxType;
  onOpen: (id: string) => void;
}

export const GiftBox: React.FC<GiftBoxProps> = ({ gift, onOpen }) => {
  const { isHovered, handlers } = use3DInteraction(() => {
    if (!gift.isOpen) {
      onOpen(gift.id);
    }
  });
  
  return (
    <group 
      position={gift.position} 
      rotation={gift.rotation}
      {...handlers}
    >
      <GiftBoxAnimations isOpen={gift.isOpen} isHovered={isHovered}>
        <GiftBoxModel 
          color={gift.color}
          ribbonColor={gift.ribbonColor}
          isOpen={gift.isOpen}
        />
      </GiftBoxAnimations>
    </group>
  );
};

