import { useEffect } from "react";
import { animate } from "framer-motion";

export const usePanelSlide = (ref, isOpen, { duration = 0.5, exitDuration = 0.4 }) => {
  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;

    if (isOpen) {
      panel.style.display = "flex";
      animate(panel, { y: "0%", opacity: 1 }, { duration, ease: [0.17, 0.55, 0.55, 1] });
    } else {
      animate(panel, { y: "100%", opacity: 0 }, { duration: exitDuration, ease: [0.55, 0, 1, 0.45] })
        .then(() => { panel.style.display = "none"; });
    }
  }, [isOpen]);
};
