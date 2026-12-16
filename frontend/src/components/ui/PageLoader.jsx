const PageLoader = () => (
  <div className="fixed inset-0 z-50 pointer-events-none">
    <div className="absolute top-0 left-0 h-[3px] w-full overflow-hidden">
      <div
        className="h-full bg-amber-400 rounded-full"
        style={{
          width: "40%",
          animation: "kubik-progress 1.2s ease-in-out infinite",
        }}
      />
    </div>
    <style>{`
      @keyframes kubik-progress {
        0%   { transform: translateX(-100%) scaleX(1); }
        50%  { transform: translateX(100%) scaleX(1.5); }
        100% { transform: translateX(250%) scaleX(1); }
      }
    `}</style>
  </div>
);

export default PageLoader;
