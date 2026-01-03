export interface GiftBox {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  ribbonColor: string;
  isOpen: boolean;
  scale: number;
}

export interface GiftBoxState {
  boxes: GiftBox[];
  openedCount: number;
  toggleBox: (id: string) => void;
  resetAll: () => void;
}

export interface GiftBoxAnimationProps {
  isOpen: boolean;
  onAnimationComplete?: () => void;
}

