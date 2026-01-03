import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '../../utils/constants';

export const Camera = () => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  
  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[
          SCENE_CONFIG.CAMERA_POSITION.x,
          SCENE_CONFIG.CAMERA_POSITION.y,
          SCENE_CONFIG.CAMERA_POSITION.z,
        ]}
        fov={SCENE_CONFIG.CAMERA_FOV}
        near={SCENE_CONFIG.CAMERA_NEAR}
        far={SCENE_CONFIG.CAMERA_FAR}
      />
      
      {/* Orbit Controls for mouse interaction */}
      {SCENE_CONFIG.ENABLE_ORBIT_CONTROLS && (
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          minDistance={SCENE_CONFIG.ORBIT_MIN_DISTANCE}
          maxDistance={SCENE_CONFIG.ORBIT_MAX_DISTANCE}
          maxPolarAngle={SCENE_CONFIG.ORBIT_MAX_POLAR_ANGLE}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
          panSpeed={0.5}
          target={[0, 1, 0]}
        />
      )}
    </>
  );
};

