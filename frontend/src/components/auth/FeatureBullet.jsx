// Dot and text line in the auth page side panel
const FeatureBullet = ({ children }) => (
  <div className="flex items-center space-x-3 text-xs text-zinc-300 font-medium">
    <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
    <span>{children}</span>
  </div>
);

export default FeatureBullet;
