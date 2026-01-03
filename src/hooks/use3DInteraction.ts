import { useState, useCallback } from 'react';
import { ThreeEvent } from '@react-three/fiber';

export const use3DInteraction = (onClickCallback?: () => void) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  
  const handlePointerOver = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setIsHovered(true);
    document.body.style.cursor = 'pointer';
  }, []);
  
  const handlePointerOut = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setIsHovered(false);
    document.body.style.cursor = 'default';
  }, []);
  
  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setIsClicked(true);
    
    if (onClickCallback) {
      onClickCallback();
    }
    
    // Reset click state after animation
    setTimeout(() => setIsClicked(false), 100);
  }, [onClickCallback]);
  
  return {
    isHovered,
    isClicked,
    handlers: {
      onPointerOver: handlePointerOver,
      onPointerOut: handlePointerOut,
      onClick: handleClick,
    },
  };
};

