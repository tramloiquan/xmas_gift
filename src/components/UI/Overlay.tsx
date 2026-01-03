interface OverlayProps {
  children: React.ReactNode;
}

export const Overlay: React.FC<OverlayProps> = ({ children }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="pointer-events-auto">
        {children}
      </div>
    </div>
  );
};

