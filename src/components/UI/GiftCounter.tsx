import { GIFT_CONFIG } from '../../utils/constants';

interface GiftCounterProps {
  openedCount: number;
}

export const GiftCounter: React.FC<GiftCounterProps> = ({ openedCount }) => {
  const percentage = (openedCount / GIFT_CONFIG.BOX_COUNT) * 100;
  
  return (
    <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-10">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-white min-w-[200px]">
        <div className="text-center mb-3">
          <p className="text-sm opacity-80">Gifts Opened</p>
          <p className="text-3xl font-bold">
            {openedCount} / {GIFT_CONFIG.BOX_COUNT}
          </p>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-green-400 to-red-500 h-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        {openedCount === GIFT_CONFIG.BOX_COUNT && (
          <p className="text-center mt-3 text-yellow-300 font-semibold animate-pulse">
            🎉 All gifts opened! 🎉
          </p>
        )}
      </div>
    </div>
  );
};

