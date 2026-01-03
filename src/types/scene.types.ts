import { Vector3 } from 'three';

export interface SceneConfig {
  cameraPosition: Vector3;
  cameraFov: number;
  enableOrbitControls: boolean;
  backgroundColor: string;
  fogEnabled: boolean;
  fogColor: string;
  fogNear: number;
  fogFar: number;
}

export interface LightingConfig {
  ambientIntensity: number;
  directionalIntensity: number;
  directionalPosition: [number, number, number];
  hemisphereIntensity: number;
  skyColor: string;
  groundColor: string;
}

export interface SnowflakeParticle {
  position: Vector3;
  velocity: Vector3;
  size: number;
  rotation: number;
  rotationSpeed: number;
}

