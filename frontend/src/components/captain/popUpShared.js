// Entrance animation and placeholder photo shared by the captain ride popups
export const SLIDE_UP_MOTION = {
  initial: { y: "100%", opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: "100%", opacity: 0 },
  transition: { type: "spring", damping: 25, stiffness: 120 },
};

export const PASSENGER_PLACEHOLDER =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80";
