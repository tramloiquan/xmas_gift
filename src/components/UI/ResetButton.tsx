interface ResetButtonProps {
  onReset: () => void;
}

export const ResetButton: React.FC<ResetButtonProps> = ({ onReset }) => {
  return (
    <div className="fixed bottom-8 right-8 z-10">
      <button
        onClick={onReset}
        className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
      >
        🔄 Reset Gifts
      </button>
    </div>
  );
};

