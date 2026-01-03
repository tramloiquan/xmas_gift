import { LIGHTING_CONFIG } from '../../utils/constants';
import { COLORS } from '../../utils/colorPalette';

export const Lighting = () => {
  return (
    <>
      {/* Ambient light for general illumination */}
      <ambientLight intensity={LIGHTING_CONFIG.AMBIENT_INTENSITY} />
      
      {/* Main directional light (moon) */}
      <directionalLight
        position={LIGHTING_CONFIG.DIRECTIONAL_POSITION}
        intensity={LIGHTING_CONFIG.DIRECTIONAL_INTENSITY}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Hemisphere light for sky/ground color */}
      <hemisphereLight
        color={COLORS.scene.sky}
        groundColor={COLORS.scene.ground}
        intensity={LIGHTING_CONFIG.HEMISPHERE_INTENSITY}
      />
      
      {/* Point lights for gift boxes */}
      <pointLight position={[0, 3, 0]} intensity={LIGHTING_CONFIG.POINT_LIGHT_INTENSITY} color="#fff59d" />
      <pointLight position={[-5, 2, -5]} intensity={LIGHTING_CONFIG.POINT_LIGHT_INTENSITY * 0.5} color="#81d4fa" />
      <pointLight position={[5, 2, 5]} intensity={LIGHTING_CONFIG.POINT_LIGHT_INTENSITY * 0.5} color="#ffab91" />
    </>
  );
};

