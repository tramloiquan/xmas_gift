import { useState, useEffect } from 'react';

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
    
    return () => clearInterval(interval);
  }, []);
  
  if (progress === 100) return null;
  
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-blue-900 to-purple-900 flex items-center justify-center z-50">
      <div className="text-center text-white">
        <div className="text-6xl mb-8 animate-bounce">🎄</div>
        <h1 className="text-4xl font-bold mb-4">Loading Christmas Magic...</h1>
        <div className="w-64 h-4 bg-white/20 rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-red-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 text-lg">{progress}%</p>
      </div>
    </div>
  );
};

