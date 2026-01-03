import * as THREE from 'three';

// Create a standard material with common properties
export const createStandardMaterial = (
  color: string,
  options: {
    metalness?: number;
    roughness?: number;
    emissive?: string;
    emissiveIntensity?: number;
  } = {}
): THREE.MeshStandardMaterial => {
  const materialConfig: any = {
    color: new THREE.Color(color),
    metalness: options.metalness ?? 0.3,
    roughness: options.roughness ?? 0.7,
  };

  // Only add emissive if it's defined
  if (options.emissive) {
    materialConfig.emissive = new THREE.Color(options.emissive);
    materialConfig.emissiveIntensity = options.emissiveIntensity ?? 0;
  }

  return new THREE.MeshStandardMaterial(materialConfig);
};

// Create a shiny gift wrap material
export const createGiftWrapMaterial = (color: string): THREE.MeshStandardMaterial => {
  return createStandardMaterial(color, {
    metalness: 0.2,
    roughness: 0.4,
  });
};

// Create a ribbon material
export const createRibbonMaterial = (color: string): THREE.MeshStandardMaterial => {
  return createStandardMaterial(color, {
    metalness: 0.6,
    roughness: 0.3,
  });
};

// Create a glowing material
export const createGlowMaterial = (
  color: string,
  intensity: number = 0.5
): THREE.MeshStandardMaterial => {
  return createStandardMaterial(color, {
    emissive: color,
    emissiveIntensity: intensity,
    metalness: 0.1,
    roughness: 0.9,
  });
};

// Create snow material
export const createSnowMaterial = (): THREE.MeshStandardMaterial => {
  return createStandardMaterial('#ffffff', {
    metalness: 0.1,
    roughness: 0.8,
  });
};

// Create particle material
export const createParticleMaterial = (
  color: string,
  size: number = 0.1
): THREE.PointsMaterial => {
  return new THREE.PointsMaterial({
    color: new THREE.Color(color),
    size: size,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
};

