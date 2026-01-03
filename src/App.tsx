import { Suspense } from 'react';
import { Scene } from './components/Scene';
import { GiftBox } from './components/GiftBox';
import { ChristmasTree } from './components/Background';
import { SnowParticles } from './components/Effects';
import { Instructions, GiftCounter, ResetButton } from './components/UI';
import { LoadingScreen, ErrorBoundary } from './components/Shared';
import { useGiftBoxState } from './hooks';
import './App.css';

function App() {
  const { boxes, openedCount, toggleBox, resetAll } = useGiftBoxState();

  return (
    <ErrorBoundary>
      <div className="relative w-screen h-screen overflow-hidden">
        {/* 3D Scene */}
        <Suspense fallback={<LoadingScreen />}>
          <Scene>
            {/* Christmas Tree in center */}
            <ChristmasTree />
            
            {/* Gift boxes */}
            {boxes.map((gift) => (
              <GiftBox key={gift.id} gift={gift} onOpen={toggleBox} />
            ))}
            
            {/* Effects - Snow only, removed heavy Snowman */}
            <SnowParticles />
            {/* Removed AmbientEffects for better performance */}
          </Scene>
        </Suspense>

        {/* UI Overlay */}
        <Instructions />
        <GiftCounter openedCount={openedCount} />
        <ResetButton onReset={resetAll} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
