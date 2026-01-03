import { Vector3 } from 'three';

// Scene Configuration
export const SCENE_CONFIG = {
  CAMERA_FOV: 60,
  CAMERA_POSITION: new Vector3(0, 5, 10),
  CAMERA_NEAR: 0.1,
  CAMERA_FAR: 1000,
  BACKGROUND_COLOR: '#000000',
  FOG_COLOR: '#000000',
  FOG_NEAR: 10,
  FOG_FAR: 50,
  ENABLE_ORBIT_CONTROLS: true,
  ORBIT_MIN_DISTANCE: 5,
  ORBIT_MAX_DISTANCE: 20,
  ORBIT_MAX_POLAR_ANGLE: Math.PI / 2 + 0.2, // Prevent going below ground
};

// Gift Box Configuration
export const GIFT_CONFIG = {
  BOX_SIZE: 1,
  BOX_COUNT: 6,
  SPACING: 2.5,
  LID_OPEN_ANGLE: Math.PI * 0.6, // 108 degrees
  ANIMATION_DURATION: 1000,
  HOVER_SCALE: 1.1,
};

// Snowflake Configuration
export const SNOW_CONFIG = {
  PARTICLE_COUNT: 100,
  FALL_SPEED: 0.01,
  WIND_STRENGTH: 0.005,
  SIZE_MIN: 0.05,
  SIZE_MAX: 0.15,
  AREA_WIDTH: 20,
  AREA_HEIGHT: 15,
  AREA_DEPTH: 20,
};

// Lighting Configuration
export const LIGHTING_CONFIG = {
  AMBIENT_INTENSITY: 0.4,
  DIRECTIONAL_INTENSITY: 0.8,
  DIRECTIONAL_POSITION: [10, 10, 5] as [number, number, number],
  HEMISPHERE_INTENSITY: 0.6,
  POINT_LIGHT_INTENSITY: 0.5,
};

// Audio Configuration
export const AUDIO_CONFIG = {
  DEFAULT_VOLUME: 0.5,
  FADE_DURATION: 500,
};

// Animation Timings
export const ANIMATION_TIMINGS = {
  GIFT_OPEN: 1.2,
  PARTICLE_BURST: 0.5,
  UI_FADE: 0.3,
  HOVER: 0.2,
};

