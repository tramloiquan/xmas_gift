import { Canvas } from '@react-three/fiber';
import { useEffect, useCallback } from 'react';
import { Camera } from './Camera';
import { Lighting } from './Lighting';
import { SceneSetup } from './SceneSetup';

interface SceneProps {
  children?: React.ReactNode;
}

export const Scene: React.FC<SceneProps> = ({ children }) => {
  // Handle WebGL context loss/restore
  const handleContextLost = useCallback((event: Event) => {
    event.preventDefault();
    console.warn('WebGL context lost. Attempting to restore...');
  }, []);

  const handleContextRestored = useCallback(() => {
    console.log('WebGL context restored successfully.');
  }, []);

  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.addEventListener('webglcontextlost', handleContextLost);
      canvas.addEventListener('webglcontextrestored', handleContextRestored);

      return () => {
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      };
    }
  }, [handleContextLost, handleContextRestored]);

  return (
    <Canvas
      shadows={false} // Disabled shadows for better performance
      gl={{ 
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false, // Better performance
        failIfMajorPerformanceCaveat: false, // Don't fail on slower GPUs
      }}
      style={{ width: '100vw', height: '100vh' }}
      dpr={[1, 2]} // Limit pixel ratio to avoid GPU overload
    >
      <Camera />
      <Lighting />
      <SceneSetup />
      {children}
    </Canvas>
  );
};

