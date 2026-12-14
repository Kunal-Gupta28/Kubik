import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Drops the menu in from the top when open, hides it when closed
export const useMenuAnimation = (menuRef, isOpen) => {
  useGSAP(() => {
    if (menuRef.current) {
      gsap.to(menuRef.current, {
        opacity: isOpen ? 1 : 0,
        y: isOpen ? 0 : -100,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [isOpen]);
};
