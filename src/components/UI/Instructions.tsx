import { useEffect, useState } from 'react';

export const Instructions: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 6000); // Hide after 6 seconds
    
    return () => clearTimeout(timer);
  }, []);
  
  if (!isVisible) return null;
  
  return (
    <div
      className="fixed inset-0 flex items-center justify-center pointer-events-none z-10"
      style={{
        animation: 'fadeOut 1s ease-out 5s forwards',
      }}
    >
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white text-center max-w-md">
        <h2 className="text-3xl font-bold mb-4">🎄 Christmas Gifts 🎄</h2>
        <p className="text-lg mb-2">Click on the gift boxes to open them!</p>
        <p className="text-sm opacity-80 mb-3">Hover to see them glow ✨</p>
        <div className="text-sm opacity-70 border-t border-white/20 pt-3 mt-3">
          <p className="mb-1">🖱️ Left click + drag: Rotate view</p>
          <p className="mb-1">🔍 Scroll: Zoom in/out</p>
          <p>✋ Right click + drag: Pan</p>
        </div>
      </div>
    </div>
  );
};

