import { useMemo, useEffect, useRef } from 'react';
import { useSnowfall } from '../../hooks';
import { SNOW_CONFIG } from '../../utils/constants';
import * as THREE from 'three';

export const SnowParticles: React.FC = () => {
  const { pointsRef, initialPositions } = useSnowfall(SNOW_CONFIG.PARTICLE_COUNT);
  const textureRef = useRef<THREE.CanvasTexture | null>(null);
  
  // Simplified snowflake texture for better performance
  const snowflakeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64; // Reduced from 128
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      const centerX = 32;
      const centerY = 32;
      
      ctx.clearRect(0, 0, 64, 64);
      
      // Simple radial gradient - much faster to render
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 25);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.6)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 25, 0, Math.PI * 2);
      ctx.fill();
      
      // Simple cross pattern for snowflake shape
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 2;
      
      // Draw simple 4-point star
      for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        const endX = centerX + Math.cos(angle) * 20;
        const endY = centerY + Math.sin(angle) * 20;
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    textureRef.current = texture;
    return texture;
  }, []);

  // Cleanup texture on unmount
  useEffect(() => {
    return () => {
      if (textureRef.current) {
        textureRef.current.dispose();
        textureRef.current = null;
      }
    };
  }, []);
  
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={initialPositions.length / 3}
          array={initialPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15} // Slightly smaller for better performance
        map={snowflakeTexture}
        transparent={true}
        opacity={0.8} // Slightly lower opacity
        alphaTest={0.01}
        sizeAttenuation={true}
        depthWrite={false}
        depthTest={true}
        blending={THREE.AdditiveBlending}
        color="#ffffff"
        vertexColors={false}
      />
    </points>
  );
};

