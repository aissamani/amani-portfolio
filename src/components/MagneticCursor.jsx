import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticCursor() {
  const [cursorLabel, setCursorLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 28 });

  useEffect(() => {
    // Only enable on fine pointer (mouse/trackpad) devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target.closest("[data-cursor]");
      setCursorLabel(target ? target.getAttribute("data-cursor") : "");
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      style={{
        translateX: springX,
        translateY: springY
      }}
      className="fixed top-0 left-0 z-50 pointer-events-none hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: cursorLabel ? 96 : 22,
          height: cursorLabel ? 34 : 22,
          backgroundColor: cursorLabel ? "rgba(168, 85, 247, 0.92)" : "rgba(255, 255, 255, 0.15)"
        }}
        transition={{ duration: 0.2 }}
        className="rounded-full backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg"
      >
        {cursorLabel && (
          <span className="font-mono-code text-[10px] font-bold tracking-wider text-white uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}