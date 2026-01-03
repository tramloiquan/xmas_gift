import { create } from 'zustand';
import { GiftBox, GiftBoxState } from '../types/gift.types';
import { getCirclePositions, getRandomGiftColor, getRandomRibbonColor } from '../utils';
import { GIFT_CONFIG } from '../utils/constants';

// Initialize gift boxes in a circle
const initializeGiftBoxes = (): GiftBox[] => {
  const positions = getCirclePositions(GIFT_CONFIG.BOX_COUNT, 4, 0);
  
  return positions.map((position, index) => ({
    id: `gift-${index}`,
    position,
    rotation: [0, Math.random() * Math.PI * 2, 0] as [number, number, number],
    color: getRandomGiftColor(),
    ribbonColor: getRandomRibbonColor(),
    isOpen: false,
    scale: 1,
  }));
};

export const useGiftBoxState = create<GiftBoxState>((set, get) => ({
  boxes: initializeGiftBoxes(),
  openedCount: 0,
  
  toggleBox: (id: string) => {
    set((state) => {
      const boxes = state.boxes.map((box) => {
        if (box.id === id && !box.isOpen) {
          return { ...box, isOpen: true };
        }
        return box;
      });
      
      const openedCount = boxes.filter((box) => box.isOpen).length;
      
      return { boxes, openedCount };
    });
  },
  
  resetAll: () => {
    set({
      boxes: initializeGiftBoxes(),
      openedCount: 0,
    });
  },
}));

