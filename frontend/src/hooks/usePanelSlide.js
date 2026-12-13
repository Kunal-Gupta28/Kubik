import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Slides a bottom sheet / popup in and out whenever isOpen changes.
// fromBottom restarts the entrance from off-screen instead of the current position.
export const usePanelSlide = (ref, isOpen, { duration, exitDuration, fromBottom = false }) => {
  useGSAP(() => {
    const panel = ref.current;
    if (!panel) return;

    if (isOpen) {
      gsap.set(panel, { display: "flex" });
      const to = { y: "0%", opacity: 1, duration, ease: "power3.out" };
      if (fromBottom) {
        gsap.fromTo(panel, { y: "100%", opacity: 0 }, { ...to, force3D: true });
      } else {
        gsap.to(panel, to);
      }
    } else {
      gsap.to(panel, {
        y: "100%",
        opacity: 0,
        duration: exitDuration,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(panel, { display: "none" });
        },
      });
    }
  }, [isOpen]);
};
