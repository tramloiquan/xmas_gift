import React, { useRef, useMemo, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Preload the model for better performance
useGLTF.preload('/xmas_tree.glb');

export const ChristmasTree: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const object9Ref = useRef<THREE.Mesh | null>(null);
  const object9MaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const object15Ref = useRef<THREE.Mesh | null>(null); // Top star reference
  const object15MaterialRef = useRef<THREE.MeshStandardMaterial | null>(null); // Top star material
  const starLightRef = useRef<THREE.PointLight>(null); // Top star light

  // Load the GLB model
  const { scene } = useGLTF('/xmas_tree.glb');

  // Clone the scene to allow multiple instances if needed
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Dispose of geometries and materials when component unmounts
      if (clonedScene) {
        clonedScene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            if (child.geometry) {
              child.geometry.dispose();
            }
            if (child.material) {
              if (Array.isArray(child.material)) {
                child.material.forEach((material) => material.dispose());
              } else {
                child.material.dispose();
              }
            }
          }
        });
      }
    };
  }, [clonedScene]);

  // Find and enhance the star
  useEffect(() => {
    if (!clonedScene) return;

    clonedScene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          // Target Object_10 - make it white
          if (child.name === 'Object_10') {            
            // Make it glow with bright white (no animation)
            if (child.material) {
              const material = child.material as THREE.MeshStandardMaterial;
              material.emissive = new THREE.Color('#ffffff'); // Bright white glow
              material.emissiveIntensity = 3;
              material.color = new THREE.Color('#ffffff'); // Pure white base color
              material.metalness = 0.9;
              material.roughness = 0.1;
            }
          }
          
          // Target Object_9 - make it cream/pale yellow with blink
          if (child.name === 'Object_9') {
            object9Ref.current = child;
            
            // Make it pure yellow
            if (child.material) {
              const material = child.material as THREE.MeshStandardMaterial;
              object9MaterialRef.current = material;
              material.emissive = new THREE.Color('#ffff00'); // Pure yellow
              material.emissiveIntensity = 1;
              material.color = new THREE.Color('#ffff00'); // Pure yellow base
              material.metalness = 0.7;
              material.roughness = 0.3;
            }
          }
          
          // Target Object_15 - top star, make it yellow and glow
          if (child.name === 'Object_15') {
            object15Ref.current = child; // Store reference
            
            // Make it glow from inside with 3D appearance
            if (child.material) {
              const material = child.material as THREE.MeshStandardMaterial;
              object15MaterialRef.current = material; // Store material reference
              material.color = new THREE.Color('#ffd700'); // Gold base color (not pure yellow)
              material.emissive = new THREE.Color('#ffff00'); // Yellow inner glow
              material.emissiveIntensity = 1.5; // Moderate glow (not too bright)
              material.metalness = 0.4; // Less metallic for softer, more natural look
              material.roughness = 0.6; // More rough for diffused inner glow
            }
          }
          
          // Target Object_7 - make it glow white
          if (child.name === 'Object_7') {
            // Make it glow white
            if (child.material) {
              const material = child.material as THREE.MeshStandardMaterial;
              material.emissive = new THREE.Color('#ffffff'); // Bright white glow
              material.emissiveIntensity = 2.5;
              material.color = new THREE.Color('#ffffff'); // Pure white base
              material.metalness = 0.6;
              material.roughness = 0.4;
            }
          }
        }
    });
  }, [clonedScene]);

  // Animate Object_9 - blinking effect
  useFrame(({ clock }) => {
    // Object_9 blinking
    if (object9MaterialRef.current) {
      // Create blinking effect - smooth fade in/out
      const time = clock.getElapsedTime();
      const smoothBlink = (Math.sin(time * 3) + 1) / 2; // Smooth fade in/out
      
      // Use smooth blinking for better visual effect
      object9MaterialRef.current.emissiveIntensity = smoothBlink * 1;
    }

    // Object_15 (top star) - blinking and twinkling
    if (object15Ref.current && object15MaterialRef.current) {
      const time = clock.getElapsedTime();
      
      // Blinking effect - slower, smooth pulse
      const blink = (Math.sin(time * 2) + 1) / 2; // Slow blink
      
      // Twinkling effect - faster, random-like pattern
      const twinkle1 = Math.sin(time * 5);
      const twinkle2 = Math.sin(time * 7.3);
      const twinkle = (twinkle1 * twinkle2 + 1) / 2; // Combined twinkle
      
      // Combine both effects
      const combinedEffect = (blink * 0.7) + (twinkle * 0.3); // 70% blink, 30% twinkle
      
      // Apply to material
      object15MaterialRef.current.emissiveIntensity = 0.5 + (combinedEffect * 2.5); // Range: 0.5 to 3
      
      // Slow rotation
      object15Ref.current.rotation.y += 0.005;
    }

    // Star light pulsing
    if (starLightRef.current) {
      const time = clock.getElapsedTime();
      const pulse = (Math.sin(time * 2) + 1) / 2;
      starLightRef.current.intensity = 1 + (pulse * 2); // Range: 1 to 3
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Your GLB Model */}
      <group ref={modelRef} scale={2}>
        <primitive object={clonedScene} />
      </group>

      {/* Point light at top star position for inner glow effect */}
      {object15Ref.current && (
        <pointLight 
          ref={starLightRef}
          position={[
            object15Ref.current.position.x,
            object15Ref.current.position.y,
            object15Ref.current.position.z
          ]} 
          color="#ffff00" 
          intensity={2} 
          distance={1.5} 
        />
      )}

      {/* Ambient glow around tree base */}
      <pointLight position={[0, 0, 0]} color="#ffeecc" intensity={8} distance={6} />
      
      {/* Ambient glow around near top of tree */}
      <pointLight position={[0, 3, 0]} color="#ffffaa" intensity={6} distance={6} />
    </group>
  );
};