import { SCENE_CONFIG } from '../../utils/constants';

export const SceneSetup = () => {
  return (
    <>
      {/* Pure black background */}
      <color attach="background" args={['#000000']} />
      
      {/* Fog for depth */}
      <fog 
        attach="fog" 
        args={[SCENE_CONFIG.FOG_COLOR, SCENE_CONFIG.FOG_NEAR, SCENE_CONFIG.FOG_FAR]} 
      />
    </>
  );
};

