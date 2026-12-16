import { useEffect } from "react";
import { animate } from "framer-motion";

export const useMenuAnimation = (menuRef, isOpen) => {
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    animate(menu, { opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -100 }, { duration: 0.3, ease: "easeOut" });
  }, [isOpen]);
};
